/**
 * The five formulas of Lesson 17.5, and the vehicles (anupana) a blend is taken in. Triphala and trikatu are classical,
 * in equal parts; chyawanprash is classical but too complex to rebuild; golden milk is a household drink; CCF tea is a
 * modern favourite whose origin is not recorded (docs/05-source-checks.md).
 */
import type { LText } from '../schema';
import type { Formula, Vehicle } from './types';

const L = (en: string): LText => ({ en });

/** Milk, ghee and honey share their energetics with the food database; content tests check that they match. */
export const VEHICLES: Vehicle[] = [
  {
    id: 'warm-water', name: L('Warm water'), tastes: [], virya: 'heating', effects: { vata: -1, pitta: 0, kapha: -1 },
    note: L('Light and plain: it carries a blend without adding much of its own, and its warmth helps Vata and Kapha.'),
  },
  {
    id: 'milk', food: 'milk', name: L('Warm milk'), tastes: ['sweet'], virya: 'cooling', effects: { vata: -1, pitta: -1, kapha: 1 },
    note: L('Sweet, heavy and nourishing: it softens the heat of pungent spices and carries tonics such as ashwagandha.'),
  },
  {
    id: 'ghee', food: 'ghee', name: L('Ghee'), tastes: ['sweet'], virya: 'cooling', effects: { vata: -2, pitta: -2, kapha: 1 },
    note: L('Oily and soothing: a little ghee carries a blend for Vata and Pitta.'),
  },
  {
    id: 'honey', food: 'honey', name: L('Honey'), tastes: ['sweet', 'astringent'], virya: 'heating', effects: { vata: 0, pitta: 0, kapha: -2 },
    note: L('Drying and scraping: the classic vehicle for Kapha. Never heat it; stir it in once a drink is cool enough to sip.'),
  },
];

export const FORMULAS: Formula[] = [
  {
    id: 'triphala',
    name: L('Triphala'),
    sa: { deva: 'त्रिफला', iast: 'triphalā' },
    meaning: L('Three fruits'),
    origin: 'classical',
    cite: [{ text: 'bhavaprakasha' }],
    items: [{ herb: 'haritaki', parts: 1 }, { herb: 'bibhitaki', parts: 1 }, { herb: 'amalaki', parts: 1 }],
    vehicle: 'warm-water',
    method: [
      L('Mix equal parts of the three fruit powders.'),
      L('Stir half a teaspoon into a cup of warm water and drink it at bedtime.'),
      L('Start low: it can loosen the stools.'),
    ],
    effects: { vata: -1, pitta: -1, kapha: -1 },
    variations: {
      vata: L('With warm water and half a teaspoon of ghee, at bedtime.'),
      pitta: L('With water at room temperature.'),
      kapha: L('With warm water, and a little honey once it is cool enough to sip.'),
    },
    uses: L('Ayurveda’s best-known formula: a gentle bowel tonic taken at night, and a rasayana for all three doshas.'),
    evidence: 'limited',
    research: { summary: L('Small trials support its use as a mild laxative; most other claims rest on animal and laboratory work.'), refs: ['peterson-2017'] },
    cautions: [
      L('Not with diarrhoea, and not for long stretches without advice: it is a laxative.'),
      L('In pregnancy and while breastfeeding, ask your doctor first.'),
      L('It may change how the liver clears some medicines: ask your pharmacist, and take other medicines two hours apart from it.'),
    ],
    cautionRefs: ['mskcc-triphala'],
    tags: ['classical', 'research'],
  },
  {
    id: 'trikatu',
    name: L('Trikatu'),
    sa: { deva: 'त्रिकटु', iast: 'trikaṭu' },
    meaning: L('Three pungents'),
    origin: 'classical',
    items: [{ herb: 'dry-ginger', parts: 1 }, { herb: 'black-pepper', parts: 1 }, { herb: 'long-pepper', parts: 1 }],
    vehicle: 'honey',
    method: [
      L('Mix equal parts of dry ginger, black pepper and long pepper powders.'),
      L('Take a small pinch, about a quarter of a teaspoon, with a little honey before a meal.'),
    ],
    effects: { vata: -1, pitta: 2, kapha: -2 },
    variations: {
      vata: L('A small pinch in a little ghee or warm water, with food.'),
      pitta: L('Best left out. If you use it, only a pinch, cooked into food with ghee.'),
      kapha: L('A pinch with honey before meals, when digestion feels slow and heavy.'),
    },
    uses: L('Kindles a slow digestion and clears mucus; it is added to many classical formulas to sharpen them.'),
    evidence: 'none',
    research: { summary: L('The course found no good human trials of trikatu itself. Piperine, from the two peppers, raises the absorption of some medicines and nutrients, in small human studies as well as in the laboratory.'), refs: ['johri-1992', 'bano-1991', 'shoba-1998'] },
    cautions: [
      L('Strongly heating: not with heartburn, an ulcer or anything hot and inflamed.'),
      L('Piperine, in both peppers, may raise the level of some medicines in the blood: ask your pharmacist.'),
      L('In pregnancy, keep to kitchen amounts.'),
    ],
    cautionRefs: ['bano-1991'],
    tags: ['classical'],
  },
  {
    id: 'ccf-tea',
    name: L('CCF tea'),
    meaning: L('Cumin, coriander and fennel'),
    origin: 'modern',
    items: [{ herb: 'cumin', parts: 1 }, { herb: 'coriander', parts: 1 }, { herb: 'fennel', parts: 1 }],
    vehicle: 'warm-water',
    method: [
      L('Put half a teaspoon each of whole cumin, coriander and fennel seeds in two cups of water.'),
      L('Simmer for five to ten minutes, strain, and sip it warm through the day.'),
    ],
    effects: { vata: -1, pitta: -2, kapha: -1 },
    variations: {
      vata: L('Add a thin slice of fresh ginger.'),
      pitta: L('Drink it warm or at room temperature; add a few mint leaves in summer.'),
      kapha: L('Add a pinch of black pepper or dry ginger.'),
    },
    uses: L('A modern favourite in Ayurvedic circles for gentle digestive support, bloating and a sluggish appetite. Its origin is not recorded.'),
    evidence: 'none',
    research: { summary: L('No trials of the tea itself.'), refs: [] },
    cautions: [
      L('Gentle, and safe for most people.'),
      L('For children under four, and in pregnancy and while breastfeeding, leave out the fennel or ask first: European regulators advise against fennel as a medicine for them.'),
    ],
    cautionRefs: ['ema-fennel'],
    tags: ['modern'],
  },
  {
    id: 'golden-milk',
    name: L('Golden milk'),
    local: 'haldi doodh',
    meaning: L('Turmeric milk'),
    origin: 'household',
    items: [{ herb: 'turmeric', parts: 4 }, { herb: 'dry-ginger', parts: 2 }, { herb: 'black-pepper', parts: 1 }],
    vehicle: 'milk',
    method: [
      L('Warm a cup of milk, or a plant milk, with half a teaspoon of turmeric, a quarter of a teaspoon of ground ginger and a pinch of black pepper.'),
      L('Simmer gently for five minutes, stirring.'),
      L('Let it cool a little before sweetening it, if you like, with jaggery or honey: honey should never be heated.'),
    ],
    effects: { vata: -1, pitta: 0, kapha: 0 },
    variations: {
      vata: L('Add a teaspoon of ghee and a crushed cardamom pod.'),
      pitta: L('Less ginger and pepper, a crushed cardamom pod, and no more than a cup.'),
      kapha: L('Use half water or a light plant milk, more ginger, and little or no sweetener.'),
    },
    uses: L('A household drink across South Asia for coughs, colds, aches and recovery, taken warm at night; sold in cafés around the world as a “turmeric latte”.'),
    evidence: 'none',
    research: { summary: L('No trials of the drink itself; turmeric’s own research is on its card.'), refs: [] },
    cautions: [
      L('Safe for most people in these amounts.'),
      L('Never heat honey: add it only once the milk is cool enough to sip.'),
      L('If cow’s milk does not suit you, a plant milk works too.'),
    ],
    tags: ['modern'],
  },
  {
    id: 'chyawanprash',
    name: L('Chyawanprash'),
    sa: { deva: 'च्यवनप्राश', iast: 'cyavanaprāśa' },
    meaning: L('Named after the sage Chyavana, who, the story goes, was made young again by it'),
    origin: 'classical',
    cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 1 }],
    items: [{ herb: 'amalaki', parts: 1 }],
    vehicle: 'milk',
    fixed: true,
    more: L('Amla pulp is cooked with ghee, sesame oil, sugar or jaggery and dozens of herbs and spices, about 50 in many recipes, among them long pepper, cardamom and cinnamon; honey goes in once it has cooled.'),
    method: [
      L('Not a recipe for home: it takes days and dozens of herbs. Buy it from a maker who publishes test results.'),
      L('A teaspoon a day, often with warm milk, in the morning or through the cold months.'),
    ],
    effects: { vata: -1, pitta: -1, kapha: 0 },
    variations: {
      vata: L('A teaspoon in warm milk in the morning.'),
      pitta: L('A teaspoon with milk at room temperature; less in hot weather.'),
      kapha: L('Half a teaspoon, with warm water rather than milk, and not every day.'),
    },
    uses: L('A rasayana jam taken through the winter by millions of Indian families, for strength, the chest and recovery.'),
    evidence: 'limited',
    research: { summary: L('A 2019 review gathers the research on chyawanprash and its herbs. The course found no large, well-run trials of the jam itself.'), refs: ['sharma-2019'] },
    cautions: [
      L('High in sugar: count it if you have diabetes.'),
      L('Buy from makers who publish independent test results: some Ayurvedic products have held lead and other metals.'),
      L('Heavy: go easy with a weak digestion or a Kapha cold.'),
    ],
    cautionRefs: ['saper-2004', 'saper-2008'],
    tags: ['classical', 'modern'],
  },
];
