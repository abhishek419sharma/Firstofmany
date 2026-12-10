// App state and actions, kept apart from the UI so the logic can be tested in Node.
// The component listens for 'change' and re-renders.
import { openStorage, memoryAdapter, STORES } from './core/db.js';
import { loadContent } from './core/content.js';
import { createT } from './core/i18n.js';
import { detectRegion, isRegion, regionInfo, FALLBACK_HELPLINES, isPhoneNumber } from './core/helplines.js';
import { scoreAssessment, scoreWellbeing } from './core/scoring.js';
import { allAnswered, wellbeingComplete } from './core/onboarding.js';
import { localDate, nowIso, currentTimeZone, isTimeString, addDays, daysBetween, setClockOffset } from './core/dates.js';
import { newId } from './core/ids.js';
import { VERSION, SCHEMA_VERSION } from './core/version.js';
import { flattenDays, journeyState, isComplete } from './core/journey.js';
import { computeStreak, awaySummary } from './core/streaks.js';
import { compilePatterns, checkTexts, checkMood, higherLevel, supportCheck } from './core/safety.js';
import {
  ASK_OUTCOMES,
  score0to10,
  score0to100,
  cleanLine,
  cleanBlock,
  cleanPlanData,
  planHasContent,
  planTexts,
} from './core/tools.js';
import {
  challengeTotals,
  pillarPractice,
  trendWindow,
  trendSeries,
  averageRuns,
  latestAverage,
  courageEntries,
  courageKey,
} from './core/progress.js';
import { makeBackup, readBackup, readableCopy, DEVICE_META } from './core/backup.js';
import { reminderCount } from './core/calendar.js';
import {
  createLock,
  openLock,
  changeLock,
  sealingAdapter,
  lockedAdapter,
  isSealed,
  unsealRecord,
  lockAvailable,
  PLAIN_META,
  AUTO_LOCK_CHOICES,
  MIN_PASSPHRASE,
} from './core/lock.js';

export const DEFAULT_RHYTHM = { morning: '08:00', evening: '21:00' };
export const LEVELS = ['easy', 'medium', 'hard'];
export const DID_IT = ['yes', 'partly', 'no'];
export const SOS_TOOLS = ['breathe', 'ground', 'unhook'];
// Multi-step tools whose answers are kept as a draft until saved.
export const DRAFT_TOOLS = ['decoder', 'thought'];
const MAX_TEXT = 500;
const MAX_NOTE = 2000;
const MAX_JOURNAL = 20000;
const DAY_MS = 86400000;

export const DISPLAY_DEFAULTS = { theme: 'system', text: 'standard', motion: 'system' };
const DISPLAY_CHOICES = { theme: ['system', 'light', 'dark'], text: ['standard', 'large', 'larger'], motion: ['system', 'reduce'] };

/** Display settings, with anything unknown put back to the default. */
function cleanDisplay(prefs = {}) {
  const out = { ...DISPLAY_DEFAULTS };
  for (const [k, choices] of Object.entries(DISPLAY_CHOICES)) if (choices.includes(prefs?.[k])) out[k] = prefs[k];
  return out;
}

/** What the app needs to know about the lock (never the key material). */
const lockSummary = (lock) => ({ autoLockMinutes: lock.autoLockMinutes ?? 5, createdAt: lock.createdAt || null });

/** Going again starts the challenges one level harder (Hard stays Hard). */
export const HARDER = { easy: 'medium', medium: 'hard', hard: 'hard' };
/** Days since the last check after which the monthly check is suggested. */
export const MONTHLY_DAYS = 30;
// Day progress for later rounds is stored as "<day id>@<round>"; the first round keeps the plain id.
const progressKey = (dayId, round) => (round > 1 ? `${dayId}@${round}` : dayId);
const baseDayId = (key) => String(key).split('@')[0];
const roundOf = (record) => record?.round || 1;

const byTakenAt = (a, b) => String(a.takenAt).localeCompare(String(b.takenAt));
// Leaves out empty answers, so records only hold what was written or chosen.
const dropEmpty = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)));
const cleanText = (s, max = MAX_TEXT) => String(s ?? '').trim().slice(0, max);

export class Controller extends EventTarget {
  /**
   * @param {{ storage?: object, contentUrl?: string, region?: string, fetchImpl?: Function, idb?: IDBFactory,
   *           languages?: string[], timeZone?: string, testingTools?: boolean, lockIterations?: number }} opts
   */
  constructor(opts = {}) {
    super();
    this.opts = opts;
    this.raw = null; // the storage itself
    this.db = null; // what the app reads and writes through: the storage, or a sealing layer over it when locked
    this._key = null; // the app lock's data key, only while unlocked
    this.t = createT(null);
    this.state = {
      status: 'loading', // 'ready' | 'error' | 'locked'
      content: { helplines: FALLBACK_HELPLINES },
      missing: [],
      storageKind: null,
      profile: null,
      draft: null,
      assessments: [],
      region: null,
      progress: {}, // day id → DayProgress, for this round
      pastProgress: {}, // round → day id → DayProgress, for earlier rounds
      checkIns: [],
      journal: [],
      safetyEvents: [],
      streakSeen: null, // the last past date the person has been told about
      clockOffset: 0, // the test switch that simulates later days
      retest: null, // the Day 30 / Day 60 retest in progress
      decodes: [],
      asks: [],
      thoughtRecords: [],
      plans: [], // plan cards, and the Discomfort Ladder (kind 'ladder')
      sosSessions: [],
      toolDrafts: {}, // 'decoder' | 'thought' → { data, reached, … }
      journalDrafts: {}, // where you were writing → { body, prompt, kind, updatedAt }
      sosPrefs: {}, // { pattern, duration, vibrate }
      alert: null, // { level, source, eventId } while the support message is showing
      lock: null, // { autoLockMinutes, createdAt } when the app lock is on
      display: { ...DISPLAY_DEFAULTS },
      lastBackup: null, // when a backup was last saved
    };
    this._days = [];
    this._patterns = [];
    // A first guess, so the help screen shows the right helplines even while loading.
    this.state.region = this._pickRegion();
  }

  emit() {
    this.dispatchEvent(new Event('change'));
  }

  async init() {
    this.state.status = 'loading';
    try {
      if (!this.raw) {
        this.raw = await openStorage({ adapter: this.opts.storage, idb: this.opts.idb });
        this.db = this.raw;
        this.state.storageKind = this.raw.kind;
      }
      // The lock and display settings are readable before unlocking.
      const [lock, display] = await Promise.all([this.raw.get('meta', 'lock'), this.raw.get('meta', 'display')]);
      this.state.display = cleanDisplay(display?.prefs);
      this.state.lock = lock ? lockSummary(lock) : null;
      if (lock && !this._key) return await this._initLocked(lock);
      this.db = this._key ? sealingAdapter(this.raw, this._key) : this.raw;
      const [
        loaded,
        profile,
        draft,
        assessments,
        progress,
        checkIns,
        journal,
        events,
        streakSeen,
        clock,
        retest,
        decodes,
        asks,
        thoughtRecords,
        plans,
        sosSessions,
        meta,
      ] = await Promise.all([
          loadContent({ baseUrl: this.opts.contentUrl, fetchImpl: this.opts.fetchImpl }),
          this.db.get('profile', 'me'),
          this.db.get('meta', 'onboarding'),
          this.db.getAll('assessments'),
          this.db.getAll('dayProgress'),
          this.db.getAll('checkIns'),
          this.db.getAll('journal'),
          this.db.getAll('safety'),
          this.db.get('meta', 'streakSeen'),
          this.db.get('meta', 'devClock'),
          this.db.get('meta', 'retest'),
          this.db.getAll('decodes'),
          this.db.getAll('asks'),
          this.db.getAll('thoughtRecords'),
          this.db.getAll('plans'),
          this.db.getAll('sos'),
          this.db.getAll('meta'),
        ]);
      this.state.content = loaded.content;
      this.state.missing = loaded.missing;
      this.t = createT(loaded.content.ui);
      this._days = flattenDays(loaded.content.phases?.filter(Boolean));
      this._patterns = compilePatterns(loaded.content.safety?.patterns);
      this.state.profile = profile || null;
      this.state.draft = draft || null;
      this.state.assessments = (assessments || []).sort(byTakenAt);
      const round = profile?.round || 1;
      this.state.progress = {};
      this.state.pastProgress = {};
      for (const r of progress || []) {
        if (roundOf(r) === round) this.state.progress[baseDayId(r.dayId)] = r;
        else (this.state.pastProgress[roundOf(r)] ||= {})[baseDayId(r.dayId)] = r;
      }
      this.state.checkIns = checkIns || [];
      this.state.journal = journal || [];
      this.state.safetyEvents = events || [];
      this.state.streakSeen = streakSeen?.through || null;
      this.state.retest = retest || null;
      this.state.decodes = decodes || [];
      this.state.asks = asks || [];
      this.state.thoughtRecords = thoughtRecords || [];
      this.state.plans = plans || [];
      this.state.sosSessions = sosSessions || [];
      const metaByKey = Object.fromEntries((meta || []).map((m) => [m.key, m]));
      this.state.toolDrafts = Object.fromEntries(DRAFT_TOOLS.map((k) => [k, metaByKey[`draft-${k}`] || null]).filter(([, v]) => v));
      this.state.journalDrafts = metaByKey.journalDrafts?.drafts || {};
      this.state.sosPrefs = metaByKey.sosPrefs?.prefs || {};
      // The test clock only applies while the testing tools are on.
      this.state.clockOffset = this.testingTools ? Number(clock?.offsetMs) || 0 : 0;
      setClockOffset(this.state.clockOffset);
      this.state.lastBackup = metaByKey.lastBackup?.at || null;
      this.state.region = this._pickRegion();
      this.state.status = loaded.missing.length ? 'error' : 'ready';
    } catch (e) {
      console.error('[mental-strength] init failed:', e);
      this.state.status = 'error';
      this.state.error = String(e?.message || e);
      if (!this.raw) {
        this.raw = memoryAdapter();
        this.db = this.raw;
        this.state.storageKind = 'memory';
      }
      this.state.region = this.state.region || this._pickRegion();
    }
    this.emit();
  }

  /** Locked: only the content loads (for help and the lock screen); everything personal stays sealed. */
  async _initLocked(lock) {
    // Locking while the app is open keeps the content already loaded.
    if (!this.state.content?.ui) {
      const loaded = await loadContent({ baseUrl: this.opts.contentUrl, fetchImpl: this.opts.fetchImpl });
      this.state.content = loaded.content;
      this.state.missing = loaded.missing;
      this.t = createT(loaded.content.ui);
      this._days = flattenDays(loaded.content.phases?.filter(Boolean));
      this._patterns = compilePatterns(loaded.content.safety?.patterns);
    }
    this.db = lockedAdapter(this.raw);
    this._clearData();
    this.state.region = lock.region && isRegion(lock.region, this.helplines) ? lock.region : this._pickRegion();
    this.state.status = this.state.missing?.length ? 'error' : 'locked';
    this.emit();
  }

  get testingTools() {
    return this.opts.testingTools !== false;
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

  /** Which time through the 60 days this is: 1, then 2 after going again, and so on. */
  get round() {
    return this.state.profile?.round || 1;
  }

  /** Marks a day-linked record with the round it belongs to (the first round needs no mark). */
  _roundTag() {
    return this.round > 1 ? { round: this.round } : {};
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
    // The most recent check where the optional questions were answered.
    const w = [...this.state.assessments].reverse().find((a) => a.wellbeing)?.wellbeing;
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
    // The lock screen's helplines follow the chosen country.
    if (this.state.lock) {
      const lock = await this.raw.get('meta', 'lock');
      if (lock) await this.raw.put('meta', { ...lock, region });
    }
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

  /** Forgets everything personal held in memory (after locking or deleting). */
  _clearData() {
    Object.assign(this.state, {
      profile: null,
      draft: null,
      assessments: [],
      progress: {},
      pastProgress: {},
      checkIns: [],
      journal: [],
      safetyEvents: [],
      streakSeen: null,
      retest: null,
      decodes: [],
      asks: [],
      thoughtRecords: [],
      plans: [],
      sosSessions: [],
      toolDrafts: {},
      journalDrafts: {},
      sosPrefs: {},
      alert: null,
      clockOffset: 0,
    });
    setClockOffset(0);
  }

  /** Deletes every record on this device, to start again. */
  async deleteAll() {
    const wasLocked = this.state.status === 'locked';
    await this.db.destroy();
    this.raw = await openStorage({ adapter: this.opts.storage, idb: this.opts.idb });
    this.db = this.raw;
    this._key = null;
    this.state.storageKind = this.raw.kind;
    this._clearData();
    this.state.lock = null;
    this.state.display = { ...DISPLAY_DEFAULTS };
    this.state.lastBackup = null;
    if (wasLocked) this.state.status = this.state.missing.length ? 'error' : 'ready';
    this.state.region = this._pickRegion();
    this.emit();
  }

  // ---------- display ----------

  /** Theme, text size and motion: kept readable while locked, so the lock screen looks right. */
  async setDisplay(patch) {
    const prefs = cleanDisplay({ ...this.state.display, ...patch });
    this.state.display = prefs;
    this.emit();
    await this.db.put('meta', { key: 'display', prefs });
  }

  // ---------- reminders ----------

  /** How many days calendar reminders repeat for: the days left, plus a week. */
  reminderCount() {
    const done = this._days.filter((d) => isComplete(this.state.progress[d.id])).length;
    return reminderCount(this._days.length || 60, done);
  }

  // ---------- backups ----------

  /** Everything, unsealed, ready to save as a backup file. */
  async backupData() {
    const dump = {};
    for (const store of Object.keys(STORES)) dump[store] = await this.db.getAll(store);
    return makeBackup(dump, { appVersion: VERSION, exportedAt: nowIso() });
  }

  /** Remembers when a backup was saved, to show in Settings. */
  async noteBackup() {
    const at = nowIso();
    this.state.lastBackup = at;
    this.emit();
    await this.db.put('meta', { key: 'lastBackup', at });
  }

  /** What the person wrote, as Markdown, for reading. */
  readableCopy(locale) {
    return readableCopy(this, { locale, today: this.today() });
  }

  /** Reads a backup file's text: { error } or { data, exportedAt, summary }. */
  checkBackup(text) {
    return readBackup(text);
  }

  /**
   * Replaces everything on this device with a backup (from checkBackup). What belongs to the
   * device stays: the app lock (if on, the restored data is sealed with it), the display settings
   * unless the backup has its own, and the test clock.
   */
  async restoreBackup(backup) {
    if (!backup?.data) return false;
    const keep = (key) => PLAIN_META.has(key) || DEVICE_META.has(key);
    for (const store of Object.keys(STORES)) {
      if (store === 'meta') {
        for (const m of await this.db.getAll('meta')) if (!keep(m.key)) await this.db.delete('meta', m.key);
      } else {
        await this.db.clear(store);
      }
      for (const r of backup.data[store] || []) if (!(store === 'meta' && DEVICE_META.has(r.key))) await this.db.put(store, r);
    }
    // What's here now was backed up when that file was saved.
    if (backup.exportedAt) await this.db.put('meta', { key: 'lastBackup', at: backup.exportedAt });
    await this.init();
    return true;
  }

  // ---------- app lock ----------

  get lockAvailable() {
    return lockAvailable();
  }

  /** Turns the lock on: everything stored is sealed with a new key that the passphrase opens. */
  async enableLock(passphrase, { autoLockMinutes = 5 } = {}) {
    if (this.state.lock || !this.raw) return { error: 'on' };
    if (String(passphrase || '').length < MIN_PASSPHRASE) return { error: 'short' };
    const minutes = AUTO_LOCK_CHOICES.includes(Number(autoLockMinutes)) ? Number(autoLockMinutes) : 5;
    const opts = { autoLockMinutes: minutes, region: this.state.region, at: nowIso() };
    if (this.opts.lockIterations) opts.iterations = this.opts.lockIterations;
    const { record, key } = await createLock(passphrase, opts);
    // The lock record goes first, so a record sealed below can always be opened.
    await this.raw.put('meta', record);
    this._key = key;
    this.db = sealingAdapter(this.raw, key);
    await this._sealAll();
    this.state.lock = lockSummary(record);
    this.emit();
    return { ok: true };
  }

  /** Seals anything still stored readable (also finishes a sealing that was interrupted). */
  async _sealAll() {
    if (!this.db?.sealing) return;
    for (const store of Object.keys(STORES)) {
      for (const r of await this.raw.getAll(store)) {
        if (!isSealed(r) && !(store === 'meta' && PLAIN_META.has(r.key))) await this.db.put(store, r);
      }
    }
  }

  /** Opens the lock. Returns { ok } or { error: 'wrong' }. */
  async unlock(passphrase) {
    const lock = await this.raw?.get('meta', 'lock');
    if (!lock) return { ok: true };
    const key = await openLock(lock, passphrase);
    if (!key) return { error: 'wrong' };
    this._key = key;
    await this.init();
    this._sealAll().catch((e) => console.warn('[mental-strength] sealing:', e?.message || e));
    return { ok: true };
  }

  /** Locks now: the key is let go and everything personal leaves memory. */
  async lock() {
    if (!this.state.lock || !this._key) return;
    await this.db.flush?.();
    this._key = null;
    const lock = await this.raw.get('meta', 'lock');
    if (lock) await this._initLocked(lock);
  }

  /** Turns the lock off (needs the passphrase): everything is stored readable again. */
  async disableLock(passphrase) {
    const lock = await this.raw.get('meta', 'lock');
    if (!lock) return { ok: true };
    const key = await openLock(lock, passphrase);
    if (!key) return { error: 'wrong' };
    await this.db.flush?.();
    for (const store of Object.keys(STORES)) {
      for (const r of await this.raw.getAll(store)) if (isSealed(r)) await this.raw.put(store, await unsealRecord(key, r));
    }
    await this.raw.delete('meta', 'lock');
    this._key = null;
    this.db = this.raw;
    this.state.lock = null;
    this.emit();
    return { ok: true };
  }

  /** A new passphrase for the same lock. Returns { ok } or { error: 'wrong' | 'short' }. */
  async changePassphrase(current, next) {
    if (String(next || '').length < MIN_PASSPHRASE) return { error: 'short' };
    const lock = await this.raw.get('meta', 'lock');
    if (!lock) return { error: 'off' };
    const updated = await changeLock(lock, current, next);
    if (!updated) return { error: 'wrong' };
    await this.raw.put('meta', updated);
    return { ok: true };
  }

  async setAutoLock(minutes) {
    const m = Number(minutes);
    if (!AUTO_LOCK_CHOICES.includes(m)) return;
    const lock = await this.raw.get('meta', 'lock');
    if (!lock) return;
    await this.raw.put('meta', { ...lock, autoLockMinutes: m });
    this.state.lock = lockSummary({ ...lock, autoLockMinutes: m });
    this.emit();
  }

  // ---------- the daily journey ----------

  /** The 60 days in order, each with its phase number. */
  get days() {
    return this._days;
  }

  dayByNumber(n) {
    return this._days[Number(n) - 1] || null;
  }

  phase(n) {
    return this.state.content.phases?.[Number(n) - 1] || null;
  }

  today() {
    return localDate();
  }

  journey() {
    return journeyState({ days: this._days, progress: this.state.progress, today: this.today() });
  }

  progressFor(day) {
    return (day && this.state.progress[day.id]) || null;
  }

  checkInFor(day) {
    const id = this.progressFor(day)?.checkInId;
    return id ? this.state.checkIns.find((c) => c.id === id) || null : null;
  }

  reflectionsFor(day) {
    return this.state.journal
      .filter((e) => e.kind === 'reflection' && e.day === day.day && roundOf(e) === this.round)
      .sort((a, b) => (a.promptIndex ?? 0) - (b.promptIndex ?? 0));
  }

  streak() {
    const completed = Object.values(this.state.progress).filter(isComplete);
    const last = this._days[this._days.length - 1];
    const finishedOn = last ? this.state.progress[last.id]?.completedOn || null : null;
    return computeStreak({ completedOn: completed.map((r) => r.completedOn), today: this.today(), finishedOn });
  }

  /** Days missed or frozen since the person last heard about it, or null. */
  away() {
    return awaySummary(this.streak(), this.state.streakSeen);
  }

  async acknowledgeAway() {
    const through = addDays(this.today(), -1);
    this.state.streakSeen = through;
    await this.db.put('meta', { key: 'streakSeen', through });
    this.emit();
  }

  /** This round's Day-1 letter and, from Day 60, the reply. */
  letter() {
    return this.state.journal.find((e) => e.kind === 'letter' && !e.replyTo && roundOf(e) === this.round) || null;
  }

  letterReply() {
    const letter = this.letter();
    return (letter && this.state.journal.find((e) => e.kind === 'letter' && e.replyTo === letter.id)) || null;
  }

  /** A letter stays sealed until its round's Day 60. Letters from earlier rounds are open. */
  letterSealed(entry) {
    return entry?.kind === 'letter' && !entry.replyTo && roundOf(entry) === this.round && !this.letterOpen();
  }

  /** The letter opens once Day 60 is open. */
  letterOpen() {
    const j = this.journey();
    return j.status === 'finished' || (j.status === 'available' && j.currentDay === this._days.length);
  }

  /** Should the app gently suggest professional support? See safety.json. */
  support() {
    return supportCheck({
      checkIns: this.state.checkIns,
      events: this.state.safetyEvents,
      today: this.today(),
      rules: this.state.content.safety?.supportRules,
      screeningFlagged: this.latestFlagged(),
      struggling: this.struggling(),
    });
  }

  /** True for a while after the person taps "I've been struggling" (strugglingDays in safety.json). */
  struggling() {
    const on = this.state.profile?.strugglingOn;
    if (!on) return false;
    const days = this.state.content.safety?.supportRules?.strugglingDays ?? 14;
    return on <= this.today() && on >= addDays(this.today(), -(days - 1));
  }

  async markStruggling() {
    await this.saveProfile({ strugglingOn: this.today() });
  }

  async clearStruggling() {
    if (!this.state.profile?.strugglingOn) return;
    const { strugglingOn: _gone, ...rest } = this.state.profile;
    const profile = { ...rest, updatedAt: nowIso() };
    this.state.profile = profile;
    this.emit();
    await this.db.put('profile', profile);
  }

  async _putProgress(day, patch) {
    const prev = this.state.progress[day.id] || {
      dayId: progressKey(day.id, this.round),
      day: day.day,
      ...this._roundTag(),
      unlockedOn: this.today(),
    };
    const rec = { ...prev, ...patch, updatedAt: nowIso() };
    await this.db.put('dayProgress', rec);
    this.state.progress = { ...this.state.progress, [day.id]: rec };
    this.emit();
    return rec;
  }

  async markIntroSeen(day) {
    if (this.progressFor(day)?.introSeenAt) return;
    await this._putProgress(day, { introSeenAt: nowIso() });
  }

  async markLearned(day) {
    if (this.progressFor(day)?.learnedAt) return;
    await this._putProgress(day, { learnedAt: nowIso() });
  }

  async _putJournal(entry) {
    const now = nowIso();
    const rec = { ...entry, createdAt: entry.createdAt || now, updatedAt: now };
    await this.db.put('journal', rec);
    const rest = this.state.journal.filter((e) => e.id !== rec.id);
    this.state.journal = [...rest, rec];
    return rec;
  }

  /** Saves the day's reflection answers to the journal. Returns the safety level found, if any. */
  async saveReflection(day, answers) {
    const existing = this.reflectionsFor(day);
    const texts = [];
    for (const [i, prompt] of (day.reflect || []).entries()) {
      const body = cleanText(answers[i], MAX_JOURNAL);
      const prev = existing.find((e) => (e.promptIndex ?? 0) === i);
      if (body) {
        texts.push(body);
        await this._putJournal({ ...(prev || { id: newId('jr'), ...this._roundTag() }), kind: 'reflection', day: day.day, prompt, promptIndex: i, body });
      } else if (prev) {
        await this.db.delete('journal', prev.id);
        this.state.journal = this.state.journal.filter((e) => e.id !== prev.id);
      }
    }
    await this._putProgress(day, { reflectedAt: this.progressFor(day)?.reflectedAt || nowIso() });
    return this._check(texts, null, 'journal');
  }

  /** Remembers the level and plan chosen on the Act screen, before "I'll do it" is pressed. */
  async chooseAct(day, { level, ifThen } = {}) {
    const patch = {};
    if (LEVELS.includes(level)) patch.level = level;
    if (ifThen !== undefined) patch.ifThen = cleanText(ifThen, 300);
    if (Object.keys(patch).length) await this._putProgress(day, patch);
  }

  async commitAct(day, { level, ifThen } = {}) {
    const prev = this.progressFor(day);
    await this._putProgress(day, {
      level: LEVELS.includes(level) ? level : this.state.profile?.defaultLevel || 'medium',
      ifThen: cleanText(ifThen, 300),
      committedAt: prev?.committedAt || nowIso(),
    });
  }

  /**
   * Saves the evening check-in. The first save completes the day. Returns { first, level }:
   * level is the safety level found in the text or mood, if any.
   */
  async saveCheckIn(day, data = {}) {
    if (!DID_IT.includes(data.didIt)) throw new Error('Choose whether you did the challenge');
    const mood = Number(data.mood);
    const confidence = Number(data.confidence);
    const inRange = (n) => Number.isInteger(n) && n >= 1 && n <= 10;
    if (!inRange(mood) || !inRange(confidence)) throw new Error('Mood and confidence are 1 to 10');
    const prev = this.checkInFor(day);
    const now = nowIso();
    const record = {
      id: prev?.id || newId('ci'),
      date: prev?.date || this.today(),
      day: day.day,
      dayId: day.id,
      ...this._roundTag(),
      didIt: data.didIt,
      whatHappened: cleanText(data.whatHappened, MAX_NOTE),
      answer: cleanText(data.answer, MAX_NOTE),
      mood,
      confidence,
      feelings: [...new Set((data.feelings || []).map((f) => cleanText(f, 40)).filter(Boolean))].slice(0, 12),
      createdAt: prev?.createdAt || now,
      updatedAt: now,
    };
    const sleep = Number(data.sleepHours);
    if (data.sleepHours !== '' && data.sleepHours != null && Number.isFinite(sleep) && sleep >= 0 && sleep <= 24) {
      record.sleepHours = Math.round(sleep * 2) / 2;
    }
    if (data.moved === true || data.moved === false) record.moved = data.moved;
    await this.db.put('checkIns', record);
    this.state.checkIns = [...this.state.checkIns.filter((c) => c.id !== record.id), record];
    const first = !isComplete(this.progressFor(day));
    await this._putProgress(day, {
      checkInId: record.id,
      completedAt: this.progressFor(day)?.completedAt || now,
      completedOn: this.progressFor(day)?.completedOn || this.today(),
    });
    if (first) this.dispatchEvent(new CustomEvent('day-complete', { detail: { day: day.day, dayId: day.id } }));
    const level = await this._check([record.whatHappened, record.answer], mood, 'check-in');
    return { first, level };
  }

  /**
   * Runs the on-device crisis check. If something is found, records that the support message was
   * shown (never the text) and shows it. Returns the level, or null.
   */
  async _check(texts, mood, source) {
    const textLevel = checkTexts(texts, this._patterns);
    const level = higherLevel(textLevel, checkMood(mood));
    if (!level) return null;
    const event = { id: newId('sf'), at: nowIso(), source: textLevel ? source : 'mood', level };
    await this.db.put('safety', event);
    this.state.safetyEvents = [...this.state.safetyEvents, event];
    this.state.alert = { level, source: event.source, eventId: event.id };
    this.emit();
    return level;
  }

  /** Records what the person did with the support message: called, viewed-help, opened-sos or continued. */
  async noteAlertResponse(response) {
    const id = this.state.alert?.eventId;
    const event = this.state.safetyEvents.find((e) => e.id === id);
    if (!event || event.response === 'called') return;
    const updated = { ...event, response };
    await this.db.put('safety', updated);
    this.state.safetyEvents = this.state.safetyEvents.map((e) => (e.id === id ? updated : e));
  }

  /** Closes the support message, noting what the person chose (continued, or viewed-help). */
  async dismissAlert(response = 'continued') {
    await this.noteAlertResponse(response);
    this.state.alert = null;
    this.emit();
  }

  async saveLetter(text) {
    const body = cleanText(text, MAX_JOURNAL);
    if (!body) return null;
    const prev = this.letter();
    await this._putJournal({ ...(prev || { id: newId('jr'), ...this._roundTag() }), kind: 'letter', day: 1, opensOnDay: this._days.length || 60, body });
    this.emit();
    return this._check([body], null, 'journal');
  }

  async saveLetterReply(text) {
    const letter = this.letter();
    const body = cleanText(text, MAX_JOURNAL);
    if (!letter || !body) return null;
    const prev = this.letterReply();
    await this._putJournal({
      ...(prev || { id: newId('jr'), ...this._roundTag() }),
      kind: 'letter',
      day: this._days.length || 60,
      replyTo: letter.id,
      body,
    });
    this.emit();
    return this._check([body], null, 'journal');
  }

  /** Saves a journal entry you wrote (not a reflection). Returns { entry, level }. */
  async saveJournalEntry({ id, kind = 'free', body, prompt, day, draftKey } = {}) {
    const text = cleanText(body, MAX_JOURNAL);
    if (!text) return { entry: null, level: null };
    const prev = id ? this.state.journal.find((e) => e.id === id) : null;
    const entry = await this._putJournal({
      ...(prev || { id: newId('jr'), kind: ['free', 'expressive'].includes(kind) ? kind : 'free' }),
      ...(prompt ? { prompt: cleanText(prompt, 300) } : {}),
      ...(Number.isInteger(day) ? { day, ...(prev ? {} : this._roundTag()) } : {}),
      body: text,
    });
    if (draftKey) await this.clearJournalDraft(draftKey);
    this.emit();
    const level = await this._check([text], null, 'journal');
    return { entry, level };
  }

  async deleteJournalEntry(id) {
    await this.db.delete('journal', id);
    this.state.journal = this.state.journal.filter((e) => e.id !== id);
    this.emit();
  }

  async setDefaultLevel(level) {
    if (LEVELS.includes(level)) await this.saveProfile({ defaultLevel: level });
  }

  // ---------- retests (Days 30 and 60) ----------

  async startRetest(kind) {
    if (!['day30', 'day60', 'extra'].includes(kind)) throw new Error(`Unknown retest ${kind}`);
    if (this.state.retest?.kind === kind) return this.state.retest;
    return this._putRetest({ key: 'retest', kind, answers: {}, startedAt: nowIso() });
  }

  async _putRetest(draft) {
    const rec = { ...draft, updatedAt: nowIso() };
    await this.db.put('meta', rec);
    this.state.retest = rec;
    this.emit();
    return rec;
  }

  async setRetestAnswer(itemId, value) {
    if (!this.assessment.items.some((i) => i.id === itemId)) throw new Error(`Unknown item ${itemId}`);
    const r = this.state.retest;
    return this._putRetest({ ...r, answers: { ...r.answers, [itemId]: Number(value) } });
  }

  async chooseRetestWellbeing(choice) {
    const r = this.state.retest;
    if (choice === 'skip') return this._putRetest({ ...r, wellbeingChoice: 'skip', wellbeing: {} });
    return this._putRetest({ ...r, wellbeingChoice: 'answer', wellbeing: r.wellbeing || {} });
  }

  async setRetestWellbeingAnswer(itemId, value) {
    const r = this.state.retest;
    return this._putRetest({ ...r, wellbeingChoice: 'answer', wellbeing: { ...(r.wellbeing || {}), [itemId]: Number(value) } });
  }

  /** Saves the retest. A second Day 30 or Day 60 check in a round replaces the first; monthly checks add up. */
  async completeRetest() {
    const a = this.assessment;
    const r = this.state.retest;
    if (!r || !allAnswered(a, r)) throw new Error('The check is not finished');
    const { scores, overall } = scoreAssessment(a, r.answers);
    const prev = r.kind === 'extra' ? null : this.assessmentOfKind(r.kind);
    const record = {
      id: prev?.id || newId('as'),
      takenAt: nowIso(),
      date: this.today(),
      kind: r.kind,
      ...this._roundTag(),
      version: a.version,
      answers: { ...r.answers },
      scores,
      overall,
    };
    if (wellbeingComplete(a, r)) record.wellbeing = { ...scoreWellbeing(a, r.wellbeing).sums };
    await this.db.put('assessments', record);
    await this.db.delete('meta', 'retest');
    this.state.assessments = [...this.state.assessments.filter((x) => x.id !== record.id), record].sort(byTakenAt);
    this.state.retest = null;
    this.emit();
    return record;
  }

  /** The first check, or this round's latest check of a kind ('day30', 'day60' or the monthly 'extra'). */
  assessmentOfKind(kind) {
    const list = this.state.assessments.filter((x) => x.kind === kind && (kind === 'baseline' || roundOf(x) === this.round));
    return (kind === 'baseline' ? list[0] : list[list.length - 1]) || null;
  }

  /** What this round's checks are compared with: the first check, or the latest check before the round began. */
  startingPoint() {
    const id = this.round > 1 ? this.state.profile?.roundStartId : null;
    return (id && this.state.assessments.find((x) => x.id === id)) || this.assessmentOfKind('baseline');
  }

  /** This round's latest check after the start (Day 30, Day 60 or monthly), or null. */
  latestCheck() {
    const list = this.state.assessments.filter((x) => x.kind !== 'baseline' && roundOf(x) === this.round);
    return list[list.length - 1] || null;
  }

  /** Once the Day 60 check is done, a check is suggested every month or so. */
  monthlyCheckDue() {
    if (this.journey().status !== 'finished' || !this.assessmentOfKind('day60')) return false;
    const last = this.state.assessments[this.state.assessments.length - 1];
    const on = last?.date || String(last?.takenAt || '').slice(0, 10);
    return !!on && daysBetween(on, this.today()) >= MONTHLY_DAYS;
  }

  // ---------- going again ----------

  /** After Day 60, the journey can start again, one level harder. */
  canGoAgain() {
    return !!this.state.profile && this.journey().status === 'finished';
  }

  /**
   * Starts the next round: Day 1 opens today and challenges start one level harder. This round's
   * checks compare with the latest check so far. Nothing is deleted: earlier rounds stay in the
   * journal, the courage log and the charts.
   */
  async startNextRound() {
    if (!this.canGoAgain()) return false;
    const from = this.round;
    const last = this.state.assessments[this.state.assessments.length - 1];
    const profile = {
      ...this.state.profile,
      round: from + 1,
      roundStartedOn: this.today(),
      roundStartId: last?.id || null,
      defaultLevel: HARDER[this.state.profile.defaultLevel] || 'hard',
      updatedAt: nowIso(),
    };
    await this.db.put('profile', profile);
    this.state.profile = profile;
    this.state.pastProgress = { ...this.state.pastProgress, [from]: this.state.progress };
    this.state.progress = {};
    this.emit();
    return true;
  }

  // ---------- journal drafts (your text saves as you type) ----------

  journalDraft(key) {
    return (key && this.state.journalDrafts[key]) || null;
  }

  /** Keeps unsaved writing, so leaving the screen or closing the app doesn't lose it. */
  async saveJournalDraft(key, { body, prompt, kind } = {}) {
    if (!key) return;
    const text = String(body ?? '').slice(0, MAX_JOURNAL);
    const drafts = { ...this.state.journalDrafts };
    if (text.trim()) drafts[key] = { body: text, prompt: prompt || '', kind: kind || 'free', updatedAt: nowIso() };
    else delete drafts[key];
    await this._putJournalDrafts(drafts);
  }

  async clearJournalDraft(key) {
    if (!key || !this.state.journalDrafts[key]) return;
    const { [key]: _gone, ...rest } = this.state.journalDrafts;
    await this._putJournalDrafts(rest);
  }

  async _putJournalDrafts(drafts) {
    this.state.journalDrafts = drafts;
    if (Object.keys(drafts).length) await this.db.put('meta', { key: 'journalDrafts', drafts });
    else await this.db.delete('meta', 'journalDrafts');
    this.emit();
  }

  // ---------- drafts for the step-by-step tools (Criticism Decoder, Thought Record) ----------

  toolDraft(tool) {
    return this.state.toolDrafts[tool] || null;
  }

  /** Merges answers into the draft. `reached` is the furthest step opened so far. */
  async updateToolDraft(tool, { data = {}, reached } = {}) {
    if (!DRAFT_TOOLS.includes(tool)) throw new Error(`Unknown tool ${tool}`);
    const prev = this.state.toolDrafts[tool] || { key: `draft-${tool}`, tool, startedAt: nowIso(), data: {}, reached: 1 };
    const rec = {
      ...prev,
      data: { ...prev.data, ...data },
      reached: Math.max(prev.reached || 1, Number(reached) || 1),
      updatedAt: nowIso(),
    };
    // State first, so quick successive saves (a field's change, then Next) build on each other.
    this.state.toolDrafts = { ...this.state.toolDrafts, [tool]: rec };
    this.emit();
    await this.db.put('meta', rec);
    return rec;
  }

  async discardToolDraft(tool) {
    if (!this.state.toolDrafts[tool]) return;
    await this.db.delete('meta', `draft-${tool}`);
    const { [tool]: _gone, ...rest } = this.state.toolDrafts;
    this.state.toolDrafts = rest;
    this.emit();
  }

  /** Puts a record in a store and in the matching state list. */
  // State changes first and storage follows, so quick successive changes (ticking several days,
  // editing a ladder) each build on the one before. Storage applies writes in the order made.
  async _putRecord(store, listName, rec) {
    this.state[listName] = [...this.state[listName].filter((x) => x.id !== rec.id), rec];
    this.emit();
    await this.db.put(store, rec);
    return rec;
  }

  async _deleteRecord(store, listName, id) {
    this.state[listName] = this.state[listName].filter((x) => x.id !== id);
    this.emit();
    await this.db.delete(store, id);
  }

  // ---------- Criticism Decoder ----------

  /** Saves the decoder draft as an entry. Returns { record, level }. */
  async completeDecode() {
    const x = this.toolDraft('decoder')?.data || {};
    const feedback = cleanBlock(x.feedback, MAX_NOTE);
    if (!feedback) throw new Error('Write down the feedback first');
    const now = nowIso();
    const record = dropEmpty({
      id: newId('dc'),
      createdAt: now,
      updatedAt: now,
      date: this.today(),
      feedback,
      from: cleanLine(x.from, 60),
      stingBefore: score0to10(x.stingBefore),
      stingAfter: score0to10(x.stingAfter),
      truePart: cleanBlock(x.truePart, MAX_NOTE),
      useful: cleanBlock(x.useful, MAX_NOTE),
      theirs: cleanBlock(x.theirs, MAX_NOTE),
      mine: cleanBlock(x.mine, MAX_NOTE),
      action: cleanBlock(x.action, MAX_NOTE),
      ifThen: cleanLine(x.ifThen, 300),
    });
    await this._putRecord('decodes', 'decodes', record);
    await this.discardToolDraft('decoder');
    const { feedback: f, truePart, useful, theirs, mine, action, ifThen } = record;
    const level = await this._check([f, truePart, useful, theirs, mine, action, ifThen], null, 'decoder');
    return { record, level };
  }

  async deleteDecode(id) {
    await this._deleteRecord('decodes', 'decodes', id);
    await this._dropCourage([courageKey('decode', id)]);
  }

  // ---------- Thought Record ----------

  /** Saves the thought record draft as an entry. Returns { record, level }. */
  async completeThoughtRecord() {
    const x = this.toolDraft('thought')?.data || {};
    const situation = cleanBlock(x.situation, MAX_NOTE);
    const thought = cleanBlock(x.thought, MAX_NOTE);
    if (!situation || !thought) throw new Error('Describe the situation and the thought first');
    const trapIds = new Set((this.content.distortions?.traps || []).map((tr) => tr.id));
    const feelings = (Array.isArray(x.feelings) ? x.feelings : [])
      .map((f) => dropEmpty({ word: cleanLine(f?.word, 40), before: score0to100(f?.before), after: score0to100(f?.after) }))
      .filter((f) => f.word)
      .slice(0, 5);
    const now = nowIso();
    const record = dropEmpty({
      id: newId('tr'),
      createdAt: now,
      updatedAt: now,
      date: this.today(),
      situation,
      feelings,
      thought,
      beliefBefore: score0to100(x.beliefBefore),
      beliefAfter: score0to100(x.beliefAfter),
      trapIds: [...new Set((x.trapIds || []).filter((id) => trapIds.has(id)))],
      evidenceFor: cleanBlock(x.evidenceFor, MAX_NOTE),
      evidenceAgainst: cleanBlock(x.evidenceAgainst, MAX_NOTE),
      balancedThought: cleanBlock(x.balancedThought, MAX_NOTE),
      nextStep: cleanLine(x.nextStep, 300),
    });
    await this._putRecord('thoughtRecords', 'thoughtRecords', record);
    await this.discardToolDraft('thought');
    const r = record;
    const level = await this._check([r.situation, r.thought, r.evidenceFor, r.evidenceAgainst, r.balancedThought, r.nextStep], null, 'thought-record');
    return { record, level };
  }

  deleteThoughtRecord(id) {
    return this._deleteRecord('thoughtRecords', 'thoughtRecords', id);
  }

  // ---------- Rejection Challenge ----------

  /**
   * Logs a new ask, or updates one (for example once you know how it went). Returns { record, level },
   * or { errors } listing the fields that need an answer.
   */
  async saveAsk({ id, ask, area, boldness, fearBefore, outcome, feltAfter, learned } = {}) {
    const areas = (this.content.asks?.areas || []).map((a) => a.id);
    const text = cleanLine(ask, 300);
    const bold = Number(boldness);
    const fear = score0to10(fearBefore);
    const errors = [];
    if (!text) errors.push('ask');
    if (!(Number.isInteger(bold) && bold >= 1 && bold <= 5)) errors.push('boldness');
    if (fear == null) errors.push('fearBefore');
    if (!ASK_OUTCOMES.includes(outcome)) errors.push('outcome');
    if (errors.length) return { errors };
    const prev = id ? this.state.asks.find((a) => a.id === id) : null;
    const now = nowIso();
    const record = dropEmpty({
      id: prev?.id || newId('ak'),
      createdAt: prev?.createdAt || now,
      updatedAt: now,
      date: prev?.date || this.today(),
      ask: text,
      area: areas.includes(area) ? area : 'other',
      boldness: bold,
      fearBefore: fear,
      outcome,
      feltAfter: score0to10(feltAfter),
      learned: cleanBlock(learned, MAX_NOTE),
    });
    await this._putRecord('asks', 'asks', record);
    const level = await this._check([record.ask, record.learned], null, 'ask');
    return { record, level };
  }

  async deleteAsk(id) {
    await this._deleteRecord('asks', 'asks', id);
    await this._dropCourage([courageKey('ask', id)]);
  }

  // ---------- plan cards ----------

  planKind(kind) {
    return this.content.plans?.kinds?.[kind] || null;
  }

  planById(id) {
    return this.state.plans.find((p) => p.id === id) || null;
  }

  plansOfKind(kind) {
    return this.state.plans.filter((p) => p.kind === kind);
  }

  /** The card a day's challenge opens: the one card of a single kind, or the one made on that day. */
  planFor(kind, day) {
    const def = this.planKind(kind);
    if (!def) return null;
    const list = this.plansOfKind(kind);
    if (def.single) return list[0] || null;
    return list.find((p) => p.day === Number(day) && roundOf(p) === this.round) || null;
  }

  _planOpts() {
    return {
      patternIds: (this.content.sos?.breathe?.patterns || []).map((p) => p.id),
      valueIds: (this.content.values?.values || []).map((v) => v.id),
    };
  }

  /** Saves a plan card. Returns { plan, level }, or { error: 'empty' } if nothing is written. */
  async savePlan({ id, kind, day, data } = {}) {
    const def = this.planKind(kind);
    if (!def || kind === 'ladder') throw new Error(`Unknown plan kind ${kind}`);
    const clean = cleanPlanData(def, data, this._planOpts());
    if (!planHasContent(def, clean)) return { error: 'empty' };
    const prev = (id && this.planById(id)) || (def.single ? this.plansOfKind(kind)[0] : null);
    const now = nowIso();
    const plan = {
      id: prev?.id || newId('pl'),
      kind,
      ...(prev?.day
        ? { day: prev.day, ...(prev.round ? { round: prev.round } : {}) }
        : Number.isInteger(Number(day)) && Number(day) > 0
          ? { day: Number(day), ...this._roundTag() }
          : {}),
      createdAt: prev?.createdAt || now,
      createdOn: prev?.createdOn || this.today(),
      updatedAt: now,
      data: clean,
    };
    await this._putRecord('plans', 'plans', plan);
    const level = await this._check(planTexts(def, clean), null, 'plan');
    return { plan, level };
  }

  deletePlan(id) {
    return this._deleteRecord('plans', 'plans', id);
  }

  /** Ticks or unticks a day on a promise card's tracker. */
  async setPlanDay(id, field, date, kept) {
    const plan = this.planById(id);
    if (!plan || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    const days = new Set(plan.data[field] || []);
    if (kept) days.add(date);
    else days.delete(date);
    await this._putRecord('plans', 'plans', { ...plan, updatedAt: nowIso(), data: { ...plan.data, [field]: [...days].sort() } });
  }

  // ---------- Discomfort Ladder (kept as one record of kind 'ladder') ----------

  ladder() {
    return this.plansOfKind('ladder')[0] || null;
  }

  rung(id) {
    return this.ladder()?.data.rungs.find((r) => r.id === id) || null;
  }

  async _putLadder(rungs) {
    const prev = this.ladder();
    const now = nowIso();
    return this._putRecord('plans', 'plans', {
      id: prev?.id || newId('ld'),
      kind: 'ladder',
      createdAt: prev?.createdAt || now,
      updatedAt: now,
      data: { rungs },
    });
  }

  _withRung(id, fn) {
    const rungs = (this.ladder()?.data.rungs || []).map((r) => (r.id === id ? fn(r) : r));
    return this._putLadder(rungs);
  }

  /** Adds or edits a rung. Returns { rung, level }, or { errors }. */
  async saveRung({ id, text, expected } = {}) {
    const line = cleanLine(text, 200);
    const exp = score0to10(expected);
    const errors = [];
    if (!line) errors.push('text');
    if (exp == null) errors.push('expected');
    if (errors.length) return { errors };
    let rung;
    if (id && this.rung(id)) {
      await this._withRung(id, (r) => (rung = { ...r, text: line, expected: exp }));
    } else {
      rung = { id: newId('rg'), text: line, expected: exp, addedAt: nowIso(), climbs: [] };
      await this._putLadder([...(this.ladder()?.data.rungs || []), rung]);
    }
    const level = await this._check([line], null, 'ladder');
    return { rung, level };
  }

  async deleteRung(id) {
    const climbs = this.rung(id)?.climbs || [];
    await this._putLadder((this.ladder()?.data.rungs || []).filter((r) => r.id !== id));
    await this._dropCourage(climbs.map((cl) => courageKey('climb', cl.id)));
  }

  /** Before a climb: what you fear will happen. */
  async startClimb(id, { fear } = {}) {
    const text = cleanBlock(fear, MAX_NOTE);
    if (!text || !this.rung(id)) return { errors: ['fear'] };
    await this._withRung(id, (r) => ({ ...r, pending: { id: newId('cl'), startedAt: nowIso(), fear: text } }));
    const level = await this._check([text], null, 'ladder');
    return { level };
  }

  /** After a climb: what actually happened, and how uncomfortable it really was. */
  async finishClimb(id, { outcome, actual } = {}) {
    const r = this.rung(id);
    const text = cleanBlock(outcome, MAX_NOTE);
    const score = score0to10(actual);
    const errors = [];
    if (!text) errors.push('outcome');
    if (score == null) errors.push('actual');
    if (!r?.pending) errors.push('fear');
    if (errors.length) return { errors };
    const climb = { ...r.pending, outcome: text, actual: score, doneOn: this.today(), doneAt: nowIso() };
    await this._withRung(id, ({ pending: _p, ...rest }) => ({ ...rest, climbs: [...(rest.climbs || []), climb] }));
    const level = await this._check([text], null, 'ladder');
    return { climb, level };
  }

  async cancelClimb(id) {
    await this._withRung(id, ({ pending: _p, ...rest }) => rest);
  }

  // ---------- SOS ----------

  async setSosPrefs(patch) {
    const prefs = { ...this.state.sosPrefs, ...patch };
    this.state.sosPrefs = prefs;
    await this.db.put('meta', { key: 'sosPrefs', prefs });
    this.emit();
  }

  /** Notes that an SOS exercise was used: never what you wrote, only which tool and for how long. */
  async logSos({ tool, seconds, before, after } = {}) {
    if (!SOS_TOOLS.includes(tool)) throw new Error(`Unknown SOS tool ${tool}`);
    const rec = dropEmpty({
      id: newId('so'),
      at: nowIso(),
      date: this.today(),
      tool,
      seconds: Math.max(0, Math.round(Number(seconds) || 0)),
      before: score0to10(before),
      after: score0to10(after),
    });
    return this._putRecord('sos', 'sosSessions', rec);
  }

  async rateSosAfter(id, after) {
    const rec = this.state.sosSessions.find((x) => x.id === id);
    const score = score0to10(after);
    if (!rec || score == null) return;
    await this._putRecord('sos', 'sosSessions', { ...rec, after: score });
  }

  /** Checks words typed into an SOS exercise, which are never stored. */
  checkSosText(texts) {
    return this._check(texts, null, 'sos');
  }

  // ---------- progress ----------

  /** Challenges done in every round so far. */
  challengeTotals() {
    const rounds = [...Object.values(this.state.pastProgress), this.state.progress];
    const each = rounds.map((progress) => challengeTotals({ days: this._days, progress, checkIns: this.state.checkIns }));
    const sum = (f) => each.reduce((n, x) => n + f(x), 0);
    const levels = { easy: sum((x) => x.levels.easy), medium: sum((x) => x.levels.medium), hard: sum((x) => x.levels.hard) };
    return {
      levels,
      total: levels.easy + levels.medium + levels.hard,
      partly: sum((x) => x.partly),
      notToday: sum((x) => x.notToday),
      completed: sum((x) => x.completed),
    };
  }

  pillarPractice() {
    return pillarPractice({
      days: this._days,
      progress: this.state.progress,
      checkIns: this.state.checkIns,
      pillarOrder: this.assessment?.pillarOrder || [],
    });
  }

  /** Mood or confidence by day, for the trend charts. Null before the first check-in. */
  trend(key, range = 'month') {
    const win = trendWindow(this.state.checkIns, { today: this.today(), range });
    if (!win) return null;
    const points = trendSeries(this.state.checkIns, key, win);
    return { ...win, points, runs: averageRuns(points), latest: latestAverage(points) };
  }

  /** Every challenge done, ask made, criticism decoded and ladder rung climbed, newest first. */
  courageLog() {
    const now = courageEntries({
      days: this._days,
      progress: this.state.progress,
      round: this.round,
      checkIns: this.state.checkIns,
      asks: this.state.asks,
      decodes: this.state.decodes,
      ladder: this.ladder(),
    });
    const before = Object.entries(this.state.pastProgress).flatMap(([round, progress]) =>
      courageEntries({ days: this._days, progress, round: Number(round), checkIns: this.state.checkIns }),
    );
    if (!before.length) return now;
    return [...now, ...before].sort(
      (x, y) => String(y.date).localeCompare(String(x.date)) || String(y.at || '').localeCompare(String(x.at || '')),
    );
  }

  /**
   * Stars and notes on courage-log entries, by entry key, kept on a card that isn't listed with
   * the plans. Notes are kept apart from stars, so taking a star off never loses what you wrote.
   */
  _courage() {
    const data = this.plansOfKind('courage')[0]?.data || {};
    return { stars: data.stars || {}, notes: data.notes || {} };
  }

  /** Starred entries: key → { at }. */
  courageStars() {
    return this._courage().stars;
  }

  /** Notes on entries: key → { text, at }. */
  courageNotes() {
    return this._courage().notes;
  }

  async _putCourage({ stars, notes }) {
    const prev = this.plansOfKind('courage')[0];
    const now = nowIso();
    return this._putRecord('plans', 'plans', {
      id: prev?.id || newId('cg'),
      kind: 'courage',
      createdAt: prev?.createdAt || now,
      updatedAt: now,
      data: { stars, notes },
    });
  }

  async setCourageStar(key, on) {
    const { stars, notes } = this._courage();
    const next = { ...stars };
    if (on) next[key] = next[key] || { at: nowIso() };
    else delete next[key];
    await this._putCourage({ stars: next, notes });
  }

  /** What an entry says about who you're becoming. An empty note removes it. Returns { level }. */
  async saveCourageNote(key, note) {
    const { stars, notes } = this._courage();
    const text = cleanBlock(note, MAX_NOTE);
    const next = { ...notes };
    if (text) next[key] = { text, at: nowIso() };
    else delete next[key];
    await this._putCourage({ stars, notes: next });
    const level = text ? await this._check([text], null, 'courage') : null;
    return { level };
  }

  /** Removes stars and notes for entries whose record was deleted, so no writing is left behind. */
  async _dropCourage(keys) {
    const { stars, notes } = this._courage();
    if (!keys.some((k) => k in stars || k in notes)) return;
    const s = { ...stars };
    const n = { ...notes };
    for (const k of keys) {
      delete s[k];
      delete n[k];
    }
    await this._putCourage({ stars: s, notes: n });
  }

  // ---------- test switch ----------

  /**
   * For trying later days: marks every day before Day n as done, one a day with sample
   * check-ins, then moves the test clock so Day n opens today.
   */
  async fillDaysUntil(target) {
    if (!this.testingTools) return false;
    const n = Math.min(this._days.length, Math.floor(Number(target)));
    const first = this._days.findIndex((d) => !isComplete(this.state.progress[d.id])) + 1;
    if (!first || !(n > first)) return false;
    const doneDates = Object.values(this.state.progress)
      .filter(isComplete)
      .map((r) => r.completedOn)
      .sort();
    const last = doneDates[doneDates.length - 1];
    let date = last && addDays(last, 1) > this.today() ? addDays(last, 1) : this.today();
    const level = this.state.profile?.defaultLevel || 'medium';
    for (let k = first; k < n; k += 1) {
      const day = this._days[k - 1];
      const now = nowIso();
      // A gentle, slightly uneven rise, so later charts have something to show.
      const mood = Math.max(4, Math.min(9, Math.round(5 + k / 25 + Math.sin(k * 1.7))));
      const confidence = Math.max(4, Math.min(9, Math.round(5 + k / 20 + Math.cos(k * 1.3))));
      const ci = {
        id: newId('ci'),
        date,
        day: day.day,
        dayId: day.id,
        ...this._roundTag(),
        didIt: 'yes',
        mood,
        confidence,
        feelings: [],
        sample: true,
        createdAt: now,
        updatedAt: now,
      };
      await this.db.put('checkIns', ci);
      this.state.checkIns = [...this.state.checkIns, ci];
      const rec = {
        ...(this.state.progress[day.id] || { dayId: progressKey(day.id, this.round), day: day.day, ...this._roundTag() }),
        unlockedOn: this.state.progress[day.id]?.unlockedOn || date,
        learnedAt: now,
        reflectedAt: now,
        level: this.state.progress[day.id]?.level || level,
        committedAt: now,
        checkInId: ci.id,
        completedAt: now,
        completedOn: date,
        sample: true,
        updatedAt: now,
      };
      await this.db.put('dayProgress', rec);
      this.state.progress = { ...this.state.progress, [day.id]: rec };
      date = addDays(date, 1);
    }
    // Move the clock so the day after the last filled day is "today", and mark the past as seen.
    const ahead = Math.round((Date.parse(date) - Date.parse(this.today())) / DAY_MS);
    await this._setClock(this.state.clockOffset + ahead * DAY_MS);
    await this.acknowledgeAway();
    return true;
  }

  /** Moves the app's clock forward a day (or more), to try the journey without waiting. */
  async simulateNextDay(days = 1) {
    if (!this.testingTools) return;
    const n = Math.max(1, Math.floor(Number(days)) || 1);
    await this._setClock(this.state.clockOffset + n * DAY_MS);
  }

  async resetClock() {
    await this._setClock(0);
  }

  async _setClock(offsetMs) {
    this.state.clockOffset = offsetMs;
    setClockOffset(offsetMs);
    if (offsetMs) await this.db.put('meta', { key: 'devClock', offsetMs });
    else await this.db.delete('meta', 'devClock');
    this.emit();
  }
}
