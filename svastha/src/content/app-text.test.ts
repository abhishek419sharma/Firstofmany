/**
 * Checks for the text that lives outside lessons: interactive and diagram text, the reference pages, the practice
 * tools, the UI strings and the search index. Same rules as lessons (docs/03-data-schemas.md § 12).
 */
import { describe, expect, it } from 'vitest';
import MiniSearch from 'minisearch';
import * as V from './visuals/m01';
import { ABOUT, DISCLAIMER_INTRO, DISCLAIMER_MORE, SOURCES_INTRO, SOURCE_GROUPS } from './pages';
import { CLOCK_TOOL_TEXT, PRACTICE_TOOLS, TOOL_BY_ID } from './practice';
import { splitTakeaway } from './flashcards';
import { searchDocs } from './search-docs';
import { GLOSSARY } from './glossary';
import { REFERENCES } from './references';
import { BUILT_MODULES, LESSON_ORDER, MODULES, MODULE_BY_ID, loadModule } from './course';
import type { Lesson, LText } from './schema';
import { lintRich, parseRich, type Token } from '@/engine/richtext';
import { normalizeTerm, type SearchDoc } from '@/engine/search';
import en from '@/i18n/en.json';

const known = { terms: new Set(GLOSSARY.map((t) => t.id)), refs: new Set(REFERENCES.map((r) => r.id)) };
const modules = await Promise.all(BUILT_MODULES.map(loadModule));
const lessons = modules.flatMap((m) => m.lessons);

function strings(value: unknown, path: string, out: { path: string; s: string }[] = []) {
  if (typeof value === 'string') out.push({ path, s: value });
  else if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out);
  return out;
}

const PLACEHOLDER = /lorem|\bTODO\b|\bTBD\b|coming soon|\bxxx\b/i;
const CLAIM = /\b(cure|cures|cured|guaranteed|miracle)\b|detox your/i;
/** Rich-text markup, which would show as raw symbols in a field rendered as plain text. */
const MARKUP = /\*\*|\*[^*\s][^*]*\*|\[\[|\]\]|\{(sa|deva|hi|hi-Latn)\||\[\^|\]\(/;
const IAST = /[āīūṛṝḷḹṃḥṅñṭḍṇśṣĀĪŪṚṜḶḸṂḤṄÑṬḌṆŚṢ]/;
const DEVA = /[ऀ-ॿ]/;

/** Plain-text problems: markup, or Sanskrit script that would lose its language tag. */
function plainProblems(path: string, s: string): string[] {
  const out: string[] = [];
  if (s.normalize('NFC') !== s) out.push(`${path}: not NFC`);
  if (MARKUP.test(s)) out.push(`${path}: markup in a plain-text field: "${s.slice(0, 60)}"`);
  if (IAST.test(s)) out.push(`${path}: IAST in a plain-text field: "${s.slice(0, 60)}"`);
  if (DEVA.test(s)) out.push(`${path}: Devanagari in a plain-text field: "${s.slice(0, 60)}"`);
  return out;
}

/** Interactive and diagram text, grouped by the lesson that shows it. All of it is rendered as plain text. */
const VISUALS: Record<string, Record<string, unknown>> = {
  '1.1': { KITCHEN_TITLE: V.KITCHEN_TITLE, KITCHEN: V.KITCHEN, FOUR_STRANDS: V.FOUR_STRANDS },
  '1.2': { TIMELINE_TITLE: V.TIMELINE_TITLE, TIMELINE_MYTH: V.TIMELINE_MYTH, CERTAINTY: V.CERTAINTY, TIMELINE: V.TIMELINE, EIGHT_BRANCHES: V.EIGHT_BRANCHES },
  '1.3': { MANDALA_TITLE: V.MANDALA_TITLE, MANDALA_CENTRE: V.MANDALA_CENTRE, MANDALA: V.MANDALA, MANDALA_RATINGS: V.MANDALA_RATINGS, HEALTH_VERSE: V.HEALTH_VERSE },
  '1.4': { PILLARS_TITLE: V.PILLARS_TITLE, PILLARS: V.PILLARS, PILLARS_TEXT: V.PILLARS_TEXT, TRIPOD: V.TRIPOD, SOURCE_TAG_PROMISES: V.SOURCE_TAG_PROMISES },
};

describe('interactive and diagram text (Module 1)', () => {
  it('every export is assigned to a lesson', () => {
    const assigned = new Set(Object.values(VISUALS).flatMap((g) => Object.keys(g)));
    const exported = Object.entries(V).filter(([, v]) => typeof v === 'object').map(([k]) => k);
    expect(exported.filter((k) => !assigned.has(k))).toEqual([]);
  });

  it('is plain text: no markup; Sanskrit only in its own fields, which render with a language tag', () => {
    const problems: string[] = [];
    for (const [lesson, group] of Object.entries(VISUALS)) {
      for (const { path, s } of strings(group, lesson)) {
        if (/\.(iast|deva|sa)$/.test(path)) {
          expect(s.normalize('NFC'), path).toBe(s);
          continue;
        }
        // ids, local names (romanised Hindi, tagged hi-Latn), source tags and other keys
        if (/\.(id|local|ring|certainty|module|lesson)$/.test(path) || /\.(tags|refs)\[\d+\]$/.test(path)) continue;
        problems.push(...plainProblems(path, s));
      }
    }
    expect(problems).toEqual([]);
  });

  it('has no placeholders or claim words', () => {
    for (const { path, s } of strings(VISUALS, 'visuals')) {
      expect(PLACEHOLDER.test(s), `${path} placeholder`).toBe(false);
      expect(CLAIM.test(s), `${path} claim word: "${s.slice(0, 60)}"`).toBe(false);
    }
  });

  it('“learn more” links point at real modules and lessons', () => {
    const links = [...V.KITCHEN.map((k) => k.learn), ...V.MANDALA.map((m) => m.learn)];
    for (const x of links) {
      expect(MODULE_BY_ID[x.module], `module ${x.module}`).toBeTruthy();
      if (x.lesson) {
        expect(LESSON_ORDER, `lesson ${x.lesson}`).toContain(x.lesson);
        expect(MODULE_BY_ID[x.module]!.lessons.map((l) => l.id), `${x.lesson} is in ${x.module}`).toContain(x.lesson);
      }
    }
  });

  it('timeline events are in date order with known references', () => {
    const years = V.TIMELINE.map((e) => e.sortYear);
    expect([...years].sort((a, b) => a - b)).toEqual(years);
    expect(new Set(V.TIMELINE.map((e) => e.id)).size).toBe(V.TIMELINE.length);
    for (const e of V.TIMELINE) for (const r of e.refs ?? []) expect(known.refs.has(r), `${e.id} ref ${r}`).toBe(true);
  });

  it('the pillars each have five levels, and the start text names its slot', () => {
    for (const p of V.PILLARS) expect(p.levels, p.id).toHaveLength(5);
    expect(V.PILLARS_TEXT.start.en).toContain('{{pillar}}');
  });
});

describe('plain-text fields in lessons', () => {
  it('titles, objectives, headings, alt text, captions and prompts carry no markup', () => {
    const problems: string[] = [];
    const check = (path: string, x: LText | undefined) => {
      if (x) problems.push(...plainProblems(path, x.en).filter((p) => !/IAST|Devanagari/.test(p) || !/\.alt$/.test(path)));
    };
    for (const l of lessons as Lesson[]) {
      check(`${l.id}.title`, l.title);
      l.objectives.forEach((o, i) => check(`${l.id}.objectives[${i}]`, o));
      l.interactives.forEach((x, i) => check(`${l.id}.interactives[${i}].prompt`, x.prompt));
      check(`${l.id}.tryToday.habit.label`, l.tryToday.habit?.label);
      l.core.forEach((b, i) => {
        const p = `${l.id}.core[${i}]`;
        if (b.type === 'heading') check(`${p}.text`, b.text);
        if (b.type === 'diagram') check(`${p}.alt`, b.alt);
        if (b.type === 'callout') check(`${p}.title`, b.title);
        if (b.type === 'table') {
          check(`${p}.caption`, b.caption);
          b.columns.forEach((c, j) => check(`${p}.columns[${j}]`, c));
        }
        if (b.type === 'compare') {
          check(`${p}.left.title`, b.left.title);
          check(`${p}.right.title`, b.right.title);
        }
        if (b.type === 'steps') b.steps.forEach((s, j) => check(`${p}.steps[${j}].title`, s.title));
      });
    }
    expect(problems).toEqual([]);
  });
});

describe('reference pages', () => {
  const pages = { ABOUT, DISCLAIMER_INTRO, DISCLAIMER_MORE, SOURCES_INTRO };

  it('rich text lints cleanly, plain fields carry no markup', () => {
    const problems: string[] = [];
    for (const [name, blocks] of Object.entries(pages)) {
      for (const { path, s } of strings(blocks, name)) {
        if (!path.endsWith('.en')) continue;
        if (/\]\.(title|text)\.en$/.test(path) && blocks[Number(path.match(/^\w+\[(\d+)\]/)![1])]!.type === 'heading') problems.push(...plainProblems(path, s));
        else if (/\.title\.en$/.test(path)) problems.push(...plainProblems(path, s));
        else lintRich(s, known).forEach((e) => problems.push(`${path}: ${e}`));
      }
    }
    expect(problems).toEqual([]);
  });

  it('have no placeholders or claim words', () => {
    for (const { path, s } of strings(pages, 'pages')) {
      expect(PLACEHOLDER.test(s), `${path} placeholder`).toBe(false);
      expect(CLAIM.test(s), `${path} claim word`).toBe(false);
    }
  });

  it('every reference falls in exactly one group on the Sources page, and no group is empty', () => {
    for (const r of REFERENCES) {
      const groups = SOURCE_GROUPS.filter((g) => g.kinds.includes(r.kind));
      expect(groups.length, `${r.id} (${r.kind})`).toBe(1);
    }
    for (const g of SOURCE_GROUPS) expect(REFERENCES.some((r) => g.kinds.includes(r.kind)), `group ${g.id}`).toBe(true);
  });
});

describe('practice tools', () => {
  it('have unique ids and point at real modules and lessons', () => {
    expect(Object.keys(TOOL_BY_ID)).toHaveLength(PRACTICE_TOOLS.length);
    for (const x of PRACTICE_TOOLS) {
      const mod = MODULES.find((m) => m.number === x.module);
      expect(mod, `${x.id} module ${x.module}`).toBeTruthy();
      if (x.lesson) expect(mod!.lessons.map((l) => l.id), `${x.id} lesson ${x.lesson}`).toContain(x.lesson);
      problemsFree(`${x.id}.title`, x.title.en);
      problemsFree(`${x.id}.text`, x.text.en);
    }
  });

  it('the tools that are built are the ones with a page', () => {
    expect(PRACTICE_TOOLS.filter((x) => x.built).map((x) => x.id).sort()).toEqual(['dosha-clock', 'quick-dosha-quiz']);
  });

  it('the clock text lints cleanly', () => {
    for (const x of CLOCK_TOOL_TEXT) {
      expect(lintRich(x.en, known)).toEqual([]);
      expect(CLAIM.test(x.en)).toBe(false);
    }
  });
});

function problemsFree(path: string, s: string) {
  expect(plainProblems(path, s)).toEqual([]);
  expect(PLACEHOLDER.test(s), `${path} placeholder`).toBe(false);
  expect(CLAIM.test(s), `${path} claim word`).toBe(false);
}

describe('UI strings', () => {
  it('have no placeholders or claim words', () => {
    for (const { path, s } of strings(en, 'en')) {
      expect(PLACEHOLDER.test(s), `${path} placeholder`).toBe(false);
      expect(CLAIM.test(s), `${path} claim word: "${s}"`).toBe(false);
    }
  });
  it('plural keys come in pairs', () => {
    const keys = strings(en, '').map((x) => x.path);
    for (const k of keys.filter((k) => k.endsWith('_one'))) expect(keys, k).toContain(k.replace(/_one$/, '_other'));
  });
});

describe('search index', () => {
  const l = (x: LText | string | undefined) => (typeof x === 'string' ? x : (x?.en ?? ''));
  const labels = {
    module: (n: number) => `Module ${n}`,
    preparing: 'In preparation',
    literally: (s: string) => `Literally: ${s}`,
    pages: { sources: 'Sources', disclaimer: 'Disclaimer', about: 'About', practice: 'Practice', glossary: 'Glossary', cards: 'Cards', me: 'My Ayurveda' },
  };
  const docs = searchDocs(modules, l, labels);
  const ids = docs.map((d) => d.id);

  it('covers every module, lesson and term once', () => {
    expect(new Set(ids).size).toBe(ids.length);
    for (const m of MODULES) expect(ids).toContain(`module:${m.id}`);
    for (const id of LESSON_ORDER) expect(ids).toContain(`lesson:${id}`);
    for (const t of GLOSSARY) expect(ids).toContain(`term:${t.id}`);
  });

  it('links only to real routes, and carries no markup', () => {
    const ROUTE = /^\/(learn\/\d+(\/\d+)?|glossary(\/[a-z0-9-]+)?|practice(\/[a-z-]+)?|sources|disclaimer|about|cards|me)$/;
    for (const d of docs) {
      expect(ROUTE.test(d.url), `${d.id} → ${d.url}`).toBe(true);
      expect(MARKUP.test(d.title) || MARKUP.test(d.text), `${d.id} has markup`).toBe(false);
      if (d.kind === 'lesson' && modules.some((m) => m.lessons.some((x) => `lesson:${x.id}` === d.id))) {
        expect(d.text.length, `${d.id} full text`).toBeGreaterThan(1500);
      }
    }
    for (const t of PRACTICE_TOOLS.filter((x) => x.built)) expect(ids).toContain(`page:tool-${t.id}`);
  });

  it('finds things by plain spelling, diacritics or Devanagari', () => {
    const mini = new MiniSearch<SearchDoc>({
      fields: ['title', 'names', 'text'],
      storeFields: ['id'],
      processTerm: (term) => normalizeTerm(term) || null,
      searchOptions: { boost: { title: 4, names: 3 }, prefix: true, fuzzy: (term) => (term.length > 4 ? 0.2 : false), combineWith: 'AND' },
    });
    mini.addAll(docs);
    const top = (q: string, kind?: string) => mini.search(q).map((r) => docs.find((d) => d.id === r.id)!).filter((d) => !kind || d.kind === kind)[0]?.id;
    expect(top('trayopastambha', 'term')).toBe('term:trayopastambha');
    expect(top('trayopastaṃbha', 'term') ?? top('trayopaṣṭambha', 'term')).toBe('term:trayopastambha');
    expect(top('sharira', 'term')).toBe('term:sharira');
    expect(top('śarīra', 'term')).toBe('term:sharira');
    expect(top('दोष', 'term')).toBe('term:dosha');
    expect(top('eight branches', 'lesson')).toBe('lesson:1.2');
    expect(top('Charaka')).toBeTruthy();
  });
});

describe('takeaway flashcards', () => {
  const balanced = (src: string) => {
    const flat = (ts: Token[]): string => ts.map((t) => (t.t === 'text' ? t.v : 'c' in t ? flat(t.c) : '')).join('');
    return !/\*|\[\[|\]\]|\{(sa|deva|hi)\|/.test(flat(parseRich(src)));
  };
  it('split after a colon, or after about 40 % of the words, never inside markup', () => {
    expect(splitTakeaway('{sa|Āyurveda} means knowledge of life: {sa|āyus} (life) + {sa|veda} (knowledge).').front)
      .toBe('{sa|Āyurveda} means knowledge of life: …');
    const s = 'Ayurveda describes **three strong pillars of everyday health** that hold the body up together';
    const { front } = splitTakeaway(s);
    expect(balanced(front), front).toBe(true);
    expect(front.endsWith(' …')).toBe(true);
  });
  it('every takeaway in the built lessons splits into two clean sides', () => {
    for (const l of lessons) {
      l.takeaways.forEach((x, i) => {
        const { front, back } = splitTakeaway(x.en);
        expect(balanced(front), `${l.id} takeaway ${i}: ${front}`).toBe(true);
        expect(back).toBe(x.en);
        expect(front.length, `${l.id} takeaway ${i}`).toBeLessThan(x.en.length + 2);
      });
    }
  });
});
