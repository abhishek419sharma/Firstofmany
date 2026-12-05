/** Badges and streaks are pure functions of stored facts (docs/04-architecture.md § 7.11). */
import type { Badge } from '@/content/schema';
import { addDays } from './dates';

export type BadgeFacts = {
  completedLessons: Set<string>;
  masteredCount: number;
  moduleLessons: Record<string, string[]>; // module id → lesson ids
  assessments: { quick: boolean; full: boolean };
  cardsReviewed: number;
  bestStreak: number;
  examPassed: boolean;
};

export function isEarned(b: Badge, f: BadgeFacts): boolean {
  const r = b.rule;
  switch (r.kind) {
    case 'module-complete': {
      const ids = f.moduleLessons[r.module] ?? [];
      return ids.length > 0 && ids.every((id) => f.completedLessons.has(id));
    }
    case 'assessment-complete': return f.assessments[r.set];
    case 'flashcards-reviewed': return f.cardsReviewed >= r.count;
    case 'streak': return f.bestStreak >= r.days;
    case 'lessons-mastered': return f.masteredCount >= r.count;
    case 'exam-passed': return f.examPassed;
  }
}

/** Badges earned now that were not earned before. */
export function newlyEarned(all: Badge[], earned: Record<string, unknown>, f: BadgeFacts): Badge[] {
  return all.filter((b) => !earned[b.id] && isEarned(b, f));
}

export type Streak = { current: number; best: number; lastDay: string };
export const emptyStreak: Streak = { current: 0, best: 0, lastDay: '' };

/** A day counts when the learner completes a folio, reviews cards or ticks a habit. */
export function touchStreak(s: Streak, today: string): Streak {
  if (s.lastDay === today) return s;
  const current = s.lastDay && addDays(s.lastDay, 1) === today ? s.current + 1 : 1;
  return { current, best: Math.max(s.best, current), lastDay: today };
}

/** The streak as it stands today (a missed day shows 0 without rewriting the stored value). */
export function liveStreak(s: Streak, today: string): number {
  if (!s.lastDay) return 0;
  return s.lastDay === today || addDays(s.lastDay, 1) === today ? s.current : 0;
}
