/**
 * The documents behind site-wide search: every lesson (full text when built, the outline summary otherwise),
 * every module, every glossary term and the reference pages. Built in the browser on the first search.
 */
import type { Block, Lesson, LText, ModuleContent } from './schema';
import { MODULES } from './course';
import { GLOSSARY, TERMS } from './library';
import { ABOUT, DISCLAIMER_INTRO, DISCLAIMER_MORE, SOURCES_INTRO } from './pages';
import { PRACTICE_TOOLS } from './practice';
import { toPlain } from '@/engine/richtext';
import type { SearchDoc } from '@/engine/search';

type L = (x: LText | string | undefined) => string;

/** Sanskrit in the reader's script: IAST in English, Devanagari in Hindi (set by searchDocs). */
let deva = false;
const sa = (x: { iast: string; deva: string } | undefined) => (x ? (deva ? x.deva : x.iast) : '');
const plain = (s: string) => toPlain(s, (id) => sa(TERMS[id]?.sa) || id);
const lessonPath = (id: string) => {
  const [m, n] = id.split('.');
  return `/learn/${m}/${n}`;
};

function blockText(b: Block, l: L): string[] {
  switch (b.type) {
    case 'p': case 'heading': return [l(b.text)];
    case 'list': return b.items.map(l);
    case 'callout': return [l(b.title), l(b.text)];
    case 'verse': return [deva ? b.deva : b.iast, l(b.translation)];
    case 'table': return [l(b.caption), ...b.columns.map(l), ...b.rows.flat().map(l)];
    case 'compare': return [l(b.left.title), ...b.left.items.map(l), l(b.right.title), ...b.right.items.map(l)];
    case 'steps': return b.steps.flatMap((s) => [l(s.title), l(s.text)]);
    case 'diagram': return [l(b.alt)];
    case 'term': return [sa(TERMS[b.term]?.sa)];
    default: return [];
  }
}

function lessonText(lesson: Lesson, l: L): string {
  return [
    ...lesson.objectives.map(l),
    l(lesson.hook.text),
    ...lesson.core.flatMap((b) => blockText(b, l)),
    ...lesson.interactives.map((i) => l(i.prompt)),
    l(lesson.tryToday.text),
    ...lesson.takeaways.map(l),
  ]
    .filter(Boolean)
    .map(plain)
    .join(' ');
}

const pageText = (blocks: Block[], l: L) => blocks.flatMap((b) => blockText(b, l)).map(plain).join(' ');

export function searchDocs(built: ModuleContent[], l: L, labels: { module: (n: number) => string; preparing: string; literally: (s: string) => string; pages: Record<'sources' | 'disclaimer' | 'about' | 'practice' | 'glossary' | 'cards' | 'me', string>; deva?: boolean }): SearchDoc[] {
  deva = !!labels.deva;
  const docs: SearchDoc[] = [];
  for (const m of MODULES) {
    const content = built.find((x) => x.id === m.id);
    docs.push({
      id: `module:${m.id}`, kind: 'module', title: `${labels.module(m.number)}: ${l(m.title)}`,
      names: m.sa.map((s) => `${s.iast} ${s.deva}`).join(' '),
      text: plain(`${l(m.goal)} ${m.interactives.map(l).join(', ')}`), url: `/learn/${m.number}`,
      hint: content ? undefined : labels.preparing,
    });
    for (const o of m.lessons) {
      const lesson = content?.lessons.find((x) => x.id === o.id);
      docs.push({
        id: `lesson:${o.id}`, kind: 'lesson', title: `${o.id} ${l(o.title)}`,
        names: lesson ? lesson.introduces.map((t) => `${TERMS[t]?.sa.iast ?? ''} ${TERMS[t]?.sa.deva ?? ''}`).join(' ') : undefined,
        text: lesson ? lessonText(lesson, l) : plain(l(o.summary)), url: lessonPath(o.id),
        hint: lesson ? labels.module(m.number) : `${labels.module(m.number)} · ${labels.preparing}`,
      });
    }
  }
  for (const t of GLOSSARY) {
    docs.push({
      id: `term:${t.id}`, kind: 'term', title: t.sa.iast, names: `${t.sa.deva} ${t.say} ${t.id.replace(/-/g, ' ')}`,
      text: plain([l(t.meaning), t.literal ? `${labels.literally(l(t.literal))}.` : '', l(t.detail)].filter(Boolean).join(' ')), url: `/glossary/${t.id}`, hint: t.sa.deva,
    });
  }
  docs.push(
    { id: 'page:sources', kind: 'page', title: labels.pages.sources, text: pageText(SOURCES_INTRO, l), url: '/sources' },
    { id: 'page:disclaimer', kind: 'page', title: labels.pages.disclaimer, text: pageText([...DISCLAIMER_INTRO, ...DISCLAIMER_MORE], l), url: '/disclaimer' },
    { id: 'page:about', kind: 'page', title: labels.pages.about, text: pageText(ABOUT, l), url: '/about' },
    { id: 'page:practice', kind: 'page', title: labels.pages.practice, text: PRACTICE_TOOLS.map((x) => `${l(x.title)}. ${l(x.text)}`).join(' '), url: '/practice' },
    { id: 'page:glossary', kind: 'page', title: labels.pages.glossary, text: '', url: '/glossary' },
    { id: 'page:cards', kind: 'page', title: labels.pages.cards, text: '', url: '/cards' },
    { id: 'page:me', kind: 'page', title: labels.pages.me, text: '', url: '/me' },
  );
  for (const x of PRACTICE_TOOLS.filter((x) => x.built)) {
    docs.push({ id: `page:tool-${x.id}`, kind: 'page', title: l(x.title), text: l(x.text), url: `/practice/${x.id}` });
  }
  return docs;
}
