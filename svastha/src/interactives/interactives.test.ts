/** The rules behind the Module 2 and 3 interactives. */
import { describe, expect, it } from 'vitest';
import { ELEMENTS, GUNA_PRESET, SCENARIOS, type ElementId } from '@/content/visuals/m02';
import { DOSHA_SEATS, SIM_INPUTS, SIM_PRESETS, SUBDOSHAS } from '@/content/visuals/m03';
import { DOSHA_CYCLE } from '@/engine/seasons';
import { closestMatch, combine, remedyEffect, weigh } from './m02/logic';
import { defaultChoices, levelOf, meterFill, simulate } from './m03/simulate';
import { doshasAt, FIND_ORDER, LAYER_SEATS } from './m03/bodymap';
import { SEAT_POINTS } from '@/art/body';

describe('guna sliders', () => {
  it('heavy, cold, oily and smooth finds ice cream', () => {
    expect(closestMatch(GUNA_PRESET, 'food')?.match.id).toBe('ice-cream');
  });
  it('finds nothing without a choice, and nothing that clashes', () => {
    expect(closestMatch([], 'food')).toBeNull();
    // Hot and sharp clash with every cold, slow feeling; anger is the only fit.
    expect(closestMatch(['ushna', 'tikshna'], 'feeling')?.match.id).toBe('anger');
  });
});

describe('rebalance it', () => {
  /** Every subset of a scenario's remedies, by bitmask. */
  const subsets = (n: number) => Array.from({ length: 2 ** n }, (_, m) => m);

  it.each(SCENARIOS.map((s) => [s.id, s] as const))('%s can be brought level, and starts tipped', (_, sc) => {
    expect(weigh(sc, new Set()).tilt).toBe(sc.qualities.length);
    const level = subsets(sc.remedies.length).filter((m) => weigh(sc, new Set(sc.remedies.filter((_, i) => m & (1 << i)).map((r) => r.id))).tilt === 0);
    expect(level.length).toBeGreaterThan(0);
  });

  it.each(SCENARIOS.map((s) => [s.id, s] as const))('%s has remedies that add and remedies that balance', (_, sc) => {
    const effects = sc.remedies.map((r) => remedyEffect(sc, r.qualities));
    expect(effects).toContain('adds');
    expect(effects).toContain('balances');
  });

  it('a like quality tips the scale further', () => {
    const sc = SCENARIOS[0]!;
    const like = sc.remedies.find((r) => remedyEffect(sc, r.qualities) === 'adds')!;
    expect(weigh(sc, new Set([like.id])).tilt).toBeGreaterThan(sc.qualities.length);
  });
});

describe('element combiner', () => {
  it('works in either order, for every pair', () => {
    const ids = ELEMENTS.map((e) => e.id);
    for (const a of ids) for (const b of ids) {
      if (a === b) continue;
      expect(combine(a, b), `${a}+${b}`).toBeTruthy();
      expect(combine(a, b)).toBe(combine(b, a));
    }
  });
  it('makes the three doshas from the classical pairs', () => {
    const pair = (a: ElementId, b: ElementId) => combine(a, b)?.dosha;
    expect(pair('air', 'space')).toBe('vata');
    expect(pair('water', 'fire')).toBe('pitta');
    expect(pair('earth', 'water')).toBe('kapha');
    expect(pair('fire', 'earth')).toBeUndefined();
  });
});

describe('dosha balance simulator', () => {
  it('a plain day pushes nothing but the steadying effects of good food and exercise', () => {
    const s = simulate(null, defaultChoices());
    expect(s.vata.total).toBe(-1);
    expect(s.pitta.total).toBe(0);
    expect(s.kapha.total).toBe(-1);
  });

  it('each season flares, builds and settles the doshas of the classical cycle', () => {
    for (const [d, c] of Object.entries(DOSHA_CYCLE) as [keyof typeof DOSHA_CYCLE, (typeof DOSHA_CYCLE)['vata']][]) {
      const base = simulate(null, defaultChoices())[d].total;
      expect(simulate(c.flares, defaultChoices())[d].total - base, `${d} flares in ${c.flares}`).toBe(2);
      expect(simulate(c.builds, defaultChoices())[d].total - base, `${d} builds in ${c.builds}`).toBe(1);
      expect(simulate(c.settles, defaultChoices())[d].total - base, `${d} settles in ${c.settles}`).toBe(-1);
    }
  });

  it('the monsoon journey raises Vata highest, and explains every push', () => {
    const p = SIM_PRESETS.find((x) => x.id === 'monsoon')!;
    const s = simulate(p.season ?? null, { ...defaultChoices(), ...p.choices });
    expect(levelOf(s.vata.total)).toBe(3);
    expect(s.vata.total).toBeGreaterThan(s.pitta.total);
    expect(s.vata.total).toBeGreaterThan(s.kapha.total);
    for (const push of s.vata.pushes) expect(push.why.en.length).toBeGreaterThan(10);
  });

  it('every preset leads with the dosha it is named for', () => {
    const lead = { monsoon: 'vata', deadline: 'pitta', sofa: 'kapha' } as const;
    for (const [id, d] of Object.entries(lead)) {
      const p = SIM_PRESETS.find((x) => x.id === id)!;
      const s = simulate(p.season ?? null, { ...defaultChoices(), ...p.choices });
      const top = (Object.keys(s) as (keyof typeof s)[]).sort((a, b) => s[b].total - s[a].total)[0];
      expect(top, id).toBe(d);
    }
  });

  it('a steady day leaves every dosha settled or steady', () => {
    const p = SIM_PRESETS.find((x) => x.id === 'steady')!;
    const s = simulate(p.season ?? null, { ...defaultChoices(), ...p.choices });
    for (const d of ['vata', 'pitta', 'kapha'] as const) expect(levelOf(s[d].total), d).toBeLessThanOrEqual(1);
  });

  it('levels and meters', () => {
    expect([-2, -1, 0, 1, 2, 3, 9].map(levelOf)).toEqual([0, 0, 1, 2, 2, 3, 3]);
    expect(meterFill(-5)).toBeCloseTo(0.04);
    expect(meterFill(10)).toBe(1);
    expect(meterFill(20)).toBe(1);
  });

  it('an unknown option falls back to the first', () => {
    const id = SIM_INPUTS[0]!.id;
    expect(simulate(null, { ...defaultChoices(), [id]: 'nonsense' })).toEqual(simulate(null, defaultChoices()));
  });
});

describe('layered body map', () => {
  it('marks every seat of every dosha and sub-dosha, from head to toe, once', () => {
    for (const layer of ['doshas', 'subdoshas'] as const) {
      const seats = LAYER_SEATS[layer];
      expect(new Set(seats).size, layer).toBe(seats.length);
      const ys = seats.map((s) => SEAT_POINTS[s].y);
      expect([...ys].sort((a, b) => a - b), layer).toEqual(ys);
    }
    for (const d of ['vata', 'pitta', 'kapha'] as const) for (const s of DOSHA_SEATS[d].seats) expect(LAYER_SEATS.doshas, s).toContain(s);
    for (const s of SUBDOSHAS) expect(LAYER_SEATS.subdoshas, s.id).toContain(s.seat);
  });

  it('knows which doshas work in a place', () => {
    expect(doshasAt('doshas', 'stomach')).toEqual(['pitta', 'kapha']);
    expect(doshasAt('doshas', 'colon')).toEqual(['vata']);
    expect(doshasAt('subdoshas', 'stomach')).toEqual(['vata', 'pitta', 'kapha']);
    expect(doshasAt('subdoshas', 'colon')).toEqual([]);
  });

  it('Find it asks for all fifteen once, never the same dosha twice running', () => {
    expect(FIND_ORDER).toHaveLength(15);
    expect(new Set(FIND_ORDER.map((s) => s.id)).size).toBe(15);
    for (let i = 1; i < FIND_ORDER.length; i++) expect(FIND_ORDER[i]!.dosha).not.toBe(FIND_ORDER[i - 1]!.dosha);
  });
});

describe('natural urges (Module 6)', () => {
  it('each urge offers three different choices, one of them its own', async () => {
    const { URGES } = await import('@/content/visuals/m06');
    const { urgeChoices } = await import('./m06/urges');
    const positions = new Set<number>();
    URGES.forEach((u, i) => {
      const c = urgeChoices(i);
      expect(c).toHaveLength(3);
      expect(new Set(c.map((x) => x.from)).size, u.id).toBe(3);
      expect(c.filter((x) => x.correct).map((x) => x.from), u.id).toEqual([u.id]);
      positions.add(c.findIndex((x) => x.correct));
    });
    expect(positions.size).toBe(3);
    expect(new Set(URGES.map((u) => u.held.en)).size).toBe(URGES.length);
  });
});

describe('breath pacer and meditation timer (Module 16)', () => {
  it('a paced breath moves in, hold, out, and a session is whole breaths', async () => {
    const { momentOf, sessionLength } = await import('./m16/BreathPacer');
    const p = { kind: 'paced', in: 4, hold: 2, out: 6 } as const;
    expect(momentOf(p, 0)).toMatchObject({ phase: 'in', breath: 0 });
    expect(momentOf(p, 4.5)).toMatchObject({ phase: 'hold', breath: 0 });
    expect(momentOf(p, 7)).toMatchObject({ phase: 'out', into: 1, length: 6 });
    expect(momentOf(p, 12)).toMatchObject({ phase: 'in', breath: 1 });
    expect(sessionLength(p, 3) % 12).toBe(0);
    expect(Math.abs(sessionLength(p, 3) - 180)).toBeLessThanOrEqual(6);
  });

  it('skull-shining breath runs its rounds of quick breaths out, each followed by a rest', async () => {
    const { momentOf, sessionLength } = await import('./m16/BreathPacer');
    const p = { kind: 'strokes', count: 20, every: 1, rest: 30, rounds: 3 } as const;
    expect(momentOf(p, 0.5)).toMatchObject({ phase: 'stroke', breath: 0, round: 0 });
    expect(momentOf(p, 19.5)).toMatchObject({ phase: 'stroke', breath: 19, round: 0 });
    expect(momentOf(p, 25)).toMatchObject({ phase: 'rest', round: 0 });
    expect(momentOf(p, 51)).toMatchObject({ phase: 'stroke', breath: 1, round: 1 });
    expect(sessionLength(p, 10)).toBe(150);
  });

  it('the streak counts days in a row, from today or, before today’s sitting, from yesterday', async () => {
    const { streakOf } = await import('./m16/MeditationTimer');
    const log = { '2026-12-06': ['meditation'], '2026-12-07': ['meditation'], '2026-12-08': ['meditation', 'walk'], '2026-12-04': ['meditation'] };
    expect(streakOf(log, '2026-12-08')).toBe(3);
    expect(streakOf(log, '2026-12-09')).toBe(3);
    expect(streakOf(log, '2026-12-10')).toBe(0);
    expect(streakOf({ ...log, '2026-12-09': ['walk'] }, '2026-12-09')).toBe(3);
  });
});
