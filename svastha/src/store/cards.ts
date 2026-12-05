import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type CardState, type Grade, newCard, review } from '@/engine/srs';
import { jsonStorage, KEYS, wholesale } from './storage';

export type Cards = {
  states: Record<string, CardState>;
  newSeen: { day: string; count: number };
  reviewed: number;
};

const empty = (): Cards => ({ states: {}, newSeen: { day: '', count: 0 }, reviewed: 0 });

type Actions = {
  grade: (id: string, grade: Grade, today: string) => void;
  suspend: (id: string, suspended: boolean) => void;
  reset: () => void;
  replace: (c: Cards) => void;
};

export const useCards = create<Cards & Actions>()(
  persist(
    (set, get) => ({
      ...empty(),
      grade: (id, grade, today) => {
        const prev = get().states[id];
        const isNew = !prev;
        const next = review(prev ?? newCard(id, today), grade, today);
        const ns = get().newSeen;
        set({
          states: { ...get().states, [id]: next },
          newSeen: isNew ? { day: today, count: ns.day === today ? ns.count + 1 : 1 } : ns,
          reviewed: get().reviewed + 1,
        });
      },
      suspend: (id, suspended) => {
        const cur = get().states[id];
        if (!cur) return;
        set({ states: { ...get().states, [id]: { ...cur, suspended } } });
      },
      reset: () => set((s) => wholesale(s, empty())),
      replace: (c) => set((s) => wholesale(s, { ...empty(), ...c })),
    }),
    {
      name: KEYS.cards,
      version: 1,
      storage: jsonStorage,
      partialize: ({ states, newSeen, reviewed }) => ({ states, newSeen, reviewed }),
      migrate: (state) => ({ ...empty(), ...(state as Partial<Cards>) }),
    },
  ),
);

export const pickCards = ({ states, newSeen, reviewed }: Cards): Cards => ({ states, newSeen, reviewed });
