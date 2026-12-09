import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '15.3',
  module: 'm15',
  title: { en: 'Heart to Crown: Anahata, Vishuddha, Ajna, Sahasrara' },
  sa: { deva: 'सहस्रार', iast: 'sahasrāra' },
  minutes: 12,
  tags: ['yoga-tantra'],
  objectives: [
    { en: 'Place the upper four chakras on the body and give the meaning of each name' },
    { en: 'Match the heart and throat centres with air and space, and the brow centre with the mind' },
    { en: 'Describe the thousand-petalled lotus, and set the traditional colours beside the modern ones' },
  ],
  hook: {
    setting: 'india',
    art: 'evening-om',
    text: { en: 'In Bengaluru, Ravi sits with his grandmother as she ends her evening prayer with a long OM. When he joins in, he feels the hum start in his chest, move into his throat and fade upward into his head. That night his meditation app shows the throat centre as blue and the brow as indigo. But the old print on his grandmother’s wall shows a white circle in a smoky purple lotus at the throat, and two white petals at the brow. Why the difference?' },
  },
  core: [
    { type: 'heading', text: { en: 'From the elements to the mind' } },
    {
      type: 'p',
      text: { en: 'The upper four centres carry the climb from the body towards the mind. The heart and throat hold the last two elements, air and space. The centre between the eyebrows holds the mind itself, and the crown lies beyond them all.' },
    },
    { type: 'heading', text: { en: 'Anahata, the unstruck' } },
    {
      type: 'p',
      text: { en: '[[anahata|Anāhata]] means unstruck. It sits at the heart, and takes its name from the unstruck sound: a sound heard in deep meditation, made without one thing striking another. Its element is air, and its yantra is a smoky six-pointed star, two triangles interlaced, in a lotus of twelve petals the deep red of the bandhuka flower. Its seed syllable is YAM ({sa|yaṃ}), and its animal is a black antelope.' },
      cite: [{ text: 'shat-chakra-nirupana' }],
    },
    { type: 'term', term: 'anahata' },
    { type: 'heading', text: { en: 'Vishuddha, the pure' } },
    {
      type: 'p',
      text: { en: '[[vishuddha|Viśuddha]] means pure. It sits at the throat. Its element is space, and its yantra is a white circle like the full moon, in a lotus of sixteen smoky purple petals. Its seed syllable is HAM ({sa|haṃ}), and its animal is a white elephant. With space, the last of the five elements, the ladder of elements that began at the root is complete.' },
    },
    { type: 'term', term: 'vishuddha' },
    {
      type: 'diagram',
      id: 'upper-yantras',
      alt: { en: 'Four yantras: a six-pointed star in a twelve-petalled lotus, a circle in a sixteen-petalled lotus, a lotus of two petals, and a lotus of many petals for the thousand-petalled crown.' },
      longDesc: { en: 'Four lotuses in two rows of two. The first has twelve petals around a six-pointed star: {sa|anāhata}, air, seed sound YAM. The second has sixteen petals around a circle: {sa|viśuddha}, space, seed sound HAM. The third has just two petals, one on each side of a small circle: {sa|ājñā}, the mind, seed sound OM. The fourth is drawn as rings of many small petals: {sa|sahasrāra}, the thousand-petalled lotus, beyond sound and element. A note says the elements end at the throat: the brow holds the mind, and the crown lies beyond.' },
      caption: { en: 'The upper four: air, space, the mind and beyond.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Ajna, the command' } },
    {
      type: 'p',
      text: { en: '[[ajna|Ājñā]] means command. It sits between the eyebrows and has just two petals, both white, bearing the letters HA and KSHA. It holds none of the five elements: the text calls it the seat of the mind. Its seed syllable is OM ({sa|oṃ}), the syllable that begins and ends much of Indian prayer and meditation.' },
    },
    { type: 'term', term: 'ajna' },
    { type: 'heading', text: { en: 'Sahasrara, the thousand-petalled lotus' } },
    {
      type: 'p',
      text: { en: 'Above them all is [[sahasrara|Sahasrāra]], thousand-spoked: the thousand-petalled lotus at the crown of the head, or just above it. It is not one of the six centres the text is named after. It stands apart, beyond the elements, and it is where Kundalini’s rise ends: there, the text says, she unites with Shiva.' },
      cite: [{ text: 'shat-chakra-nirupana' }],
    },
    { type: 'term', term: 'sahasrara' },
    { type: 'heading', text: { en: 'Old colours, new colours' } },
    {
      type: 'p',
      text: { en: 'Set the traditional colours beside the rainbow and they rarely match. The modern scheme makes the heart green, the throat blue, the brow indigo and the crown violet. The text gives the heart lotus deep red petals around a smoky star, the throat lotus smoky purple petals around a white circle, and the brow white petals. This course gives no colour for the crown: we could not confirm one in the text.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Feel the hum rise' },
      text: { en: 'Hum a long OM on one breath out. Many people feel the vibration in the chest, then the throat, then the head. That is the ordinary way the voice resonates, not proof of chakras, but it is a pleasant way to feel the order of the upper centres.' },
      tags: ['modern'],
    },
  ],
  interactives: [
    { id: 'chakra-explorer', props: { range: 'upper' }, prompt: { en: 'Choose each of the upper four chakras to watch its yantra drawn and read its details. Then switch to the Modern view to compare the rainbow colours with the traditional ones.' } },
  ],
  forYou: {
    vata: { en: 'Vata is made of air and space, the elements of the heart and throat centres. When your mind is scattered, a slow hum on a long breath out can feel settling; the crown can wait.' },
    pitta: { en: 'Pitta’s sharp focus can turn attention at the brow into a strain. Rest your attention there lightly, with soft eyes, and let go if you notice yourself frowning.' },
    kapha: { en: 'Kapha’s main seat is the chest. On a heavy day, a few minutes of humming or chanting OM on long breaths out can feel lifting.' },
    tridoshic: { en: 'Try the OM hum from this lesson and notice where you feel it most: in the chest, the throat or the head.' },
    unassessed: { en: 'Try the OM hum from this lesson and notice where you feel it most: in the chest, the throat or the head.' },
  },
  tryToday: {
    text: { en: 'Hum or chant OM slowly three times, each on one long breath out. Notice where you feel the vibration: in the chest, the throat or the head.' },
    minutes: 2,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is there a “third eye” between the eyebrows?' },
        tradition: {
          text: { en: 'Ajna, between the eyebrows, is the seat of the mind; modern books call it the third eye, the centre of intuition.' },
          tags: ['yoga-tantra', 'modern'],
        },
        research: {
          text: { en: 'No study has found an organ of intuition between the eyebrows. Some modern books link the brow centre with the pineal gland, a small gland deep in the brain that helps set the sleep rhythm, but that is a comparison, not a finding.' },
          evidence: 'none',
          refs: [],
        },
      },
      {
        topic: { en: 'Does chanting OM calm the brain?' },
        tradition: {
          text: { en: 'Chanting OM is said to quieten the mind and draw attention inward.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'The studies are small. In one pilot brain scan of 12 healthy volunteers, chanting OM aloud lowered activity in emotional areas of the brain compared with rest.[^kalyani-2011] Humming of any kind lengthens the breath out and raises nitric oxide in the nose.[^weitzberg-2002] No large trial has tested chanting OM.' },
          evidence: 'limited',
          refs: ['kalyani-2011', 'weitzberg-2002'],
        },
      },
    ],
  },
  takeaways: [
    { en: '{sa|anāhata}, the unstruck: the heart, air, twelve petals, YAM, a six-pointed star.' },
    { en: '{sa|viśuddha}, the pure: the throat, space, sixteen petals, HAM, a white circle.' },
    { en: '{sa|ājñā}, the command: between the eyebrows, the seat of the mind, two white petals, OM.' },
    { en: '{sa|sahasrāra}, the thousand-petalled lotus at the crown, stands beyond the elements; there Kundalini’s rise ends.' },
  ],
  quiz: [
    {
      id: '15.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which element belongs to Vishuddha, the throat centre?' },
      options: [
        { text: { en: 'Space' }, correct: true, why: { en: 'Right: its yantra is the white circle of space.' } },
        { text: { en: 'Air' }, correct: false, why: { en: 'Air belongs to the heart centre, Anahata.' } },
        { text: { en: 'Fire' }, correct: false, why: { en: 'Fire belongs to the navel centre, Manipura.' } },
        { text: { en: 'The mind' }, correct: false, why: { en: 'The mind belongs to Ajna, between the eyebrows.' } },
      ],
    },
    {
      id: '15.3-q2', kind: 'match',
      prompt: { en: 'Match each centre with its yantra.' },
      pairs: [
        { left: { en: '{sa|anāhata}' }, right: { en: 'A smoky six-pointed star' }, why: { en: 'The shape of air, in twelve petals.' } },
        { left: { en: '{sa|viśuddha}' }, right: { en: 'A white circle' }, why: { en: 'The shape of space, in sixteen petals.' } },
        { left: { en: '{sa|ājñā}' }, right: { en: 'Two white petals' }, why: { en: 'The seat of the mind, beyond the five elements.' } },
      ],
    },
    {
      id: '15.3-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Why is Anahata, the heart centre, called “unstruck”?' },
      options: [
        { text: { en: 'After a sound heard in deep meditation, made without one thing striking another' }, correct: true, why: { en: 'Right: the unstruck sound.' } },
        { text: { en: 'Because the heart must never be struck in battle' }, correct: false, why: { en: 'That sounds like the marma idea of Lesson 14.3, but it is not where the name comes from.' } },
        { text: { en: 'Because it has no petals' }, correct: false, why: { en: 'It has twelve petals.' } },
        { text: { en: 'Because Kundalini never reaches it' }, correct: false, why: { en: 'In the text she passes through it on her way to the crown.' } },
      ],
    },
    {
      id: '15.3-q4', kind: 'true-false', examEligible: true,
      prompt: { en: 'The thousand-petalled lotus at the crown is one of the six centres the Shat-chakra-nirupana is named after.' },
      answer: false,
      whyTrue: { en: 'Not quite: the six centres run from the root to the brow; the thousand-petalled lotus stands apart above them, beyond the elements.' },
      whyFalse: { en: 'Right: the six run from the root to the brow, and the thousand-petalled lotus stands apart above them.' },
    },
    {
      id: '15.3-q5', kind: 'multi',
      prompt: { en: 'Which of these come from the texts rather than from modern books? Choose all that apply.' },
      options: [
        { text: { en: 'Twelve petals at the heart' }, correct: true, why: { en: 'Yes: the heart lotus has twelve petals in the text.' } },
        { text: { en: 'The seed syllable HAM at the throat' }, correct: true, why: { en: 'Yes: HAM is the throat centre’s syllable in the text.' } },
        { text: { en: 'Two white petals between the eyebrows' }, correct: true, why: { en: 'Yes: the brow centre has two white petals in the text.' } },
        { text: { en: 'A green heart and a blue throat' }, correct: false, why: { en: 'No: these are the rainbow colours, added in 1977.' } },
        { text: { en: 'The brow centre as the pineal gland' }, correct: false, why: { en: 'No: that is a modern comparison, not in the text.' } },
      ],
    },
  ],
  introduces: ['anahata', 'vishuddha', 'ajna', 'sahasrara'],
};
