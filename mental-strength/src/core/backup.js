// Backups: a full copy of everything (to keep safe, or to move to a new phone) and a readable
// copy of what the person wrote. Both are made on the device and only ever saved where the person
// chooses: nothing is uploaded.
import { STORES } from './db.js';
import { formatDate } from './dates.js';
import { planTitle } from './tools.js';

export const BACKUP_FORMAT = 'mental-strength-backup';
export const BACKUP_VERSION = 1;

/** Records that stay with this device: the app lock (its passphrase doesn't travel) and the test clock. */
export const DEVICE_META = new Set(['lock', 'devClock']);

const validKey = (k) => (typeof k === 'string' && k !== '') || Number.isFinite(k);
const isRecord = (r) => r && typeof r === 'object' && !Array.isArray(r);

/**
 * The backup file's contents, from every store's records (already unsealed).
 * @param {Record<string, object[]>} dump
 */
export function makeBackup(dump, { appVersion, exportedAt }) {
  const data = {};
  for (const store of Object.keys(STORES)) {
    const records = dump[store] || [];
    data[store] = store === 'meta' ? records.filter((r) => !DEVICE_META.has(r.key)) : records;
  }
  return { format: BACKUP_FORMAT, version: BACKUP_VERSION, appVersion, exportedAt, data };
}

/**
 * Reads a backup file (text or parsed). Unknown stores and malformed records are left out.
 * @returns {{ error: 'notJson'|'notBackup'|'newer'|'sealed' } | { data: Record<string, object[]>, exportedAt: string|null,
 *   summary: { days: number, checkIns: number, journal: number, tools: number } }}
 */
export function readBackup(input) {
  let obj = input;
  if (typeof input === 'string') {
    try {
      obj = JSON.parse(input);
    } catch {
      return { error: 'notJson' };
    }
  }
  if (!isRecord(obj) || obj.format !== BACKUP_FORMAT || !isRecord(obj.data)) return { error: 'notBackup' };
  if (!Number.isInteger(obj.version) || obj.version < 1) return { error: 'notBackup' };
  if (obj.version > BACKUP_VERSION) return { error: 'newer' };
  const data = {};
  for (const [store, keyPath] of Object.entries(STORES)) {
    const list = Array.isArray(obj.data[store]) ? obj.data[store] : [];
    data[store] = list.filter((r) => isRecord(r) && validKey(r[keyPath]) && !(store === 'meta' && DEVICE_META.has(r.key)));
  }
  // A record still sealed by an app lock can't be read without that lock's passphrase.
  if (Object.values(data).some((list) => list.some((r) => r.sealed))) return { error: 'sealed' };
  const summary = {
    days: data.dayProgress.filter((r) => r.completedAt).length,
    checkIns: data.checkIns.length,
    journal: data.journal.length,
    tools: data.decodes.length + data.thoughtRecords.length + data.asks.length,
  };
  return { data, exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : null, summary };
}

/** "mental-strength-backup-2026-12-10.json" */
export function backupFileName(date, ext = 'json') {
  return `mental-strength-${ext === 'json' ? 'backup' : 'entries'}-${date}.${ext}`;
}

// ---------- the readable copy ----------

/** Keeps the person's text as written, but stops a line from turning into a heading or a quote. */
function block(text) {
  return String(text)
    .trim()
    .split('\n')
    .map((line) => line.replace(/^(\s*)([#>])/, '$1\\$2'))
    .join('\n');
}

const oneLine = (s) => String(s).replace(/\s+/g, ' ').trim();
const byCreated = (a, b) => String(a.createdAt || a.date).localeCompare(String(b.createdAt || b.date));

/**
 * Everything the person wrote, as Markdown, oldest first in each section. The Day 1 letter stays
 * sealed until its day (the backup file keeps it).
 * @param {import('../controller.js').Controller} c
 */
export function readableCopy(c, { locale, today } = {}) {
  const { t } = c;
  const s = c.state;
  const date = (v) => formatDate(v, locale);
  const dayLabel = (r) => (r.round > 1 ? t('journal.roundDayN', { round: r.round, n: r.day }) : t('journal.dayN', { n: r.day }));
  const out = [];
  const heading = (level, text) => out.push(`${'#'.repeat(level)} ${oneLine(text)}`, '');
  const para = (text) => text && out.push(block(text), '');
  const field = (label, value) => {
    if (value == null || value === '' || (Array.isArray(value) && !value.length)) return;
    out.push(`**${oneLine(label)}**`, '', block(Array.isArray(value) ? value.join('\n') : value), '');
  };
  const section = (title, items, render) => {
    if (!items.length) return;
    heading(2, title);
    items.forEach(render);
  };

  heading(1, t('backup.copyTitle'));
  para(t('backup.copyLead', { date: date(today) }));

  // Journal: reflections, free writing and letters.
  const lastDay = c.days.length || 60;
  const journal = [...s.journal].sort(byCreated);
  section(t('backup.sections.journal'), journal, (e) => {
    const sealed = c.letterSealed(e);
    const kind = t(`journal.kinds.${e.kind}`);
    const title = e.kind === 'letter' ? (e.replyTo ? t('journal.replyTitle') : t('journal.letterTitle', { n: lastDay })) : kind;
    heading(3, [date(e.createdAt), title, e.day && e.kind !== 'letter' ? dayLabel(e) : ''].filter(Boolean).join(' · '));
    if (sealed) return para(t('backup.letterSealed', { n: lastDay }));
    if (e.prompt) para(`*${oneLine(e.prompt)}*`);
    para(e.body);
  });

  // Check-ins, with the day's question where it was answered.
  const checkIns = [...s.checkIns].sort(byCreated);
  section(t('backup.sections.checkIns'), checkIns, (ci) => {
    const day = c.dayByNumber(ci.day);
    heading(
      3,
      ci.round > 1
        ? t('backup.checkInTitleRound', { date: date(ci.date), round: ci.round, n: ci.day ?? '' })
        : t('backup.checkInTitle', { date: date(ci.date), n: ci.day ?? '' }),
    );
    out.push(
      `- ${t('checkin.didItLabel')} ${t(`checkin.didIt.${ci.didIt}`)}`,
      `- ${t('backup.moodLine', { mood: ci.mood, confidence: ci.confidence })}`,
      ...(ci.feelings?.length ? [`- ${t('backup.feelingsLine', { list: ci.feelings.join(', ') })}`] : []),
      ...(ci.sleepHours != null ? [`- ${t('checkin.sleepLabel')}: ${ci.sleepHours}`] : []),
      ...(ci.moved != null ? [`- ${t('checkin.movedLabel')} ${t(ci.moved ? 'checkin.movedYes' : 'checkin.movedNo')}`] : []),
      '',
    );
    field(t('checkin.whatHappenedLabel'), ci.whatHappened);
    field(day?.checkinQuestion || t('backup.dayQuestion'), ci.answer);
  });

  // Thought Records.
  const pct = (n) => `${n}%`;
  const change = (before, after) => (after == null ? pct(before) : t('thought.change', { before: pct(before), after: pct(after) }));
  const traps = Object.fromEntries((c.content.distortions?.traps || []).map((d) => [d.id, d.name]));
  section(t('tools.items.thought.name'), [...s.thoughtRecords].sort(byCreated), (r) => {
    heading(3, date(r.createdAt));
    field(t('thought.situationLabel'), r.situation);
    field(t('thought.feelingsLabel'), (r.feelings || []).map((f) => `${f.word}: ${change(f.before, f.after)}`));
    field(t('thought.thoughtLabel'), r.thought);
    if (r.beliefBefore != null) para(t('thought.beliefSummary', { change: change(r.beliefBefore, r.beliefAfter) }));
    field(t('thought.trapsLabel'), (r.trapIds || []).map((id) => traps[id] || id).join(', '));
    field(t('thought.forLabel'), r.evidenceFor);
    field(t('thought.againstLabel'), r.evidenceAgainst);
    field(t('thought.balancedLabel'), r.balancedThought);
    field(t('thought.nextLabel'), r.nextStep);
  });

  // Criticism Decoder.
  const steps = t('decoder.steps');
  section(t('tools.items.decoder.name'), [...s.decodes].sort(byCreated), (d) => {
    heading(3, [date(d.createdAt), d.from].filter(Boolean).join(' · '));
    field(t('decoder.feedbackLabel'), d.feedback);
    if (d.stingBefore != null) para(t('backup.sting', { before: d.stingBefore, after: d.stingAfter ?? '–' }));
    field(steps?.[1]?.title, d.truePart);
    field(steps?.[2]?.title, d.useful);
    field(t('decoder.theirsLabel'), d.theirs);
    field(t('decoder.mineLabel'), d.mine);
    field(t('decoder.actionLabel'), d.action);
    field(t('decoder.ifThenLabel'), d.ifThen);
  });

  // Rejection Challenge.
  section(t('tools.items.rejections.name'), [...s.asks].sort(byCreated), (a) => {
    heading(3, `${date(a.createdAt)} · ${oneLine(a.ask)}`);
    out.push(
      `- ${t(`asks.outcomes.${a.outcome}`)}`,
      `- ${t('asks.fearLabel')} ${t('asks.outOf10', { n: a.fearBefore })}`,
      ...(a.feltAfter != null ? [`- ${t('asks.feltLabel')} ${t('asks.outOf10', { n: a.feltAfter })}`] : []),
      '',
    );
    field(t('asks.learnedLabel'), a.learned);
  });

  // Discomfort ladder.
  const rungs = c.ladder()?.data.rungs || [];
  section(t('tools.items.ladder.name'), rungs, (r) => {
    heading(3, `${oneLine(r.text)} · ${t('ladder.expected', { n: r.expected })}`);
    for (const cl of r.climbs || []) {
      out.push(`*${date(cl.doneOn)} · ${t('ladder.discomfort', { expected: r.expected, actual: cl.actual })}*`, '');
      field(t('ladder.feared'), cl.fear);
      field(t('ladder.happened'), cl.outcome);
    }
  });

  // Plan cards (the ladder and the courage log's stars are kept elsewhere).
  const plans = s.plans.filter((p) => p.kind !== 'ladder' && c.planKind(p.kind)).sort(byCreated);
  section(t('tools.items.plans.name'), plans, (p) => {
    const kind = c.planKind(p.kind);
    heading(3, [planTitle(kind, p), p.day ? dayLabel(p) : ''].filter(Boolean).join(' · '));
    for (const f of kind.fields || []) {
      if (f.id === kind.titleField && f.type === 'text') continue;
      const v = p.data?.[f.id];
      if (f.type === 'pairs') field(f.label, (v || []).map((x) => `${f.a || ''} ${x.a} → ${f.b || ''} ${x.b}`.replace(/\s+/g, ' ').trim()));
      else if (f.type === 'values') {
        const names = Object.fromEntries((c.content.values?.values || []).map((x) => [x.id, x.name]));
        field(f.label, (v || []).map((x) => [names[x.id] || x.id, x.why].filter(Boolean).join(': ')));
      } else if (f.type === 'tracker') field(f.label, (v || []).map((d) => date(d)).join(', '));
      else if (f.type === 'pattern') {
        // A breathing pattern, chosen on the SOS plan.
        const name = (c.content.sos?.breathe?.patterns || []).find((x) => x.id === v)?.name;
        field(f.label, name || '');
      } else field(f.label, v);
    }
  });

  // Courage log notes.
  const notes = c.courageNotes();
  const entries = c.courageLog().filter((e) => notes[e.key]);
  section(t('backup.sections.courage'), entries, (e) => {
    heading(3, `${date(e.date)} · ${oneLine(e.kind === 'challenge' ? e.title : e.text)}`);
    para(notes[e.key].text);
  });

  return `${out.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}
