import { describe, expect, it } from 'vitest';
import { DOSHAS } from '@/content/schema';
import { KITCHARI_RECIPES } from '@/content/visuals/m18';
import { kitchari, kitchariDiet } from './kitchari';

describe('kitchari', () => {
  it('uses ghee, or the dosha’s oil for a vegan pot', () => {
    for (const d of DOSHAS) {
      expect(kitchari(d, 'ghee').fat.en).toMatch(/ghee/);
      expect(kitchari(d, 'jain').fat.en).toMatch(/ghee/);
      expect(kitchari(d, 'vegan').fat.en).toMatch(/oil/);
      expect(kitchari(d, 'vegan').fat.en).not.toMatch(/ghee/);
    }
  });

  it('keeps roots and cauliflower out of a Jain pot, with dry ginger in place of fresh', () => {
    for (const d of DOSHAS) {
      const jain = kitchari(d, 'jain');
      const all = [...jain.spices, ...jain.veg].map((x) => x.en).join(' | ');
      expect(all, d).not.toMatch(/fresh ginger|carrot|potato|onion|garlic|beetroot|cauliflower/i);
      expect(all, d).toMatch(/dry ginger/);
      expect(jain.veg.length, d).toBeGreaterThanOrEqual(2);
      expect(jain.spices.length, d).toBe(kitchari(d, 'ghee').spices.length);
    }
  });

  it('gives every dosha the same pulse and rice, and Kapha the most dal for its rice', () => {
    for (const d of DOSHAS) {
      const r = KITCHARI_RECIPES[d];
      expect(r.base[0]!.en).toMatch(/split yellow mung dal/);
      expect(r.base[1]!.en).toMatch(/basmati rice/);
      expect(kitchari(d, 'ghee').veg.length, d).toBeGreaterThanOrEqual(3);
    }
    expect(KITCHARI_RECIPES.kapha.base[1]!.en).toMatch(/quarter/);
    expect(KITCHARI_RECIPES.pitta.spices.map((s) => s.text.en).join(' ')).not.toMatch(/hing|chilli/);
  });

  it('starts from the saved diet preference', () => {
    expect(kitchariDiet('vegan')).toBe('vegan');
    expect(kitchariDiet('jain')).toBe('jain');
    expect(kitchariDiet('vegetarian')).toBe('ghee');
    expect(kitchariDiet('non-veg')).toBe('ghee');
    expect(kitchariDiet(null)).toBe('ghee');
  });
});
