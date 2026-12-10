// App state and actions, kept apart from the UI so the logic can be tested in Node.
// The component listens for 'change' and re-renders.
import { openStorage, memoryAdapter } from './core/db.js';
import { loadContent } from './core/content.js';
import { createT } from './core/i18n.js';
import { detectRegion, isRegion, regionInfo, FALLBACK_HELPLINES, isPhoneNumber } from './core/helplines.js';
import { scoreAssessment, scoreWellbeing } from './core/scoring.js';
import { allAnswered, wellbeingComplete } from './core/onboarding.js';
import { localDate, nowIso, currentTimeZone, isTimeString, addDays, setClockOffset } from './core/dates.js';
import { newId } from './core/ids.js';
import { VERSION, SCHEMA_VERSION } from './core/version.js';
import { flattenDays, journeyState, isComplete } from './core/journey.js';
import { computeStreak, awaySummary } from './core/streaks.js';
import { compilePatterns, checkTexts, checkMood, higherLevel, supportCheck } from './core/safety.js';

export const DEFAULT_RHYTHM = { morning: '08:00', evening: '21:00' };
export const LEVELS = ['easy', 'medium', 'hard'];
export const DID_IT = ['yes', 'partly', 'no'];
const MAX_TEXT = 500;
const MAX_NOTE = 2000;
const MAX_JOURNAL = 20000;
const DAY_MS = 86400000;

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
      progress: {}, // day id → DayProgress
      checkIns: [],
      journal: [],
      safetyEvents: [],
      streakSeen: null, // the last past date the person has been told about
      clockOffset: 0, // the test switch that simulates later days
      retest: null, // the Day 30 / Day 60 retest in progress
      alert: null, // { level, source, eventId } while the support message is showing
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
      if (!this.db) {
        this.db = await openStorage({ adapter: this.opts.storage, idb: this.opts.idb });
        this.state.storageKind = this.db.kind;
      }
      const [loaded, profile, draft, assessments, progress, checkIns, journal, events, streakSeen, clock, retest] =
        await Promise.all([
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
        ]);
      this.state.content = loaded.content;
      this.state.missing = loaded.missing;
      this.t = createT(loaded.content.ui);
      this._days = flattenDays(loaded.content.phases?.filter(Boolean));
      this._patterns = compilePatterns(loaded.content.safety?.patterns);
      this.state.profile = profile || null;
      this.state.draft = draft || null;
      this.state.assessments = (assessments || []).sort(byTakenAt);
      this.state.progress = Object.fromEntries((progress || []).map((r) => [r.dayId, r]));
      this.state.checkIns = checkIns || [];
      this.state.journal = journal || [];
      this.state.safetyEvents = events || [];
      this.state.streakSeen = streakSeen?.through || null;
      this.state.retest = retest || null;
      this.state.clockOffset = Number(clock?.offsetMs) || 0;
      setClockOffset(this.state.clockOffset);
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
    this.state.progress = {};
    this.state.checkIns = [];
    this.state.journal = [];
    this.state.safetyEvents = [];
    this.state.streakSeen = null;
    this.state.retest = null;
    this.state.alert = null;
    this.state.clockOffset = 0;
    setClockOffset(0);
    this.state.region = this._pickRegion();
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
      .filter((e) => e.kind === 'reflection' && e.day === day.day)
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

  /** The Day-1 letter and, from Day 60, the reply. */
  letter() {
    return this.state.journal.find((e) => e.kind === 'letter' && !e.replyTo) || null;
  }

  letterReply() {
    return this.state.journal.find((e) => e.kind === 'letter' && e.replyTo) || null;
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
    });
  }

  async _putProgress(day, patch) {
    const prev = this.state.progress[day.id] || { dayId: day.id, day: day.day, unlockedOn: this.today() };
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
        await this._putJournal({ ...(prev || { id: newId('jr') }), kind: 'reflection', day: day.day, prompt, promptIndex: i, body });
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
    await this._putJournal({ ...(prev || { id: newId('jr') }), kind: 'letter', day: 1, opensOnDay: this._days.length || 60, body });
    this.emit();
    return this._check([body], null, 'journal');
  }

  async saveLetterReply(text) {
    const letter = this.letter();
    const body = cleanText(text, MAX_JOURNAL);
    if (!letter || !body) return null;
    const prev = this.letterReply();
    await this._putJournal({ ...(prev || { id: newId('jr') }), kind: 'letter', day: this._days.length || 60, replyTo: letter.id, body });
    this.emit();
    return this._check([body], null, 'journal');
  }

  /** Saves a journal entry you wrote (not a reflection). Returns { entry, level }. */
  async saveJournalEntry({ id, kind = 'free', body, prompt, day } = {}) {
    const text = cleanText(body, MAX_JOURNAL);
    if (!text) return { entry: null, level: null };
    const prev = id ? this.state.journal.find((e) => e.id === id) : null;
    const entry = await this._putJournal({
      ...(prev || { id: newId('jr'), kind: ['free', 'expressive'].includes(kind) ? kind : 'free' }),
      ...(prompt ? { prompt: cleanText(prompt, 300) } : {}),
      ...(Number.isInteger(day) ? { day } : {}),
      body: text,
    });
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
    if (!['day30', 'day60'].includes(kind)) throw new Error(`Unknown retest ${kind}`);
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

  /** Saves the retest. A second retest of the same kind replaces the first. */
  async completeRetest() {
    const a = this.assessment;
    const r = this.state.retest;
    if (!r || !allAnswered(a, r)) throw new Error('The check is not finished');
    const { scores, overall } = scoreAssessment(a, r.answers);
    const prev = this.state.assessments.find((x) => x.kind === r.kind);
    const record = {
      id: prev?.id || newId('as'),
      takenAt: nowIso(),
      date: this.today(),
      kind: r.kind,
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

  assessmentOfKind(kind) {
    return this.state.assessments.find((x) => x.kind === kind) || null;
  }

  // ---------- test switch ----------

  /** Moves the app's clock forward a day, to try the journey without waiting. */
  async simulateNextDay() {
    await this._setClock(this.state.clockOffset + DAY_MS);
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
