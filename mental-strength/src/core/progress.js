// Figures for the Progress tab and the courage log, worked out from what's saved.
// Pure functions, tested in Node.
import { addDays, daysBetween } from './dates.js';
import { isComplete } from './journey.js';

/** Check-in answers that count as having done the day's challenge. */
const DID_IT = new Set(['yes', 'partly']);
const LEVELS = ['easy', 'medium', 'hard'];
const round1 = (n) => Math.round(n * 10) / 10;
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

function checkInsById(checkIns) {
  return new Map(checkIns.map((c) => [c.id, c]));
}

/** Each completed day with its check-in, in journey order. */
function completedDays({ days, progress, checkIns }) {
  const byId = checkInsById(checkIns);
  return days
    .filter((d) => isComplete(progress[d.id]))
    .map((d) => {
      const record = progress[d.id];
      return { day: d, record, checkIn: byId.get(record.checkInId) || null };
    });
}

/**
 * Challenges done, fully or partly, by the level chosen.
 * @returns {{ levels: Record<'easy'|'medium'|'hard', number>, total: number, partly: number, notToday: number, completed: number }}
 */
export function challengeTotals({ days, progress, checkIns }) {
  const levels = { easy: 0, medium: 0, hard: 0 };
  let partly = 0;
  let notToday = 0;
  const done = completedDays({ days, progress, checkIns });
  for (const { record, checkIn } of done) {
    if (!checkIn) continue;
    if (checkIn.didIt === 'no') notToday += 1;
    if (!DID_IT.has(checkIn.didIt)) continue;
    if (checkIn.didIt === 'partly') partly += 1;
    if (LEVELS.includes(record.level)) levels[record.level] += 1;
  }
  return { levels, total: levels.easy + levels.medium + levels.hard, partly, notToday, completed: done.length };
}

/**
 * Practice per pillar: the days whose challenge you did (fully or partly), out of all the
 * journey's days that train that pillar. Review days train all four.
 * @returns {{ pillar: string, done: number, total: number }[]}
 */
export function pillarPractice({ days, progress, checkIns, pillarOrder }) {
  const did = new Set(
    completedDays({ days, progress, checkIns })
      .filter(({ checkIn }) => checkIn && DID_IT.has(checkIn.didIt))
      .map(({ day }) => day.id),
  );
  return pillarOrder.map((pillar) => {
    const ofPillar = days.filter((d) => (d.pillars || []).includes(pillar));
    return { pillar, done: ofPillar.filter((d) => did.has(d.id)).length, total: ofPillar.length };
  });
}

/** The dates the trend charts cover: the last 4 weeks, or everything since the first check-in. */
export function trendWindow(checkIns, { today, range = 'month' }) {
  const dates = checkIns.map((c) => c.date).filter(Boolean).sort();
  if (!dates.length) return null;
  const first = dates[0] < today ? dates[0] : today;
  const monthStart = addDays(today, -27);
  const from = range === 'all' || first > monthStart ? first : monthStart;
  return { from, to: today, spanDays: daysBetween(first, today) + 1 };
}

/**
 * One point per calendar day for a check-in measure ("mood" or "confidence"): the day's value
 * (the mean, if there were two check-ins), and on days with a value, the average of the values
 * in the 7 days up to and including it. Days without a check-in have neither.
 * @returns {{ date: string, value: number|null, avg: number|null }[]}
 */
export function trendSeries(checkIns, key, { from, to }) {
  const byDate = new Map();
  for (const c of checkIns) {
    const v = Number(c[key]);
    if (!c.date || c[key] == null || !Number.isFinite(v)) continue;
    if (!byDate.has(c.date)) byDate.set(c.date, []);
    byDate.get(c.date).push(v);
  }
  const daily = (d) => (byDate.has(d) ? mean(byDate.get(d)) : null);
  const points = [];
  for (let d = from; d <= to; d = addDays(d, 1)) {
    const value = daily(d);
    let avg = null;
    if (value != null) {
      const week = [];
      for (let k = 0; k < 7; k += 1) {
        const v = daily(addDays(d, -k));
        if (v != null) week.push(v);
      }
      avg = round1(mean(week));
    }
    points.push({ date: d, value: value == null ? null : round1(value), avg });
  }
  return points;
}

/**
 * The 7-day-average line as runs of points: a run breaks where check-ins are more than
 * 7 days apart, because the averages either side share no days.
 */
export function averageRuns(points) {
  const runs = [];
  let run = null;
  let lastDate = null;
  points.forEach((p, i) => {
    if (p.avg == null) return;
    if (!run || daysBetween(lastDate, p.date) > 7) {
      run = [];
      runs.push(run);
    }
    run.push({ ...p, index: i });
    lastDate = p.date;
  });
  return runs;
}

/** The latest 7-day average and the date it's for, or null. */
export function latestAverage(points) {
  for (let i = points.length - 1; i >= 0; i -= 1) if (points[i].avg != null) return points[i];
  return null;
}

// ---------- courage log ----------

/** Entry keys look like "ask.ak_123": the kind, a dot, then the id. */
export const courageKey = (kind, id) => `${kind}.${id}`;

/**
 * Everything hard you've done on purpose: challenges done (fully or partly), Rejection Challenge
 * asks, criticism worked through in the Decoder, and climbs on the discomfort ladder.
 * Newest first. `round` is which time through the 60 days `progress` belongs to.
 */
export function courageEntries({ days, progress, round = 1, checkIns, asks = [], decodes = [], ladder = null }) {
  const entries = [];
  for (const { day, record, checkIn } of completedDays({ days, progress, checkIns })) {
    if (!checkIn || !DID_IT.has(checkIn.didIt)) continue;
    entries.push({
      // Later rounds get their own keys, so a star from the first time through stays where it was.
      key: courageKey('day', round > 1 ? `${day.id}@${round}` : day.id),
      kind: 'challenge',
      round,
      date: record.completedOn,
      at: record.completedAt,
      day: day.day,
      title: day.act?.title || day.title,
      level: record.level,
      didIt: checkIn.didIt,
    });
  }
  for (const a of asks) {
    entries.push({
      key: courageKey('ask', a.id),
      kind: 'ask',
      id: a.id,
      date: a.date || String(a.createdAt).slice(0, 10),
      at: a.createdAt,
      text: a.ask,
      outcome: a.outcome,
      boldness: a.boldness,
    });
  }
  for (const d of decodes) {
    entries.push({
      key: courageKey('decode', d.id),
      kind: 'decode',
      id: d.id,
      date: d.date || String(d.createdAt).slice(0, 10),
      at: d.createdAt,
      text: d.feedback,
      stingBefore: d.stingBefore,
      stingAfter: d.stingAfter,
    });
  }
  for (const r of ladder?.data?.rungs || []) {
    for (const cl of r.climbs || []) {
      entries.push({
        key: courageKey('climb', cl.id),
        kind: 'climb',
        id: cl.id,
        rungId: r.id,
        date: cl.doneOn || String(cl.doneAt).slice(0, 10),
        at: cl.doneAt,
        text: r.text,
        expected: r.expected,
        actual: cl.actual,
      });
    }
  }
  return entries.sort((x, y) => String(y.date).localeCompare(String(x.date)) || String(y.at || '').localeCompare(String(x.at || '')));
}

/** How many entries of each kind, for the filter. */
export function courageCounts(entries) {
  const counts = { all: entries.length, challenge: 0, ask: 0, decode: 0, climb: 0 };
  for (const e of entries) counts[e.kind] += 1;
  return counts;
}
