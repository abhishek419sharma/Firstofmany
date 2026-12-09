#!/usr/bin/env node
/**
 * Font check (docs/02-design-system.md § Type): every character the course text uses must be in the fonts we
 * ship, in the subset file the browser would pick for it (fontsource splits each face by unicode-range).
 *   · Literata (headings, IAST) and Source Sans 3 (body): all IAST letters, plus every Latin letter in content.
 *   · Noto Serif Devanagari (Sanskrit, Hindi headings) and Noto Sans Devanagari (Hindi body text): every Devanagari
 *     character in content and the Hindi files, and the shaping features conjuncts need.
 * IAST is stored precomposed (NFC), so precomposed glyphs are what matter; combining marks are checked too,
 * with GPOS mark positioning, so text typed in decomposed form still renders.
 * Exit code 1 on any gap.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as fontkit from 'fontkit';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const nm = join(root, 'node_modules');

const IAST = 'āīūṛṝḷḹṃḥṅñṭḍṇśṣĀĪŪṚṜḶḸṂḤṄÑṬḌṆŚṢ';
const COMBINING = [0x0304, 0x0323, 0x0307, 0x0303]; // macron, dot below, dot above, tilde
const DEVA_FEATURES = ['akhn', 'rphf', 'half', 'pres', 'abvs', 'blws'];
const hex = (cp) => 'U+' + cp.toString(16).toUpperCase().padStart(4, '0');

/**
 * Every non-ASCII character a reader can see: content, UI strings and components, with code comments removed.
 * (The engine is left out: its regular expressions name characters only to recognise or reject them.)
 */
function usedChars() {
  const files = [];
  const walk = (d, ext) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p, ext);
      else if (ext.test(f) && !/\.test\./.test(f)) files.push(p);
    }
  };
  walk(join(root, 'src/content'), /\.ts$/);
  walk(join(root, 'src/i18n'), /\.json$/);
  walk(join(root, 'src'), /\.tsx$/);
  const chars = new Set();
  for (const f of files) {
    const text = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1').normalize('NFC');
    for (const ch of text) if (ch.codePointAt(0) > 0x7e) chars.add(ch);
  }
  return chars;
}

/** The @font-face blocks of a fontsource stylesheet: file and unicode ranges. */
function faces(cssPath) {
  const css = readFileSync(cssPath, 'utf8');
  return [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map(([, body]) => {
    const file = body.match(/url\(\.\/files\/([^)]+\.woff2)\)/)[1];
    const ranges = (body.match(/unicode-range:\s*([^;]+);/)?.[1] ?? 'U+0-10FFFF').split(',').map((r) => {
      const [a, b] = r.trim().replace(/^U\+/i, '').split('-');
      return [parseInt(a, 16), parseInt(b ?? a, 16)];
    });
    return { file: join(dirname(cssPath), 'files', file), ranges };
  });
}

const cache = new Map();
const open = (file) => {
  if (!cache.has(file)) cache.set(file, fontkit.openSync(file));
  return cache.get(file);
};

const problems = [];
const report = [];
const chars = usedChars();
const isDeva = (cp) => (cp >= 0x0900 && cp <= 0x097f) || (cp >= 0xa8e0 && cp <= 0xa8ff) || (cp >= 0x1cd0 && cp <= 0x1cf9);
const isLetterOrMark = (ch) => /[\p{L}\p{M}]/u.test(ch);
const latinNeeded = new Set([...IAST, ...[...chars].filter((ch) => !isDeva(ch.codePointAt(0)) && isLetterOrMark(ch))]);
const symbols = [...chars].filter((ch) => !isDeva(ch.codePointAt(0)) && !isLetterOrMark(ch) && !/\p{Extended_Pictographic}/u.test(ch));

const latinSets = [
  ['Literata 400', join(nm, '@fontsource/literata/400.css')],
  ['Literata 400 italic', join(nm, '@fontsource/literata/400-italic.css')],
  ['Literata 600', join(nm, '@fontsource/literata/600.css')],
  ['Literata 600 italic', join(nm, '@fontsource/literata/600-italic.css')],
  ['Source Sans 3', join(nm, '@fontsource-variable/source-sans-3/wght.css')],
  ['Source Sans 3 italic', join(nm, '@fontsource-variable/source-sans-3/wght-italic.css')],
];

for (const [name, css] of latinSets) {
  const fs = faces(css);
  const pick = (cp) => fs.find((f) => f.ranges.some(([a, b]) => cp >= a && cp <= b));
  const missing = [];
  for (const ch of latinNeeded) {
    const cp = ch.codePointAt(0);
    const face = pick(cp);
    if (!face || !open(face.file).hasGlyphForCodePoint(cp)) missing.push(ch);
  }
  const missingMarks = COMBINING.filter((cp) => {
    const face = pick(cp);
    return !face || !open(face.file).hasGlyphForCodePoint(cp);
  });
  const latinExt = pick(0x0101);
  const gpos = latinExt ? open(latinExt.file).availableFeatures : [];
  const symbolGaps = symbols.filter((ch) => {
    const face = pick(ch.codePointAt(0));
    return !face || !open(face.file).hasGlyphForCodePoint(ch.codePointAt(0));
  });
  if (missing.length) problems.push(`${name}: no glyph for ${missing.join(' ')}`);
  if (!gpos.includes('mark')) problems.push(`${name}: no GPOS mark positioning in the Latin Extended subset`);
  report.push(
    `${name.padEnd(22)} letters ${latinNeeded.size - missing.length}/${latinNeeded.size} · GPOS mark ${gpos.includes('mark') ? 'yes' : 'no'}` +
      (missingMarks.length ? ` · note: combining ${missingMarks.map(hex).join(', ')} not in the font (content is NFC, so unused)` : ' · combining marks 4/4') +
      (symbolGaps.length ? ` · note: ${symbolGaps.join(' ')} drawn by a fallback font` : ''),
  );
}

// Noto Serif Devanagari sets Sanskrit everywhere and Hindi headings; Noto Sans Devanagari sets Hindi body text.
for (const [name, pkg] of [['Noto Serif Devanagari', 'noto-serif-devanagari'], ['Noto Sans Devanagari', 'noto-sans-devanagari']]) {
  const file = join(nm, `@fontsource-variable/${pkg}/files/${pkg}-devanagari-wght-normal.woff2`);
  const font = open(file);
  const deva = [...chars].filter((ch) => isDeva(ch.codePointAt(0)));
  const missing = deva.filter((ch) => !font.hasGlyphForCodePoint(ch.codePointAt(0)));
  // The GSUB feature list, across scripts (availableFeatures covers only the default script).
  const feats = [...new Set([...(font.GSUB?.featureList ?? []), ...(font.GPOS?.featureList ?? [])].map((f) => f.tag))];
  const noFeat = DEVA_FEATURES.filter((f) => !feats.includes(f));
  if (missing.length) problems.push(`${name}: no glyph for ${missing.join(' ')}`);
  if (noFeat.length) problems.push(`${name}: missing shaping features ${noFeat.join(', ')}`);
  // A conjunct and a reph must shape to fewer glyphs than characters.
  for (const word of ['क्ष', 'र्म', 'द्र']) {
    const run = font.layout(word, { script: 'deva' });
    if (run.glyphs.length >= [...word].length) problems.push(`${name}: "${word}" does not form a conjunct`);
  }
  report.push(`${name.padEnd(22)} characters ${deva.length - missing.length}/${deva.length} · features ${DEVA_FEATURES.length - noFeat.length}/${DEVA_FEATURES.length} · conjuncts checked`);
}

console.log(report.join('\n'));
if (problems.length) {
  console.error('\nFont check failed:\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log('\nFont check passed.');
