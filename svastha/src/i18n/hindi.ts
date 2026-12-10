/**
 * Hindi. Two kinds of file, both in ./hi and both loaded only when a reader switches to Hindi:
 *   · ui.json: the interface strings, the same keys as en.json.
 *   · core.json, glossary.json, m01.json …: course text, as dictionaries from the English text to its Hindi.
 *     core holds what every page can show (the course outline, pages, safety notes, badges, the practice list,
 *     seasons); glossary the terms of the translated modules; sources the notes on the Sources page; foods the
 *     notes and dish names of the food database; one file per translated module its lessons, cheat sheet and the
 *     text of its diagrams and interactives.
 * Content files keep only English, so a text with no Hindi yet simply shows in English. A part of the course is
 * fetched the first time a page asks for it (needHindi), so a reader downloads only what they open.
 * docs/06-hindi-style.md has the style and word list; src/i18n/hindi.test.ts checks every file.
 */
import { create } from 'zustand';
import { setModuleCompanion } from '@/content/course';
import i18n from './index';

export type Lang = 'en' | 'hi';
type Dict = Record<string, string>;

const DICTS: Record<string, () => Promise<{ default: Dict }>> = {
  core: () => import('./hi/core.json'),
  glossary: () => import('./hi/glossary.json'),
  sources: () => import('./hi/sources.json'),
  m1: () => import('./hi/m01.json'),
  m2: () => import('./hi/m02.json'),
  m3: () => import('./hi/m03.json'),
  m4: () => import('./hi/m04.json'),
  m5: () => import('./hi/m05.json'),
  m6: () => import('./hi/m06.json'),
  m7: () => import('./hi/m07.json'),
  m8: () => import('./hi/m08.json'),
  m9: () => import('./hi/m09.json'),
  m10: () => import('./hi/m10.json'),
  m11: () => import('./hi/m11.json'),
  m12: () => import('./hi/m12.json'),
  m13: () => import('./hi/m13.json'),
  m14: () => import('./hi/m14.json'),
  m15: () => import('./hi/m15.json'),
  m16: () => import('./hi/m16.json'),
  m17: () => import('./hi/m17.json'),
  m18: () => import('./hi/m18.json'),
  m19: () => import('./hi/m19.json'),
  foods: () => import('./hi/foods.json'),
  herbs: () => import('./hi/herbs.json'),
};

/** Modules whose lessons, cheat sheet, diagrams and interactives are in Hindi. */
export const HINDI_MODULES: ReadonlySet<string> = new Set(Object.keys(DICTS).filter((id) => /^m\d+$/.test(id)));

const text = new Map<string, string>();
const loading = new Map<string, Promise<void>>();
/** Parts of the course a page has asked for: switching to Hindi loads these first. */
const wanted = new Set<string>(['core']);

/** Bumps each time Hindi text arrives, so components showing course text render again. */
export const useHindiText = create<{ version: number }>(() => ({ version: 0 }));

export const currentLang = (): Lang => (i18n.language === 'hi' ? 'hi' : 'en');
/** BCP 47 tag for dates, times and numbers: Indian English or Hindi. */
export const localeTag = (): string => (currentLang() === 'hi' ? 'hi-IN' : 'en-IN');

/**
 * A text the code ends with a full stop: the danda (।) after Hindi, a full stop after English, so a module that
 * is not translated yet keeps its English stop in Hindi.
 */
export const withStop = (s: string): string => s + (/[\u0900-\u097F]/.test(s) ? '।' : '.');

/** The Hindi for an English course text, once its file has loaded. */
export const hindiFor = (en: string): string | undefined => text.get(en);

/** An English course text in the current language (outside React; components use useL). */
export const tr = (en: string): string => (currentLang() === 'hi' ? (text.get(en) ?? en) : en);

function load(id: string): Promise<void> {
  const get = DICTS[id];
  if (!get) return Promise.resolve();
  let p = loading.get(id);
  if (!p) {
    p = get().then(
      (m) => {
        for (const [en, hi] of Object.entries(m.default)) if (hi) text.set(en, hi);
        useHindiText.setState((s) => ({ version: s.version + 1 }));
      },
      (e: unknown) => {
        loading.delete(id); // try again next time, for example once the reader is back online
        throw e;
      },
    );
    loading.set(id, p);
  }
  return p;
}

/**
 * Asks for the Hindi of one part of the course: 'core', 'glossary', 'foods', 'herbs' or a module id. Loads it now if Hindi is on,
 * otherwise when the reader switches. Never rejects: if the file cannot load, the text stays in English.
 */
export function needHindi(id: string): Promise<void> {
  wanted.add(id);
  return currentLang() === 'hi' ? load(id).catch(() => {}) : Promise.resolve();
}

// Every module that loads, by any route (a lesson, search, flashcards), brings its Hindi when Hindi is on.
setModuleCompanion(needHindi);

/** A lazy import that also brings the module's Hindi, for diagram and interactive chunks. */
export function withHindi<T>(moduleId: string, chunk: Promise<T>): Promise<T> {
  return Promise.all([chunk, needHindi(moduleId)]).then(([m]) => m);
}

let ui: Promise<void> | null = null;
function loadUi(): Promise<void> {
  ui ??= import('./hi/ui.json').then(
    (m) => void i18n.addResourceBundle('hi', 'translation', m.default, true, true),
    (e: unknown) => {
      ui = null;
      throw e;
    },
  );
  return ui;
}

/**
 * Switches the interface and course text. Hindi files load first (the interface, the core text and every part
 * already opened), so the page changes language in one step. Rejects, leaving English, if they cannot load.
 */
export async function setLanguage(lang: Lang): Promise<void> {
  if (lang === 'hi') await Promise.all([loadUi(), ...[...wanted].map(load)]);
  if (i18n.language !== lang) await i18n.changeLanguage(lang);
  document.documentElement.lang = lang;
}
