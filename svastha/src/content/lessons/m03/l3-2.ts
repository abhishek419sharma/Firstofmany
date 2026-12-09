import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '3.2',
  module: 'm3',
  title: { en: 'Pitta, the Force of Transformation' },
  sa: { deva: 'पित्त', iast: 'pitta' },
  minutes: 10,
  tags: ['classical'],
  objectives: [
    { en: 'Name Pitta’s elements, qualities and main seat' },
    { en: 'Describe what Pitta does when it is in balance' },
    { en: 'Recognise the signs of too much and too little Pitta' },
  ],
  hook: {
    setting: 'india',
    art: 'deadline-desk',
    text: { en: 'Rahul skipped lunch to finish a report. By three o’clock his stomach is burning, his face is flushed, and when a colleague asks a simple question he snaps at her. Twenty minutes after a plate of rice and dal he is himself again, and a little embarrassed. A fire with nothing to digest turns on whatever is nearest.' },
  },
  core: [
    { type: 'heading', text: { en: 'The force of transformation' } },
    {
      type: 'p',
      text: { en: '[[pitta]] is the force of heat and change. Made mostly of fire, carried in water, it turns one thing into another: food into nourishment, light into sight, experience into understanding.' },
    },
    {
      type: 'verse',
      deva: 'सस्नेहमुष्णं तीक्ष्णं च द्रवमम्लं सरं कटु ।\nविपरीतगुणैः पित्तं द्रव्यैराशु प्रशाम्यति ॥',
      iast: 'sasneham uṣṇaṃ tīkṣṇaṃ ca dravam amlaṃ saraṃ kaṭu |\nviparītaguṇaiḥ pittaṃ dravyair āśu praśāmyati ||',
      translation: { en: 'Slightly oily, hot, sharp, liquid, sour, flowing and pungent: such is Pitta, and it is quickly calmed by substances with the opposite qualities.' },
      source: { text: 'charaka', sthana: 'sutra', chapter: 1 },
      translator: 'Plain-English rendering for this course',
    },
    {
      type: 'p',
      text: { en: 'Two of these words, sour and pungent, are tastes, which Module 8 explores. Vagbhata adds that Pitta is light and has a fleshy smell. In the body, hot shows as warmth and a strong appetite; sharp as keen hunger and a keen mind; liquid and flowing as sweat, and as loose stools when Pitta is high.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Where Pitta lives' } },
    {
      type: 'p',
      text: { en: 'Pitta’s seats are the navel region, the stomach, sweat, lymph, blood, plasma, the eyes and the skin. Its main seat is the navel, the [[nabhi]], which many modern teachers read as the small intestine, where most digestion happens. The stomach, the [[amashaya]], is one of its seats too.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
    },
    {
      type: 'diagram',
      id: 'pitta-seats',
      alt: { en: 'A body outline with Pitta’s seats marked: the navel region, the stomach, the eyes and the skin. The navel region is ringed as the main seat.' },
      longDesc: { en: 'A neutral, clothed figure seen from the front. Dots mark the eyes, the stomach and the skin of the forearm. The navel region is ringed as Pitta’s main seat. A note adds that sweat, lymph, blood and plasma are seats too.' },
      caption: { en: 'Pitta’s seats, after Ashtanga Hridayam, Sutrasthana ch. 12.' },
    },
    {
      type: 'p',
      text: { en: 'The seats explain the signs. Too much Pitta often shows first in digestion, as burning and acidity, then in the skin as rashes and redness, in the eyes as redness and sensitivity to light, and in the blood and sweat as heat.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'In balance and out' } },
    {
      type: 'p',
      text: { en: 'In balance, Pitta gives digestion, body heat, sight, hunger and thirst, appetite, lustre, intelligence, understanding, courage and soft skin.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'compare',
      left: {
        title: { en: 'Pitta in balance' },
        items: [
          { en: 'Strong appetite and good digestion' },
          { en: 'A warm body and a healthy glow' },
          { en: 'Clear sight' },
          { en: 'Sharp intelligence and understanding' },
          { en: 'Courage and drive' },
        ],
      },
      right: {
        title: { en: 'Too much Pitta' },
        items: [
          { en: 'Burning sensations and acidity' },
          { en: 'Strong hunger and thirst' },
          { en: 'Yellowish skin, eyes, urine or stools' },
          { en: 'Little sleep' },
          { en: 'Irritability and impatience, many teachers add' },
        ],
      },
    },
    {
      type: 'p',
      text: { en: 'Too little Pitta shows as weak digestion, feeling cold and a loss of lustre.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Burning that needs a doctor' },
      text: { en: 'Heartburn more than twice a week, difficulty swallowing, vomiting blood, black stools or weight loss you cannot explain need prompt medical care. Yellowing of the eyes or skin is a classical sign of Pitta, but today it means a doctor, the same day.' },
    },
  ],
  interactives: [
    { id: 'signs-sort', props: { dosha: 'pitta' }, prompt: { en: 'Sort each everyday sign: is it Pitta in balance, or out of balance? Each answer shows the quality behind it.' } },
  ],
  forYou: {
    vata: { en: 'Pitta is not your leading dosha, but you still need its fire: Vata types often have irregular digestion. Warm meals at regular times keep your Pitta steady.' },
    pitta: { en: 'Pitta leads in you, giving drive, focus and a strong appetite, and a tendency to overheat, in body and in temper. Never skip meals, and give yourself cool, calm time every day.' },
    kapha: { en: 'Pitta’s fire is what Kapha often needs more of. Warm spices and a brisk walk before meals kindle it.' },
    unassessed: { en: 'Everyone has Pitta. Notice when you feel hot, sharp, impatient or ravenous: that is Pitta rising, whatever your constitution.' },
  },
  tryToday: {
    text: { en: 'Make lunch your main meal today, when digestion is said to be strongest. If you feel heated or irritable later, answer it with something cool and slow: a glass of cool water, a walk in the shade or five slow breaths.' },
    minutes: 5,
    habit: { id: 'midday-meal', label: { en: 'Main meal at midday' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Burning digestion' },
        tradition: {
          text: { en: 'Hot, sour, salty and fried food, alcohol, anger and the midday heat raise Pitta, and burning in the stomach is one of its signs.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'Heartburn from acid reflux is common. The American College of Gastroenterology’s guideline suggests avoiding meals in the two to three hours before bed, raising the head of the bed for night-time symptoms and avoiding the foods that trigger your own symptoms, while rating the evidence for these as low; losing weight, for people who are overweight, has the strongest support.[^katz-2022] Some of this matches Ayurvedic advice about late, heavy meals, but none of it tests the idea of Pitta.' },
          evidence: 'limited',
          refs: ['katz-2022'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Pitta is the force of transformation, made of fire with water.' },
    { en: 'Pitta’s qualities: hot, sharp, slightly oily, liquid, light and flowing.' },
    { en: 'Pitta’s seats include the navel region, stomach, blood, eyes and skin; its main seat is the navel region.' },
    { en: 'In balance Pitta gives digestion, warmth, sight, intelligence and courage; in excess, burning, hunger, thirst and irritability.' },
  ],
  quiz: [
    {
      id: '3.2-q1', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these are qualities of Pitta? Choose all that apply.' },
      options: [
        { text: { en: 'Hot' }, correct: true, why: { en: '{sa|Uṣṇa}: the heat of fire.' } },
        { text: { en: 'Sharp' }, correct: true, why: { en: '{sa|Tīkṣṇa}: keen hunger and a keen mind.' } },
        { text: { en: 'Liquid' }, correct: true, why: { en: '{sa|Drava}: the water that carries the fire.' } },
        { text: { en: 'Stable' }, correct: false, why: { en: 'Stability belongs to Kapha. Pitta flows and spreads.' } },
        { text: { en: 'Rough' }, correct: false, why: { en: 'Roughness belongs to Vata. Pitta is slightly oily.' } },
      ],
    },
    {
      id: '3.2-q2', kind: 'single',
      prompt: { en: 'Where is Pitta’s main seat?' },
      options: [
        { text: { en: 'The navel region' }, correct: true, why: { en: 'The {sa|nābhi}, often read today as the small intestine, where most digestion happens.' } },
        { text: { en: 'The colon' }, correct: false, why: { en: 'The colon is Vata’s main seat.' } },
        { text: { en: 'The chest' }, correct: false, why: { en: 'The chest is Kapha’s main seat.' } },
        { text: { en: 'The feet' }, correct: false, why: { en: 'The feet are not among Pitta’s seats.' } },
      ],
    },
    {
      id: '3.2-q3', kind: 'single',
      prompt: { en: 'Rahul skips lunch, and by three o’clock his stomach burns and he snaps at a colleague. What would Ayurveda see?' },
      options: [
        { text: { en: 'Pitta in excess, with no food to work on' }, correct: true, why: { en: 'Hot and sharp, with nothing to digest: burning in the stomach and in the temper.' } },
        { text: { en: 'Too much Kapha' }, correct: false, why: { en: 'Kapha would bring heaviness and slowness, not burning and snapping.' } },
        { text: { en: 'Too little Pitta' }, correct: false, why: { en: 'Too little Pitta shows as weak digestion and feeling cold.' } },
        { text: { en: 'Vata in balance' }, correct: false, why: { en: 'Burning and irritability are not signs of balance.' } },
      ],
    },
    {
      id: '3.2-q4', kind: 'match',
      prompt: { en: 'Match each work of balanced Pitta to what it transforms.' },
      pairs: [
        { left: { en: 'Digestion' }, right: { en: 'Food into nourishment' }, why: { en: 'Pitta’s first job, in its main seat.' } },
        { left: { en: 'Vision' }, right: { en: 'Light into images' }, why: { en: 'The eyes are one of Pitta’s seats.' } },
        { left: { en: 'Understanding' }, right: { en: 'Experience into knowledge' }, why: { en: 'Intelligence and understanding are among Pitta’s classical functions.' } },
      ],
    },
    {
      id: '3.2-q5', kind: 'true-false',
      prompt: { en: 'Yellowing of the eyes or skin is a Pitta sign that is safe to treat at home.' },
      answer: false,
      whyTrue: { en: 'No. Yellowing of the eyes or skin can be a sign of liver disease. See a doctor the same day.' },
      whyFalse: { en: 'Right. The texts list yellowness among Pitta’s signs, but today it calls for a doctor, the same day.' },
    },
  ],
  introduces: ['nabhi', 'amashaya'],
  safety: ['see-a-doctor', 'urgent-signs'],
};
