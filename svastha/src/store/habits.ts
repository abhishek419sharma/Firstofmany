import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LText } from '@/content/schema';
import { jsonStorage, KEYS, wholesale } from './storage';

export type Habit = {
  id: string;
  label: LText | string;
  fromLesson?: string;
  days: number[]; // 0 = Sunday
  createdAt: string;
  archived?: boolean;
  /** The cue it is tied to (Lesson 19.3), in the learner's words: "brush my teeth" in "After I brush my teeth". */
  anchor?: string;
};
export type Habits = { list: Habit[]; log: Record<string, string[]> };

const empty = (): Habits => ({ list: [], log: {} });
export const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];
export const MAX_ANCHOR = 80;
export const MAX_HABIT_LABEL = 80;

type Actions = {
  add: (h: Omit<Habit, 'createdAt' | 'days'> & { days?: number[] }) => void;
  toggle: (day: string, id: string) => void;
  /** Ticks a habit for a day, leaving it ticked if it already is. */
  mark: (day: string, id: string) => void;
  archive: (id: string, archived: boolean) => void;
  setAnchor: (id: string, anchor: string) => void;
  remove: (id: string) => void;
  reset: () => void;
  replace: (h: Habits) => void;
};

export const useHabits = create<Habits & Actions>()(
  persist(
    (set, get) => ({
      ...empty(),
      add: (h) => {
        const existing = get().list.find((x) => x.id === h.id);
        if (existing) {
          if (existing.archived) set({ list: get().list.map((x) => (x.id === h.id ? { ...x, archived: false } : x)) });
          return;
        }
        set({ list: [...get().list, { ...h, days: h.days ?? EVERY_DAY, createdAt: new Date().toISOString() }] });
      },
      toggle: (day, id) => {
        const done = get().log[day] ?? [];
        const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
        set({ log: { ...get().log, [day]: next } });
      },
      mark: (day, id) => {
        const done = get().log[day] ?? [];
        if (!done.includes(id)) set({ log: { ...get().log, [day]: [...done, id] } });
      },
      archive: (id, archived) => set({ list: get().list.map((x) => (x.id === id ? { ...x, archived } : x)) }),
      setAnchor: (id, anchor) => {
        const a = anchor.trim().slice(0, MAX_ANCHOR);
        set({ list: get().list.map((x) => (x.id === id ? { ...x, anchor: a || undefined } : x)) });
      },
      remove: (id) => set({ list: get().list.filter((x) => x.id !== id) }),
      reset: () => set((s) => wholesale(s, empty())),
      replace: (h) => set((s) => wholesale(s, { ...empty(), ...h })),
    }),
    {
      name: KEYS.habits,
      version: 1,
      storage: jsonStorage,
      partialize: ({ list, log }) => ({ list, log }),
      migrate: (state) => ({ ...empty(), ...(state as Partial<Habits>) }),
    },
  ),
);

export const pickHabits = ({ list, log }: Habits): Habits => ({ list, log });
