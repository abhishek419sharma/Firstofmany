import { describe, expect, it } from 'vitest';
import { FORMULAS, HERB_BY_ID, VEHICLE_BY_ID } from '@/content/herbs';
import { blendEffects, blendPotency, blendSteps, blendTastes, percentages, ratioText, sameRatio, toStep, type BlendPart } from './herbs';

const blend = (id: string, parts?: number[]): BlendPart[] => {
  const f = FORMULAS.find((x) => x.id === id)!;
  return f.items.map((it, i) => ({ item: HERB_BY_ID[it.herb], parts: parts?.[i] ?? it.parts }));
};

describe('blend model', () => {
  it('rounds half away from zero, the same on both sides', () => {
    expect([toStep(0.5), toStep(-0.5), toStep(0.49), toStep(-0.49), toStep(1.5), toStep(-3), toStep(-0)]).toEqual([1, -1, 0, 0, 2, -2, 0]);
    expect(Object.is(toStep(-0.2), -0)).toBe(false);
  });

  it('CCF tea: cooling, calming Pitta most, as its tradition says', () => {
    const parts = blend('ccf-tea');
    expect(blendPotency(parts)).toBe(-1);
    expect(blendSteps(parts, VEHICLE_BY_ID['warm-water'])).toEqual(FORMULAS.find((f) => f.id === 'ccf-tea')!.effects);
  });

  it('trikatu: strongly pungent and heating, scraping Kapha', () => {
    const parts = blend('trikatu');
    expect(blendTastes(parts)).toEqual([{ taste: 'pungent', share: 1 }]);
    expect(blendPotency(parts)).toBeCloseTo(4 / 3);
    const steps = blendSteps(parts, VEHICLE_BY_ID.honey);
    expect(steps.kapha).toBe(-2);
    expect(steps.pitta).toBeGreaterThan(0);
  });

  it('triphala: the three fruits in equal parts calm all three doshas; potency balances out', () => {
    const parts = blend('triphala');
    expect(blendPotency(parts)).toBeCloseTo(1 / 3);
    expect(toStep(blendPotency(parts))).toBe(0);
    const steps = blendSteps(parts);
    expect(steps.vata).toBeLessThan(0);
    expect(steps.pitta).toBeLessThan(0);
    expect(steps.kapha).toBeLessThan(0);
  });

  it('more of one ingredient moves the blend towards it', () => {
    const even = blendEffects(blend('golden-milk', [1, 1, 1]));
    const peppery = blendEffects(blend('golden-milk', [1, 1, 6]));
    expect(peppery.pitta).toBeGreaterThan(even.pitta);
    expect(blendPotency(blend('golden-milk', [1, 1, 6]))).toBeGreaterThan(blendPotency(blend('golden-milk', [1, 1, 1])));
  });

  it('the vehicle nudges each dosha half a step, and the scale stays within ±2', () => {
    const bare = blendEffects(blend('golden-milk'));
    const milk = blendEffects(blend('golden-milk'), VEHICLE_BY_ID.milk);
    expect(milk.vata - bare.vata).toBeCloseTo(-0.5);
    expect(milk.kapha - bare.kapha).toBeCloseTo(0.5);
    const scraped = blendEffects(blend('trikatu'), VEHICLE_BY_ID.honey);
    expect(scraped.kapha).toBe(-2);
  });

  it('ingredients set to nothing are left out; an empty blend is neutral', () => {
    expect(blendEffects(blend('triphala', [0, 0, 1]))).toEqual(HERB_BY_ID.amalaki.effects);
    expect(blendEffects(blend('triphala', [0, 0, 0]))).toEqual({ vata: 0, pitta: 0, kapha: 0 });
    expect(blendTastes(blend('triphala', [0, 0, 0]))).toEqual([]);
    expect(blendPotency(blend('triphala', [0, 0, 0]))).toBe(0);
  });

  it('taste shares add up to one, and percentages to a hundred', () => {
    for (const f of FORMULAS) {
      const shares = blendTastes(blend(f.id)).map((t) => t.share);
      expect(shares.reduce((s, x) => s + x, 0), f.id).toBeCloseTo(1);
      expect(percentages(shares).reduce((s, x) => s + x, 0), f.id).toBe(100);
    }
    expect(percentages([1 / 3, 1 / 3, 1 / 3])).toEqual([34, 33, 33]);
    expect(percentages([])).toEqual([]);
  });

  it('writes and compares ratios', () => {
    expect(ratioText([4, 2, 1])).toBe('4 : 2 : 1');
    expect(ratioText([1, 0, 1])).toBe('1 : 1');
    expect(sameRatio([2, 2, 2], [1, 1, 1])).toBe(true);
    expect(sameRatio([2, 1, 1], [1, 1, 1])).toBe(false);
    expect(sameRatio([0, 0], [0, 0])).toBe(true);
  });
});
