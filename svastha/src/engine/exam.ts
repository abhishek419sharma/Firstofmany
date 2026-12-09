/**
 * The final exam: 40 questions drawn from the exam-eligible quiz questions of every lesson, by level in proportion to
 * the level's lessons, avoiding the questions of the previous attempt where the bank allows. 70% (28 of 40) passes.
 */
import { shuffle } from './random';

export const EXAM_SIZE = 40;
export const PASS_PERCENT = 70;
/** Correct answers needed to pass: 28 of 40. */
export const passMark = (size = EXAM_SIZE) => Math.ceil((size * PASS_PERCENT) / 100);

/**
 * Places per level, in proportion to each level's lessons (largest remainder, ties to the earlier level), so the
 * places always add up to the exam's size.
 */
export function examSplit(lessonsPerLevel: readonly number[], size = EXAM_SIZE): number[] {
  const total = lessonsPerLevel.reduce((s, n) => s + n, 0);
  const exact = lessonsPerLevel.map((n) => (n * size) / total);
  const out = exact.map(Math.floor);
  let left = size - out.reduce((s, n) => s + n, 0);
  const order = exact.map((x, i) => ({ i, r: x - Math.floor(x) })).sort((a, b) => b.r - a.r || a.i - b.i);
  for (const { i } of order) {
    if (left-- <= 0) break;
    out[i]! += 1;
  }
  return out;
}

export type BankQuestion = { id: string; level: number };

/**
 * Draws the exam: for each level its share of places, questions not in the previous attempt first, in a seeded
 * shuffle. A level short of questions gives its places to the rest of the bank, fresh questions first. The result
 * is in course order (level by level), so the exam walks through the course.
 */
export function drawExam(bank: readonly BankQuestion[], split: readonly number[], seed: number, previous: readonly string[] = []): string[] {
  const prev = new Set(previous);
  const fresh = (qs: readonly BankQuestion[]) => [...qs.filter((q) => !prev.has(q.id)), ...qs.filter((q) => prev.has(q.id))];
  const chosen = new Set<string>();
  let short = 0;
  split.forEach((n, i) => {
    const pool = fresh(shuffle(bank.filter((q) => q.level === i + 1), seed + i + 1));
    const take = pool.slice(0, n);
    take.forEach((q) => chosen.add(q.id));
    short += n - take.length;
  });
  if (short > 0) {
    for (const q of fresh(shuffle(bank.filter((x) => !chosen.has(x.id)), seed)).slice(0, short)) chosen.add(q.id);
  }
  return bank.filter((q) => chosen.has(q.id)).map((q) => q.id);
}

export type ExamResult = { correct: number; total: number; percent: number; passed: boolean };

export function examResult(correct: number, total = EXAM_SIZE): ExamResult {
  return { correct, total, percent: total ? Math.round((correct * 100) / total) : 0, passed: correct >= passMark(total) };
}

/** A serial for the certificate, from its date and the learner's name: readable, and the same for the same input. */
export function certificateSerial(issuedAt: string, name: string, salt: number): string {
  let h = 0x811c9dc5 ^ salt;
  for (const ch of `${issuedAt}|${name.trim().toLowerCase()}`) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  const code = h.toString(36).toUpperCase().padStart(7, '0').slice(-7);
  return `SV-${issuedAt.slice(0, 4)}-${code.slice(0, 3)}-${code.slice(3)}`;
}
