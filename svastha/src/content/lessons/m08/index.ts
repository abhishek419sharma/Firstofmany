import type { ModuleContent } from '../../schema';
import { lesson as l81 } from './l8-1';
import { lesson as l82 } from './l8-2';
import { lesson as l83 } from './l8-3';
import { lesson as l84 } from './l8-4';
import { lesson as l85 } from './l8-5';

const m8: ModuleContent = {
  id: 'm8',
  lessons: [l81, l82, l83, l84, l85],
  cheatSheet: {
    title: { en: 'The six tastes at a glance' },
    intro: { en: 'Module 8 on one page: the six tastes with their elements, qualities, actions and effects on the doshas; Charaka’s exceptions; heating and cooling; the three after-effects; and how to build a six-taste plate.' },
    sections: [
      {
        heading: { en: 'The six tastes (Charaka Samhita, Sutrasthana ch. 26)' },
        items: [
          { en: '**Sweet, [[madhura|madhura]]:** earth + water; heavy, oily, cool. Nourishes and soothes. Too much: heaviness, weight gain, drowsiness. Calms Vata and Pitta, raises Kapha.' },
          { en: '**Sour, [[amla-rasa|amla]]:** earth + fire; light, oily, hot. Wakes up appetite. Too much: thirst, heartburn, sensitive teeth. Calms Vata, raises Pitta and Kapha.' },
          { en: '**Salty, [[lavana|lavaṇa]]:** water + fire; oily, hot. Softens, aids digestion. Too much: thirst, puffiness, wrinkles. Calms Vata, raises Pitta and Kapha.' },
          { en: '**Pungent, [[katu|kaṭu]]:** air + fire; light, dry, hot. Kindles agni, clears. Too much: burning, thirst, weakness. Calms Kapha, raises Vata and Pitta.' },
          { en: '**Bitter, [[tikta|tikta]]:** air + space; light, dry, cool. Cools and cleanses. Too much: dryness, weight loss, wind. Calms Pitta and Kapha, raises Vata.' },
          { en: '**Astringent, [[kashaya|kaṣāya]]:** air + earth; dry, cool, firm. Dries and binds. Too much: constipation, wind, stiffness. Calms Pitta and Kapha, raises Vata.' },
        ],
      },
      {
        heading: { en: 'Charaka’s exceptions (Sutrasthana ch. 26)' },
        items: [
          { en: 'Sweet raises Kapha, except honey, old shali rice, shashtika rice, barley and wheat.' },
          { en: 'Sour raises Pitta, except pomegranate and [[amalaki|amalaki]].' },
          { en: 'Pungent is not aphrodisiac, except long pepper and dry ginger.' },
          { en: 'Astringent is cool and binding, except haritaki, which is heating and laxative.' },
        ],
      },
      {
        heading: { en: 'Heating and cooling, [[virya|virya]]' },
        items: [
          { en: 'Most teaching counts two potencies, heating and cooling. Pungent, sour and salty usually heat; sweet, bitter and astringent usually cool.' },
          { en: '**Exceptions:** rock salt and amalaki are not heating; guduchi is heating; sesame and fish are sweet yet heating; mint is pungent yet cooling. Sources disagree on honey.' },
          { en: '**Cooling:** coconut water, cucumber, coriander, fennel, ghee, milk, rice, mung. **Heating:** ginger, pepper, garlic, mustard, chilli, yogurt, tomato, pickles.' },
          { en: 'Potency is not temperature: iced yogurt is still heating, warm milk still cooling.' },
        ],
      },
      {
        heading: { en: 'After digestion, [[vipaka|vipaka]], and [[prabhava|prabhava]]' },
        items: [
          { en: '**Sweet vipaka** (from sweet and salty): builds the tissues; raises Kapha.' },
          { en: '**Sour vipaka** (from sour): warms; raises Pitta.' },
          { en: '**Pungent vipaka** (from pungent, bitter, astringent): lightens and dries; raises Vata.' },
          { en: '**Prabhava:** a special action the rules cannot predict. Chitraka and danti match in taste, potency and vipaka, yet only danti purges.' },
        ],
      },
      {
        heading: { en: 'Building a six-taste plate' },
        items: [
          { en: 'A grain (sweet) · a dal or protein (sweet, astringent) · a green or bitter vegetable · a sour touch (lime, raita, kadhi) · a little salt and pungency · a small sweet.' },
          { en: 'Sushruta’s order: sweet first, sour and salty in the middle, pungent, bitter and astringent last (Sutrasthana ch. 46).' },
          { en: '[[samskara|Processing]] changes food: cook, soak, sprout, spice, add ghee, churn yogurt into buttermilk.' },
          { en: 'Aim for all six tastes across the day, in small portions, leaning toward the tastes that calm you.' },
        ],
      },
      {
        heading: { en: 'Combinations to watch' },
        items: [
          { en: '**Classical (Charaka):** fish with milk; sour things with milk; honey with ghee in equal amounts; heated honey.' },
          { en: '**Modern teaching:** milk with banana; yogurt with fruit; eggs with milk; melons with other food; curd at night.' },
          { en: 'Research has not shown harm from any of these: they are traditional advice, not warnings.' },
        ],
      },
    ],
  },
};

export default m8;
