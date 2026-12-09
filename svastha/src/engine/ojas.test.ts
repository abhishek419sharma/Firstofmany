import { describe, expect, it } from 'vitest';
import { OJAS_HABITS } from '@/content/visuals/m06';
import { RASAYANA_HABITS, SPOKES } from '@/content/visuals/m18';
import { OJAS_START, ojasBand, ojasLevel, RASAYANA_FULL, rasayanaLevel } from './ojas';

const builders = OJAS_HABITS.filter((h) => h.effect > 0);
const drainers = OJAS_HABITS.filter((h) => h.effect < 0);

describe('ojas meter', () => {
  it('starts steady, at half full, with nothing chosen', () => {
    expect(ojasLevel([])).toBe(OJAS_START);
    expect(ojasBand(ojasLevel([]))).toBe('steady');
  });
  it('every builder fills it, and every drainer empties it', () => {
    expect(ojasLevel(builders.map((h) => h.effect))).toBe(100);
    expect(ojasBand(ojasLevel(builders.map((h) => h.effect)))).toBe('full');
    expect(ojasLevel(drainers.map((h) => h.effect))).toBe(0);
    expect(ojasBand(ojasLevel(drainers.map((h) => h.effect)))).toBe('low');
  });
  it('a builder and a drainer of the same weight cancel out', () => {
    const sleep = builders.find((h) => h.id === 'sleep')!;
    const stress = drainers.find((h) => h.id === 'stress')!;
    expect(sleep.effect).toBe(-stress.effect);
    expect(ojasLevel([sleep.effect, stress.effect])).toBe(OJAS_START);
  });
  it('one habit alone never leaves the steady band, so no single choice decides the day', () => {
    for (const h of OJAS_HABITS) expect(ojasBand(ojasLevel([h.effect])), h.id).toBe('steady');
  });
  it('has builders and drainers, each with a reason', () => {
    expect(builders.length).toBeGreaterThanOrEqual(4);
    expect(drainers.length).toBeGreaterThanOrEqual(4);
    expect(new Set(OJAS_HABITS.map((h) => h.id)).size).toBe(OJAS_HABITS.length);
    for (const h of OJAS_HABITS) expect(h.effect, h.id).not.toBe(0);
  });
});

describe('rasayana level', () => {
  it('starts empty, fills with the week, and is full at four habits kept every day', () => {
    expect(rasayanaLevel(0)).toBe(0);
    expect(ojasBand(rasayanaLevel(0))).toBe('low');
    expect(rasayanaLevel(RASAYANA_FULL)).toBe(100);
    expect(rasayanaLevel(RASAYANA_FULL + 20)).toBe(100);
    expect(RASAYANA_FULL).toBe(4 * 7);
    for (let t = 1; t <= RASAYANA_FULL; t++) expect(rasayanaLevel(t)).toBeGreaterThan(rasayanaLevel(t - 1));
  });
  it('needs more than one habit to reach full, and one habit kept daily stays in the low band', () => {
    expect(ojasBand(rasayanaLevel(7))).toBe('low');
    expect(ojasBand(rasayanaLevel(14))).toBe('steady');
    expect(ojasBand(rasayanaLevel(21))).toBe('full');
  });
  it('offers a habit for every spoke of the wheel', () => {
    for (const s of SPOKES) expect(RASAYANA_HABITS.some((h) => h.spoke === s.id), s.id).toBe(true);
    expect(new Set(RASAYANA_HABITS.map((h) => h.id)).size).toBe(RASAYANA_HABITS.length);
    expect(RASAYANA_HABITS.length).toBe(8);
  });
});
