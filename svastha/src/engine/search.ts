/**
 * Search normalisation (docs/04-architecture.md § 10). Diacritics are ignored and common romanisations
 * are folded together, so kashaya, kasaya and kaṣāya all match, chakra matches cakra and moong matches mung.
 * The same function runs on the index and on the query.
 */
export function normalizeTerm(term: string): string {
  return term
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ch/g, 'c')
    .replace(/sh/g, 's')
    .replace(/aa/g, 'a')
    .replace(/ii|ee/g, 'i')
    .replace(/uu|oo/g, 'u')
    .replace(/ri/g, 'r')
    .normalize('NFC');
}

export type SearchKind = 'lesson' | 'term' | 'module' | 'page';
export type SearchDoc = {
  id: string;
  kind: SearchKind;
  title: string;
  /** IAST and Devanagari forms, pronunciation, alternative spellings. */
  names?: string;
  text: string;
  url: string;
  hint?: string;
};

/** A short excerpt around the first matching word, for the results list. */
export function snippet(text: string, query: string, len = 140): string {
  const q = normalizeTerm(query.trim().split(/\s+/)[0] ?? '');
  if (!q) return text.slice(0, len);
  const words = text.split(/(\s+)/);
  let pos = 0, hit = -1;
  for (const w of words) {
    if (hit < 0 && normalizeTerm(w).includes(q)) hit = pos;
    pos += w.length;
  }
  if (hit < 0) return text.length > len ? `${text.slice(0, len).replace(/\s+\S*$/, '')}…` : text;
  const start = Math.max(0, hit - 40);
  const cut = start + len < text.length;
  let piece = text.slice(start, start + len);
  if (start > 0) piece = piece.replace(/^\S*\s+/, '');
  if (cut) piece = piece.replace(/\s+\S*$/, '');
  return `${start > 0 ? '…' : ''}${piece}${cut ? '…' : ''}`;
}
