import type { ModuleContent } from '../../schema';
import { lesson as l101 } from './l10-1';
import { lesson as l102 } from './l10-2';
import { lesson as l103 } from './l10-3';
import { lesson as l104 } from './l10-4';
import { lesson as l105 } from './l10-5';

const m10: ModuleContent = {
  id: 'm10',
  lessons: [l101, l102, l103, l104, l105],
  cheatSheet: {
    title: { en: 'When and how to eat' },
    intro: { en: 'Module 10 on one page: the dosha clock, the right time and amount, Charaka’s eight factors, incompatible foods with their evidence, gentle fasting and the rules of eating. Your own meal times, from the Meal-Timing Planner, come first.' },
    columns: 3,
    sections: [
      {
        heading: { en: 'The dosha clock' },
        items: [
          { en: '**Classical:** day and night each fall into thirds, ruled by Kapha, Pitta and Vata in turn (Ashtanga Hridayam, Sutrasthana ch. 1).' },
          { en: '**Modern four-hour clock:** Kapha about 6–10, Pitta 10–2, Vata 2–6, morning and evening, counted from sunrise.' },
          { en: '**Built on it (modern teaching):** main meal around midday, a light dinner early, asleep by about 10, up before sunrise.' },
        ],
      },
      {
        heading: { en: 'Time and amount' },
        items: [
          { en: 'Eat once the last meal is digested: a clean belch, lightness, energy, the urges on time, real hunger and thirst.' },
          { en: '[[trividha-kukshi|Three-part stomach]]: a third solid food, a third liquid, a third left empty (Charaka Samhita, Vimanasthana ch. 2).' },
          { en: 'Water: a little with the meal. A lot just before it dampens digestion (Ashtanga Hridayam, Sutrasthana ch. 8).' },
        ],
      },
      {
        heading: { en: 'Charaka’s eight factors' },
        items: [
          { en: 'Nature · processing · combination · quantity · place · time · rules of eating · the eater (Charaka Samhita, Vimanasthana ch. 1).' },
          { en: 'When a meal sits badly, ask all eight questions before blaming the food.' },
        ],
      },
      {
        heading: { en: 'Incompatible foods' },
        items: [
          { en: 'Food that stirs up the doshas without letting them out (Charaka Samhita, Sutrasthana ch. 26).' },
          { en: '**Classical:** fish with milk; sour things with milk; honey and ghee in equal amounts; heated honey; curd at night (ch. 7).' },
          { en: '**Modern:** banana with milk; yogurt with fruit; eggs with milk; melons with other food.' },
          { en: '**Evidence for every one: none either way.** Treat them as experiments, not reasons to fear food.' },
        ],
      },
      {
        heading: { en: 'Fasting, gently' },
        items: [
          { en: 'One of ten [[langhana|lightening]] therapies: for excess Kapha, Pitta, blood or wastes, and never to the point of harming strength (Charaka Samhita, Sutrasthana ch. 22).' },
          { en: 'Gentle forms: an early, light dinner; a day of simple meals; skipping a snack, not a meal.' },
          { en: '**Do not fast** in pregnancy or while breastfeeding, with diabetes treated by medicines, when underweight, under 18, or with a history of an eating disorder.' },
        ],
      },
      {
        heading: { en: 'The rules of eating' },
        items: [
          { en: 'Warm · a little ghee · the right amount · after the last meal is digested · nothing that clashes · a pleasant place · neither too fast nor too slowly · no talking or laughing while chewing · with attention · knowing what suits you (Charaka Samhita, Vimanasthana ch. 1).' },
        ],
      },
    ],
  },
};

export default m10;
