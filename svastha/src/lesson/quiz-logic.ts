/**
 * Quiz answers and marking. Options are shown in a seeded shuffle, but answers always store original indices,
 * so marking and the saved record never depend on the display order.
 */
import type { QuizQuestion } from '@/content/schema';
import { shuffle, hashString } from '@/engine/random';

export type Answer =
  | { kind: 'single'; chosen: number }
  | { kind: 'multi'; chosen: number[] }
  | { kind: 'true-false'; chosen: boolean }
  | { kind: 'order'; order: number[] }
  | { kind: 'match'; picks: number[] };

const seedFor = (q: QuizQuestion, attempt: number) => hashString(`${q.id}#${attempt}`);
const isIdentity = (xs: number[]) => xs.every((x, i) => x === i);

/** Display order of options (single, multi) or of the right-hand choices (match). */
export function displayOrder(q: QuizQuestion, attempt: number): number[] {
  const n = q.kind === 'single' || q.kind === 'multi' ? q.options.length : q.kind === 'match' ? q.pairs.length : q.kind === 'order' ? q.items.length : 2;
  const base = Array.from({ length: n }, (_, i) => i);
  if (q.kind === 'true-false') return base;
  const s = shuffle(base, seedFor(q, attempt));
  // An ordering question must never start in the right order; a match should not line up either.
  if ((q.kind === 'order' || q.kind === 'match') && isIdentity(s)) return [...s.slice(1), s[0]!];
  return s;
}

export function isCorrect(q: QuizQuestion, a: Answer): boolean {
  switch (q.kind) {
    case 'single':
      return a.kind === 'single' && q.options[a.chosen]?.correct === true;
    case 'multi': {
      if (a.kind !== 'multi') return false;
      const want = q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
      return want.length === a.chosen.length && want.every((i) => a.chosen.includes(i));
    }
    case 'true-false':
      return a.kind === 'true-false' && a.chosen === q.answer;
    case 'order':
      return a.kind === 'order' && a.order.length === q.items.length && isIdentity(a.order);
    case 'match':
      return a.kind === 'match' && a.picks.length === q.pairs.length && isIdentity(a.picks);
  }
}

/** For multi: some right, none wrong, but not all. */
export function isPartly(q: QuizQuestion, a: Answer): boolean {
  if (q.kind !== 'multi' || a.kind !== 'multi') return false;
  const right = a.chosen.filter((i) => q.options[i]?.correct).length;
  const wrong = a.chosen.length - right;
  return right > 0 && wrong === 0 && !isCorrect(q, a);
}

/** A compact string for the saved attempt record. */
export function encodeAnswer(a: Answer): string {
  switch (a.kind) {
    case 'single': return String(a.chosen);
    case 'multi': return [...a.chosen].sort((x, y) => x - y).join(',');
    case 'true-false': return String(a.chosen);
    case 'order': return a.order.join(',');
    case 'match': return a.picks.join(',');
  }
}

/** The saved string read back as an answer to this question (the inverse of encodeAnswer). */
export function decodeAnswer(q: QuizQuestion, s: string): Answer | null {
  const nums = () => (s ? s.split(',').map(Number) : []);
  switch (q.kind) {
    case 'single': return s !== '' && Number.isInteger(Number(s)) ? { kind: 'single', chosen: Number(s) } : null;
    case 'multi': return { kind: 'multi', chosen: nums() };
    case 'true-false': return s === 'true' || s === 'false' ? { kind: 'true-false', chosen: s === 'true' } : null;
    case 'order': return nums().length === q.items.length ? { kind: 'order', order: nums() } : null;
    case 'match': return nums().length === q.pairs.length ? { kind: 'match', picks: nums() } : null;
  }
}
