import { describe, expect, it } from 'vitest';
import { certificateSerial, drawExam, EXAM_SIZE, examResult, examSplit, passMark, type BankQuestion } from './exam';

/** Lessons per level in the course: 17, 12, 15, 8, 13, 14 and 4. */
const LESSONS = [17, 12, 15, 8, 13, 14, 4];
const SPLIT = examSplit(LESSONS);
/** A bank of 12 questions a level, in course order. */
const BANK: BankQuestion[] = LESSONS.flatMap((_, i) => Array.from({ length: 12 }, (_, k) => ({ id: `L${i + 1}-q${k}`, level: i + 1 })));
const levelOf = (id: string) => Number(id.slice(1, id.indexOf('-')));

describe('final exam', () => {
  it('splits 40 places by level in proportion to the lessons', () => {
    expect(SPLIT).toEqual([8, 6, 7, 4, 6, 7, 2]);
    expect(examSplit([1, 1, 1], 10)).toEqual([4, 3, 3]);
    expect(examSplit([5], 40)).toEqual([40]);
  });

  it('passes at 70%: 28 of 40', () => {
    expect(passMark()).toBe(28);
    expect(examResult(28)).toEqual({ correct: 28, total: 40, percent: 70, passed: true });
    expect(examResult(27).passed).toBe(false);
    expect(examResult(27).percent).toBe(68);
  });

  it('draws 40 different questions, each level its share, in course order', () => {
    const ids = drawExam(BANK, SPLIT, 7);
    expect(ids).toHaveLength(EXAM_SIZE);
    expect(new Set(ids).size).toBe(EXAM_SIZE);
    const per = SPLIT.map((_, i) => ids.filter((id) => levelOf(id) === i + 1).length);
    expect(per).toEqual(SPLIT);
    expect(ids.map(levelOf)).toEqual([...ids.map(levelOf)].sort((a, b) => a - b));
  });

  it('gives the same draw for the same seed, and a different one for another', () => {
    expect(drawExam(BANK, SPLIT, 7)).toEqual(drawExam(BANK, SPLIT, 7));
    expect(drawExam(BANK, SPLIT, 8)).not.toEqual(drawExam(BANK, SPLIT, 7));
  });

  it('avoids the previous attempt’s questions while the bank allows', () => {
    const first = drawExam(BANK, SPLIT, 1);
    const second = drawExam(BANK, SPLIT, 2, first);
    // Level 1 has 12 questions for 8 places: 4 fresh ones, then 4 repeats. Level 7 has 10 fresh for 2 places.
    const repeats = second.filter((id) => first.includes(id));
    const perLevel = SPLIT.map((n) => Math.max(0, n - (12 - n)));
    expect(repeats).toHaveLength(perLevel.reduce((s, n) => s + n, 0));
    expect(second.filter((id) => levelOf(id) === 7).some((id) => first.includes(id))).toBe(false);
  });

  it('fills a level short of questions from the rest of the bank', () => {
    const thin = BANK.filter((q) => q.level !== 4 || q.id.endsWith('q0'));
    const ids = drawExam(thin, SPLIT, 3);
    expect(ids).toHaveLength(EXAM_SIZE);
    expect(new Set(ids).size).toBe(EXAM_SIZE);
    expect(ids.filter((id) => levelOf(id) === 4)).toEqual(['L4-q0']);
  });

  it('makes a readable certificate serial, the same for the same input', () => {
    const s = certificateSerial('2026-12-09T10:00:00.000Z', 'Asha', 42);
    expect(s).toMatch(/^SV-2026-[0-9A-Z]{3}-[0-9A-Z]{4}$/);
    expect(certificateSerial('2026-12-09T10:00:00.000Z', ' asha ', 42)).toBe(s);
    expect(certificateSerial('2026-12-09T10:00:00.000Z', 'Asha', 43)).not.toBe(s);
  });
});
