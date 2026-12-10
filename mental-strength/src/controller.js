// App state and actions, kept apart from the UI so the logic can be tested in Node.
// The component listens for 'change' and re-renders.
import { openStorage, memoryAdapter } from './core/db.js';
import { loadContent } from './core/content.js';
import { createT } from './core/i18n.js';
import { detectRegion, isRegion, regionInfo, FALLBACK_HELPLINES, isPhoneNumber } from './core/helplines.js';
import { scoreAssessment, scoreWellbeing } from './core/scoring.js';
import { allAnswered, wellbeingComplete } from './core/onboarding.js';
import { localDate, nowIso, currentTimeZone, isTimeString } from './core/dates.js';
import { newId } from './core/ids.js';
import { VERSION, SCHEMA_VERSION } from './core/version.js';

export const DEFAULT_RHYTHM = { morning: '08:00', evening: '21:00' };
const MAX_TEXT = 500;

const byTakenAt = (a, b) => String(a.takenAt).localeCompare(String(b.takenAt));
const cleanText = (s, max = MAX_TEXT) => String(s ?? '').trim().slice(0, max);

export class Controller extends EventTarget {
  /**
   * @param {{ storage?: object, contentUrl?: string, region?: string, fetchImpl?: Function, idb?: IDBFactory,
   *           languages?: string[], timeZone?: string }} opts
   */
  constructor(opts = {}) {
    super();
    this.opts = opts;
    this.db = null;
    this.t = createT(null);
    this.state = {
      status: 'loading', // 'ready' | 'error'
      content: { helplines: FALLBACK_HELPLINES },
      missing: [],
      storageKind: null,
      profile: null,
      draft: null,
      assessments: [],
      region: null,
    };
    // A first guess, so the help screen shows the right helplines even while loading.
    this.state.region = this._pickRegion();
  }

  emit() {
    this.dispatchEvent(new Event('change'));
  }

  async init() {
    this.state.status = 'loading';
    try {
      if (!this.db) {
        this.db = await openStorage({ adapter: this.opts.storage, idb: this.opts.idb });
        this.state.storageKind = this.db.kind;
      }
      const [loaded, profile, draft, assessments] = await Promise.all([
        loadContent({ baseUrl: this.opts.contentUrl, fetchImpl: this.opts.fetchImpl }),
        this.db.get('profile', 'me'),
        this.db.get('meta', 'onboarding'),
        this.db.getAll('assessments'),
      ]);
      this.state.content = loaded.content;
      this.state.missing = loaded.missing;
      this.t = createT(loaded.content.ui);
      this.state.profile = profile || null;
      this.state.draft = draft || null;
      this.state.assessments = (assessments || []).sort(byTakenAt);
      this.state.region = this._pickRegion();
      this.state.status = loaded.missing.length ? 'error' : 'ready';
    } catch (e) {
      console.error('[mental-strength] init failed:', e);
      this.state.status = 'error';
      this.state.error = String(e?.message || e);
      if (!this.db) {
        this.db = memoryAdapter();
        this.state.storageKind = 'memory';
      }
      this.state.region = this.state.region || this._pickRegion();
    }
    this.emit();
  }

  // ---------- queries ----------

  get content() {
    return this.state.content;
  }

  get assessment() {
    return this.state.content.assessment;
  }

  get helplines() {
    return this.state.content.helplines || FALLBACK_HELPLINES;
  }

  get regionInfo() {
    return regionInfo(this.helplines, this.state.region);
  }

  get onboarded() {
    return !!this.state.profile;
  }

  get latestAssessment() {
    const list = this.state.assessments;
    return list.length ? list[list.length - 1] : null;
  }

  /** Scores for the current draft, computed live so going back and changing answers just works. */
  draftScores() {
    return scoreAssessment(this.assessment, this.state.draft?.answers || {});
  }

  draftFlagged() {
    const d = this.state.draft;
    return wellbeingComplete(this.assessment, d) && scoreWellbeing(this.assessment, d.wellbeing).flagged;
  }

  /** Did the latest wellbeing answers reach a screening cut-off? */
  latestFlagged() {
    const w = this.latestAssessment?.wellbeing;
    if (!w || !this.assessment) return false;
    return this.assessment.wellbeing.screens.some((s) => Number.isFinite(w[s.id]) && w[s.id] >= s.flagAt);
  }

  _pickRegion() {
    const saved = this.state.profile?.region || this.state.draft?.region;
    if (saved && isRegion(saved, this.helplines)) return saved;
    return detectRegion({
      preferred: this.opts.region,
      timeZone: this.opts.timeZone ?? currentTimeZone(),
      languages: this.opts.languages ?? globalThis.navigator?.languages ?? [],
      helplines: this.helplines,
    });
  }

  // ---------- onboarding ----------

  async updateDraft(patch) {
    const draft = { key: 'onboarding', startedAt: nowIso(), ...(this.state.draft || {}), ...patch, updatedAt: nowIso() };
    this.state.draft = draft;
    await this.db.put('meta', draft);
    this.emit();
    return draft;
  }

  async acceptDisclaimer() {
    return this.updateDraft({ consentAt: nowIso(), region: this.state.region });
  }

  async setAnswer(itemId, value) {
    if (!this.assessment.items.some((i) => i.id === itemId)) throw new Error(`Unknown item ${itemId}`);
    const answers = { ...(this.state.draft?.answers || {}), [itemId]: Number(value) };
    return this.updateDraft({ answers });
  }

  async chooseWellbeing(choice) {
    if (choice === 'skip') return this.updateDraft({ wellbeingChoice: 'skip', wellbeing: {} });
    return this.updateDraft({ wellbeingChoice: 'answer', wellbeing: this.state.draft?.wellbeing || {} });
  }

  async setWellbeingAnswer(itemId, value) {
    const wellbeing = { ...(this.state.draft?.wellbeing || {}), [itemId]: Number(value) };
    return this.updateDraft({ wellbeingChoice: 'answer', wellbeing });
  }

  /** Save the baseline and the profile, then clear the draft. */
  async completeOnboarding({ morning, evening, ifThen } = {}) {
    const a = this.assessment;
    const draft = this.state.draft || {};
    if (!allAnswered(a, draft)) throw new Error('The baseline check is not finished');
    const { scores, overall } = scoreAssessment(a, draft.answers);
    const record = {
      id: newId('as'),
      takenAt: nowIso(),
      date: localDate(),
      kind: 'baseline',
      version: a.version,
      answers: { ...draft.answers },
      scores,
      overall,
    };
    if (wellbeingComplete(a, draft)) {
      const { sums } = scoreWellbeing(a, draft.wellbeing);
      record.wellbeing = { ...sums };
    }
    const profile = {
      id: 'me',
      schema: SCHEMA_VERSION,
      startedOn: localDate(),
      createdAt: nowIso(),
      region: this.state.region,
      timeZone: currentTimeZone(),
      defaultLevel: 'medium',
      reminders: {
        morning: isTimeString(morning) ? morning : DEFAULT_RHYTHM.morning,
        evening: isTimeString(evening) ? evening : DEFAULT_RHYTHM.evening,
        via: 'in-app',
      },
      ifThen: cleanText(ifThen),
      disclaimerAcceptedAt: draft.consentAt || nowIso(),
      contentVersion: String(a.version),
      appVersion: VERSION,
    };
    await this.db.put('assessments', record);
    await this.db.put('profile', profile);
    await this.db.put('meta', { key: 'schema', version: SCHEMA_VERSION, createdAt: nowIso() });
    await this.db.delete('meta', 'onboarding');
    this.state.assessments = [...this.state.assessments, record].sort(byTakenAt);
    this.state.profile = profile;
    this.state.draft = null;
    this.emit();
    return { profile, record };
  }

  // ---------- settings ----------

  async setRegion(region) {
    if (!isRegion(region, this.helplines)) return;
    this.state.region = region;
    if (this.state.profile) await this.saveProfile({ region });
    else if (this.state.draft) await this.updateDraft({ region });
    else this.emit();
  }

  async saveProfile(patch) {
    if (!this.state.profile) return;
    const profile = { ...this.state.profile, ...patch, updatedAt: nowIso() };
    await this.db.put('profile', profile);
    this.state.profile = profile;
    this.emit();
  }

  async saveRhythm({ morning, evening, ifThen }) {
    const p = this.state.profile;
    if (!p) return;
    await this.saveProfile({
      reminders: {
        ...p.reminders,
        morning: isTimeString(morning) ? morning : p.reminders.morning,
        evening: isTimeString(evening) ? evening : p.reminders.evening,
      },
      ifThen: cleanText(ifThen),
    });
  }

  /** Returns false (and saves nothing) if the contact isn't valid. */
  async saveTrustedContact({ name, phone }) {
    const n = cleanText(name, 60);
    const ph = cleanText(phone, 30);
    if (!n || !isPhoneNumber(ph)) return false;
    await this.saveProfile({ trustedContact: { name: n, phone: ph } });
    return true;
  }

  async removeTrustedContact() {
    const { trustedContact, ...rest } = this.state.profile || {};
    if (!this.state.profile) return;
    await this.db.put('profile', { ...rest, updatedAt: nowIso() });
    this.state.profile = { ...rest };
    this.emit();
  }

  /** Delete every record on this device and start again. */
  async deleteAll() {
    await this.db.destroy();
    this.db = await openStorage({ adapter: this.opts.storage, idb: this.opts.idb });
    this.state.storageKind = this.db.kind;
    this.state.profile = null;
    this.state.draft = null;
    this.state.assessments = [];
    this.state.region = this._pickRegion();
    this.emit();
  }
}
