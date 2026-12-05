/**
 * Interface strings. English now; a Hindi file can be added beside en.json later without code changes.
 * Plurals use i18next's `_one` / `_other` keys with a `count` value.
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
});

export default i18n;
