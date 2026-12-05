import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DietPref, Season, SeasonModel } from '@/content/schema';
import type { Goal } from '@/content/vocab';
import type { AssessmentResult } from '@/engine/scoring';
import { jsonStorage, KEYS, wholesale } from './storage';

export type Location = { cityId?: string; label: string; lat: number; lon: number; tz: string; source: 'city' | 'device' };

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
  const { onboarded, name, goals, diet, region, location, sunrise, wake, sleep, results, history, createdAt, updatedAt } = s;
  return { onboarded, name, goals, diet, region, location, sunrise, wake, sleep, results, history, createdAt, updatedAt };
}
