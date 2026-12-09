import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '15.2',
  module: 'm15',
  title: { en: 'Root to Navel: Muladhara, Svadhishthana, Manipura' },
  sa: { deva: 'मूलाधार', iast: 'mūlādhāra' },
  minutes: 11,
  tags: ['yoga-tantra'],
  objectives: [
    { en: 'Place the first three chakras on the body and give the meaning of each name' },
    { en: 'Match each with its element, petals, seed syllable and yantra' },
    { en: 'Describe the traditional imagery of each, as the text gives it' },
  ],
  hook: {
    setting: 'india',
    art: 'yantra-sheet',
    text: { en: 'At a weekend workshop in Pune, Ananya is handed a sheet of old drawings: a square inside four petals, a crescent moon inside six, a triangle inside ten. The teacher asks the group to chant three syllables, LAM, VAM and RAM, one for each drawing. Ananya feels the first low in her body and the last a little higher. Is there a logic to the shapes and the sounds, or are they arbitrary?' },
  },
  core: [
    { type: 'heading', text: { en: 'Seed sounds and shapes' } },
    {
      type: 'p',
      text: { en: 'Each centre in the {sa|ṣaṭ-cakra-nirūpaṇa} has two keys. The first is a [[bija|bīja]], a seed syllable: a single syllable, ending in a humming M, that belongs to the centre’s element. The second is a [[yantra|yantra]], the shape of that element, drawn inside the lotus. You have met these shapes before: they are the element icons of Lesson 2.1.' },
      cite: [{ text: 'shat-chakra-nirupana' }],
    },
    { type: 'term', term: 'bija' },
    { type: 'term', term: 'yantra' },
    {
      type: 'diagram',
      id: 'lower-yantras',
      alt: { en: 'Three yantras side by side: a square in a four-petalled lotus, a crescent in a six-petalled lotus and a triangle in a ten-petalled lotus, each with its element and seed sound.' },
      longDesc: { en: 'Three lotuses in a row. The first has four petals around a square: {sa|mūlādhāra}, earth, seed sound LAM. The second has six petals around a crescent moon: {sa|svādhiṣṭhāna}, water, seed sound VAM. The third has ten petals around a triangle: {sa|maṇipūra}, fire, seed sound RAM. A note says each yantra holds the shape of its element, as in Lesson 2.1.' },
      caption: { en: 'The first three chakras: earth, water and fire.' },
    },
    { type: 'heading', text: { en: 'Muladhara, the root support' } },
    {
      type: 'p',
      text: { en: '[[muladhara|Mūlādhāra]] means root support. It sits at the base of the spine, between the anus and the genitals. Its element is earth, and its yantra is a yellow square, the shape of earth, in a lotus of four crimson petals. Its seed syllable is LAM ({sa|laṃ}). The text places an elephant, Airavata, in this centre, and here Kundalini sleeps, coiled three and a half times.' },
    },
    { type: 'term', term: 'muladhara' },
    { type: 'heading', text: { en: 'Svadhishthana, one’s own seat' } },
    {
      type: 'p',
      text: { en: '[[svadhishthana|Svādhiṣṭhāna]] means one’s own seat. It lies just above the root, at the root of the genitals. Its element is water, and its yantra is a white crescent moon in a lotus of six vermilion petals. Its seed syllable, VAM ({sa|vaṃ}), rides on a makara, a mythical sea creature.' },
    },
    { type: 'term', term: 'svadhishthana' },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Manipura, the city of jewels' } },
    {
      type: 'p',
      text: { en: '[[manipura|Maṇipūra]] means city of jewels. It sits at the navel, which Ayurveda counts as the main seat of pitta (Lesson 3.2). Its element is fire, and its yantra is a red triangle in a lotus of ten petals, which the text colours like a rain cloud. Its seed syllable is RAM ({sa|raṃ}).' },
    },
    { type: 'term', term: 'manipura' },
    { type: 'heading', text: { en: 'A pattern in the order' } },
    {
      type: 'p',
      text: { en: 'Read from the base up, the centres follow the elements from the densest to the lightest: earth, then water, then fire. The next two, at the heart and the throat, hold air and space (Lesson 15.3). The petals grow in number as you rise: four, six and ten here, then twelve and sixteen.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Pictures for meditation' },
      text: { en: 'In the tantric texts these images are for meditation: the practitioner pictures each lotus, its shape and its syllable in turn. They are not anatomy, and the colours belong to the picture, not to a code for organs or moods.' },
      tags: ['yoga-tantra'],
    },
  ],
  interactives: [
    { id: 'chakra-explorer', props: { range: 'lower' }, prompt: { en: 'Choose each of the first three chakras to watch its yantra drawn line by line and read its details. If your device can speak, a Listen button plays the seed syllable.' } },
  ],
  forYou: {
    vata: { en: 'Teachers often suggest that light, mobile vata types rest their attention at the root, the centre of earth. Try a minute of simply feeling your weight on the seat.' },
    pitta: { en: 'Pitta already runs hot, and the navel is the centre of fire. Rather than stoking it, try resting your attention lower, at the watery second centre, for a few calm breaths.' },
    kapha: { en: 'Kapha is heavy and steady already. The navel centre, the seat of fire, may be the better focus for you: a few fuller breaths with your attention at the navel.' },
    tridoshic: { en: 'With your doshas close to balance, try all three in turn: a few breaths at the base, the low belly and the navel, and notice which feels steadiest.' },
    unassessed: { en: 'Try all three in turn: a few breaths with your attention at the base, the low belly and the navel. Notice which feels steadiest.' },
  },
  tryToday: {
    text: { en: 'Sit for three minutes. Spend one minute at each of the first three centres, the base, the low belly and the navel, saying its syllable silently as you breathe out: LAM, VAM, RAM.' },
    minutes: 3,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do the seed syllables act on the body?' },
        tradition: {
          text: { en: 'Each seed syllable belongs to its element and, repeated in meditation, is said to awaken its chakra.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'We found no trials testing the chakras’ seed syllables on their own. Humming in general has measurable effects, such as more nitric oxide in the nose (Lesson 14.1), but nothing has been shown for LAM, VAM or RAM in particular.[^weitzberg-2002]' },
          evidence: 'none',
          refs: ['weitzberg-2002'],
        },
      },
      {
        topic: { en: 'Is the root chakra about feeling safe and grounded?' },
        tradition: {
          text: { en: 'Modern teachers link the root chakra with safety and stability, the second with pleasure and creativity, and the navel centre with willpower.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'These themes are modern Western readings, not part of the old texts, and they have not been tested as claims about the chakras. Calm, focused attention of almost any kind can ease anxiety a little.[^goyal-2014]' },
          evidence: 'none',
          refs: ['goyal-2014'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Each chakra has a seed syllable and a yantra, the shape of its element.' },
    { en: '{sa|mūlādhāra}, the root support: base of the spine, earth, four petals, LAM, a yellow square.' },
    { en: '{sa|svādhiṣṭhāna}, one’s own seat: root of the genitals, water, six petals, VAM, a white crescent.' },
    { en: '{sa|maṇipūra}, the city of jewels: the navel, fire, ten petals, RAM, a red triangle.' },
  ],
  quiz: [
    {
      id: '15.2-q1', kind: 'match',
      prompt: { en: 'Match each chakra with its element.' },
      pairs: [
        { left: { en: '{sa|mūlādhāra}' }, right: { en: 'Earth' }, why: { en: 'Its yantra is the square of earth.' } },
        { left: { en: '{sa|svādhiṣṭhāna}' }, right: { en: 'Water' }, why: { en: 'Its yantra is the crescent moon of water.' } },
        { left: { en: '{sa|maṇipūra}' }, right: { en: 'Fire' }, why: { en: 'Its yantra is the triangle of fire.' } },
      ],
    },
    {
      id: '15.2-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Which seed syllable belongs to the navel centre, Manipura?' },
      options: [
        { text: { en: 'RAM' }, correct: true, why: { en: 'Right: the syllable of fire.' } },
        { text: { en: 'LAM' }, correct: false, why: { en: 'LAM is the root centre’s syllable, for earth.' } },
        { text: { en: 'VAM' }, correct: false, why: { en: 'VAM is the second centre’s, for water.' } },
        { text: { en: 'YAM' }, correct: false, why: { en: 'YAM belongs to the heart centre, for air (Lesson 15.3).' } },
      ],
    },
    {
      id: '15.2-q3', kind: 'single', examEligible: true,
      prompt: { en: 'How many petals does the root lotus, Muladhara, have?' },
      options: [
        { text: { en: 'Four' }, correct: true, why: { en: 'Right: four crimson petals around a yellow square.' } },
        { text: { en: 'Six' }, correct: false, why: { en: 'Six is the number for Svadhishthana.' } },
        { text: { en: 'Ten' }, correct: false, why: { en: 'Ten is the number for Manipura.' } },
        { text: { en: 'Two' }, correct: false, why: { en: 'Two belongs to the centre between the eyebrows (Lesson 15.3).' } },
      ],
    },
    {
      id: '15.2-q4', kind: 'true-false',
      prompt: { en: 'In the Shat-chakra-nirupana, Kundalini sleeps in Manipura, at the navel.' },
      answer: false,
      whyTrue: { en: 'Not in this text: she sleeps in Muladhara, at the base of the spine, coiled three and a half times.' },
      whyFalse: { en: 'Right: she sleeps in Muladhara, at the base of the spine, coiled three and a half times.' },
    },
    {
      id: '15.2-q5', kind: 'single',
      prompt: { en: 'What does the name Svadhishthana mean?' },
      options: [
        { text: { en: 'One’s own seat' }, correct: true, why: { en: 'Right: from sva, own, and adhishthana, seat or base.' } },
        { text: { en: 'Root support' }, correct: false, why: { en: 'That is Muladhara, the first centre.' } },
        { text: { en: 'City of jewels' }, correct: false, why: { en: 'That is Manipura, the navel centre.' } },
        { text: { en: 'Unstruck' }, correct: false, why: { en: 'That is Anahata, the heart centre (Lesson 15.3).' } },
      ],
    },
  ],
  introduces: ['muladhara', 'svadhishthana', 'manipura', 'bija', 'yantra'],
};
