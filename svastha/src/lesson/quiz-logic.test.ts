import { describe, expect, it } from 'vitest';
import type { QuizQuestion } from '@/content/schema';
import { decodeAnswer, encodeAnswer, isCorrect, type Answer } from './quiz-logic';

const t = (en: string) => ({ en });
const opt = (correct: boolean) => ({ text: t(correct ? 'right' : 'wrong'), correct, why: t('because') });

const SINGLE: QuizQuestion = { id: 'q-single', kind: 'single', prompt: t('Pick one'), options: [opt(false), opt(true), opt(false)] };
const MULTI: QuizQuestion = { id: 'q-multi', kind: 'multi', prompt: t('Pick some'), options: [opt(true), opt(false), opt(true), opt(false)] };
const TF: QuizQuestion = { id: 'q-tf', kind: 'true-false', prompt: t('True?'), answer: false, whyTrue: t('no'), whyFalse: t('yes') };
const ORDER: QuizQuestion = { id: 'q-order', kind: 'order', prompt: t('Order'), items: ['a', 'b', 'c'].map((x) => ({ text: t(x), why: t(x) })) };
const MATCH: QuizQuestion = { id: 'q-match', kind: 'match', prompt: t('Match'), pairs: ['a', 'b', 'c'].map((x) => ({ left: t(x), right: t(x), why: t(x) })) };

describe('saved quiz answers', () => {
  it('read back as the same answer, right or wrong', () => {
    const cases: [QuizQuestion, Answer][] = [
      [SINGLE, { kind: 'single', chosen: 1 }],
      [SINGLE, { kind: 'single', chosen: 0 }],
      [MULTI, { kind: 'multi', chosen: [0, 2] }],
      [MULTI, { kind: 'multi', chosen: [] }],
      [TF, { kind: 'true-false', chosen: false }],
      [TF, { kind: 'true-false', chosen: true }],
      [ORDER, { kind: 'order', order: [0, 1, 2] }],
      [ORDER, { kind: 'order', order: [2, 0, 1] }],
      [MATCH, { kind: 'match', picks: [0, 1, 2] }],
      [MATCH, { kind: 'match', picks: [1, 0, 2] }],
    ];
    for (const [q, a] of cases) {
      const back = decodeAnswer(q, encodeAnswer(a));
      expect(back, `${q.id} ${encodeAnswer(a)}`).toBeTruthy();
      expect(isCorrect(q, back!), q.id).toBe(isCorrect(q, a));
      expect(encodeAnswer(back!)).toBe(encodeAnswer(a));
    }
  });

  it('keeps a multiple choice in the same marking whatever order it was ticked in', () => {
    const back = decodeAnswer(MULTI, encodeAnswer({ kind: 'multi', chosen: [2, 0] }));
    expect(isCorrect(MULTI, back!)).toBe(true);
  });

  it('refuses a saved answer that does not fit the question', () => {
    expect(decodeAnswer(SINGLE, '')).toBeNull();
    expect(decodeAnswer(SINGLE, 'x')).toBeNull();
    expect(decodeAnswer(TF, 'maybe')).toBeNull();
    expect(decodeAnswer(ORDER, '0,1')).toBeNull();
    expect(decodeAnswer(MATCH, '0,1,2,3')).toBeNull();
  });
});
