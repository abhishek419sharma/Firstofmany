import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '3.1',
  module: 'm3',
  title: { en: 'Vata, the Force of Movement' },
  sa: { deva: 'वात', iast: 'vāta' },
  minutes: 10,
  tags: ['classical'],
  objectives: [
    { en: 'Name Vata’s elements, qualities and main seat' },
    { en: 'Describe what Vata does when it is in balance' },
    { en: 'Recognise the signs of too much and too little Vata' },
  ],
  hook: {
    setting: 'global',
    art: 'autumn-wind',
    text: { en: 'Every October, Priya notices the same pattern. The wind picks up, the leaves start to fall, and within a week her lips are cracked, her hands are always cold, her digestion turns irregular and she lies awake at 3 a.m. with her mind racing. Her friends call it autumn. Ayurveda calls it Vata.' },
  },
  core: [
    { type: 'heading', text: { en: 'The force of movement' } },
    {
      type: 'p',
      text: { en: 'The name [[vata]] comes from a root meaning to blow or to move, and movement is its whole job. Made of space and air, it is the force behind every motion in the body: breathing, the heartbeat, the flow of blood, the passage of food and waste, the signals that run along the nerves, even the movement of thought.' },
    },
    {
      type: 'p',
      text: { en: 'Charaka praises Vata as the force that holds the body’s systems together, starts every movement, guides and directs the mind, and rouses the senses.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 12 }],
    },
    {
      type: 'verse',
      deva: 'रूक्षः शीतो लघुः सूक्ष्मश्चलोऽथ विशदः खरः ।\nविपरीतगुणैर्द्रव्यैर्मारुतः सम्प्रशाम्यति ॥',
      iast: "rūkṣaḥ śīto laghuḥ sūkṣmaś calo 'tha viśadaḥ kharaḥ |\nviparītaguṇair dravyair mārutaḥ saṃpraśāmyati ||",
      translation: { en: 'Dry, cold, light, subtle, mobile, clear and rough: such is Vata, and it is calmed by substances with the opposite qualities.' },
      source: { text: 'charaka', sthana: 'sutra', chapter: 1 },
      translator: 'Plain-English rendering for this course',
    },
    {
      type: 'p',
      text: { en: 'You can feel each quality in the body. Dry: dry skin, hair and stools. Cold: cold hands and feet. Light: a slight frame and light sleep. Subtle: Vata reaches everywhere, into the finest channels. Mobile: a restless body and a quick mind. Clear and rough: cracking joints and chapped lips. The last line of the verse is the master rule from Lesson 2.3: the opposite qualities calm it.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Where Vata lives' } },
    {
      type: 'p',
      text: { en: 'Every dosha is present throughout the body, but each has favourite places, its seats. Vata’s seats are the colon, the hips, the thighs, the ears, the bones and the skin, and above all the colon, the [[pakvashaya]].' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
    },
    {
      type: 'diagram',
      id: 'vata-seats',
      alt: { en: 'A body outline with Vata’s seats marked: colon, hips, thighs, ears, bones and skin. The colon is ringed as the main seat.' },
      longDesc: { en: 'A neutral, clothed figure seen from the front. Dots mark the ears, the hips, the thighs, a bone in the lower leg and the skin of the forearm. The colon, low in the belly, is ringed as Vata’s main seat.' },
      caption: { en: 'Vata’s seats, after Ashtanga Hridayam, Sutrasthana ch. 12.' },
    },
    {
      type: 'p',
      text: { en: 'The seats make sense of the signs. When Vata rises, the colon is often the first to complain, with wind, bloating and constipation. Joints and bones may ache or crack, and the skin dries out.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'In balance and out' } },
    {
      type: 'p',
      text: { en: 'In balance, Vata gives enthusiasm, breathing in and out, every movement of the body, the release of natural urges, the proper flow of the tissues and sharp senses.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'compare',
      left: {
        title: { en: 'Vata in balance' },
        items: [
          { en: 'Enthusiasm and creativity' },
          { en: 'Easy breathing and natural movement' },
          { en: 'Regular elimination' },
          { en: 'Alert, clear senses' },
          { en: 'Adapts easily to change' },
        ],
      },
      right: {
        title: { en: 'Too much Vata' },
        items: [
          { en: 'Dryness, roughness and weight loss' },
          { en: 'Feeling cold and craving warmth' },
          { en: 'Constipation, wind and bloating' },
          { en: 'Tremors, aches and stiffness' },
          { en: 'Worry, poor sleep and low strength' },
        ],
      },
    },
    {
      type: 'p',
      text: { en: 'An increase of a dosha is called [[vriddhi]] and a decrease [[kshaya]]. Too little Vata is rarer than too much: the body feels heavy and weak, speech and movement slow down and the mind is dull, much as when Kapha is high.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'When Vata signs need a doctor' },
      text: { en: 'Weight loss you cannot explain, constipation that lasts more than a few weeks, numbness, tremors, or anxiety and sleeplessness that will not lift all deserve a medical check. The idea of Vata helps you understand patterns; it does not replace a diagnosis.' },
    },
  ],
  interactives: [
    { id: 'signs-sort', props: { dosha: 'vata' }, prompt: { en: 'Sort each everyday sign: is it Vata in balance, or out of balance? Each answer shows the quality behind it.' } },
  ],
  forYou: {
    vata: { en: 'Vata leads in you, giving quickness, creativity and enthusiasm, and a tendency to dryness, cold and worry. Regularity is your medicine: meals and sleep at the same times every day, warm food and a little oil.' },
    pitta: { en: 'Vata is not your leading dosha, but it moves your fire too. Notice it on windy days, when travelling or after late nights: that is when even a focused person feels scattered.' },
    kapha: { en: 'Kapha and Vata are opposites in almost every quality, so Vata’s lightness may feel unfamiliar. A little of it, through new places, new ideas and plenty of movement, keeps Kapha from settling too deep.' },
    unassessed: { en: 'Everyone has Vata. Notice when you feel cold, dry, scattered or sleepless: that is Vata rising, whatever your constitution.' },
  },
  tryToday: {
    text: { en: 'Catch Vata once today: a moment when you feel cold, dry, rushed or scattered. Answer it with one warm, steady thing: a warm drink sipped sitting down, a minute of slow breathing, or a little oil rubbed into dry hands.' },
    minutes: 5,
    habit: { id: 'steady-vata', label: { en: 'One warm, steady thing for Vata' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is there a biology of the doshas?' },
        tradition: {
          text: { en: 'Vata, Pitta and Kapha are real forces in every body, and people are born with different proportions of them.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'A few studies have looked. One found differences in gene activity and blood tests between healthy people classed as clearly Vata, Pitta or Kapha;[^prasher-2008] another found genetic differences between such groups.[^govindaraj-2015] Both were small and have not been widely repeated, and studies of whether practitioners agree when they assess the same person are few, with mixed results.[^kurande-2013] The doshas remain a traditional framework, not a measured substance.' },
          evidence: 'limited',
          refs: ['prasher-2008', 'govindaraj-2015', 'kurande-2013'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Vata is the force of movement, made of space and air.' },
    { en: 'Vata’s qualities: dry, cold, light, subtle, mobile, clear and rough.' },
    { en: 'Vata’s seats are the colon, hips, thighs, ears, bones and skin; its main seat is the colon.' },
    { en: 'In balance Vata gives enthusiasm and movement; in excess it brings dryness, cold, constipation, worry and poor sleep.' },
  ],
  quiz: [
    {
      id: '3.1-q1', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these are qualities of Vata? Choose all that apply.' },
      options: [
        { text: { en: 'Dry' }, correct: true, why: { en: '{sa|Rūkṣa}, the first word of Charaka’s verse.' } },
        { text: { en: 'Cold' }, correct: true, why: { en: '{sa|Śīta}: Vata types often have cold hands and feet.' } },
        { text: { en: 'Mobile' }, correct: true, why: { en: '{sa|Cala}: movement is Vata’s whole job.' } },
        { text: { en: 'Heavy' }, correct: false, why: { en: 'Heaviness belongs to Kapha. Vata is light.' } },
        { text: { en: 'Oily' }, correct: false, why: { en: 'Oiliness belongs to Kapha, and a little to Pitta. Vata is dry.' } },
      ],
    },
    {
      id: '3.1-q2', kind: 'single',
      prompt: { en: 'Where is Vata’s main seat?' },
      options: [
        { text: { en: 'The colon' }, correct: true, why: { en: 'The {sa|pakvāśaya}, where Vata problems such as wind and constipation often show first.' } },
        { text: { en: 'The chest' }, correct: false, why: { en: 'The chest is Kapha’s main seat.' } },
        { text: { en: 'The navel region' }, correct: false, why: { en: 'The navel region is Pitta’s main seat.' } },
        { text: { en: 'The head' }, correct: false, why: { en: 'The head is a seat of Kapha, and of one form of Vata you will meet in Lesson 3.4, but Vata’s main seat is the colon.' } },
      ],
    },
    {
      id: '3.1-q3', kind: 'single',
      prompt: { en: 'Priya has cracked lips, cold hands and constipation, and lies awake worrying. What would Ayurveda see?' },
      options: [
        { text: { en: 'Too much Vata' }, correct: true, why: { en: 'Dry, cold, constipated and restless: the classical signs of increased Vata.' } },
        { text: { en: 'Too little Vata' }, correct: false, why: { en: 'Too little Vata feels heavy and slow. These are signs of excess.' } },
        { text: { en: 'Too much Kapha' }, correct: false, why: { en: 'Kapha would bring heaviness, congestion and long sleep, not dryness and sleeplessness.' } },
        { text: { en: 'Vata in balance' }, correct: false, why: { en: 'Balanced Vata gives regular elimination and easy sleep.' } },
      ],
    },
    {
      id: '3.1-q4', kind: 'true-false',
      prompt: { en: 'Enthusiasm and quick thinking are signs of Vata in balance.' },
      answer: true,
      whyTrue: { en: 'Right. Enthusiasm is one of Vata’s classical functions, and its mobile, subtle qualities make the mind quick.' },
      whyFalse: { en: 'They are. Enthusiasm is one of Vata’s classical functions; trouble begins only when Vata is in excess.' },
    },
    {
      id: '3.1-q5', kind: 'single', examEligible: true,
      prompt: { en: 'By the master rule, what would calm Vata on a cold, windy day?' },
      options: [
        { text: { en: 'Warm, oily, nourishing food and a regular routine' }, correct: true, why: { en: 'Warm, oily, heavy and stable: the opposites of Vata’s qualities.' } },
        { text: { en: 'Cold drinks and dry snacks' }, correct: false, why: { en: 'Cold and dry: more of the same.' } },
        { text: { en: 'Skipping meals and staying up late' }, correct: false, why: { en: 'Irregularity and lost sleep both raise Vata.' } },
        { text: { en: 'A long journey in the wind' }, correct: false, why: { en: 'Travel and wind are pure movement: they raise Vata further.' } },
      ],
    },
  ],
  introduces: ['pakvashaya', 'vriddhi', 'kshaya'],
  safety: ['see-a-doctor'],
};
