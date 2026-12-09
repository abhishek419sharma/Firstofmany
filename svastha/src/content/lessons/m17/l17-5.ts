import type { Lesson } from '../../schema';

/** Charaka, Chikitsasthana ch. 1, on rasayana: the recipe for chyawanprash. */
const CH_CHI_1 = { text: 'charaka', sthana: 'chikitsa', chapter: 1 } as const;
/** Charaka, Sutrasthana ch. 26: heated honey, and honey with ghee in equal amounts, among the incompatible foods. */
const CH_SU_26 = { text: 'charaka', sthana: 'sutra', chapter: 26 } as const;
/** Sharngadhara Samhita: where a recipe gives no proportions, the parts are equal. */
const SHARNGADHARA = { text: 'sharngadhara' } as const;

export const lesson: Lesson = {
  id: '17.5',
  module: 'm17',
  title: { en: 'Classic Formulas and Kitchen Remedies' },
  sa: { deva: 'अनुपान', iast: 'anupāna' },
  minutes: 11,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Explain why Ayurveda combines herbs, and what the vehicle they are taken in adds' },
    { en: 'Know what goes into triphala, trikatu, chyawanprash, golden milk and CCF tea, where each comes from, and how it is taken' },
    { en: 'Adapt a kitchen remedy to your dosha, and know its cautions' },
  ],
  hook: {
    setting: 'global',
    art: 'golden-milk',
    text: { en: 'In a Melbourne café, Sophie pays seven dollars for a “turmeric latte”: frothy, sweet and dusted with cinnamon. In Lucknow, Kabir’s grandmother simmers a pan of milk with a spoonful of turmeric, a little ginger and a pinch of black pepper, and pours it into a steel tumbler for her grandson’s cough. One is a café favourite, the other a household remedy called {hi-Latn|haldi doodh}. Are they the same drink?' },
  },
  core: [
    { type: 'heading', text: { en: 'Why combine?' } },
    {
      type: 'p',
      text: { en: 'Ayurveda seldom uses a herb on its own. A formula combines herbs so that each balances or strengthens the others: three pungents for a strong push to digestion, three fruits for a gentle effect on all three doshas, dozens of herbs in an amla jam. Many recipes use equal parts, and where a classical recipe gives no amounts, Sharngadhara’s rule is that the parts are equal.' },
      cite: [SHARNGADHARA],
    },
    {
      type: 'p',
      text: { en: 'What a formula is taken with matters too. The vehicle is called [[anupana|anupana]]. Warm water carries a blend lightly; milk softens the heat of pungent spices and carries tonics such as ashwagandha; ghee carries a blend for Vata and Pitta; and honey, drying and scraping, is the classic vehicle for Kapha. Two of Charaka’s warnings are still taught today: never heat honey, and never mix honey and ghee in equal amounts.' },
      cite: [CH_SU_26],
    },
    {
      type: 'diagram',
      id: 'formula-ratios',
      alt: { en: 'Five bars showing what goes into triphala, trikatu, CCF tea, golden milk and chyawanprash, in parts, with the vehicle each is taken in.' },
      longDesc: { en: 'Five rows, one for each formula. Each has a bar divided by the parts of its ingredients, and the vehicle it is taken in. Triphala ({sa|triphalā}), 1 : 1 : 1: haritaki, bibhitaki and amalaki; taken with warm water. Trikatu ({sa|trikaṭu}), 1 : 1 : 1: dry ginger, black pepper and long pepper; taken with honey. CCF tea, 1 : 1 : 1: cumin, coriander seed and fennel seed; taken with warm water. Golden milk, 4 : 2 : 1: turmeric, dry ginger and black pepper; taken with warm milk. Chyawanprash ({sa|cyavanaprāśa}): an amla base, then a dashed section for about 50 more herbs and spices; taken with warm milk.' },
      caption: { en: 'Three formulas in equal parts, one in four, two and one, and one with dozens of ingredients on an amla base.' },
    },
    { type: 'heading', text: { en: 'Triphala and trikatu' } },
    {
      type: 'p',
      text: { en: '[[triphala|Triphala]] (Lesson 17.4) is three fruits in equal parts, usually half a teaspoon stirred into warm water at bedtime. [[trikatu|Trikatu]], three pungents, is equal parts of dry ginger, black pepper and long pepper: a small pinch with a little honey before a meal kindles a slow, heavy digestion and clears mucus. It is strongly heating, a remedy for Kapha, not for Pitta or for heartburn, and it is added to many classical formulas to sharpen them.[^johri-1992] The piperine in its two peppers can raise the level of some medicines in the blood, so ask your pharmacist if you take any.[^bano-1991]' },
    },
    { type: 'heading', text: { en: 'Chyawanprash: the amla jam' } },
    {
      type: 'p',
      text: { en: '[[chyawanprash|Chyawanprash]] is a classical rasayana: Charaka gives its recipe in his chapter on rejuvenation, and it is named after the sage Chyavana, who, the story goes, was made young again by it. Amla pulp is cooked with ghee, sesame oil, sugar or jaggery and dozens of herbs and spices, about 50 in many recipes, and honey goes in once it has cooled. Millions of Indian families take a teaspoon a day through the winter.' },
      cite: [CH_CHI_1],
    },
    {
      type: 'p',
      text: { en: 'It is not a recipe for home: it takes days, and many herbs. A 2019 review gathers the research on it and its herbs, but there are no large, well-run trials of the jam itself.[^sharma-2019] It is high in sugar, which matters with diabetes, and like any Ayurvedic product it should come from a maker who publishes independent test results.[^saper-2008]' },
    },
    { type: 'heading', text: { en: 'Golden milk and CCF tea' } },
    {
      type: 'p',
      text: { en: 'Golden milk is {hi-Latn|haldi doodh}, turmeric milk: a household drink across South Asia for coughs, colds, aches and recovery, taken warm at night. It is not a classical formula, and there are no trials of the drink itself. Café versions vary, and are often sweeter and frothier. The household version is simple, and you can make it at home:' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Warm the milk' }, text: { en: 'Pour a cup of milk, or a plant milk, into a small pan.' } },
        { title: { en: 'Add the spices' }, text: { en: 'Stir in half a teaspoon of turmeric, a quarter of a teaspoon of ground ginger and a pinch of black pepper.' } },
        { title: { en: 'Simmer' }, text: { en: 'Let it simmer gently for five minutes, stirring now and then.' } },
        { title: { en: 'Cool, then sweeten' }, text: { en: 'Pour it into a cup. Once it is cool enough to sip, stir in a little jaggery or honey if you like. Never heat the honey.' } },
      ],
    },
    {
      type: 'p',
      text: { en: 'CCF tea, equal parts of cumin, coriander and fennel seeds simmered in water, is a modern favourite in Ayurvedic circles for gentle digestive support and bloating. No one has recorded where it began, and there are no trials of it, but its three seeds are gentle, cooling spices, safe for most people. For children under four, and in pregnancy and breastfeeding, leave out the fennel or ask first.[^ema-fennel]' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'One remedy, three ways' } },
    {
      type: 'p',
      text: { en: 'A kitchen remedy can be tuned to a dosha by its spices and its vehicle. These household variations are modern teaching, built on the rule that opposites balance:' },
    },
    {
      type: 'table',
      caption: { en: 'Household variations for each dosha' },
      columns: [{ en: 'Remedy' }, { en: 'Vata' }, { en: 'Pitta' }, { en: 'Kapha' }],
      rows: [
        [{ en: 'Golden milk' }, { en: 'Add a teaspoon of ghee and a crushed cardamom pod' }, { en: 'Less ginger and pepper, a crushed cardamom pod, and no more than a cup' }, { en: 'Half water or a light plant milk, more ginger, little or no sweetener' }],
        [{ en: 'CCF tea' }, { en: 'Add a thin slice of fresh ginger' }, { en: 'Warm or at room temperature; a few mint leaves in summer' }, { en: 'Add a pinch of black pepper or dry ginger' }],
        [{ en: 'Triphala' }, { en: 'With warm water and half a teaspoon of ghee, at bedtime' }, { en: 'With water at room temperature' }, { en: 'With warm water, and a little honey once it is cool enough to sip' }],
      ],
    },
  ],
  interactives: [
    { id: 'formula-builder', prompt: { en: 'Choose a formula, change the parts of each ingredient and the vehicle, and watch how the tastes, potency and effect on each dosha shift. Then read its recipe card, with a version for your dosha.' } },
  ],
  forYou: {
    vata: { en: 'Golden milk with a little ghee at night, or CCF tea with a slice of ginger through the day, suits you. Take triphala in warm water with a little ghee.' },
    pitta: { en: 'CCF tea is your remedy: cooling seeds, sipped warm or at room temperature. Leave trikatu out, and keep golden milk light on ginger and pepper.' },
    kapha: { en: 'Trikatu with honey before a heavy meal, CCF tea with a pinch of black pepper, and golden milk made with half water and little sweetener.' },
    unassessed: { en: 'CCF tea is gentle on all three doshas: a good first remedy to try.' },
  },
  tryToday: {
    text: { en: 'Make a pot of CCF tea: half a teaspoon each of cumin, coriander and fennel seeds simmered in two cups of water for five to ten minutes. Strain it, sip it warm through the afternoon, and notice your digestion after supper.' },
    minutes: 10,
    habit: { id: 'ccf-tea', label: { en: 'Sip CCF tea after lunch' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Chyawanprash as a rasayana' },
        tradition: {
          text: { en: 'A classical rasayana for strength, the chest and long life.' },
          tags: ['classical'],
          cite: [CH_CHI_1],
        },
        research: {
          text: { en: 'A 2019 review gathers the research on chyawanprash and its herbs; there are no large, well-run trials of the jam itself.' },
          evidence: 'limited',
          refs: ['sharma-2019'],
        },
      },
      {
        topic: { en: 'Trikatu and absorption' },
        tradition: {
          text: { en: 'Added to many formulas to sharpen them and to kindle digestion.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'In small studies in healthy volunteers, piperine from the two peppers raised the blood levels of curcumin and of two prescription medicines. There are no good trials of trikatu itself.' },
          evidence: 'limited',
          refs: ['shoba-1998', 'bano-1991', 'johri-1992'],
        },
      },
      {
        topic: { en: 'Golden milk and CCF tea' },
        tradition: {
          text: { en: 'A household drink for coughs, colds and aches, and a modern tea for digestion.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'There are no trials of either drink. Turmeric’s own research is limited, and its supplements are a different matter from a cup of milk.' },
          evidence: 'none',
          refs: [],
        },
      },
      {
        topic: { en: 'Never heat honey' },
        tradition: {
          text: { en: 'Heated honey, and honey with ghee in equal amounts, are among the incompatible foods.' },
          tags: ['classical'],
          cite: [CH_SU_26],
        },
        research: {
          text: { en: 'The warning has not been tested in people.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Ayurveda combines herbs so that they balance or strengthen one another; where a recipe gives no amounts, the parts are equal.' },
    { en: 'The vehicle, anupana, matters: warm water, milk, ghee or honey. Never heat honey.' },
    { en: 'Triphala and trikatu are classical, in equal parts; chyawanprash is Charaka’s amla jam, with about 50 herbs in many recipes.' },
    { en: 'Golden milk is a household drink and CCF tea a modern favourite: gentle, but untested.' },
  ],
  quiz: [
    {
      id: '17.5-q1', kind: 'match',
      prompt: { en: 'Match each formula to what is in it.' },
      pairs: [
        { left: { en: 'Triphala' }, right: { en: 'Haritaki, bibhitaki and amalaki' }, why: { en: 'Three fruits, in equal parts.' } },
        { left: { en: 'Trikatu' }, right: { en: 'Dry ginger, black pepper and long pepper' }, why: { en: 'Three pungents, in equal parts.' } },
        { left: { en: 'CCF tea' }, right: { en: 'Cumin, coriander and fennel' }, why: { en: 'Three gentle seeds, in equal parts.' } },
        { left: { en: 'Golden milk' }, right: { en: 'Milk with turmeric, ginger and black pepper' }, why: { en: 'Four parts turmeric, two of ginger and one of pepper.' } },
      ],
    },
    {
      id: '17.5-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Where does the recipe for chyawanprash come from?' },
      options: [
        { text: { en: 'Charaka’s chapter on rasayana' }, correct: true, why: { en: 'Right: it is in the first chapter of his book on treatment.' } },
        { text: { en: 'A café menu of the 2010s' }, correct: false, why: { en: 'That is the turmeric latte. Chyawanprash is classical.' } },
        { text: { en: 'A modern supplement company' }, correct: false, why: { en: 'Companies make it today, but the recipe is Charaka’s.' } },
        { text: { en: 'The Yoga Sutra' }, correct: false, why: { en: 'The Yoga Sutra names no herbs or recipes.' } },
      ],
    },
    {
      id: '17.5-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'You can stir honey into golden milk while it is still simmering.' },
      answer: false,
      whyTrue: { en: 'No: Charaka counts heated honey among the incompatible foods. Add it only once the milk is cool enough to sip.' },
      whyFalse: { en: 'Right: Charaka counts heated honey among the incompatible foods. Add it only once the milk is cool enough to sip.' },
    },
    {
      id: '17.5-q4', kind: 'single',
      prompt: { en: 'Which remedy would suit someone with strong Pitta and heartburn least?' },
      options: [
        { text: { en: 'Trikatu' }, correct: true, why: { en: 'Right: three pungents, strongly heating, the last thing heartburn needs.' } },
        { text: { en: 'CCF tea' }, correct: false, why: { en: 'Its cooling seeds suit Pitta well.' } },
        { text: { en: 'Triphala in water at room temperature' }, correct: false, why: { en: 'Triphala suits all three doshas, and room-temperature water keeps it cool.' } },
        { text: { en: 'Golden milk made light on ginger and pepper' }, correct: false, why: { en: 'Made the Pitta way, it is mild.' } },
      ],
    },
    {
      id: '17.5-q5', kind: 'order',
      prompt: { en: 'Put the steps of making golden milk in order.' },
      items: [
        { text: { en: 'Warm a cup of milk in a pan' }, why: { en: 'Milk, or a plant milk, is the vehicle.' } },
        { text: { en: 'Stir in the turmeric, ginger and pepper' }, why: { en: 'Four parts turmeric, two of ginger, one of pepper.' } },
        { text: { en: 'Simmer gently for five minutes' }, why: { en: 'Long enough for the spices to infuse.' } },
        { text: { en: 'Let it cool a little, then sweeten' }, why: { en: 'Honey must never be heated.' } },
      ],
    },
  ],
  safety: ['herbs-and-medicines', 'herbal-products'],
  introduces: ['trikatu', 'chyawanprash', 'anupana'],
};
