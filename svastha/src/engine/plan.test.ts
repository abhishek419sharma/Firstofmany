import { describe, expect, it } from 'vitest';
import { DISH_BY_ID, DISHES } from '@/content/foods';
import { verdict } from './food';
import { nextSwap, partKey, PLAN_MEALS, swapOptions, weekMenu, type PlanInput } from './plan';

const base: PlanInput = { dishes: DISHES, cuisine: 'indian', diet: null, target: ['pitta'], season: null, seed: 11 };
const dishesOf = (week: ReturnType<typeof weekMenu>, day: number) => PLAN_MEALS.flatMap((m) => week[day]![m].map((it) => it.dish));

describe('seven-day menu', () => {
  it('fills seven days of breakfast, lunch and dinner, the same for the same seed', () => {
    const week = weekMenu(base);
    expect(week).toHaveLength(7);
    for (const day of week) {
      expect(day.breakfast).toHaveLength(1);
      expect(day.lunch.map((it) => it.part)).toEqual(['staple', 'dal', 'vegetable']);
      expect(day.dinner.length).toBeGreaterThanOrEqual(2);
    }
    expect(weekMenu(base)).toEqual(week);
    expect(weekMenu({ ...base, seed: 12 })).not.toEqual(week);
  });

  it('never serves a dish twice in a day, or in the same part on two days running', () => {
    for (const cuisine of ['indian', 'global'] as const) {
      for (const seed of [1, 2, 3]) {
        const week = weekMenu({ ...base, cuisine, seed });
        week.forEach((_, d) => {
          const ids = dishesOf(week, d);
          expect(new Set(ids).size, `${cuisine} day ${d}`).toBe(ids.length);
          if (d === 0) return;
          for (const m of PLAN_MEALS) {
            for (const it of week[d]![m]) {
              const before = week[d - 1]![m].find((x) => x.part === it.part);
              expect(before?.dish, `${cuisine} ${it.key}`).not.toBe(it.dish);
            }
          }
        });
      }
    }
  });

  it('keeps to the diet: vegan and Jain weeks hold only dishes that suit them', () => {
    for (const diet of ['vegan', 'jain'] as const) {
      for (const cuisine of ['indian', 'global'] as const) {
        const week = weekMenu({ ...base, diet, cuisine });
        const ids = week.flatMap((_, d) => dishesOf(week, d));
        expect(ids.length).toBeGreaterThan(14);
        for (const id of ids) expect(DISH_BY_ID[id]!.diets, `${diet} ${id}`).toContain(diet);
      }
    }
  });

  it('favours dishes that calm the learner’s dosha', () => {
    for (const target of [['vata'], ['pitta'], ['kapha']] as const) {
      const week = weekMenu({ ...base, target, cuisine: 'indian' });
      const ids = week.flatMap((_, d) => dishesOf(week, d));
      const reduce = ids.filter((id) => verdict(DISH_BY_ID[id]!.effects, target) === 'reduce');
      expect(reduce.length / ids.length, target[0]).toBeLessThan(0.15);
    }
  });

  it('keeps a swap as an edit, and lists the dishes to swap in, best first', () => {
    const week = weekMenu(base);
    const key = partKey(2, 'lunch', 'dal');
    const options = swapOptions(base, week, 2, 'lunch', 'dal');
    expect(options.length).toBeGreaterThan(3);
    const now = week[2]!.lunch.find((it) => it.part === 'dal')!.dish;
    const next = nextSwap(options, now)!;
    expect(next).not.toBe(now);
    const edited = weekMenu({ ...base, edits: { [key]: next } });
    expect(edited[2]!.lunch.find((it) => it.part === 'dal')).toEqual({ key, part: 'dal', dish: next, base: now, edited: true });
    expect(nextSwap([], 'x')).toBeNull();
  });

  it('changes only the part swapped, and a swap back to the menu’s own choice is not a swap', () => {
    for (const cuisine of ['indian', 'global'] as const) {
      const input = { ...base, cuisine };
      const week = weekMenu(input);
      const day = 3;
      const it = week[day]!.lunch[0]!;
      const next = nextSwap(swapOptions(input, week, day, 'lunch', it.part), it.dish)!;
      const edited = weekMenu({ ...input, edits: { [it.key]: next } });
      const flat = (w: typeof week) => w.flatMap((d) => PLAN_MEALS.flatMap((m) => d[m]));
      const changed = flat(edited).filter((x, i) => x.dish !== flat(week)[i]!.dish);
      expect(changed.map((x) => x.key), cuisine).toEqual([it.key]);
      const ids = dishesOf(edited, day);
      expect(new Set(ids).size, cuisine).toBe(ids.length);
      const back = weekMenu({ ...input, edits: { [it.key]: it.dish } });
      expect(back[day]!.lunch[0]).toEqual({ ...it, edited: false });
    }
  });

  it('serves a bread or grain with a dinner dal but not with a one-pot dinner, swapped or not', () => {
    const week = weekMenu(base);
    for (const day of week) {
      const first = DISH_BY_ID[day.dinner[0]!.dish]!;
      expect(day.dinner.some((it) => it.part === 'staple')).toBe(first.course !== 'one-pot');
    }
    const d = week.findIndex((day) => DISH_BY_ID[day.dinner[0]!.dish]!.course === 'dal');
    expect(d).toBeGreaterThanOrEqual(0);
    const onePot = swapOptions(base, week, d, 'dinner', 'light').find((x) => x.course === 'one-pot')!;
    const swapped = weekMenu({ ...base, edits: { [partKey(d, 'dinner', 'light')]: onePot.id } });
    expect(swapped[d]!.dinner.map((it) => it.part)).toEqual(['light', 'vegetable']);
    expect(swapped[d]!.dinner.find((it) => it.part === 'vegetable')).toEqual(week[d]!.dinner.find((it) => it.part === 'vegetable'));
  });
});
