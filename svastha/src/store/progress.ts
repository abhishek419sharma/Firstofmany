import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type LessonProgress, withAttempt } from '@/engine/unlock';
import { type Streak, emptyStreak, touchStreak } from '@/engine/badges';
import { todayISO } from '@/engine/dates';
import { jsonStorage, KEYS, wholesale } from './storage';

export type ExamAttempt = { at: string; questionIds: string[]; answers: string[]; score: number; passed: boolean };
export type Certificate = { issuedAt: string; name: string; serial: string };
/** Attempts kept, newest last. */
export const MAX_EXAM_ATTEMPTS = 20;

export type Progress = {
  lessons: Record<string, LessonProgress>;
  badges: Record<string, { earnedAt: string }>;
  streak: Streak;
  exam?: { attempts: ExamAttempt[] };
  certificate?: Certificate;
};

const empty = (): Progress => ({ lessons: {}, badges: {}, streak: emptyStreak });

type Actions = {
  /** The learner opened a lesson (also how "Open anyway" is remembered). */
  open: (id: string) => void;
  setFolio: (id: string, folio: number) => void;
  recordQuiz: (id: string, score: number, answers: string[]) => void;
  award: (badgeId: string) => void;
  touchDay: (tz?: string) => void;
  recordExam: (attempt: ExamAttempt) => void;
  setCertificate: (c: Certificate) => void;
  reset: () => void;
  replace: (p: Progress) => void;
};

export const useProgress = create<Progress & Actions>()(
  persist(
    (set, get) => ({
      ...empty(),
      open: (id) => {
        const cur = get().lessons[id];
        if (cur) return;
        set({ lessons: { ...get().lessons, [id]: { status: 'in-progress', attempts: [], mastered: false, lastFolio: 0 } } });
      },
      setFolio: (id, folio) => {
        const cur = get().lessons[id] ?? { status: 'in-progress' as const, attempts: [], mastered: false };
        if (cur.lastFolio === folio) return;
        set({ lessons: { ...get().lessons, [id]: { ...cur, lastFolio: folio } } });
      },
      recordQuiz: (id, score, answers) => {
        const now = new Date().toISOString();
        set({ lessons: { ...get().lessons, [id]: withAttempt(get().lessons[id], score, answers, now) } });
      },
      award: (badgeId) => {
        if (get().badges[badgeId]) return;
        set({ badges: { ...get().badges, [badgeId]: { earnedAt: new Date().toISOString() } } });
      },
      touchDay: (tz) => {
        const next = touchStreak(get().streak, todayISO(tz));
        if (next !== get().streak) set({ streak: next });
      },
      recordExam: (attempt) => set({ exam: { attempts: [...(get().exam?.attempts ?? []), attempt].slice(-MAX_EXAM_ATTEMPTS) } }),
      setCertificate: (c) => set({ certificate: c }),
      reset: () => set((s) => wholesale(s, empty())),
      replace: (p) => set((s) => wholesale(s, { ...empty(), ...p })),
    }),
    {
      name: KEYS.progress,
      version: 1,
      storage: jsonStorage,
      partialize: (s) => pickProgress(s),
      migrate: (state) => ({ ...empty(), ...(state as Partial<Progress>) }),
    },
  ),
);

export function pickProgress(s: Progress): Progress {
  const { lessons, badges, streak, exam, certificate } = s;
  return { lessons, badges, streak, exam, certificate };
}
