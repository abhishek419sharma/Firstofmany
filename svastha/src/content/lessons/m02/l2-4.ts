import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '2.4',
  module: 'm2',
  title: { en: 'From Elements to Doshas' },
  sa: { deva: 'त्रिदोष', iast: 'tridoṣa' },
  minutes: 9,
  tags: ['classical'],
  objectives: [
    { en: 'Explain which elements stand behind Vata, Pitta and Kapha' },
    { en: 'Work out each dosha’s qualities from its elements' },
    { en: 'See why people, foods and seasons can all be read through the doshas' },
  ],
  hook: {
    setting: 'india',
    art: 'potter',
    text: { en: 'At the edge of the village, a potter wets a lump of earth and works it on her wheel. Too dry and it cracks; too wet and it slumps. Earth bound with just enough water holds its shape, and becomes a pot that will carry water for years. Ayurveda sees the same partnership inside you, and gives it a name: Kapha.' },
  },
  core: [
    { type: 'heading', text: { en: 'Three working forces' } },
    {
      type: 'p',
      text: { en: 'The five elements describe what everything is made of. A living body needs something more active: forces that do the work of moving, transforming and holding together. These are the three doshas you met in Lesson 1.4, [[vata]], [[pitta]] and [[kapha]], known together as the [[tridosha]].' },
    },
    {
      type: 'p',
      text: { en: 'Each dosha is a partnership of elements. The classical writers explain each one by the elements that lead in it: Vata by space and air, Pitta by fire, and Kapha by water and earth.' },
      cite: [{ text: 'ashtanga-sangraha' }],
    },
    {
      type: 'p',
      text: { en: 'Modern teachers usually add water to Pitta, because Pitta is liquid and slightly oily: fire held in water. That gives the simple pairs most books use today: **space + air = Vata**, **fire + water = Pitta**, **water + earth = Kapha**.' },
    },
    {
      type: 'diagram',
      id: 'elements-to-doshas',
      alt: { en: 'Five element symbols on the left, with lines flowing into the three dosha symbols on the right.' },
      longDesc: { en: 'On the left, the five elements from top to bottom: space, air, fire, water and earth. Lines run from space and air into Vata; from fire and water into Pitta, with a note that fire leads and water keeps it liquid; and from water and earth into Kapha. Water is the only element that feeds two doshas.' },
      caption: { en: 'The classical texts call Pitta fiery; the water in it is the modern way of explaining why it is liquid.' },
    },
    {
      type: 'table',
      caption: { en: 'Each dosha’s qualities follow from its elements' },
      columns: [{ en: 'Dosha' }, { en: 'Elements' }, { en: 'Qualities' }, { en: 'Think of' }],
      rows: [
        [{ en: '**Vata**' }, { en: 'Space + air' }, { en: 'Light, dry, cold, rough, subtle, mobile, clear' }, { en: 'Wind across an open sky' }],
        [{ en: '**Pitta**' }, { en: 'Fire + water' }, { en: 'Hot, sharp, light, slightly oily, liquid' }, { en: 'The juices that digest food' }],
        [{ en: '**Kapha**' }, { en: 'Water + earth' }, { en: 'Heavy, cold, soft, oily, slow, stable, sticky' }, { en: 'Clay or dough' }],
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Why the pairs make sense' } },
    {
      type: 'p',
      text: { en: 'The qualities follow from the elements. Space and air are both light, subtle and mobile, so Vata is too, and air adds dryness and cold. Fire is hot and sharp; water makes it liquid and slightly oily, so Pitta can spread and digest without burning itself out. Water and earth are both heavy and cool; together they make Kapha soft, stable and sticky, the glue of the body.' },
    },
    {
      type: 'p',
      text: { en: 'Water appears twice. In Pitta it carries the heat; in Kapha it binds the earth. That is one reason Pitta and Kapha are both oily, while Vata, with no water in it, is the dry one.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Read anything through the doshas' },
      text: { en: 'Because the doshas are made of elements, and elements show up as qualities, anything with qualities can be read through the doshas: a food, a season, a time of day, a person. A cold, windy autumn afternoon is Vata-like; a scorching noon is Pitta-like; a damp spring morning is Kapha-like.' },
      tags: ['classical'],
    },
    {
      type: 'p',
      text: { en: 'The same pairs of elements turn up again in Module 8, because Ayurveda builds each of the six tastes from two elements as well. Space and air make the bitter taste, fire and water the salty, and water and earth the sweet.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 10 }],
    },
    {
      type: 'p',
      text: { en: 'Module 3 meets each dosha up close: its qualities, its jobs, where it lives in the body, and how you can tell when it is in or out of balance.' },
    },
  ],
  interactives: [
    { id: 'element-combiner', prompt: { en: 'Choose two elements to put in the mixing bowl. Find the three pairs that make the doshas, and see which tastes the other pairs make.' } },
  ],
  forYou: {
    vata: { en: 'Your leading dosha is space and air. That is why steady routines, warm food and a little oil feel so good: they bring the earth and water that space and air lack.' },
    pitta: { en: 'Your leading dosha is fire held in water. Keep the fire useful rather than scorching: regular meals give it work to do, and cool water and shade keep it in check.' },
    kapha: { en: 'Your leading dosha is water and earth: stable, strong and steady. Fire and air bring warmth and lightness, so warm spices and daily exercise are your friends.' },
    unassessed: { en: 'Once you know your constitution, this is the first thing to remember about it: which elements lead in you. Until then, notice whether you feel airy, fiery or earthy today.' },
  },
  tryToday: {
    text: { en: 'At your next meal, guess the leading elements of each dish. Is it earthy and watery (heavy and moist), fiery (hot and sharp) or airy (light and dry)? Then guess which dosha it would raise.' },
    minutes: 3,
    habit: { id: 'elements-on-plate', label: { en: 'Guess the elements on my plate' } },
  },
  takeaways: [
    { en: 'The three doshas are pairs of elements: Vata is space and air, Pitta is fire and water, Kapha is water and earth.' },
    { en: 'The classical texts call Pitta fiery; modern teachers add water because Pitta is liquid.' },
    { en: 'Each dosha’s qualities follow from its elements: no water makes Vata dry, water and earth make Kapha heavy.' },
    { en: 'Anything with qualities, from food to weather, can be read through the doshas.' },
  ],
  quiz: [
    {
      id: '2.4-q1', kind: 'match', examEligible: true,
      prompt: { en: 'Match each dosha to its elements.' },
      pairs: [
        { left: { en: 'Vata' }, right: { en: 'Space and air' }, why: { en: 'The force of movement: air moving through space.' } },
        { left: { en: 'Pitta' }, right: { en: 'Fire and water' }, why: { en: 'The force of transformation: fire held in water.' } },
        { left: { en: 'Kapha' }, right: { en: 'Water and earth' }, why: { en: 'The force of structure: earth bound by water.' } },
      ],
    },
    {
      id: '2.4-q2', kind: 'single',
      prompt: { en: 'Why is Vata the driest dosha?' },
      options: [
        { text: { en: 'It has no water in it: it is made of space and air' }, correct: true, why: { en: 'Pitta and Kapha both contain water; Vata does not.' } },
        { text: { en: 'It is made of fire' }, correct: false, why: { en: 'Fire leads in Pitta, and even Pitta contains water.' } },
        { text: { en: 'It is made mostly of earth' }, correct: false, why: { en: 'Earth belongs to Kapha.' } },
        { text: { en: 'It only appears in summer' }, correct: false, why: { en: 'Vata is present in everyone, all year round.' } },
      ],
    },
    {
      id: '2.4-q3', kind: 'true-false',
      prompt: { en: 'Water is part of both Pitta and Kapha.' },
      answer: true,
      whyTrue: { en: 'Right. In Pitta it carries the heat; in Kapha it binds the earth.' },
      whyFalse: { en: 'It is true: water carries the fire in Pitta and binds the earth in Kapha.' },
    },
    {
      id: '2.4-q4', kind: 'single',
      prompt: { en: 'A potter mixes earth and water into clay. Which dosha does clay resemble?' },
      options: [
        { text: { en: 'Kapha' }, correct: true, why: { en: 'Earth bound by water: heavy, soft, stable and sticky.' } },
        { text: { en: 'Vata' }, correct: false, why: { en: 'Vata is space and air: light, dry and mobile, nothing like clay.' } },
        { text: { en: 'Pitta' }, correct: false, why: { en: 'Pitta is fire and water: hot and sharp. The potter’s kiln comes later.' } },
        { text: { en: 'None: doshas are only found in people' }, correct: false, why: { en: 'Doshas are made of elements and qualities, so they can be read in anything that has qualities.' } },
      ],
    },
    {
      id: '2.4-q5', kind: 'multi',
      prompt: { en: 'From its elements, which qualities would you expect in Pitta? Choose all that apply.' },
      options: [
        { text: { en: 'Hot' }, correct: true, why: { en: 'From fire.' } },
        { text: { en: 'Sharp' }, correct: true, why: { en: 'From fire.' } },
        { text: { en: 'Liquid' }, correct: true, why: { en: 'From water.' } },
        { text: { en: 'Heavy' }, correct: false, why: { en: 'Heaviness comes from water with earth: Kapha.' } },
        { text: { en: 'Stable' }, correct: false, why: { en: 'Stability belongs to Kapha. Pitta spreads.' } },
      ],
    },
  ],
  introduces: ['tridosha'],
};
