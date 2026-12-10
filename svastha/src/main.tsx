import '@fontsource/literata/400.css';
import '@fontsource/literata/400-italic.css';
import '@fontsource/literata/600.css';
import '@fontsource/literata/600-italic.css';
import '@fontsource-variable/source-sans-3/wght.css';
import '@fontsource-variable/source-sans-3/wght-italic.css';
import devanagariFont from '@fontsource-variable/noto-serif-devanagari/files/noto-serif-devanagari-devanagari-wght-normal.woff2?url';
import devanagariSans from '@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2?url';
import './styles/index.css';
import './i18n';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { setupInstall } from './app/install';
import { prefetchLibrary } from './app/library';
import { setLanguage } from './i18n/hindi';
import { useSettings } from './store/settings';

// Devanagari only: the browser downloads a file only on pages that show Devanagari text in that face. The serif
// sets Sanskrit (and Hindi headings); the sans sets Hindi body text, so only Hindi readers download it.
const DEVANAGARI = 'U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF';
const fontFace = (family: string, url: string) =>
  `@font-face{font-family:"${family}";font-style:normal;font-weight:100 900;font-display:swap;src:url("${url}") format("woff2");unicode-range:${DEVANAGARI};}`;
const face = document.createElement('style');
face.textContent = fontFace('Svastha Devanagari', devanagariFont) + fontFace('Svastha Devanagari Sans', devanagariSans);
document.head.appendChild(face);

setupInstall();

const root = createRoot(document.getElementById('root')!);
// A reader who chose Hindi sees it from the first paint. If it cannot load (offline on a first visit), English.
const ready = useSettings.getState().locale === 'hi' ? setLanguage('hi').catch(() => {}) : Promise.resolve();
void ready.then(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  prefetchLibrary();
});
// The setting changed in another tab or by restoring a backup: follow it. (The switch changes the language first.)
useSettings.subscribe((s, prev) => {
  if (s.locale !== prev.locale) setLanguage(s.locale).catch(() => {});
});
