import { describe, expect, it } from 'vitest';
import { mealPlan } from './meals';

const hm = (h: number, m = 0) => h * 60 + m;

describe('meal planner', () => {
  it('an ordinary day: breakfast after waking, lunch at midday, dinner three hours before bed', () => {
    const p = mealPlan(hm(6, 30), hm(22, 30), null);
    expect([p.breakfast, p.lunch, p.dinner]).toEqual([hm(7, 30), hm(12), hm(19, 30)]);
    expect(p.snack).toBeNull();
    expect(p.overnight).toBe(12);
    expect(p.flags).toEqual([]);
  });

  it('lunch follows the sun: a 5:00 sunrise and 19:30 sunset put midday at 12:15', () => {
    expect(mealPlan(hm(5, 30), hm(22), null, hm(5), hm(19, 30)).lunch).toBe(hm(12, 15));
  });

  it('each dosha adjusts the gaps: Vata eats soon after waking and gets an afternoon snack, Kapha waits and dines earliest', () => {
    const v = mealPlan(hm(6, 30), hm(22, 30), 'vata');
    const k = mealPlan(hm(6, 30), hm(22, 30), 'kapha');
    expect(v.breakfast).toBe(hm(7, 15));
    expect(v.snack).toBe(hm(15));
    expect(k.breakfast).toBe(hm(8));
    expect(k.dinner).toBe(hm(19));
    expect(k.snack).toBeNull();
  });

  it('a night owl: bedtime after midnight counts as the same night, and the late hours are flagged', () => {
    const p = mealPlan(hm(10), hm(3), null);
    expect(p.sleep).toBe(hm(27));
    expect(p.breakfast).toBe(hm(11));
    expect(p.lunch).toBe(hm(14, 30));
    expect(p.dinner).toBe(hm(24));
    expect(p.flags).toEqual(['late-sleep', 'late-wake', 'late-dinner']);
  });

  it('keeps at least five hours between lunch and dinner, and flags a short night', () => {
    const p = mealPlan(hm(5), hm(23, 30), null);
    expect(p.dinner - p.lunch).toBeGreaterThanOrEqual(300);
    expect(p.flags).toContain('short-night');
    expect(p.flags).toContain('late-sleep');
  });
});
