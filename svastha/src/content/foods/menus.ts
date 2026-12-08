/**
 * Sample day menus for each dosha, in two cuisines. Each meal lists plates in order: meat or fish first, then eggs,
 * then vegetarian, and last a plate that suits every diet (no animal foods, roots, onion or garlic). The first
 * plate that suits a learner's diet is the one shown; the others are offered as alternatives.
 */
import type { Dosha, LText } from '../schema';
import type { Cuisine, ItemId, Meal, Plate } from './types';

export const MEALS: Meal[] = ['breakfast', 'lunch', 'dinner', 'snack'];
export const CUISINES: Cuisine[] = ['indian', 'global'];

export const MENUS: Record<Dosha, Record<Cuisine, Record<Meal, Plate[]>>> = {
  vata: {
    indian: {
      breakfast: [['egg-bhurji', 'paratha'], ['upma', 'coconut-chutney'], ['moong-chilla', 'coconut-chutney']],
      lunch: [['fish-curry', 'steamed-rice', 'beans-poriyal'], ['kadhi', 'steamed-rice', 'pumpkin-sabzi'], ['moong-dal', 'jeera-rice', 'lauki-sabzi', 'coconut-chutney']],
      dinner: [['chicken-curry', 'chapati', 'lauki-sabzi'], ['kitchari', 'ghee', 'amla-chutney'], ['kitchari', 'amla-chutney']],
      snack: [['golden-milk', 'dates'], ['soaked-nuts']],
    },
    global: {
      breakfast: [['scrambled-eggs', 'avocado'], ['oats-porridge', 'milk'], ['oats-porridge', 'almond-milk']],
      lunch: [['chicken-stew', 'steamed-rice'], ['sweet-potato-stew', 'steamed-rice'], ['pumpkin-soup', 'rice-bowl']],
      dinner: [['chicken-soup', 'steamed-rice'], ['pasta-vegetables'], ['pumpkin-soup', 'steamed-rice']],
      snack: [['stewed-apples'], ['soaked-nuts']],
    },
  },
  pitta: {
    indian: {
      breakfast: [['poha'], ['moong-chilla', 'coconut-chutney'], ['ragi-porridge']],
      lunch: [['chicken-ishtu', 'steamed-rice', 'beans-poriyal'], ['moong-dal', 'steamed-rice', 'lauki-sabzi', 'spiced-buttermilk'], ['moong-dal', 'steamed-rice', 'lauki-sabzi', 'coconut-chutney']],
      dinner: [['kitchari', 'ghee', 'beans-poriyal'], ['kitchari', 'beans-poriyal']],
      snack: [['coconut-water', 'fox-nuts'], ['pomegranate']],
    },
    global: {
      breakfast: [['oats-porridge', 'milk'], ['oats-porridge', 'oat-milk']],
      lunch: [['chicken-stew', 'steamed-rice', 'green-salad'], ['quinoa-bowl'], ['rice-bowl']],
      dinner: [['chicken-soup', 'steamed-rice'], ['vegetable-soup', 'steamed-rice']],
      snack: [['pear', 'sunflower-seeds'], ['grapes']],
    },
  },
  kapha: {
    indian: {
      breakfast: [['besan-chilla', 'mint-chutney', 'ginger-tea'], ['besan-chilla', 'mint-chutney']],
      lunch: [['chicken-curry', 'bajra-roti', 'sprouts-salad'], ['masoor-dal', 'jowar-bhakri', 'karela-sabzi', 'spiced-buttermilk'], ['masoor-dal', 'jowar-bhakri', 'karela-sabzi', 'mint-chutney']],
      dinner: [['millet-kitchari', 'cabbage-thoran', 'ginger-lime-pickle'], ['millet-kitchari', 'cabbage-thoran']],
      snack: [['roasted-chana'], ['apple'], ['spiced-popcorn']],
    },
    global: {
      breakfast: [['buckwheat-porridge', 'ginger-tea'], ['buckwheat-porridge'], ['stewed-apples']],
      lunch: [['baked-fish', 'green-salad'], ['quinoa-bowl'], ['lentil-soup', 'green-salad']],
      dinner: [['chicken-soup'], ['barley-soup'], ['vegetable-soup']],
      snack: [['apple'], ['spiced-popcorn'], ['pear']],
    },
  },
};

/**
 * "Family pot": one base everyone shares, with toppings for each dosha (Lesson 9.4). Toppings that do not suit
 * a learner's diet are left out by the interactive.
 */
export type FamilyPot = { id: string; name: LText; base: Plate; toppings: Record<Dosha, ItemId[]>; tip: Record<Dosha, LText> };

export const FAMILY_POTS: FamilyPot[] = [
  {
    id: 'kitchari-pot', name: { en: 'Khichdi' }, base: ['kitchari'],
    toppings: { vata: ['ghee', 'lime', 'rock-salt'], pitta: ['ghee', 'coriander-leaves', 'coconut'], kapha: ['black-pepper', 'fresh-ginger', 'mint-chutney'] },
    tip: {
      vata: { en: 'A generous spoon of ghee and a squeeze of lime: oil and sour for dryness.' },
      pitta: { en: 'Ghee, fresh coriander and grated coconut: cooling and sweet.' },
      kapha: { en: 'Little or no ghee; black pepper, fresh ginger and a sharp chutney instead.' },
    },
  },
  {
    id: 'dal-rice-pot', name: { en: 'Dal and rice' }, base: ['moong-dal', 'steamed-rice'],
    toppings: { vata: ['ghee', 'lime', 'pumpkin-sabzi'], pitta: ['coriander-leaves', 'coconut', 'lauki-sabzi'], kapha: ['black-pepper', 'chilli', 'karela-sabzi'] },
    tip: {
      vata: { en: 'Ghee, lime and a sweet pumpkin side.' },
      pitta: { en: 'Fresh coriander, coconut and a mild bottle-gourd side.' },
      kapha: { en: 'A smaller scoop of rice, black pepper or a little chilli, and a bitter-gourd side.' },
    },
  },
  {
    id: 'soup-pot', name: { en: 'Vegetable soup' }, base: ['vegetable-soup'],
    toppings: { vata: ['sesame-oil', 'rock-salt', 'steamed-rice'], pitta: ['coconut-milk', 'coriander-leaves', 'steamed-rice'], kapha: ['black-pepper', 'fresh-ginger', 'roasted-chana'] },
    tip: {
      vata: { en: 'A drizzle of sesame oil and a bowl of rice to make it grounding.' },
      pitta: { en: 'A swirl of coconut milk and fresh coriander.' },
      kapha: { en: 'Extra pepper and ginger, with roasted chana for crunch instead of bread.' },
    },
  },
];
