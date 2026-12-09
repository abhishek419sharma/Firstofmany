/**
 * Content checks (docs/03-data-schemas.md § 12). Any failure stops the build.
 */
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import * as S from './schema';
import { GLOSSARY, TERMS } from './glossary';
import { REFERENCES } from './references';
import { SAFETY_NOTES, SAFETY_BY_ID } from './safety';
import { BADGES } from './badges';
import { CITIES } from './time/cities';
import { SIX_SEASONS, TEMPERATE_SEASONS } from './time/seasons';
import { CLOCK_NOTES } from './time/clock';
import { QUICK_QUIZ } from './assessment/quick';
import { PRAKRITI_QUESTIONS } from './assessment/prakriti';
import { STEADY_OPTION, VIKRITI_QUESTIONS } from './assessment/vikriti';
import { LESSON_ORDER, MODULE_BY_ID, MODULES, BUILT_MODULES, loadModule } from './course';
import { COURSE_OUTLINE } from './course-outline';
import { DOSHA_CYCLE } from '@/engine/seasons';
import { lintRich, parseRich, type Token } from '@/engine/richtext';
import { DIAGRAM_IDS } from '@/diagrams/ids';
import { BUILT_INTERACTIVES, INTERACTIVE_PROPS, type BuiltInteractive } from '@/interactives/ids';
import { HOOK_ART } from '@/art/ids';

const termIds = new Set(GLOSSARY.map((t) => t.id));
const refIds = new Set(REFERENCES.map((r) => r.id));
const known = { terms: termIds, refs: refIds };
const modules = await Promise.all(BUILT_MODULES.map(loadModule));
const lessons = modules.flatMap((m) => m.lessons);

/** Every string in a value, with a path, so checks can say exactly where a problem is. */
function strings(value: unknown, path: string, out: { path: string; s: string }[] = []) {
  if (typeof value === 'string') out.push({ path, s: value });
  else if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out);
  return out;
}
/** Markup that would show as raw symbols in a field rendered as plain text. */
const MARKUP_IN_PLAIN = /\*\*|\[\[|\{(sa|deva|hi|hi-Latn)\||\[\^|\]\(/;
/** The rich-text strings: the `en`/`hi` of any LRich field. We lint every `en` string; plain ones simply have no markup. */
const RICH_KEYS = /(text|translation|longDesc|caption|prompt|why|whyTrue|whyFalse|left|right|items|rows|vata|pitta|kapha|tridoshic|unassessed|VP|PK|VK|summary|intro|detail|takeaways)(\[\d+\])*(\.\w+)?(\[\d+\])*\.en$/;

describe('schemas', () => {
  it('glossary', () => {
    for (const t of GLOSSARY) S.GlossaryTerm.parse(t);
    expect(termIds.size).toBe(GLOSSARY.length);
    for (const t of GLOSSARY) {
      expect(t.meaning.en.length, `${t.id} meaning too long`).toBeLessThanOrEqual(120);
      for (const s of t.seeAlso ?? []) expect(termIds.has(s), `${t.id} seeAlso ${s}`).toBe(true);
      expect(t.sa.iast.normalize('NFC')).toBe(t.sa.iast);
      expect(LESSON_ORDER.includes(t.introducedIn), `${t.id} introducedIn ${t.introducedIn}`).toBe(true);
    }
  });
  it('references, safety notes, badges, cities, seasons, clock', () => {
    for (const r of REFERENCES) S.Reference.parse(r);
    expect(refIds.size).toBe(REFERENCES.length);
    for (const n of SAFETY_NOTES) S.SafetyNote.parse(n);
    for (const b of BADGES) {
      S.Badge.parse(b);
      if (b.rule.kind === 'module-complete') expect(MODULE_BY_ID[b.rule.module], b.id).toBeTruthy();
    }
    expect(new Set(BADGES.map((b) => b.id)).size).toBe(BADGES.length);
    for (const c of CITIES) {
      S.City.parse(c);
      expect(() => new Intl.DateTimeFormat('en', { timeZone: c.tz }), `${c.id} time zone`).not.toThrow();
    }
    expect(new Set(CITIES.map((c) => c.id)).size).toBe(CITIES.length);
    expect(CITIES.length).toBeGreaterThanOrEqual(150);
    for (const s of SIX_SEASONS) S.SeasonInfo.parse(s);
    expect(Object.keys(TEMPERATE_SEASONS).sort()).toEqual(['kapha', 'pitta', 'vata']);
    expect(Object.keys(CLOCK_NOTES).sort()).toEqual(['kapha', 'pitta', 'vata']);
  });
  it('course outline: 7 levels, 19 modules, 83 lessons', () => {
    for (const l of COURSE_OUTLINE) S.LevelOutline.parse(l);
    expect(COURSE_OUTLINE).toHaveLength(7);
    expect(MODULES).toHaveLength(19);
    expect(LESSON_ORDER).toHaveLength(83);
  });
  it('built modules and lessons: the whole course, every module and lesson written', () => {
    expect(BUILT_MODULES).toEqual(MODULES.map((m) => m.id));
    expect(lessons.map((l) => l.id)).toEqual(LESSON_ORDER);
    for (const m of modules) {
      const parsed = S.ModuleContent.safeParse(m);
      if (!parsed.success) throw new Error(z.prettifyError(parsed.error));
      const outline = MODULE_BY_ID[m.id]!;
      expect(m.lessons.map((l) => l.id)).toEqual(outline.lessons.map((l) => l.id));
      m.lessons.forEach((l, i) => {
        expect(l.title.en).toBe(outline.lessons[i]!.title);
        expect(l.minutes).toBe(outline.lessons[i]!.minutes);
        expect(l.module).toBe(m.id);
      });
    }
  });
});

describe('season table matches the accuracy anchors', () => {
  it('build, flare and settle', () => {
    for (const s of SIX_SEASONS) {
      for (const d of S.DOSHAS) {
        const c = DOSHA_CYCLE[d];
        const expected = c.builds === s.id ? 'builds' : c.flares === s.id ? 'flares' : c.settles === s.id ? 'settles' : undefined;
        expect(s.doshaCycle[d], `${s.id} ${d}`).toBe(expected);
      }
    }
  });
});

describe('quick quiz', () => {
  it('has 10 questions, one per domain, each option scoring one dosha', () => {
    expect(QUICK_QUIZ).toHaveLength(10);
    for (const q of QUICK_QUIZ) S.AssessmentQuestion.parse(q);
    expect(new Set(QUICK_QUIZ.map((q) => q.domain)).size).toBe(10);
    for (const q of QUICK_QUIZ) for (const o of q.options) expect(Object.values(o.score).filter(Boolean).length, q.id).toBeGreaterThan(0);
  });
});

describe('full assessment (lesson 4.3)', () => {
  const DOMAINS = S.AssessmentQuestion.shape.domain.options;
  const scoredDoshas = (o: S.AssessmentQuestion['options'][number]) => Object.entries(o.score).filter(([, v]) => v).map(([d]) => d);

  it('Prakriti: 36 questions over all ten domains, one option for each dosha', () => {
    expect(PRAKRITI_QUESTIONS).toHaveLength(36);
    for (const q of PRAKRITI_QUESTIONS) {
      S.AssessmentQuestion.parse(q);
      expect(q.set).toBe('prakriti');
      expect(q.options.map(scoredDoshas).map((d) => d.join()).sort(), q.id).toEqual(['kapha', 'pitta', 'vata']);
    }
    expect(new Set(PRAKRITI_QUESTIONS.map((q) => q.domain))).toEqual(new Set(DOMAINS));
  });

  it('Vikriti: 24 questions over all ten domains, a sign of each dosha and a steady option that scores nothing', () => {
    expect(VIKRITI_QUESTIONS).toHaveLength(24);
    for (const q of VIKRITI_QUESTIONS) {
      S.AssessmentQuestion.parse(q);
      expect(q.set).toBe('vikriti');
      expect(q.options.map(scoredDoshas).map((d) => d.join()).sort(), q.id).toEqual(['', 'kapha', 'pitta', 'vata']);
      expect(q.options.find((o) => scoredDoshas(o).length === 0)?.id, q.id).toBe(STEADY_OPTION);
    }
    expect(new Set(VIKRITI_QUESTIONS.map((q) => q.domain))).toEqual(new Set(DOMAINS));
  });

  it('has unique ids across the three sets, and plain text with no claim words', () => {
    const all = [...QUICK_QUIZ, ...PRAKRITI_QUESTIONS, ...VIKRITI_QUESTIONS];
    expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
    for (const { path, s } of strings([...PRAKRITI_QUESTIONS, ...VIKRITI_QUESTIONS], 'assessment')) {
      expect(MARKUP_IN_PLAIN.test(s), `${path} has markup`).toBe(false);
      expect(/\b(cure|cures|cured|guaranteed|miracle)\b/i.test(s), `${path} claim word`).toBe(false);
    }
  });
});

describe.each(lessons.map((l) => [l.id, l] as const))('lesson %s', (id, lesson) => {
  const idx = LESSON_ORDER.indexOf(id);
  const all = strings(lesson, id);

  it('has a diagram, an interactive, hook art and valid ids', () => {
    const diagrams = lesson.core.filter((b) => b.type === 'diagram');
    expect(diagrams.length).toBeGreaterThanOrEqual(1);
    for (const d of diagrams) expect(DIAGRAM_IDS as readonly string[], `diagram ${d.type === 'diagram' && d.id}`).toContain(d.type === 'diagram' ? d.id : '');
    expect(lesson.interactives.length).toBeGreaterThanOrEqual(1);
    for (const i of lesson.interactives) expect(BUILT_INTERACTIVES as readonly string[], `interactive ${i.id}`).toContain(i.id);
    expect(HOOK_ART as readonly string[]).toContain(lesson.hook.art);
    for (const s of lesson.safety ?? []) expect(SAFETY_BY_ID[s], `safety ${s}`).toBeTruthy();
    for (const b of lesson.core) if (b.type === 'term') expect(termIds.has(b.term), `term block ${b.term}`).toBe(true);
  });

  it('passes each interactive only the props it takes', () => {
    for (const i of lesson.interactives) {
      const allowed = INTERACTIVE_PROPS[i.id as BuiltInteractive];
      const props = Object.entries(i.props ?? {});
      if (!allowed) expect(props, `${i.id} takes no props`).toEqual([]);
      else for (const [k, v] of props) expect(allowed[k] ?? [], `${i.id} prop ${k}`).toContain(v);
    }
  });

  it('has a well-formed quiz', () => {
    for (const q of lesson.quiz) {
      if (q.kind === 'single') expect(q.options.filter((o) => o.correct), q.id).toHaveLength(1);
      if (q.kind === 'multi') expect(q.options.filter((o) => o.correct).length, q.id).toBeGreaterThanOrEqual(1);
    }
    expect(new Set(lesson.quiz.map((q) => q.id)).size).toBe(5);
  });

  it('introduces its own terms, exactly once', () => {
    for (const t of lesson.introduces) expect(TERMS[t]?.introducedIn, `${t} should be introduced in ${id}`).toBe(id);
    const mine = GLOSSARY.filter((t) => t.introducedIn === id).map((t) => t.id).sort();
    expect([...lesson.introduces].sort()).toEqual(mine);
  });

  it('uses no term before the lesson that introduces it', () => {
    const used = new Set<string>();
    const walk = (ts: Token[]) => ts.forEach((t) => { if (t.t === 'term') used.add(t.id); if ('c' in t) walk(t.c); });
    for (const { s } of all) walk(parseRich(s));
    for (const t of lesson.core) if (t.type === 'term') used.add(t.term);
    for (const u of used) {
      const intro = TERMS[u]?.introducedIn;
      expect(intro, `unknown term ${u}`).toBeTruthy();
      expect(LESSON_ORDER.indexOf(intro!), `${u} is used in ${id} before lesson ${intro}`).toBeLessThanOrEqual(idx);
    }
  });

  it('rich text is well formed: known terms and references, IAST and Devanagari inside markup, NFC', () => {
    const problems: string[] = [];
    for (const { path, s } of all) {
      if (/\.(deva|iast|translator|id|art|setting|module|term|kind|tone|type|evidence)$/.test(path) || /\.(refs|introduces|safety|tags)\[\d+\]$/.test(path)) continue;
      if (/\.(text|sthana)$/.test(path) && /\.(source|cite\[\d+\])\./.test(path)) continue;
      const errs = RICH_KEYS.test(path) ? lintRich(s, known) : s.normalize('NFC') !== s ? ['not NFC'] : [];
      for (const e of errs) problems.push(`${path}: ${e}`);
    }
    expect(problems).toEqual([]);
  });

  it('has no placeholders, and no claim words without a reviewed exemption', () => {
    const EXEMPT = [
      /^1\.1\.quiz\[3\]/, // "Ginger cures colds" is a deliberately wrong option, explained
      /^1\.3\.quiz\[0\]/, // "Cure every disease…" is a deliberately wrong option, explained
      /^1\.2\.tryToday/, // asks the learner to spot "cure" claims on labels
    ];
    for (const { path, s } of all) {
      expect(/lorem|\bTODO\b|\bTBD\b|coming soon|\bxxx\b/i.test(s), `${path} placeholder`).toBe(false);
      if (/\b(cure|cures|cured|guaranteed|miracle)\b|detox your/i.test(s)) expect(EXEMPT.some((r) => r.test(path)), `${path} claim word: "${s.slice(0, 60)}"`).toBe(true);
    }
  });

  it('cites verses only with a checked edition', () => {
    for (const b of lesson.core) {
      const cites = b.type === 'verse' ? [b.source] : b.type === 'p' ? (b.cite ?? []) : [];
      for (const c of cites) expect(!c.verse || !!c.checkedIn, `${id}: verse number without checkedIn`).toBe(true);
    }
  });
});

describe('other rich text', () => {
  it('module cheat sheets, glossary details, safety notes and season summaries lint cleanly', () => {
    const problems: string[] = [];
    const check = (path: string, s: string) => lintRich(s, known).forEach((e) => problems.push(`${path}: ${e}`));
    for (const m of modules) {
      if (m.cheatSheet.intro) check(`${m.id}.intro`, m.cheatSheet.intro.en);
      m.cheatSheet.sections.forEach((sec, i) => {
        check(`${m.id}.sections[${i}].heading`, sec.heading.en);
        sec.items.forEach((it, j) => check(`${m.id}.sections[${i}][${j}]`, it.en));
      });
      problems.push(...(MARKUP_IN_PLAIN.test(m.cheatSheet.title.en) ? [`${m.id}.cheatSheet.title has markup`] : []));
    }
    for (const t of GLOSSARY) if (t.detail) check(`glossary.${t.id}`, t.detail.en);
    for (const n of SAFETY_NOTES) check(`safety.${n.id}`, n.text.en);
    for (const s of SIX_SEASONS) check(`season.${s.id}`, s.summary.en);
    expect(problems).toEqual([]);
  });
});
