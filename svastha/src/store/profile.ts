import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DietPref, Season, SeasonModel } from '@/content/schema';
import type { Goal } from '@/content/vocab';
import type { AssessmentResult } from '@/engine/scoring';
import { jsonStorage, KEYS, wholesale } from './storage';

export type Location = { cityId?: string; label: string; lat: number; lon: number; tz: string; source: 'city' | 'device' };
/** One weekly early-signals check-in (Lesson 7.2): the Monday that starts the week, and the signals ticked. */
export type Checkin = { week: string; signals: string[] };
/** How many weeks of check-ins are kept, newest first. */
export const MAX_CHECKINS = 26;
/**
 * The learner's own daily routine (Lesson 11.4): each chosen practice with its time ("HH:MM"), the practices they mean
 * to start with (three at most), and when it was saved.
 */
export type SavedRoutine = { items: { id: string; at: string }[]; focus: string[]; savedAt: string };
export type PlanSectionId = 'routine' | 'meals' | 'practices' | 'season' | 'habits';
export type SavedPlan = { cuisine: 'indian' | 'global'; seed: number; edits: Record<string, string>; hidden: PlanSectionId[]; intention: string; savedAt: string };
export const MAX_INTENTION = 140;

export type Profile = {
  onboarded: boolean;
  name?: string;
  goals: Goal[];
  diet: DietPref | null;
  region: { seasonModel: SeasonModel; hemisphere: 'north' | 'south'; custom?: Record<Season, { month: number; day: number }> };
  location?: Location;
  sunrise: { mode: 'calculated' | 'fixed'; fixed?: string };
  wake: string;
  sleep: string;
  results: { quick?: AssessmentResult; prakriti?: AssessmentResult; vikriti?: AssessmentResult };
  history: AssessmentResult[];
  checkins?: Checkin[];
  routine?: SavedRoutine;
  /** The learner's evening wind-down (Lesson 11.3): the steps they chose, in order. */
  windDown?: string[];
  /** The learner's kitchen pharmacy (Lesson 17.2): the ids of the spices and herbs they keep, in the course's order. */
  pharmacy?: string[];
  /** The personal plan (Lesson 19.2): kitchen, menu seed, dish swaps by day, meal and part, hidden sections and an intention. */
  plan?: SavedPlan;
  createdAt: string;
  updatedAt: string;
};

export const defaultProfile = (): Profile => {
  const now = new Date().toISOString();
  return {
    onboarded: false,
    goals: [],
    diet: null,
    region: { seasonModel: 'indian-six', hemisphere: 'north' },
    sunrise: { mode: 'calculated' },
    wake: '06:30',
    sleep: '22:30',
    results: {},
    history: [],
    createdAt: now,
    updatedAt: now,
  };
};

type Actions = {
  update: (patch: Partial<Profile>) => void;
  saveResult: (r: AssessmentResult) => void;
  clearResult: (set: AssessmentResult['set']) => void;
  saveCheckin: (c: Checkin) => void;
  clearCheckins: () => void;
  reset: () => void;
  replace: (p: Profile) => void;
};

export const useProfile = create<Profile & Actions>()(
  persist(
    (set, get) => ({
      ...defaultProfile(),
      update: (patch) => set({ ...patch, updatedAt: new Date().toISOString() }),
      saveResult: (r) => {
        const prev = get().results[r.set];
        set({
          results: { ...get().results, [r.set]: r },
          history: prev ? [prev, ...get().history].slice(0, 10) : get().history,
          updatedAt: new Date().toISOString(),
        });
      },
      clearResult: (which) => {
        const results = { ...get().results };
        delete results[which];
        set({ results, updatedAt: new Date().toISOString() });
      },
      saveCheckin: (c) => {
        const rest = (get().checkins ?? []).filter((x) => x.week !== c.week);
        const checkins = [c, ...rest].sort((a, b) => (a.week < b.week ? 1 : -1)).slice(0, MAX_CHECKINS);
        set({ checkins, updatedAt: new Date().toISOString() });
      },
      clearCheckins: () => set({ checkins: undefined, updatedAt: new Date().toISOString() }),
      reset: () => set((s) => wholesale(s, defaultProfile())),
      replace: (p) => set((s) => wholesale(s, { ...defaultProfile(), ...p })),
    }),
    {
      name: KEYS.profile,
      version: 1,
      storage: jsonStorage,
      partialize: (s) => pickProfile(s),
      migrate: (state) => ({ ...defaultProfile(), ...(state as Partial<Profile>) }),
    },
  ),
);

export function pickProfile(s: Profile): Profile {
  const { onboarded, name, goals, diet, region, location, sunrise, wake, sleep, results, history, checkins, routine, windDown, pharmacy, plan, createdAt, updatedAt } = s;
  return { onboarded, name, goals, diet, region, location, sunrise, wake, sleep, results, history, checkins, routine, windDown, pharmacy, plan, createdAt, updatedAt };
}
