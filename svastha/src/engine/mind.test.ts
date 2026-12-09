import { describe, expect, it } from 'vitest';
import { GUNAS, MIRROR_STATEMENTS, type Rating } from '@/content/visuals/m13';
import { mirrorComplete, mirrorLead, mirrorMix, mirrorNeedsCare, mirrorScores, type MirrorAnswers } from './mind';

const all = (r: Rating): MirrorAnswers => Object.fromEntries(MIRROR_STATEMENTS.map((s) => [s.id, r]));
const byGuna = (ratings: Record<'sattva' | 'rajas' | 'tamas', Rating>): MirrorAnswers =>
  Object.fromEntries(MIRROR_STATEMENTS.map((s) => [s.id, ratings[s.guna]]));

describe('Guna Mirror scoring', () => {
  it('has four statements for each quality, with one about loss of interest', () => {
    for (const g of GUNAS) expect(MIRROR_STATEMENTS.filter((s) => s.guna === g), g).toHaveLength(4);
    expect(new Set(MIRROR_STATEMENTS.map((s) => s.id)).size).toBe(12);
    expect(MIRROR_STATEMENTS.filter((s) => s.interest).map((s) => s.guna)).toEqual(['tamas']);
  });

  it('counts each quality from 0 to 8', () => {
    expect(mirrorScores({})).toEqual({ sattva: 0, rajas: 0, tamas: 0 });
    expect(mirrorScores(all('often'))).toEqual({ sattva: 8, rajas: 8, tamas: 8 });
    expect(mirrorScores(byGuna({ sattva: 'often', rajas: 'sometimes', tamas: 'rarely' }))).toEqual({ sattva: 8, rajas: 4, tamas: 0 });
  });

  it('is complete only when all twelve are answered', () => {
    expect(mirrorComplete(all('rarely'))).toBe(true);
    const some = all('rarely');
    delete some.t4;
    expect(mirrorComplete(some)).toBe(false);
  });

  it('turns the scores into a mix that adds up to 100', () => {
    expect(mirrorMix({ sattva: 0, rajas: 0, tamas: 0 })).toEqual({ sattva: 34, rajas: 33, tamas: 33 });
    expect(mirrorMix({ sattva: 8, rajas: 4, tamas: 0 })).toEqual({ sattva: 60, rajas: 33, tamas: 7 });
    for (const s of [0, 3, 8]) for (const r of [0, 5, 8]) for (const t of [1, 2, 7]) {
      const m = mirrorMix({ sattva: s, rajas: r, tamas: t });
      expect(m.sattva + m.rajas + m.tamas).toBe(100);
    }
  });

  it('names a lead only when one quality scored most', () => {
    expect(mirrorLead({ sattva: 6, rajas: 2, tamas: 2 })).toBe('sattva');
    expect(mirrorLead({ sattva: 2, rajas: 5, tamas: 4 })).toBe('rajas');
    expect(mirrorLead({ sattva: 4, rajas: 4, tamas: 1 })).toBeNull();
    expect(mirrorLead({ sattva: 0, rajas: 0, tamas: 0 })).toBeNull();
  });

  it('advises seeing a doctor for lasting loss of interest or heavy tamas', () => {
    const calm = byGuna({ sattva: 'often', rajas: 'rarely', tamas: 'rarely' });
    expect(mirrorNeedsCare(calm, mirrorScores(calm))).toBe(false);
    const interest = { ...calm, t4: 'often' as const };
    expect(mirrorNeedsCare(interest, mirrorScores(interest))).toBe(true);
    const heavy = byGuna({ sattva: 'rarely', rajas: 'rarely', tamas: 'sometimes' });
    heavy.t1 = 'often';
    heavy.t2 = 'often';
    expect(mirrorScores(heavy).tamas).toBe(6);
    expect(mirrorNeedsCare(heavy, mirrorScores(heavy))).toBe(true);
  });
});
