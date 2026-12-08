import { describe, expect, it } from 'vitest';
import type { Dosha } from '@/content/schema';
import { boundariesAround, energyRatio, lifeStage, QUARTER_STEPS, seasonStarts, threeStarts, tideDate, tideLevel, tidePhase } from './year';
import { DOSHA_CYCLE, SIX } from './seasons';
import { addDays } from './dates';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const NORTH = { seasonModel: 'indian-six', hemisphere: 'north' } as const;

describe('season starts where the learner lives', () => {
  it('uses the classical dates in the north and moves them six months in the south', () => {
    expect(seasonStarts(NORTH).shishira).toEqual({ month: 1, day: 15 });
    expect(seasonStarts({ ...NORTH, hemisphere: 'south' }).shishira).toEqual({ month: 7, day: 15 });
    expect(seasonStarts({ ...NORTH, hemisphere: 'south' }).grishma).toEqual({ month: 11, day: 15 });
    expect(seasonStarts({ ...NORTH, hemisphere: 'south' }).varsha).toEqual({ month: 1, day: 15 });
    expect(threeStarts('south').vata).toEqual({ month: 4, day: 1 });
  });

  it('uses the learner’s own dates when they set them', () => {
    const custom = Object.fromEntries(SIX.map((s, i) => [s, { month: i * 2 + 2, day: 1 }])) as Parameters<typeof seasonStarts>[0]['custom'];
    expect(seasonStarts({ seasonModel: 'custom', hemisphere: 'south', custom }).vasanta).toEqual({ month: 4, day: 1 });
  });
});

describe('the doshas’ yearly tides', () => {
  it('each dosha builds, flares and settles in its classical seasons', () => {
    for (const d of DOSHAS) {
      const b = SIX.indexOf(DOSHA_CYCLE[d].builds) * 4;
      expect(tidePhase(d, b), d).toBe('builds');
      expect(tidePhase(d, (b + 4) % 24), d).toBe('flares');
      expect(SIX[Math.floor(((b + 4) % 24) / 4)], d).toBe(DOSHA_CYCLE[d].flares);
      expect(tidePhase(d, (b + 8) % 24), d).toBe('settles');
      expect(SIX[Math.floor(((b + 8) % 24) / 4)], d).toBe(DOSHA_CYCLE[d].settles);
      expect(tidePhase(d, (b + 12) % 24), d).toBe('rest');
    }
  });

  it('peaks in the flare season, at the height of 1, and rests at 0.2', () => {
    for (const d of DOSHAS) {
      const levels = Array.from({ length: 96 }, (_, i) => tideLevel(d, i / 4));
      const top = levels.indexOf(Math.max(...levels)) / 4;
      expect(SIX[Math.floor(top / 4)], d).toBe(DOSHA_CYCLE[d].flares);
      expect(Math.max(...levels)).toBeCloseTo(1, 5);
      expect(Math.min(...levels)).toBeCloseTo(0.2, 5);
      const b = SIX.indexOf(DOSHA_CYCLE[d].builds) * 4;
      expect(tideLevel(d, b + 2)).toBeGreaterThan(tideLevel(d, b));
      expect(tideLevel(d, b + 10)).toBeLessThan(tideLevel(d, b + 6));
    }
  });

  it('dates each half-month from the start of śiśira', () => {
    const starts = seasonStarts(NORTH);
    expect([0, 1, 2, 3, 4, 23].map((p) => tideDate(p, starts, 2027))).toEqual(['2027-01-15', '2027-02-01', '2027-02-15', '2027-03-01', '2027-03-15', '2028-01-01']);
    expect(tideDate(0, seasonStarts({ ...NORTH, hemisphere: 'south' }), 2027)).toBe('2027-07-15');
  });
});

describe('junctions', () => {
  it('finds the junction under way, or the next one', () => {
    const mid = boundariesAround({ y: 2027, m: 2, d: 20 }, NORTH);
    expect(mid.list[mid.current]).toMatchObject({ from: 'shishira', to: 'vasanta', date: '2027-03-15' });
    // Inside the first week of a new season, the junction that has just begun is still the current one.
    const inside = boundariesAround({ y: 2027, m: 3, d: 21 }, NORTH);
    expect(inside.list[inside.current]!.date).toBe('2027-03-15');
    const after = boundariesAround({ y: 2027, m: 3, d: 22 }, NORTH);
    expect(after.list[after.current]!.date).toBe('2027-05-15');
    expect(after.list[after.current - 1]!.date).toBe('2027-03-15');
  });

  it('follows the three-season model and the southern hemisphere', () => {
    const t = boundariesAround({ y: 2027, m: 8, d: 1 }, { seasonModel: 'temperate-three', hemisphere: 'north' });
    expect(t.model).toBe('temperate-three');
    expect(t.list[t.current]).toMatchObject({ from: 'pitta', to: 'vata', date: '2027-10-01' });
    const s = boundariesAround({ y: 2027, m: 8, d: 1 }, { seasonModel: 'indian-six', hemisphere: 'south' });
    expect(s.list[s.current]).toMatchObject({ from: 'shishira', to: 'vasanta', date: '2027-09-15' });
  });

  it('spreads the four quarter steps over the fourteen days, with a pause between each', () => {
    expect(QUARTER_STEPS[0]).toBe(-7);
    expect(QUARTER_STEPS[3]).toBeLessThanOrEqual(6);
    for (let i = 1; i < 4; i++) expect(QUARTER_STEPS[i]! - QUARTER_STEPS[i - 1]!).toBeGreaterThanOrEqual(2);
    expect(addDays('2027-03-15', QUARTER_STEPS[0])).toBe('2027-03-08');
  });
});

describe('the seasons of a life', () => {
  it('gives each classic’s stages and doshas, which disagree between 16 and 30 and between 60 and 70', () => {
    expect(lifeStage(8)).toMatchObject({ sushruta: 'child', charaka: 'young', doshas: { sushruta: 'kapha', charaka: 'kapha' } });
    expect(lifeStage(20).doshas).toEqual({ sushruta: 'pitta', charaka: 'kapha' });
    expect(lifeStage(45).doshas).toEqual({ sushruta: 'pitta', charaka: 'pitta' });
    expect(lifeStage(65)).toMatchObject({ sushruta: 'middle', charaka: 'old' });
    expect(lifeStage(75).doshas).toEqual({ sushruta: 'vata', charaka: 'vata' });
    expect(lifeStage(16).sushruta).toBe('middle');
    expect(lifeStage(60).charaka).toBe('old');
  });

  it('follows the shape of the energy study: a peak at one, adult by 20, steady to 60, lower in the 90s', () => {
    expect(energyRatio(1)).toBeCloseTo(1.5);
    expect(energyRatio(20)).toBeCloseTo(1);
    expect(energyRatio(40)).toBeCloseTo(1);
    expect(energyRatio(95)).toBeCloseTo(0.76);
    expect(energyRatio(10)!).toBeGreaterThan(1);
    expect(energyRatio(80)!).toBeLessThan(1);
    expect(energyRatio(99)).toBeNull();
  });
});
