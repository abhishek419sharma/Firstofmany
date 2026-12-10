// Streaks and streak freezes, worked out from the dates days were completed.
// - The streak counts calendar days with a completed day in a row.
// - You start with 2 freezes, earn 1 more for every 7 completed days, and can bank up to 3.
// - A missed day uses a freeze automatically. Frozen days keep the streak alive but don't add to it.
// - With no freezes left the streak restarts at zero. Your place in the journey never resets.
// - Nothing counts as missed before your first completed day, after the journey is finished,
//   or today (there's still time).
import { addDays } from './dates.js';

export const STREAK_RULES = { startFreezes: 2, earnEvery: 7, maxFreezes: 3 };

/**
 * @param {{ completedOn: string[], today: string, finishedOn?: string|null, rules?: object }} input
 *   completedOn: the local date each completed day was finished (one per day of the journey).
 *   finishedOn: the date Day 60 was completed, if it has been.
 * @returns {{ current: number, best: number, freezes: number, earned: number, used: number,
 *   doneToday: boolean, history: { date: string, status: 'done'|'frozen'|'missed' }[] }}
 */
export function computeStreak({ completedOn, today, finishedOn = null, rules = STREAK_RULES }) {
  const done = new Set(completedOn.filter(Boolean));
  const dates = [...done].sort();
  const result = { current: 0, best: 0, freezes: rules.startFreezes, earned: 0, used: 0, doneToday: done.has(today), history: [] };
  if (!dates.length) return result;

  let streak = 0;
  let completed = 0;
  const complete = () => {
    streak += 1;
    completed += 1;
    if (completed % rules.earnEvery === 0 && result.freezes < rules.maxFreezes) {
      result.freezes += 1;
      result.earned += 1;
    }
  };
  // Past days only: today can't be missed yet.
  const end = finishedOn && finishedOn < today ? finishedOn : addDays(today, -1);
  for (let d = dates[0]; d <= end; d = addDays(d, 1)) {
    if (done.has(d)) {
      complete();
      result.history.push({ date: d, status: 'done' });
    } else if (streak > 0 && result.freezes > 0) {
      result.freezes -= 1;
      result.used += 1;
      result.history.push({ date: d, status: 'frozen' });
    } else {
      streak = 0;
      result.history.push({ date: d, status: 'missed' });
    }
    result.best = Math.max(result.best, streak);
  }
  if (done.has(today) && !(finishedOn && finishedOn < today)) {
    complete();
    result.best = Math.max(result.best, streak);
  }
  result.current = streak;
  return result;
}

/**
 * Days you were away that haven't been mentioned yet: past days after `seenThrough` that weren't
 * completed. Returns null when there's nothing to tell.
 */
export function awaySummary(streak, seenThrough) {
  const unseen = streak.history.filter((h) => (!seenThrough || h.date > seenThrough) && h.status !== 'done');
  if (!unseen.length) return null;
  const frozen = unseen.filter((h) => h.status === 'frozen').length;
  const missed = unseen.filter((h) => h.status === 'missed').length;
  return { days: unseen.length, frozen, missed, restarted: missed > 0, from: unseen[0].date, to: unseen[unseen.length - 1].date };
}
