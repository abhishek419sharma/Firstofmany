/**
 * Answers to the full assessment that are not finished yet, so a learner can stop half way and come back.
 * A draft is cleared when its result is saved. It is not part of a backup: only finished results are.
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jsonStorage, KEYS, wholesale } from './storage';

export type DraftSet = 'prakriti' | 'vikriti';
export type Drafts = Record<DraftSet, Record<string, string>>;

const empty = (): Drafts => ({ prakriti: {}, vikriti: {} });

type Actions = {
  answer: (set: DraftSet, question: string, option: string) => void;
  clear: (set: DraftSet) => void;
  reset: () => void;
};

export const useDraft = create<Drafts & Actions>()(
  persist(
    (set, get) => ({
      ...empty(),
      answer: (which, question, option) => set({ [which]: { ...get()[which], [question]: option } } as Partial<Drafts>),
      clear: (which) => set({ [which]: {} } as Partial<Drafts>),
      reset: () => set((s) => wholesale(s, empty())),
    }),
    {
      name: KEYS.draft,
      version: 1,
      storage: jsonStorage,
      partialize: ({ prakriti, vikriti }) => ({ prakriti, vikriti }),
      migrate: (state) => ({ ...empty(), ...(state as Partial<Drafts>) }),
    },
  ),
);
