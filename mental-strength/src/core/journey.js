// Where you are in the 60-day journey, worked out from your saved progress.
// Rules:
// - A day is complete once its evening check-in is saved, even if the answer was "Not today".
// - Day 1 is open from the start. Each later day opens on the calendar day after the day before
//   it was completed, so there's at most one new lesson a day.
// - Missing days never skips a lesson: you pick up where you left off.
import { addDays } from './dates.js';

export const DAYS_PER_PHASE = 10;
export const STEPS = ['learn', 'reflect', 'act', 'checkin'];
const STEP_FIELD = { learn: 'learnedAt', reflect: 'reflectedAt', act: 'committedAt', checkin: 'completedAt' };

/** The 60 days in order, each tagged with its phase number. */
export function flattenDays(phases) {
  return (phases || []).flatMap((p) => (p?.days || []).map((d) => ({ ...d, phase: p.phase })));
}

export const phaseOf = (dayNumber) => Math.ceil(dayNumber / DAYS_PER_PHASE);
export const dayInPhase = (dayNumber) => ((dayNumber - 1) % DAYS_PER_PHASE) + 1;
export const isFirstOfPhase = (dayNumber) => dayInPhase(dayNumber) === 1;
export const isLastOfPhase = (dayNumber) => dayInPhase(dayNumber) === DAYS_PER_PHASE;

export const isComplete = (record) => !!record?.completedAt;

/**
 * @param {{ days: object[], progress: Record<string, object>, today: string }} input
 *   progress maps a day id to its saved DayProgress record.
 * @returns {{ status: 'available'|'waiting'|'finished', current: object|null, currentDay: number|null,
 *   completedCount: number, total: number, nextOpensOn: string|null, lastCompleted: object|null }}
 *   available: the current day can be done today; waiting: today's day is done and the next one
 *   opens tomorrow; finished: every day is complete.
 */
export function journeyState({ days, progress, today }) {
  const total = days.length;
  let completedCount = 0;
  let lastCompleted = null;
  let current = null;
  for (const d of days) {
    const rec = progress[d.id];
    if (isComplete(rec)) {
      completedCount += 1;
      lastCompleted = { day: d, record: rec };
    } else if (!current) {
      current = d;
    }
  }
  if (!current) {
    return { status: 'finished', current: null, currentDay: null, completedCount, total, nextOpensOn: null, lastCompleted };
  }
  // The day before the current one decides when the current one opens.
  const before = days[days.indexOf(current) - 1];
  const doneOn = before ? progress[before.id]?.completedOn : null;
  const opensOn = doneOn ? addDays(doneOn, 1) : null;
  const waiting = opensOn != null && today < opensOn;
  return {
    status: waiting ? 'waiting' : 'available',
    current,
    currentDay: current.day,
    completedCount,
    total,
    nextOpensOn: waiting ? opensOn : null,
    lastCompleted,
  };
}

/** 'done' | 'current' | 'locked' for one day, for the journey map. */
export function dayStatus(day, state, progress) {
  if (isComplete(progress[day.id])) return 'done';
  if (state.status === 'available' && state.currentDay === day.day) return 'current';
  return 'locked';
}

/** Can this day be opened from the journey (not the Library)? */
export function canOpenDay(dayNumber, state, progress, days) {
  const d = days[dayNumber - 1];
  if (!d) return false;
  const status = dayStatus(d, state, progress);
  return status === 'done' || status === 'current';
}

/** Which steps of a day are done. */
export function stepsDone(record) {
  return Object.fromEntries(STEPS.map((s) => [s, !!record?.[STEP_FIELD[s]]]));
}

/** The first step not yet done, or null when the day is complete. */
export function nextStep(record) {
  if (isComplete(record)) return null;
  const done = stepsDone(record);
  return STEPS.find((s) => !done[s]) || 'checkin';
}

/** A summary of one phase from its days' progress and check-ins, for the phase-complete screen. */
export function phaseSummary(phaseNumber, { days, progress, checkIns }) {
  const inPhase = days.filter((d) => d.phase === phaseNumber);
  const done = inPhase.filter((d) => isComplete(progress[d.id]));
  const ins = done.map((d) => checkIns.find((c) => c.id === progress[d.id].checkInId)).filter(Boolean);
  const count = (v) => ins.filter((c) => c.didIt === v).length;
  const levels = { easy: 0, medium: 0, hard: 0 };
  for (const d of done) {
    const rec = progress[d.id];
    const ci = ins.find((c) => c.id === rec.checkInId);
    if (ci && ci.didIt !== 'no' && levels[rec.level] !== undefined) levels[rec.level] += 1;
  }
  return { days: inPhase.length, completed: done.length, yes: count('yes'), partly: count('partly'), no: count('no'), levels };
}
