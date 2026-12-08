import { describe, expect, it } from 'vitest';
import type { DietPref } from '@/content/schema';
import {
  CUISINES, DISHES, FAMILY_POTS, FOODS, FOOD_BY_ID, FOOD_CATEGORIES, FOOD_GROUPS, MEALS, MENUS, PAIRINGS, TASTES,
  dietsFor, pairingsFor, resolve, sampleDay,
} from '@/content/foods';
import { QUALITY_BY_ID } from '@/content/visuals/m02';
import { doshaTotals, foodTarget, heatScore, missingTastes, seasonFocus, swapsFor, tasteCounts, tasteTotals, verdict } from './food';

const DIETS: DietPref[] = ['vegan', 'vegetarian', 'jain', 'eggetarian', 'non-veg'];

describe('food database', () => {
  it('has about 180 foods with unique ids, in every category', () => {
    expect(FOODS.length).toBeGreaterThanOrEqual(170);
    const ids = [...FOODS.map((f) => f.id), ...DISHES.map((d) => d.id)];
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of FOOD_CATEGORIES) expect(FOODS.some((f) => f.category === c), c).toBe(true);
  });

  it('gives every food valid tastes, qualities, names and derived diets', () => {
    for (const f of FOODS) {
      expect(f.tastes.length, f.id).toBeGreaterThan(0);
      for (const t of f.tastes) expect(TASTES, f.id).toContain(t);
      for (const q of f.qualities) expect(QUALITY_BY_ID[q], `${f.id}: ${q}`).toBeDefined();
      expect(f.name.hi.length, f.id).toBeGreaterThan(0);
      expect(f.diets).toEqual(dietsFor(f.contains));
      if (f.era === 'later') expect(f.tags, f.id).toContain('modern');
    }
  });

  it('flags animal foods, roots and alliums for the diets', () => {
    expect(FOOD_BY_ID['ghee']!.diets).not.toContain('vegan');
    expect(FOOD_BY_ID['honey']!.diets).toEqual(['vegetarian', 'eggetarian', 'non-veg']);
    expect(FOOD_BY_ID['garlic']!.diets).not.toContain('jain');
    expect(FOOD_BY_ID['fresh-ginger']!.diets).not.toContain('jain');
    expect(FOOD_BY_ID['dry-ginger']!.diets).toContain('jain');
    expect(FOOD_BY_ID['eggs']!.diets).toEqual(['eggetarian', 'non-veg']);
    expect(FOOD_BY_ID['chicken']!.diets).toEqual(['non-veg']);
  });

  it('marks the foods that arrived after the classical texts', () => {
    for (const id of ['tomato', 'potato', 'chilli', 'maize', 'coffee', 'cashews']) expect(FOOD_BY_ID[id]!.era, id).toBe('later');
    for (const id of ['mung-dal', 'barley', 'amla', 'ghee', 'rock-salt']) expect(FOOD_BY_ID[id]!.era, id).toBe('classical');
  });

  it('keeps the classical exceptions in the data', () => {
    expect(FOOD_BY_ID['amla']).toMatchObject({ virya: 'cooling', tastes: ['sour', 'astringent', 'sweet'] });
    expect(FOOD_BY_ID['sesame-seeds']).toMatchObject({ virya: 'heating', tastes: ['sweet', 'bitter', 'astringent'] });
    expect(FOOD_BY_ID['freshwater-fish']!.virya).toBe('heating');
    expect(FOOD_BY_ID['milk']!.virya).toBe('cooling');
    expect(FOOD_BY_ID['rock-salt']!.virya).toBe('cooling');
    expect(FOOD_BY_ID['honey']!.note?.en).toMatch(/disagree/);
  });

  it('builds dishes from real foods and derives their diets', () => {
    expect(DISHES.length).toBeGreaterThanOrEqual(70);
    for (const d of DISHES) {
      for (const i of d.ingredients) expect(FOOD_BY_ID[i], `${d.id}: ${i}`).toBeDefined();
      expect(d.diets).toEqual(dietsFor(d.contains));
      expect(d.tastes.length).toBeGreaterThan(0);
    }
    expect(resolve('kitchari')?.kind).toBe('dish');
    expect(resolve('ghee')?.kind).toBe('food');
    expect(resolve('nothing')).toBeNull();
  });

  it('points every pairing at real foods and groups', () => {
    for (const p of PAIRINGS) {
      for (const ref of p.items) {
        if ('food' in ref) expect(FOOD_BY_ID[ref.food], p.id).toBeDefined();
        if ('group' in ref) expect(FOOD_GROUPS[ref.group]?.foods.length, p.id).toBeGreaterThan(0);
      }
      if (p.items.length === 1) expect(p.condition, p.id).toBeDefined();
    }
    for (const g of Object.values(FOOD_GROUPS)) for (const f of g.foods) expect(FOOD_BY_ID[f], f).toBeDefined();
    expect(PAIRINGS.filter((p) => p.tags.includes('classical')).map((p) => p.id)).toEqual(['milk-fish', 'honey-ghee-equal', 'honey-heated', 'milk-sour-fruit', 'curd-at-night']);
  });
});

describe('menus', () => {
  it('uses only real dishes and foods', () => {
    for (const byCuisine of Object.values(MENUS))
      for (const byMeal of Object.values(byCuisine))
        for (const plates of Object.values(byMeal)) for (const p of plates) for (const id of p) expect(resolve(id), id).not.toBeNull();
    for (const pot of FAMILY_POTS) for (const id of [...pot.base, ...Object.values(pot.toppings).flat()]) expect(resolve(id), id).not.toBeNull();
  });

  it('has a plate for every dosha, cuisine, meal and diet', () => {
    for (const dosha of ['vata', 'pitta', 'kapha'] as const)
      for (const cuisine of CUISINES)
        for (const diet of DIETS) {
          const day = sampleDay(dosha, cuisine, diet);
          for (const meal of MEALS) {
            expect(day[meal].plate.length, `${dosha} ${cuisine} ${meal} ${diet}`).toBeGreaterThan(0);
            for (const id of day[meal].plate) expect(resolve(id)!.kind === 'dish' ? resolve(id)!.kind : 'food').toBeTruthy();
          }
        }
  });

  it('offers meat or fish first to non-vegetarians and keeps it from everyone else', () => {
    expect(sampleDay('vata', 'indian', 'non-veg').lunch.plate).toContain('fish-curry');
    expect(sampleDay('vata', 'indian', 'vegetarian').lunch.plate).toContain('kadhi');
    expect(sampleDay('vata', 'indian', 'vegan').lunch.plate).not.toContain('kadhi');
    expect(sampleDay('vata', 'indian', 'eggetarian').breakfast.plate).toContain('egg-bhurji');
    expect(sampleDay('kapha', 'indian', 'jain').dinner.plate).not.toContain('ginger-lime-pickle');
  });

  it('keeps clashing pairs off the sample menus', () => {
    for (const dosha of ['vata', 'pitta', 'kapha'] as const)
      for (const cuisine of CUISINES)
        for (const meal of MEALS)
          for (const plate of MENUS[dosha][cuisine][meal]) expect(pairingsFor(plate, { meal }), plate.join('+')).toEqual([]);
  });
});

describe('verdicts', () => {
  const e = (vata: -2 | -1 | 0 | 1 | 2, pitta: -2 | -1 | 0 | 1 | 2, kapha: -2 | -1 | 0 | 1 | 2) => ({ vata, pitta, kapha });

  it('sorts for one dosha by its effect', () => {
    expect(verdict(e(-1, 2, 0), ['vata'])).toBe('favour');
    expect(verdict(e(0, 2, 0), ['vata'])).toBe('moderate');
    expect(verdict(e(1, -2, -2), ['vata'])).toBe('reduce');
  });

  it('favours for two doshas only what calms one and raises neither', () => {
    expect(verdict(e(-1, 0, 2), ['vata', 'pitta'])).toBe('favour');
    expect(verdict(e(-1, 1, 0), ['vata', 'pitta'])).toBe('moderate');
    expect(verdict(e(0, 1, -2), ['vata', 'pitta'])).toBe('reduce');
  });

  it('lets the season lead for a dual type when it flares one of the two', () => {
    // Watermelon for Vata-Pitta in summer: cooling helps Pitta, but it raises Vata.
    expect(verdict(e(1, -1, 1), ['vata', 'pitta'], 'pitta')).toBe('moderate');
    expect(verdict(e(-1, -2, 1), ['vata', 'pitta'], 'pitta')).toBe('favour');
    expect(verdict(e(0, 2, -2), ['vata', 'pitta'], 'pitta')).toBe('reduce');
  });

  it('asks more of a food for all three doshas', () => {
    expect(verdict(e(-1, -1, 0), ['vata', 'pitta', 'kapha'])).toBe('favour');
    expect(verdict(e(-2, -2, 1), ['vata', 'pitta', 'kapha'])).toBe('moderate');
    expect(verdict(e(0, 2, -2), ['vata', 'pitta', 'kapha'])).toBe('reduce');
    expect(verdict(e(-1, -1, 0), [])).toBe('favour');
  });

  it('softens a favour when the food strongly raises the season’s dosha', () => {
    expect(verdict(e(-1, 2, -1), ['kapha'])).toBe('favour');
    expect(verdict(e(-1, 2, -1), ['kapha'], 'pitta')).toBe('moderate');
    expect(verdict(e(0, 2, 0), ['vata', 'pitta', 'kapha'], 'vata')).toBe('moderate');
  });

  it('maps seasons and profiles to a target', () => {
    expect(seasonFocus('grishma')).toBe('pitta');
    expect(seasonFocus('hemanta')).toBe('vata');
    expect(seasonFocus('vasanta', 'pitta')).toBe('pitta');
    expect(foodTarget({ focus: 'pitta', type: 'PK', order: ['pitta', 'kapha', 'vata'], basis: 'prakriti' })).toEqual(['pitta', 'kapha']);
    expect(foodTarget({ focus: 'vata', type: 'VPK', order: ['vata', 'pitta', 'kapha'], basis: 'prakriti' })).toEqual(['vata', 'pitta', 'kapha']);
    expect(foodTarget({ focus: 'vata', type: 'PK', order: ['pitta', 'kapha', 'vata'], basis: 'vikriti' })).toEqual(['vata']);
    expect(foodTarget({ focus: null, type: null, order: [], basis: null })).toEqual([]);
  });
});

describe('balance and pairings', () => {
  it('counts tastes, heat and dosha totals', () => {
    const items = [FOOD_BY_ID['ghee']!, FOOD_BY_ID['black-pepper']!, FOOD_BY_ID['amla']!];
    expect(tasteCounts(items)).toMatchObject({ sweet: 2, sour: 1, pungent: 1, astringent: 1, salty: 0, bitter: 0 });
    expect(missingTastes(items)).toEqual(['salty', 'bitter']);
    expect(heatScore(items)).toEqual({ heating: 2, cooling: 2, score: 0 });
    expect(doshaTotals(items)).toEqual({ vata: -3, pitta: -1, kapha: -2 });
    expect(tasteTotals(['sweet', 'sour', 'salty'])).toEqual({ vata: -3, pitta: 1, kapha: 3 });
  });

  it('finds milk with fish across dishes, and honey with ghee', () => {
    expect(pairingsFor(['kheer', 'fish-curry']).map((h) => h.pairing.id)).toEqual(['milk-fish', 'milk-sour-fruit']);
    expect(pairingsFor(['kheer', 'baked-fish', 'steamed-rice'])[0]).toMatchObject({ pairing: { id: 'milk-fish' }, foods: ['milk', 'freshwater-fish'] });
    expect(pairingsFor(['honey', 'ghee']).map((h) => h.pairing.id)).toEqual(['honey-ghee-equal']);
    expect(pairingsFor(['honey'], { heated: ['honey'] }).map((h) => h.pairing.id)).toEqual(['honey-heated']);
    expect(pairingsFor(['honey'])).toEqual([]);
  });

  it('needs the circumstance for one-item rules', () => {
    expect(pairingsFor(['watermelon']).length).toBe(0);
    expect(pairingsFor(['watermelon', 'steamed-rice']).map((h) => h.pairing.id)).toEqual(['melons-alone']);
    expect(pairingsFor(['cucumber-raita'], { meal: 'lunch' })).toEqual([]);
    expect(pairingsFor(['cucumber-raita'], { meal: 'dinner' }).map((h) => h.pairing.id)).toEqual(['curd-at-night']);
  });

  it('suggests swaps from the same group that suit the diet', () => {
    const coffee = FOOD_BY_ID['coffee']!;
    const swaps = swapsFor(coffee, FOODS, ['vata'], null, 'vegan');
    expect(swaps.length).toBeGreaterThan(0);
    for (const s of swaps) {
      expect(s.category).toBe('drinks');
      expect(s.diets).toContain('vegan');
      expect(verdict(s.effects, ['vata'])).toBe('favour');
    }
  });
});
