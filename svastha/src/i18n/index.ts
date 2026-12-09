/**
 * Interface strings. English is bundled; Hindi (hi/ui.json) loads only when a reader switches to it, together
 * with the course text in Hindi (src/i18n/hindi.ts).
 * Plurals use i18next's `_one` / `_other` keys with a `count` value (Hindi has the same two forms).
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';

export const resources = { en: { translation: en } } as const;

void i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  initAsync: false,
  interpolation: { escapeValue: false }, // React already escapes text
  returnEmptyString: false, // a Hindi string not written yet shows in English
});

export default i18n;
