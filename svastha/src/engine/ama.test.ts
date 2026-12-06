import { describe, expect, it } from 'vitest';
import { fireAt, RUSHED_DAY, simulateDay, STEADY_DAY, SUPPER_TIMES, type DayPlan } from './ama';

describe('ama through the day (lesson 5.3)', () => {
  it('the fire is strongest at midday and weakest in the small hours', () => {
    expect(fireAt(12)).toBeGreaterThan(fireAt(8));
    expect(fireAt(12)).toBeGreaterThan(fireAt(20));
    expect(fireAt(27)).toBe(fireAt(3));
    expect(Math.min(...Array.from({ length: 24 }, (_, h) => fireAt(h)))).toBe(fireAt(4));
  });

  it('a steady day clears by morning; a rushed day does not', () => {
    const steady = simulateDay(STEADY_DAY);
    expect(steady.morning.level).toBe('clear');
    expect(steady.onTop).toEqual([]);
    const rushed = simulateDay(RUSHED_DAY);
    expect(rushed.morning.level).toBe('heavy');
    expect(rushed.onTop).toContain('dinner');
    expect(rushed.fullHours).toBeGreaterThan(4);
  });

  it('the same supper eaten later leaves more ama by morning', () => {
    const at = (dinnerAt: number) => simulateDay({ ...STEADY_DAY, dinner: 'heavy', dinnerAt }).morning.ama;
    for (let i = 1; i < SUPPER_TIMES.length; i++) expect(at(SUPPER_TIMES[i]!)).toBeGreaterThanOrEqual(at(SUPPER_TIMES[i - 1]!));
    expect(at(23)).toBeGreaterThan(at(18));
  });

  it('being upset leaves more ama than being calm, on the same food', () => {
    const plan: DayPlan = { ...STEADY_DAY, dinner: 'heavy', dinnerAt: 21 };
    expect(simulateDay({ ...plan, mood: 'upset' }).morning.ama).toBeGreaterThan(simulateDay(plan).morning.ama);
  });

  it('covers 24 hours in quarter-hour steps, with sleep from 11 pm', () => {
    const r = simulateDay(STEADY_DAY);
    expect(r.points).toHaveLength(97);
    expect(r.points[0]!.t).toBe(0);
    expect(r.points.at(-1)!.t).toBe(24);
    expect(r.points.find((p) => p.asleep)!.t).toBe(16);
  });
});
