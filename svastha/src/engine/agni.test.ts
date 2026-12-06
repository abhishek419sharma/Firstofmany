import { describe, expect, it } from 'vitest';
import { AGNI_RULES, DEFAULT_INPUTS, simulateAgni, startingTendencies, type AgniInputs } from './agni';

const meal = (patch: Partial<AgniInputs>): AgniInputs => ({ ...DEFAULT_INPUTS, ...patch });

describe('digestive fire simulator (lesson 5.2)', () => {
  it('starts from the Prakriti shares, or evenly with no result', () => {
    expect(startingTendencies()).toEqual({ vishama: 0.5, tikshna: 0.5, manda: 0.5 });
    expect(startingTendencies({ vata: 60, pitta: 30, kapha: 10 })).toEqual({ vishama: 0.9, tikshna: 0.45, manda: 0.15 });
  });

  it('a warm meal of the right size, eaten hungry and calm, keeps the fire balanced', () => {
    const r = simulateAgni(DEFAULT_INPUTS);
    expect(r.state).toBe('sama');
    expect(r.scores.ama).toBe(0);
    expect(r.tips).toEqual([]);
  });

  it('each mood pushes the fire the classical way: worry irregular, anger sharp, grief slow', () => {
    expect(simulateAgni(meal({ mood: 'anxious' })).state).toBe('vishama');
    expect(simulateAgni(meal({ mood: 'angry' })).state).toBe('tikshna');
    expect(simulateAgni(meal({ mood: 'low' })).state).toBe('manda');
  });

  it('eating before the last meal is digested leaves the most ama of any single choice', () => {
    const one = (patch: Partial<AgniInputs>) => simulateAgni(meal({ temperature: 'room', ...patch })).scores.ama;
    const adhyashana = one({ timing: 'undigested' });
    for (const patch of [{ size: 'large' }, { temperature: 'iced' }, { timing: 'late' }, { timing: 'skipped' }, { mood: 'anxious' }] as Partial<AgniInputs>[]) {
      expect(one(patch), JSON.stringify(patch)).toBeLessThan(adhyashana);
    }
    expect(simulateAgni(meal({ timing: 'undigested' })).state).not.toBe('sama');
  });

  it('a large, heavy, iced feast slows the fire and leaves ama; ginger, warm water and a walk help', () => {
    const feast = meal({ size: 'large', heaviness: 'heavy', temperature: 'iced', timing: 'late' });
    const r = simulateAgni(feast);
    expect(r.state).toBe('manda');
    expect(r.tips).toHaveLength(3);
    const helped = simulateAgni({ ...feast, ginger: true, warmWater: true, walk: true });
    expect(helped.scores.manda).toBeLessThan(r.scores.manda);
    expect(helped.scores.ama).toBeLessThan(r.scores.ama);
  });

  it('a tie names both states, and no score drops below zero', () => {
    const r = simulateAgni(meal({ timing: 'undigested' }));
    expect(r.states).toEqual(['vishama', 'manda']);
    const calm = simulateAgni({ ...DEFAULT_INPUTS, ginger: true, warmWater: true, walk: true });
    for (const v of Object.values(calm.scores)) expect(v).toBeGreaterThanOrEqual(0);
  });

  it('the same skipped meal tips a Pitta constitution into sharp agni but leaves a Kapha one balanced', () => {
    const skipped = meal({ timing: 'skipped' });
    expect(simulateAgni(skipped, { vata: 15, pitta: 70, kapha: 15 }).state).toBe('tikshna');
    expect(simulateAgni(skipped, { vata: 15, pitta: 15, kapha: 70 }).state).toBe('sama');
  });

  it('rule ids are unique', () => {
    expect(new Set(AGNI_RULES.map((r) => r.id)).size).toBe(AGNI_RULES.length);
  });
});
