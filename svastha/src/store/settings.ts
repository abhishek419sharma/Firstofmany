import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jsonStorage, KEYS, wholesale } from './storage';

export type Settings = {
  theme: 'system' | 'light' | 'dark';
  motion: 'system' | 'reduce';
  textSize: 'default' | 'large' | 'larger';
  /** Interface and course language. Hindi text loads on demand (src/i18n/hindi.ts). */
  locale: 'en' | 'hi';
  speech: boolean;
  skipAhead: boolean;
  clockMode: 'simple' | 'classical';
};

export const defaultSettings: Settings = { theme: 'system', motion: 'system', textSize: 'default', locale: 'en', speech: true, skipAhead: false, clockMode: 'simple' };

type Actions = { set: (patch: Partial<Settings>) => void; reset: () => void; replace: (s: Settings) => void };

export const useSettings = create<Settings & Actions>()(
  persist(
    (set) => ({
      ...defaultSettings,
      set: (patch) => set(patch),
      reset: () => set((cur) => wholesale(cur, { ...defaultSettings })),
      replace: (s) => set((cur) => wholesale(cur, { ...defaultSettings, ...s })),
    }),
    {
      name: KEYS.settings,
      version: 1,
      storage: jsonStorage,
      partialize: ({ theme, motion, textSize, locale, speech, skipAhead, clockMode }) => ({ theme, motion, textSize, locale, speech, skipAhead, clockMode }),
      migrate: (state) => ({ ...defaultSettings, ...(state as Partial<Settings>) }),
    },
  ),
);

export const pickSettings = (s: Settings): Settings => ({ theme: s.theme, motion: s.motion, textSize: s.textSize, locale: s.locale, speech: s.speech, skipAhead: s.skipAhead, clockMode: s.clockMode });
