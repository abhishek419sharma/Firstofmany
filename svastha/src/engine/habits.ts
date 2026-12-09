/**
 * The habit tracker (Lesson 19.3): streaks, weekly counts and a gentle nudge for each habit, from the habit log
 * (an ISO day mapped to the ids ticked that day). Days are dates in the learner's time zone. A habit counts only on
 * the weekdays it is set for (every day unless the learner chose otherwise; 0 is Sunday).
 */
import { addDays, dayNumber, daysBetween, ymdFromISO } from './dates';

export type HabitLog = Readonly<Record<string, readonly string[]>>;
export const EVERY_DAY: readonly number[] = [0, 1, 2, 3, 4, 5, 6];

/** 0 for Sunday to 6 for Saturday. 1 January 1970 (day 0) was a Thursday. */
export const weekday = (iso: string) => (((dayNumber(ymdFromISO(iso)) + 4) % 7) + 7) % 7;
export const isTicked = (log: HabitLog, id: string, day: string) => (log[day] ?? []).includes(id);
const due = (days: readonly number[], day: string) => days.includes(weekday(day));

/** The days a habit was ticked, oldest first. */
export function tickedDays(log: HabitLog, id: string): string[] {
  return Object.keys(log).filter((d) => isTicked(log, id, d)).sort();
}

/**
 * Days in a row up to today. Today counts once it is ticked, and an unticked today does not break the streak:
 * the day is not over. Days the habit is not set for are skipped.
 */
export function currentStreak(log: HabitLog, id: string, today: string, days: readonly number[] = EVERY_DAY): number {
  if (!days.length) return 0;
  let d = isTicked(log, id, today) ? today : addDays(today, -1);
  let n = 0;
  for (let guard = 0; guard < 4000; guard++) {
    if (!due(days, d)) {
      d = addDays(d, -1);
      continue;
    }
    if (!isTicked(log, id, d)) break;
    n++;
    d = addDays(d, -1);
  }
  return n;
}

/** The longest run of ticked days in a row, skipping days the habit is not set for. */
export function bestStreak(log: HabitLog, id: string, days: readonly number[] = EVERY_DAY): number {
  const ticks = tickedDays(log, id).filter((d) => due(days, d));
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of ticks) {
    let next = prev ? addDays(prev, 1) : null;
    while (next && next < d && !due(days, next)) next = addDays(next, 1);
    run = prev && next === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

/** How many of these days were ticked. */
export const ticksIn = (log: HabitLog, id: string, week: readonly string[]) => week.filter((d) => isTicked(log, id, d)).length;

export type Nudge = 'start' | 'today' | 'keepGoing' | 'streak' | 'settling' | 'missedOne' | 'missedMore';

/** Days a habit is settling in for: three weeks old, ticked on at least three days in four of the last four weeks. */
const SETTLING_AGE = 21;
const SETTLING_SHARE = 0.75;
const STREAK = 3;

/**
 * One gentle note for a habit today. Ticked today: a long, steady record is "settling", three days or more in a row
 * a "streak", otherwise "today". Not ticked yet: never ticked is "start"; ticked on the last day it was due, a
 * streak or "keep going"; one due day missed, "missed one"; more, "missed more".
 */
export function habitNudge(log: HabitLog, id: string, today: string, createdDay: string, days: readonly number[] = EVERY_DAY): Nudge {
  const streak = currentStreak(log, id, today, days);
  if (isTicked(log, id, today)) {
    if (daysBetween(createdDay, today) >= SETTLING_AGE) {
      const window = Array.from({ length: 28 }, (_, i) => addDays(today, -i)).filter((d) => d >= createdDay && due(days, d));
      if (window.length && ticksIn(log, id, window) / window.length >= SETTLING_SHARE) return 'settling';
    }
    return streak >= STREAK ? 'streak' : 'today';
  }
  const before = tickedDays(log, id).filter((d) => d < today);
  if (!before.length) return 'start';
  if (streak > 0) return streak >= STREAK ? 'streak' : 'keepGoing';
  // Due days missed since the last tick, not counting today.
  let missed = 0;
  for (let d = addDays(today, -1); d > before[before.length - 1]!; d = addDays(d, -1)) if (due(days, d)) missed++;
  return missed <= 1 ? 'missedOne' : 'missedMore';
}
