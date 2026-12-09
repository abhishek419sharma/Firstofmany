import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '17.2',
  module: 'm17',
  title: { en: 'The Masala Dabba: Spices as Medicine' },
  sa: { deva: 'दीपन पाचन', iast: 'dīpana pācana' },
  minutes: 11,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Name thirteen kitchen spices and say whether each is heating or cooling' },
    { en: 'Choose the spices that calm your dosha, and know the main caution for each' },
    { en: 'Temper whole spices in ghee or oil, the way a tadka is made' },
  ],
  hook: {
    setting: 'global',
    art: 'masala-dabba',
    text: { en: 'In Toronto in January, Meera’s flatmate Jess comes home with a cold, a heavy chest and no appetite. Meera opens her grandmother’s round steel spice tin, the {hi-Latn|masala dabba}, and puts a pan of water on to boil. Jess laughs: aren’t spices just for flavour? Meera’s grandmother would have said the tin is the first shelf of the family medicine cabinet. Which of them is right?' },
  },
  core: [
    { type: 'heading', text: { en: 'The first medicine cabinet' } },
    {
      type: 'p',
      text: { en: 'In many Indian kitchens the everyday spices live in a {hi-Latn|masala dabba}: a round tin with a ring of small bowls inside and a lid on top. What goes in it varies from region to region and from family to family. Most of these spices are [[deepana|deepana]] and [[pachana|pachana]] (Lesson 5.4): they kindle the digestive fire, [[agni|agni]], and help to digest what is heavy. That is why they go into food at all, and why they are the first remedies a grandmother reaches for.' },
    },
    {
      type: 'p',
      text: { en: 'This lesson covers thirteen spices. Seven sit in the tin of the Spice Rack below: turmeric, cumin, coriander, fennel, fenugreek, ajwain and black pepper. Six more stand on the shelf: dry ginger, cardamom, long pepper, cinnamon, clove and hing. Most are pungent and heating; four are cooling.' },
    },
    {
      type: 'diagram',
      id: 'spice-energetics',
      alt: { en: 'Thirteen kitchen spices in three bands, strongly heating, heating and cooling, each with its effect on Vata, Pitta and Kapha.' },
      longDesc: { en: 'A chart titled Thirteen spices, from heating to cooling, in three coloured bands. Each spice is drawn in a small circle, with its name and, beneath, its effect on Vata, Pitta and Kapha. Strongly heating: black pepper (Vata 0, Pitta +2, Kapha −2), ajwain (−1, +2, −2) and hing (−2, +2, −1). Heating: turmeric (−1, 0, −1), dry ginger (−1, +1, −2), long pepper (−1, +1, −2), and cinnamon, clove and fenugreek seeds (each −1, +1, −1). Cooling: cumin (−1, −1, −1), coriander seed (0, −2, −1), fennel seed (−1, −2, 0) and green cardamom (−1, 0, −1). A key explains the numbers, from −2, which calms strongly, to +2, which raises strongly, and a note says that authors differ on cumin and cardamom: some call them warming.' },
      caption: { en: 'Most kitchen spices heat; four cool. The numbers are traditional guides for kitchen amounts.' },
    },
    { type: 'heading', text: { en: 'The heating spices' } },
    {
      type: 'p',
      text: { en: '**Dry ginger** is the all-rounder: pungent and heating, yet sweet after digestion, it kindles digestion and clears mucus. The texts treat fresh and dry ginger as two different medicines. **Black pepper** and **long pepper** join it in trikatu, the three pungents (Lesson 17.5): black pepper is hotter and drier, while long pepper, sweet after digestion, heats without drying. **Ajwain** eases wind and a slow, heavy digestion, and **hing**, the strongest of all, makes beans and lentils easier to digest and stands in for onion and garlic. **Cinnamon**, **clove** and **fenugreek** warm more gently, and **turmeric**, though heating, is kind to all three doshas in kitchen amounts.' },
    },
    { type: 'heading', text: { en: 'The cooling spices' } },
    {
      type: 'p',
      text: { en: '**Coriander** and **fennel** are the great coolers: they help digestion without adding heat, which makes them friends of Pitta. In hot weather, coriander seeds left overnight in a glass of water make a cooling drink, and fennel chewed after a meal freshens the breath. **Cumin** is gentle on all three doshas; modern authors call it cooling, some older texts warming. **Cardamom**, crushed into chai, milk and sweets, helps heavy foods digest.' },
    },
    {
      type: 'p',
      text: { en: 'Together, the spice box lets a cook steer a dish: cumin, coriander and fennel to cool it, ginger and pepper to warm it, hing to make beans easier on the belly. Meera’s pan for Jess holds dry ginger, black pepper, a clove and a stick of cinnamon: pungent, hot and drying, the opposites of a heavy, wet Kapha cold.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Tadka: waking spices in fat' } },
    {
      type: 'p',
      text: { en: 'A {hi-Latn|tadka}, or tempering, is how many Indian dishes begin or end: whole spices sizzled briefly in hot ghee or oil, then poured into the pot. The tradition holds that cooking a spice in fat carries its action into the body as well as its flavour. Modern chemistry agrees on part of this: many of the aromatic compounds in spices dissolve in fat rather than in water, and curcumin, the best-studied compound in turmeric, is poorly absorbed on its own.[^shoba-1998]' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Heat the fat' }, text: { en: 'Warm a teaspoon or two of ghee or oil in a small pan over a medium heat.' } },
        { title: { en: 'Seeds first' }, text: { en: 'Add whole seeds, such as half a teaspoon of cumin. Wait until they sizzle and darken a shade: a few seconds.' } },
        { title: { en: 'Then a pinch of hing' }, text: { en: 'Add a small pinch of hing, and any ground spice such as turmeric, for a few seconds more.' } },
        { title: { en: 'Pour at once' }, text: { en: 'Tip it all into the dal or vegetables straight away, before anything burns. Burnt spices turn bitter and harsh.' } },
      ],
    },
    { type: 'heading', text: { en: 'Kitchen amounts, and when to take care' } },
    {
      type: 'p',
      text: { en: 'In the amounts used in cooking, these spices are safe for nearly everyone. The cautions start when a spice becomes a supplement, an oil or a daily spoonful:' },
    },
    {
      type: 'list',
      items: [
        { en: '**Cinnamon.** Much of the cinnamon sold outside South Asia is cassia, rich in coumarin, which can harm the liver of sensitive people. About 2 g of cassia a day, under a teaspoon, takes a 60 kg adult to the safe limit. If you use a lot every day, choose true, Ceylon cinnamon.[^bfr-coumarin]' },
        { en: '**Hing.** Never give it to babies: in an infant it has been linked to a dangerous blood disorder.[^kelly-1984] Most hing sold is mixed with flour, often wheat, so choose a gluten-free one if you need to.' },
        { en: '**Clove oil.** A couple of teaspoons swallowed has put babies and toddlers into a coma. Keep it out of their reach.[^livertox-eugenol]' },
        { en: '**Fenugreek.** More than cooking amounts are not safe in pregnancy, and large amounts can lower blood sugar.[^nccih-fenugreek]' },
        { en: '**Fennel.** As a herbal medicine, European regulators advise against it for children under four, and in pregnancy and breastfeeding, as a precaution.[^ema-fennel]' },
        { en: '**Black pepper and long pepper.** Their piperine can raise the level of some medicines in the blood; turmeric capsules with added pepper extract are the main concern.[^bano-1991]' },
      ],
    },
  ],
  interactives: [
    { id: 'spice-rack', prompt: { en: 'Tap a bowl in the tin or a jar on the shelf to open its card: tastes, potency, effect on each dosha, kitchen use and cautions. Add the spices you keep at home to your kitchen pharmacy; they will appear on this module’s cheat sheet.' } },
  ],
  forYou: {
    vata: { en: 'Warm, oily cooking with gentle heating spices suits you: cumin, ginger, fennel, cardamom and cinnamon, and a pinch of hing in dal and beans to ease wind.' },
    pitta: { en: 'Lean on the coolers: coriander, fennel, cumin and cardamom. Go easy on black pepper, ajwain and hing, which raise Pitta most, and use dry ginger, cinnamon and clove sparingly.' },
    kapha: { en: 'The pungents are your allies: dry ginger, black pepper, long pepper and ajwain lighten a heavy digestion and clear a stuffy chest. Fennel is the one spice here that does little for you.' },
    unassessed: { en: 'Turmeric, cumin and cardamom are gentle on every dosha: a good place to start.' },
  },
  tryToday: {
    text: { en: 'Make a simple tadka: warm a teaspoon of ghee or oil, add half a teaspoon of cumin seeds and, when they sizzle, a small pinch of hing, then pour it over a dal, a soup or plain rice. Notice the smell, and how the dish sits with you afterwards.' },
    minutes: 5,
    habit: { id: 'spice-for-my-dosha', label: { en: 'A spice that calms my dosha in one meal a day' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Ginger for nausea' },
        tradition: {
          text: { en: 'Ginger kindles digestion and settles nausea: the first remedy in many kitchens.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In twelve trials with 1,278 pregnant women, ginger eased nausea more than placebo but did not reduce vomiting. The evidence is of low quality.' },
          evidence: 'limited',
          refs: ['viljoen-2014'],
        },
      },
      {
        topic: { en: 'Black pepper with turmeric' },
        tradition: {
          text: { en: 'Turmeric is cooked in fat, and often with black pepper.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In a small study, 20 mg of piperine taken with 2 g of curcumin raised the curcumin in the blood a great deal. The same effect can raise the level of some medicines.' },
          evidence: 'limited',
          refs: ['shoba-1998', 'bano-1991'],
        },
      },
      {
        topic: { en: 'Spices as everyday medicine' },
        tradition: {
          text: { en: 'Kitchen spices kindle agni and keep digestion strong when they are used every day in food.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'Most of these spices have no good human trials as medicines. Their safety in kitchen amounts rests on long use as food.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Most kitchen spices are deepana and pachana: they kindle agni and help digest what is heavy.' },
    { en: 'Most are pungent and heating; coriander, fennel, cumin and cardamom are cooling, and kind to Pitta.' },
    { en: 'A tadka sizzles whole spices in ghee or oil; many of their aromatic compounds dissolve in fat.' },
    { en: 'Kitchen amounts are safe for nearly everyone; take care with cassia cinnamon, hing for babies, clove oil and high-dose supplements.' },
  ],
  quiz: [
    {
      id: '17.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these spices is cooling?' },
      options: [
        { text: { en: 'Coriander seed' }, correct: true, why: { en: 'Right: coriander helps digestion without adding heat, a friend of Pitta.' } },
        { text: { en: 'Black pepper' }, correct: false, why: { en: 'Black pepper is strongly heating.' } },
        { text: { en: 'Ajwain' }, correct: false, why: { en: 'Ajwain is strongly heating.' } },
        { text: { en: 'Dry ginger' }, correct: false, why: { en: 'Dry ginger is heating, though sweet after digestion.' } },
      ],
    },
    {
      id: '17.2-q2', kind: 'match',
      prompt: { en: 'Match each spice to its main caution.' },
      pairs: [
        { left: { en: 'Cassia cinnamon' }, right: { en: 'Its coumarin can harm the liver in large daily amounts' }, why: { en: 'About 2 g of cassia a day takes a 60 kg adult to the safe limit.' } },
        { left: { en: 'Hing' }, right: { en: 'Never give it to babies' }, why: { en: 'It has been linked to a dangerous blood disorder in an infant.' } },
        { left: { en: 'Clove oil' }, right: { en: 'Dangerous if a small child swallows it' }, why: { en: 'A couple of teaspoons has put toddlers into a coma.' } },
        { left: { en: 'Fenugreek' }, right: { en: 'More than cooking amounts are unsafe in pregnancy' }, why: { en: 'Large amounts have been linked to birth defects.' } },
      ],
    },
    {
      id: '17.2-q3', kind: 'order',
      prompt: { en: 'Put the steps of a tadka in order.' },
      items: [
        { text: { en: 'Heat a little ghee or oil' }, why: { en: 'The fat must be hot enough for the seeds to sizzle.' } },
        { text: { en: 'Add whole seeds, such as cumin' }, why: { en: 'Whole seeds go in first and need a few seconds.' } },
        { text: { en: 'Add a pinch of hing and any ground spice' }, why: { en: 'Ground spices burn quickly, so they go in last, for seconds only.' } },
        { text: { en: 'Pour it into the dish at once' }, why: { en: 'Before anything burns and turns bitter.' } },
      ],
    },
    {
      id: '17.2-q4', kind: 'true-false', examEligible: true,
      prompt: { en: 'A pinch of hing in water is a safe remedy for colic in babies.' },
      answer: false,
      whyTrue: { en: 'No: hing must never be given to babies. In an infant it has been linked to a dangerous blood disorder.' },
      whyFalse: { en: 'Right: hing must never be given to babies. In an infant it has been linked to a dangerous blood disorder.' },
    },
    {
      id: '17.2-q5', kind: 'multi',
      prompt: { en: 'Jess has a heavy, wet cold and no appetite. Which spices would suit her best? Choose all that apply.' },
      options: [
        { text: { en: 'Dry ginger' }, correct: true, why: { en: 'Yes: pungent and heating, it calms Kapha strongly.' } },
        { text: { en: 'Black pepper' }, correct: true, why: { en: 'Yes: hot and drying, it clears mucus.' } },
        { text: { en: 'Cinnamon' }, correct: true, why: { en: 'Yes: it warms and lightens Kapha.' } },
        { text: { en: 'Fennel' }, correct: false, why: { en: 'Fennel is cooling and does little for Kapha.' } },
        { text: { en: 'Coriander' }, correct: false, why: { en: 'Coriander is cooling: better for Pitta than for a Kapha cold.' } },
      ],
    },
  ],
  safety: ['herbs-and-medicines'],
  introduces: [],
};
