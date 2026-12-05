/**
 * Rich-text markup used in content strings (docs/03-data-schemas.md § 1).
 *   **bold**  *emphasis*  [[term-id]]  [[term-id|label]]  {sa|IAST}  {deva|देवनागरी}  {hi|हिन्दी}
 *   {hi-Latn|romanised Hindi}  [label](/internal/path)  [^reference-id]
 * Parsed into tokens and rendered as React elements; never injected as HTML.
 */
export type Token =
  | { t: 'text'; v: string }
  | { t: 'b'; c: Token[] }
  | { t: 'em'; c: Token[] }
  | { t: 'term'; id: string; label?: string }
  | { t: 'sa' | 'deva' | 'hi' | 'hiLatn'; v: string }
  | { t: 'cite'; id: string }
  | { t: 'link'; href: string; c: Token[] };

const RE =
  /\*\*(.+?)\*\*|\*(.+?)\*|\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]|\{(sa|deva|hi|hi-Latn)\|([^}]+)\}|\[\^([a-z0-9-]+)\]|\[([^\]]+)\]\(([^)\s]+)\)/g;

const cache = new Map<string, Token[]>();

export function parseRich(src: string): Token[] {
  const hit = cache.get(src);
  if (hit) return hit;
  const out: Token[] = [];
  let last = 0;
  RE.lastIndex = 0;
  for (let m = RE.exec(src); m; m = RE.exec(src)) {
    if (m.index > last) out.push({ t: 'text', v: src.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ t: 'b', c: parseNested(m[1]) });
    else if (m[2] !== undefined) out.push({ t: 'em', c: parseNested(m[2]) });
    else if (m[3] !== undefined) out.push(m[4] ? { t: 'term', id: m[3], label: m[4] } : { t: 'term', id: m[3] });
    else if (m[5] !== undefined) out.push({ t: m[5] === 'hi-Latn' ? 'hiLatn' : (m[5] as 'sa' | 'deva' | 'hi'), v: m[6]! });
    else if (m[7] !== undefined) out.push({ t: 'cite', id: m[7] });
    else if (m[8] !== undefined) out.push({ t: 'link', href: m[9]!, c: parseNested(m[8]) });
    last = RE.lastIndex;
  }
  if (last < src.length) out.push({ t: 'text', v: src.slice(last) });
  if (cache.size > 2000) cache.clear();
  cache.set(src, out);
  return out;
}

// The global regex keeps state, so nested content is parsed with a fresh copy.
function parseNested(s: string): Token[] {
  const saved = RE.lastIndex;
  const tokens = parseRich(s);
  RE.lastIndex = saved;
  return tokens;
}

/** Start and end of every markup span, so text can be cut without breaking one. */
export function markupRanges(src: string): [number, number][] {
  const re = new RegExp(RE.source, 'g');
  const out: [number, number][] = [];
  for (let m = re.exec(src); m; m = re.exec(src)) out.push([m.index, m.index + m[0].length]);
  return out;
}

/** Plain text, for search, aria labels and flashcards. */
export function toPlain(src: string, termLabel: (id: string) => string = (id) => id): string {
  const walk = (ts: Token[]): string =>
    ts
      .map((tk) => {
        switch (tk.t) {
          case 'text': case 'sa': case 'deva': case 'hi': case 'hiLatn': return tk.v;
          case 'b': case 'em': case 'link': return walk(tk.c);
          case 'term': return tk.label ?? termLabel(tk.id);
          case 'cite': return '';
        }
      })
      .join('');
  return walk(parseRich(src)).replace(/\s+/g, ' ').trim();
}

const IAST_CHARS = /[āīūṛṝḷḹṃḥṅñṭḍṇśṣĀĪŪṚṜḶḸṂḤṄÑṬḌṆŚṢ]/;
const DEVANAGARI = /[ऀ-ॿ]/;

/** Problems in one markup string, used by the content tests. */
export function lintRich(src: string, known: { terms: Set<string>; refs: Set<string> }): string[] {
  const errs: string[] = [];
  if (src.normalize('NFC') !== src) errs.push('text is not Unicode NFC');
  if (/[ṁ]|r̥/.test(src)) errs.push('non-IAST form (ṁ or r̥)');
  const walk = (ts: Token[]) => {
    for (const tk of ts) {
      if (tk.t === 'text') {
        if (/\*|\[\[|\]\]|\{(sa|deva|hi)\|/.test(tk.v)) errs.push(`unbalanced markup near "${tk.v.slice(0, 40)}"`);
        if (IAST_CHARS.test(tk.v)) errs.push(`IAST outside markup: "${tk.v.match(/\S*[āīūṛṝḷḹṃḥṅñṭḍṇśṣĀĪŪṚṜḶḸṂḤṄÑṬḌṆŚṢ]\S*/)?.[0]}"`);
        if (DEVANAGARI.test(tk.v)) errs.push(`Devanagari outside markup: "${tk.v.match(/[ऀ-ॿ]+/)?.[0]}"`);
      } else if (tk.t === 'term' && !known.terms.has(tk.id)) errs.push(`unknown glossary term [[${tk.id}]]`);
      else if (tk.t === 'cite' && !known.refs.has(tk.id)) errs.push(`unknown reference [^${tk.id}]`);
      else if (tk.t === 'link' && !/^(\/|#|https:\/\/)/.test(tk.href)) errs.push(`bad link target ${tk.href}`);
      if ('c' in tk) walk(tk.c);
    }
  };
  walk(parseRich(src));
  return errs;
}
