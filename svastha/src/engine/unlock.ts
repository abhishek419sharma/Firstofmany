/**
 * Soft locks and mastery (docs/04-architecture.md § 7.11).
 * Finishing a lesson's quiz, with any score, unlocks the next lesson (the first lesson of a module needs the
 * previous module's last lesson). A lesson the learner has already opened stays open. "Skip ahead" unlocks all.
 * Mastered: best score of 4/5 or more. Lock state is always computed, never stored.
 */
export const MASTERY = 4;

export type LessonProgress = {
  status: 'available' | 'in-progress' | 'completed';
  lastFolio?: number;
  attempts: { at: string; score: number; answers: string[] }[];
  best?: number;
  mastered: boolean;
  completedAt?: string;
};

export type LessonState = 'locked' | 'available' | 'in-progress' | 'completed' | 'mastered';

export function lessonState(order: string[], id: string, lessons: Record<string, LessonProgress>, skipAhead: boolean): LessonState {
  const p = lessons[id];
  if (p?.status === 'completed') return p.mastered ? 'mastered' : 'completed';
  if (p?.status === 'in-progress') return 'in-progress';
  const i = order.indexOf(id);
  if (skipAhead || i <= 0 || p) return 'available';
  const prev = lessons[order[i - 1]!];
  return prev?.status === 'completed' ? 'available' : 'locked';
}

/** The lesson to continue with: the first not completed, in course order. */
export function nextLesson(order: string[], lessons: Record<string, LessonProgress>): string | null {
  return order.find((id) => lessons[id]?.status !== 'completed') ?? null;
}

/** Records a finished quiz attempt. */
export function withAttempt(p: LessonProgress | undefined, score: number, answers: string[], at: string): LessonProgress {
  const attempts = [...(p?.attempts ?? []), { at, score, answers }].slice(-20);
  const best = Math.max(score, p?.best ?? 0);
  return { ...(p ?? { status: 'available', attempts: [], mastered: false }), status: 'completed', attempts, best, mastered: best >= MASTERY, completedAt: p?.completedAt ?? at };
}
