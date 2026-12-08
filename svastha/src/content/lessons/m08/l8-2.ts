import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '8.2',
  module: 'm8',
  title: { en: 'Tastes and the Doshas' },
  minutes: 11,
  tags: ['classical'],
  objectives: [
    { en: 'Say which three tastes calm each dosha, and which three raise it' },
    { en: 'Work out the rule from the elements and qualities instead of memorising it' },
    { en: 'Name Charaka’s exceptions, such as sour amalaki, which does not raise Pitta' },
  ],
  hook: {
    setting: 'global',
    art: 'hot-sauce',
    text: { en: 'Tomás makes hot sauce for a living in Austin, Texas. He tastes every batch, eats chilli at every meal and drinks two strong coffees before noon. By the end of a long summer he has heartburn most nights and a temper his staff have learned to avoid. His doctor treats the heartburn. A friend who studies Ayurveda adds a question no one has asked him before: “What does your day taste like?” Hot, sour, salty, and bitter coffee, he admits. Almost nothing sweet, nothing cooling. Ayurveda would say his favourite tastes and his summer troubles share the same qualities.' },
  },
  core: [
    { type: 'heading', text: { en: 'Like increases like, by taste' } },
    {
      type: 'p',
      text: { en: 'In Module 2 you met the rule at the heart of Ayurveda: like increases like, and opposites balance. Tastes follow it. Each taste carries the qualities of its two elements, so it raises the dosha that shares those qualities and calms the dosha that has their opposites.' },
    },
    {
      type: 'p',
      text: { en: 'The texts give the result as three tastes for each dosha. **Sweet, sour and salty calm Vata. Sweet, bitter and astringent calm Pitta. Pungent, bitter and astringent calm Kapha.** The other three tastes raise that dosha.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }, { text: 'charaka', sthana: 'vimana', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'taste-dosha-matrix',
      alt: { en: 'A grid of the six tastes against the three doshas, with a down arrow where a taste calms a dosha and an up arrow where it raises it.' },
      longDesc: { en: 'Rows: sweet, sour, salty, pungent, bitter, astringent. Columns: Vata, Pitta, Kapha. Sweet: calms Vata, calms Pitta, raises Kapha. Sour: calms Vata, raises Pitta, raises Kapha. Salty: calms Vata, raises Pitta, raises Kapha. Pungent: raises Vata, raises Pitta, calms Kapha. Bitter: raises Vata, calms Pitta, calms Kapha. Astringent: raises Vata, calms Pitta, calms Kapha. Each column has exactly three down arrows.' },
      caption: { en: 'Which tastes calm (↓) and raise (↑) each dosha (Ashtanga Hridayam, Sutrasthana ch. 1).' },
    },
    { type: 'heading', text: { en: 'Working it out from the elements' } },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Vata: air and space' }, text: { en: 'Vata is light, dry, cold and moving. Sweet, sour and salty each contain earth, water or fire, so they are heavier, moister or warmer: they calm Vata. Pungent, bitter and astringent all contain air, light and dry: they raise it.' } },
        { title: { en: 'Pitta: fire and water' }, text: { en: 'Pitta is hot, sharp and slightly oily. Sweet, bitter and astringent contain no fire, so they cool: they calm Pitta. Sour, salty and pungent each contain fire: they raise it.' } },
        { title: { en: 'Kapha: earth and water' }, text: { en: 'Kapha is heavy, cold, oily and stable. Pungent, bitter and astringent are light and dry, and pungent is hot as well: they calm Kapha. Sweet, sour and salty are heavy or moist: they raise it.' } },
      ],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'A shortcut' },
      text: { en: 'Sweet calms two doshas, Vata and Pitta. Bitter and astringent calm two, Pitta and Kapha. Sour and salty calm only Vata, and pungent calms only Kapha.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The classical exceptions' } },
    {
      type: 'p',
      text: { en: 'Charaka teaches that these rules hold in general, then names the foods that break them:' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    {
      type: 'list',
      items: [
        { en: 'Sweet foods generally raise Kapha, but **honey, old shali rice, shashtika rice, barley and wheat** do not.' },
        { en: 'Sour foods generally raise Pitta, but **pomegranate and [[amalaki|amalaki]]** do not.' },
        { en: 'Pungent foods are generally not aphrodisiac, but **long pepper and dry ginger** are.' },
        { en: 'Astringent foods are generally cooling and binding, but **haritaki** is heating and laxative.' },
      ],
    },
    { type: 'term', term: 'amalaki' },
    {
      type: 'p',
      text: { en: 'The exceptions are a reminder that taste is the first clue to a food, not the last word. Its potency, its effect after digestion and its special action can all override its taste. The next two lessons cover them.' },
    },
    { type: 'heading', text: { en: 'Eat all six' } },
    {
      type: 'p',
      text: { en: 'Many teachers add a practical rule: include all six tastes over the day, and lean on the ones that calm your dosha. A diet stuck on one or two tastes is one of the quiet ways a dosha builds up, while a meal with every taste tends to leave you satisfied.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Tastes, not foods' },
      text: { en: 'Most foods have more than one taste. Rice is sweet; lentils are sweet and astringent; yogurt is sour; turmeric is bitter and pungent. The food guide in Module 9 weighs all of a food’s qualities, not only its first taste.' },
    },
  ],
  interactives: [
    { id: 'taste-balancer', prompt: { en: 'Choose a dosha to calm, then add tastes to the bowl. Watch the three dosha meters move, with a one-line reason for each taste.' } },
  ],
  forYou: {
    vata: { en: 'Lean on sweet, sour and salty: rice and dal with ghee, a squeeze of lime, a pinch of rock salt. Keep pungent, bitter and astringent as accents rather than the main event.' },
    pitta: { en: 'Lean on sweet, bitter and astringent: rice, mung, leafy greens, coriander, sweet fruit. Keep sour, salty and pungent for small touches, especially in hot weather.' },
    kapha: { en: 'Lean on pungent, bitter and astringent: ginger, pepper, leafy greens, lentils, barley. Keep sweet, sour and salty modest; honey is the sweet Charaka says does not raise Kapha.' },
    dual: {
      VP: { en: 'Sweet calms both your doshas, and pungent raises both. Build meals on gentle sweet tastes, and let the season decide whether you add sour (for Vata) or bitter (for Pitta).' },
      PK: { en: 'Bitter and astringent calm both your doshas: leafy greens, lentils, pomegranate. Sweet suits your Pitta but not your Kapha, so keep it modest.' },
      VK: { en: 'Your doshas want opposite tastes. What they share is a love of warmth, so warm, cooked, well-spiced food helps both, and the season tells you which tastes to lean on.' },
    },
    tridoshic: { en: 'All six tastes in moderation. Tilt toward the tastes that calm whichever dosha the season is stirring.' },
    unassessed: { en: 'Until you know your type, aim for all six tastes over the day. The assessment in Module 4 shows which tastes to lean on.' },
  },
  tryToday: {
    text: { en: 'Pick the dosha you most want to calm. Add one of its calming tastes to each meal today: a bitter green for Pitta or Kapha, a little ghee and lime for Vata, a pinch of ginger or pepper for Kapha. Notice how you feel by evening.' },
    minutes: 3,
    habit: { id: 'calming-taste', label: { en: 'Add one calming taste to each meal' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do tastes calm or raise the doshas?' },
        tradition: {
          text: { en: 'Sweet, sour and salty calm Vata; sweet, bitter and astringent calm Pitta; pungent, bitter and astringent calm Kapha.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }, { text: 'charaka', sthana: 'vimana', chapter: 1 }],
        },
        research: {
          text: { en: 'There are no studies of how tastes affect the doshas, which modern instruments cannot measure. The taste rules are a traditional system of reasoning, built on the elements and qualities, not an experimental finding.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Sweet, sour and salty calm Vata; sweet, bitter and astringent calm Pitta; pungent, bitter and astringent calm Kapha (Ashtanga Hridayam, Sutrasthana ch. 1).' },
    { en: 'The rule follows from like increases like: each taste carries the qualities of its elements.' },
    { en: 'Sweet calms Vata and Pitta; bitter and astringent calm Pitta and Kapha; pungent calms only Kapha.' },
    { en: 'Charaka names exceptions, such as sour pomegranate and amalaki, which do not raise Pitta (Charaka Samhita, Sutrasthana ch. 26).' },
    { en: 'Taste is the first clue to a food’s effect, not the last word.' },
  ],
  quiz: [
    {
      id: '8.2-q1', kind: 'match', examEligible: true,
      prompt: { en: 'Match each dosha to the three tastes that calm it.' },
      pairs: [
        { left: { en: 'Vata' }, right: { en: 'Sweet, sour, salty' }, why: { en: 'Heavier, moister and warmer tastes counter light, dry, cold Vata.' } },
        { left: { en: 'Pitta' }, right: { en: 'Sweet, bitter, astringent' }, why: { en: 'The three tastes without fire cool hot Pitta.' } },
        { left: { en: 'Kapha' }, right: { en: 'Pungent, bitter, astringent' }, why: { en: 'Light, dry tastes counter heavy, moist Kapha.' } },
      ],
    },
    {
      id: '8.2-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Which taste calms both Vata and Pitta?' },
      options: [
        { text: { en: 'Sweet' }, correct: true, why: { en: 'Right. Sweet is heavy and moist for Vata, and cool for Pitta.' } },
        { text: { en: 'Bitter' }, correct: false, why: { en: 'Bitter calms Pitta and Kapha but raises Vata, being light and dry.' } },
        { text: { en: 'Pungent' }, correct: false, why: { en: 'Pungent raises both: it is dry for Vata and hot for Pitta.' } },
        { text: { en: 'Sour' }, correct: false, why: { en: 'Sour calms Vata but raises Pitta, because it contains fire.' } },
      ],
    },
    {
      id: '8.2-q3', kind: 'multi',
      prompt: { en: 'Which tastes raise Kapha? Choose all that apply.' },
      options: [
        { text: { en: 'Sweet' }, correct: true, why: { en: 'Yes. Earth and water: heavy and moist, like Kapha.' } },
        { text: { en: 'Sour' }, correct: true, why: { en: 'Yes. Earth and fire: its substance and moistness add to Kapha.' } },
        { text: { en: 'Salty' }, correct: true, why: { en: 'Yes. Water and fire: it holds water, which adds to Kapha.' } },
        { text: { en: 'Bitter' }, correct: false, why: { en: 'No. Bitter is light and dry, and calms Kapha.' } },
        { text: { en: 'Pungent' }, correct: false, why: { en: 'No. Pungent is hot, light and dry: the strongest Kapha-calming taste.' } },
      ],
    },
    {
      id: '8.2-q4', kind: 'true-false',
      prompt: { en: 'Charaka says every sour food raises Pitta, without exception.' },
      answer: false,
      whyTrue: { en: 'It is false. Sour foods generally raise Pitta, but Charaka names pomegranate and amalaki as sour foods that do not.' },
      whyFalse: { en: 'Right. Sour foods generally raise Pitta, but pomegranate and amalaki are his named exceptions.' },
    },
    {
      id: '8.2-q5', kind: 'single',
      prompt: { en: 'Why does pungent raise Pitta but calm Kapha?' },
      options: [
        { text: { en: 'It is made of fire and air: hot, light and dry. The heat adds to Pitta; the lightness and dryness counter Kapha.' }, correct: true, why: { en: 'Right. The same qualities push one dosha up and the other down.' } },
        { text: { en: 'It is made of earth and water.' }, correct: false, why: { en: 'Earth and water make sweet, which would raise Kapha.' } },
        { text: { en: 'It is cold and heavy.' }, correct: false, why: { en: 'Pungent is the opposite: hot and light.' } },
        { text: { en: 'Because it is bitter.' }, correct: false, why: { en: 'Pungent and bitter are different tastes, though both are light and dry.' } },
      ],
    },
  ],
  introduces: ['amalaki'],
};
