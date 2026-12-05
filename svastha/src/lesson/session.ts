/**
 * The quiz in progress, per lesson. Held in memory for the visit; the finished attempt is saved to progress.
 */
import { create } from 'zustand';
import type { Answer } from './quiz-logic';

export type QuizSession = { attempt: number; answers: Record<number, Answer>; correct: Record<number, boolean>; recorded: boolean };

type State = {
  sessions: Record<string, QuizSession>;
  ensure: (lessonId: string, attempt: number) => QuizSession;
  answer: (lessonId: string, q: number, a: Answer, correct: boolean) => void;
  markRecorded: (lessonId: string) => void;
  restart: (lessonId: string, attempt: number) => void;
};

const fresh = (attempt: number): QuizSession => ({ attempt, answers: {}, correct: {}, recorded: false });

export const useQuizSession = create<State>()((set, get) => ({
  sessions: {},
  ensure: (id, attempt) => {
    const cur = get().sessions[id];
    if (cur) return cur;
    const s = fresh(attempt);
    set({ sessions: { ...get().sessions, [id]: s } });
    return s;
  },
  answer: (id, q, a, correct) => {
    const cur = get().sessions[id] ?? fresh(0);
    if (cur.answers[q]) return;
    set({ sessions: { ...get().sessions, [id]: { ...cur, answers: { ...cur.answers, [q]: a }, correct: { ...cur.correct, [q]: correct } } } });
  },
  markRecorded: (id) => {
    const cur = get().sessions[id];
    if (cur) set({ sessions: { ...get().sessions, [id]: { ...cur, recorded: true } } });
  },
  restart: (id, attempt) => set({ sessions: { ...get().sessions, [id]: fresh(attempt) } }),
}));
