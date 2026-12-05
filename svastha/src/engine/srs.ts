/**
 * Flashcards with SM-2 (docs/04-architecture.md § 7.10).
 * Again, Hard, Good and Easy map to qualities 1, 3, 4 and 5. Below 3: repetitions reset, the interval becomes
 * 1 day and a lapse is counted (ease unchanged, as in the original SM-2). Otherwise the interval goes 1 day,
 * 6 days, then the previous interval × ease, and ease changes by 0.1 − (5 − q)(0.08 + 0.02(5 − q)), never below 1.3.
 */
import { addDays } from './dates';

export type Grade = 'again' | 'hard' | 'good' | 'easy';
export const QUALITY: Record<Grade, number> = { again: 1, hard: 3, good: 4, easy: 5 };
export const NEW_PER_DAY = 20;
export const MIN_EASE = 1.3;

export type CardState = {
  id: string;
  ease: number;
  intervalDays: number;
  reps: number;
  lapses: number;
  due: string;
  last?: string;
  suspended?: boolean;
};

export const newCard = (id: string, today: string): CardState => ({ id, ease: 2.5, intervalDays: 0, reps: 0, lapses: 0, due: today });

export function review(card: CardState, grade: Grade, today: string): CardState {
  const q = QUALITY[grade];
  if (q < 3) return { ...card, reps: 0, intervalDays: 1, lapses: card.lapses + 1, due: addDays(today, 1), last: today };
  const interval = card.reps === 0 ? 1 : card.reps === 1 ? 6 : Math.max(1, Math.round(card.intervalDays * card.ease));
  const ease = Math.max(MIN_EASE, Math.round((card.ease + (0.1 - (5 - q) * (0.08 + 0.02 * (5 - q)))) * 1000) / 1000);
  return { ...card, reps: card.reps + 1, intervalDays: interval, ease, due: addDays(today, interval), last: today };
}

/** The next interval each button would give, for the button labels ("6 d"). */
export function preview(card: CardState, today: string): Record<Grade, number> {
  return {
    again: review(card, 'again', today).intervalDays,
    hard: review(card, 'hard', today).intervalDays,
    good: review(card, 'good', today).intervalDays,
    easy: review(card, 'easy', today).intervalDays,
  };
}

/**
 * Today's queue: cards that are due (oldest first), then new cards from the pool up to the daily limit.
 * `pool` is every card the learner has unlocked, in course order; `states` the ones already seen.
 */
export function buildQueue(pool: string[], states: Record<string, CardState>, today: string, newSeenToday: number): { due: string[]; fresh: string[] } {
  const due = Object.values(states)
    .filter((s) => !s.suspended && s.due <= today && pool.includes(s.id))
    .sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0))
    .map((s) => s.id);
  const room = Math.max(0, NEW_PER_DAY - newSeenToday);
  const fresh = pool.filter((id) => !states[id]).slice(0, room);
  return { due, fresh };
}
