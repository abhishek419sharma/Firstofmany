/**
 * The Hindi files (src/i18n/hindi.ts, docs/06-hindi-style.md).
 *   · hi/ui.json has every key of en.json and no other, each with the same {{placeholders}}.
 *   · Each content dictionary covers its part of the course exactly: every English text there has its Hindi, and
 *     there is nothing else (no leftover after an English text changed).
 *   · A Hindi text keeps the English's markup: the same glossary links, references, links, {placeholders} and
 *     bold spans. Sanskrit is in Devanagari, never IAST; Hindi text is in Devanagari.
 * UPDATE_HI=1 npx vitest run src/i18n/hindi.test.ts adds the English texts that are missing (with an empty Hindi)
 * and drops leftovers, in course order, without touching a translation. The tests then fail until it is written.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as V1 from '@/content/visuals/m01';
import * as V2 from '@/content/visuals/m02';
import * as V3 from '@/content/visuals/m03';
import * as V4 from '@/content/visuals/m04';
import { ASSESSMENT_TEXT, PROFILE_TEXT, TYPE_PORTRAITS } from '@/content/visuals/m04';
import * as V5 from '@/content/visuals/m05';
import * as V6 from '@/content/visuals/m06';
import * as V7 from '@/content/visuals/m07';
import * as V8 from '@/content/visuals/m08';
import * as V9 from '@/content/visuals/m09';
import * as V10 from '@/content/visuals/m10';
import * as V11 from '@/content/visuals/m11';
import * as V12 from '@/content/visuals/m12';
import * as V13 from '@/content/visuals/m13';
import * as V14 from '@/content/visuals/m14';
import * as V15 from '@/content/visuals/m15';
import * as V16 from '@/content/visuals/m16';
import * as V17 from '@/content/visuals/m17';
import * as V18 from '@/content/visuals/m18';
import * as V19 from '@/content/visuals/m19';
import { ELEMENTS, GUNA_PAIRS } from '@/content/visuals/m02';
import * as FOODS from '@/content/foods';
import * as HERB_DATA from '@/content/herbs';
import { PRACTICE_TEXT, ROUTINE_SUMMARY, WIND_DOWN_CARDS } from '@/content/visuals/m11';
import * as QUICK from '@/content/assessment/quick';
import * as PRAKRITI from '@/content/assessment/prakriti';
import * as VIKRITI from '@/content/assessment/vikriti';
import * as PAGES from '@/content/pages';
import * as SAFETY from '@/content/safety';
import * as BADGES from '@/content/badges';
import * as PRACTICE from '@/content/practice';
import * as CLOCK from '@/content/time/clock';
import * as SEASONS from '@/content/time/seasons';
import { CITATION_WORDS } from '@/content/texts';
import { GLOSSARY } from '@/content/glossary';
import { REFERENCES } from '@/content/references';
import { LEVELS, loadModule, moduleOf } from '@/content/course';
import { lintRich, parseRich, type Token } from '@/engine/richtext';
import en from './en.json';
import { HINDI_MODULES } from './hindi';

type Dict = Record<string, string>;
const UPDATE = !!process.env.UPDATE_HI;
const file = (name: string) => new URL(`./hi/${name}.json`, import.meta.url);
const read = (name: string): Dict => JSON.parse(readFileSync(file(name), 'utf8'));
const write = (name: string, d: unknown) => writeFileSync(file(name), JSON.stringify(d, null, 2) + '\n');

/** Every English text in some content, in order: LText objects and names (unless they carry their own Hindi), and the plain strings named. */
function texts(roots: unknown[], plain: string[] = []): string[] {
  const out: string[] = [];
  const seen = new Set<unknown>();
  const walk = (v: unknown) => {
    if (!v || typeof v !== 'object' || seen.has(v)) return;
    seen.add(v);
    const o = v as Record<string, unknown>;
    // A food or dish name may also carry its Latin and Sanskrit names.
    if (typeof o.en === 'string' && Object.keys(o).every((k) => ['en', 'hi', 'lat', 'sa'].includes(k))) {
      if (!o.hi) out.push(o.en);
      return;
    }
    // A verse names its translator in plain text, shown under the translation.
    if (o.type === 'verse' && typeof o.translator === 'string') out.push(o.translator);
    Object.values(o).forEach(walk);
  };
  roots.forEach(walk);
  return [...new Set([...out, ...plain])];
}

const outline = LEVELS.flatMap((lv) => [
  lv.title,
  lv.meaning,
  ...lv.modules.flatMap((m) => [m.title, m.goal, m.cheatSheet, ...m.interactives, ...m.lessons.flatMap((o) => [o.title, o.summary])]),
]);

/** What the Me page shows from later modules, so that it reads in Hindi before they are translated: the saved routine and the assessment results. */
const ME_PAGE = [
  ROUTINE_SUMMARY,
  Object.values(PRACTICE_TEXT).map((p) => p.name),
  WIND_DOWN_CARDS.map((c) => c.text),
  [ASSESSMENT_TEXT.prakriti, ASSESSMENT_TEXT.vikriti, ASSESSMENT_TEXT.steady, ASSESSMENT_TEXT.closeCall, ASSESSMENT_TEXT.needsPrakriti],
  [ASSESSMENT_TEXT.vikritiAbove, ASSESSMENT_TEXT.vikritiNear, ASSESSMENT_TEXT.keyNature, ASSESSMENT_TEXT.keyNow],
  [PROFILE_TEXT.provisional, PROFILE_TEXT.noVikriti, PROFILE_TEXT.chart, PROFILE_TEXT.takenOn],
  Object.values(TYPE_PORTRAITS).map((p) => p.tagline),
];

/** What each dictionary must cover. A module's dictionary exists once the module is translated. */
const MODULE_SOURCES: Record<string, () => Promise<unknown[]>> = {
  m1: async () => [await loadModule('m1'), V1, QUICK],
  m2: async () => [await loadModule('m2'), V2],
  m3: async () => [await loadModule('m3'), V3],
  m4: async () => [await loadModule('m4'), V4, PRAKRITI, VIKRITI],
  m5: async () => [await loadModule('m5'), V5],
  m6: async () => [await loadModule('m6'), V6],
  m7: async () => [await loadModule('m7'), V7],
  // Module 8 names the elements and Module 9 the qualities, from Module 2.
  m8: async () => [await loadModule('m8'), V8, ELEMENTS.map((e) => e.name)],
  m9: async () => [await loadModule('m9'), V9, GUNA_PAIRS.flatMap((p) => [p.left.name, p.right.name])],
  m10: async () => [await loadModule('m10'), V10],
  m11: async () => [await loadModule('m11'), V11],
  m12: async () => [await loadModule('m12'), V12],
  m13: async () => [await loadModule('m13'), V13],
  m14: async () => [await loadModule('m14'), V14],
  m15: async () => [await loadModule('m15'), V15],
  m16: async () => [await loadModule('m16'), V16],
  // Module 17's herb cards name the qualities (Module 2), the tastes (Module 8) and each dosha effect and after-effect (Module 9).
  m17: async () => [await loadModule('m17'), V17, Object.values(V2.QUALITY_BY_ID).map((q) => q.name), Object.values(V8.TASTE_BY_ID).map((x) => x.name), V9.EXPLORER_TEXT.effect, V9.EXPLORER_TEXT.vipaka, V9.EXPLORER_TEXT.mine],
  // Module 18's rasayana wheel fills the ojas jar of Module 6.
  m18: async () => [await loadModule('m18'), V18, V6.OJAS_TEXT.levels],
  // Module 19's plan names the breathing practices, sequences and meditation styles of Module 16.
  m19: async () => [await loadModule('m19'), V19, Object.values(V16.BREATHS).map((b) => b.name), Object.values(V16.SEQUENCES).map((x) => x.title), Object.values(V16.MEDITATION_STYLES).map((m) => m.name)],
};
const SOURCES: Record<string, () => Promise<string[]>> = {
  // The six tastes' names show in many modules' activities (8, 9, 12, 17), so they are core.
  core: async () => texts([PAGES, SAFETY, BADGES, PRACTICE, CLOCK, SEASONS, ME_PAGE, V8.TASTE_CARDS.map((t) => t.name)], [...outline, ...CITATION_WORDS]),
  glossary: async () => texts(GLOSSARY.filter((t) => HINDI_MODULES.has(moduleOf(t.introducedIn) ?? ''))),
  sources: async () => texts(REFERENCES.map((r) => r.why)),
  foods: async () => texts([FOODS]),
  // A herb's English name shows as its everyday Hindi name (names.hi).
  herbs: async () => texts([HERB_DATA], HERB_DATA.HERBS.map((h) => h.names.en)),
  ...Object.fromEntries([...HINDI_MODULES].map((id) => [id, async () => texts(await MODULE_SOURCES[id]!())])),
};
const fileName = (id: string) => (/^m\d$/.test(id) ? `m0${id.slice(1)}` : /^m\d+$/.test(id) ? `m${id.slice(1)}` : id);

// ── Markup a translation must keep ───────────────────────────────────
const known = { terms: new Set(GLOSSARY.map((t) => t.id)), refs: new Set(REFERENCES.map((r) => r.id)) };
function marks(s: string) {
  const terms: string[] = [], cites: string[] = [], links: string[] = [];
  let bold = 0;
  const walk = (ts: Token[]) =>
    ts.forEach((t) => {
      if (t.t === 'term') terms.push(t.id);
      else if (t.t === 'cite') cites.push(t.id);
      else if (t.t === 'link') links.push(t.href);
      else if (t.t === 'b') bold++;
      if ('c' in t) walk(t.c);
    });
  walk(parseRich(s));
  const vars = [...s.matchAll(/\{\{?(\w+)\}?\}/g)].map((m) => m[0]);
  return { terms: [...new Set(terms)].sort(), cites: cites.sort(), links: [...new Set(links)].sort(), bold, vars: [...new Set(vars)].sort() };
}
const IAST = /[āīūṛṝḷḹṃḥṅñṭḍṇśṣĀĪŪṚṜḶḸṂḤṄÑṬḌṆŚṢ]/;
const DEVANAGARI = /[ऀ-ॿ]/;

/** Problems with one translation. */
function checkPair(en: string, hi: string): string[] {
  const errs: string[] = [];
  if (!hi.trim()) return ['not translated'];
  const a = marks(en), b = marks(hi);
  for (const k of ['terms', 'cites', 'links', 'vars'] as const) if (a[k].join() !== b[k].join()) errs.push(`${k}: ${a[k].join(' ')} → ${b[k].join(' ')}`);
  if (a.bold !== b.bold) errs.push(`bold spans: ${a.bold} → ${b.bold}`);
  if (/\{sa\|/.test(hi)) errs.push('IAST markup {sa|…}: write the Sanskrit in Devanagari');
  if (IAST.test(hi.replace(/\[\[[^\]]*\]\]|\[\^[^\]]*\]|\]\([^)]*\)/g, ''))) errs.push('IAST letters in the Hindi');
  if (/[A-Za-z]{2}/.test(en.replace(/\{\{?\w+\}?\}|\[\[[^\]]*\]\]|\[\^[^\]]*\]|\]\([^)]*\)/g, '')) && !DEVANAGARI.test(hi)) errs.push('no Devanagari');
  if (hi.normalize('NFC') !== hi) errs.push('not Unicode NFC');
  if (/ {2}|^\s|\s$/.test(hi)) errs.push('stray spaces');
  for (const e of lintRich(hi, known)) if (!/^Devanagari outside markup/.test(e)) errs.push(e);
  return errs;
}

// ── Interface strings ────────────────────────────────────────────────
type Tree = { [k: string]: string | Tree };
const flat = (t: Tree, p = ''): [string, string][] =>
  Object.entries(t).flatMap(([k, v]) => (typeof v === 'string' ? [[p + k, v] as [string, string]] : flat(v, `${p}${k}.`)));
/** en.json's shape with the Hindi filled in where it exists. */
const mirror = (e: Tree, h: Tree | undefined): Tree =>
  Object.fromEntries(Object.entries(e).map(([k, v]) => [k, typeof v === 'string' ? (typeof h?.[k] === 'string' ? h[k] : '') : mirror(v, h?.[k] as Tree | undefined)]));

describe('Hindi interface strings (hi/ui.json)', () => {
  if (UPDATE) write('ui', mirror(en as Tree, read('ui') as unknown as Tree));
  const hi = new Map(flat(read('ui') as unknown as Tree));
  const enFlat = flat(en as Tree);

  it('has every key of en.json and no other', () => {
    expect([...hi.keys()].sort()).toEqual(enFlat.map(([k]) => k).sort());
  });

  it('translates every string, keeping its {{placeholders}}', () => {
    const bad = enFlat.flatMap(([k, s]) => {
      const h = hi.get(k) ?? '';
      if (!h.trim()) return [`${k}: not translated`];
      const vars = (x: string) => [...x.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]).sort().join();
      const errs = vars(s) !== vars(h) ? [`${k}: placeholders ${vars(s)} → ${vars(h)}`] : [];
      if (/[A-Za-z]{3}/.test(s.replace(/\{\{\w+\}\}/g, '')) && !DEVANAGARI.test(h) && !/^(English|Svastha)$/.test(h)) errs.push(`${k}: no Devanagari`);
      return errs;
    });
    expect(bad).toEqual([]);
  });
});

// ── Course text ──────────────────────────────────────────────────────
describe('Hindi course text (hi/*.json)', () => {
  it('has a dictionary for each part of the course that is translated', () => {
    const names = Object.keys(import.meta.glob('./hi/*.json')).map((p) => p.replace(/^\.\/hi\/|\.json$/g, '')).sort();
    expect(names).toEqual(['ui', ...Object.keys(SOURCES).map(fileName)].sort());
  });

  for (const id of Object.keys(SOURCES)) {
    it(`${fileName(id)}.json covers its part of the course exactly, with markup kept`, async () => {
      const want = await SOURCES[id]!();
      let dict = read(fileName(id));
      if (UPDATE) {
        dict = Object.fromEntries(want.map((s) => [s, dict[s] ?? '']));
        write(fileName(id), dict);
      }
      const missing = want.filter((s) => !(s in dict)).map((s) => s.slice(0, 80));
      const extra = Object.keys(dict).filter((s) => !want.includes(s)).map((s) => s.slice(0, 80));
      expect({ missing, extra }).toEqual({ missing: [], extra: [] });
      const bad = Object.entries(dict).flatMap(([e, h]) => checkPair(e, h).map((x) => `${e.slice(0, 60)}: ${x}`));
      expect(bad.slice(0, 40), `${bad.length} problems`).toEqual([]);
    });
  }

  it('translates the same English text the same way in every file', () => {
    const seen = new Map<string, [string, string]>();
    const clash: string[] = [];
    for (const id of Object.keys(SOURCES)) {
      for (const [e, h] of Object.entries(read(fileName(id)))) {
        const prev = seen.get(e);
        if (prev && h && prev[1] && prev[1] !== h) clash.push(`${e.slice(0, 60)} (${prev[0]} / ${fileName(id)})`);
        if (!prev) seen.set(e, [fileName(id), h]);
      }
    }
    expect(clash).toEqual([]);
  });
});
