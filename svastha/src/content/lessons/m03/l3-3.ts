import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '3.3',
  module: 'm3',
  title: { en: 'Kapha, the Force of Structure and Cohesion' },
  sa: { deva: 'कफ', iast: 'kapha' },
  minutes: 10,
  tags: ['classical'],
  objectives: [
    { en: 'Name Kapha’s elements, qualities and main seat' },
    { en: 'Describe what Kapha does when it is in balance' },
    { en: 'Recognise the signs of too much and too little Kapha' },
  ],
  hook: {
    setting: 'global',
    art: 'snooze',
    text: { en: 'It is a grey, drizzly morning in late spring. Ana hits snooze for the third time. When she finally gets up she feels heavy and foggy, her nose is blocked and breakfast does not appeal at all. By mid-morning, after a brisk walk to the station and a cup of ginger tea, the fog has lifted. The same force that keeps her steady had slowed her down.' },
  },
  core: [
    { type: 'heading', text: { en: 'The force of structure' } },
    {
      type: 'p',
      text: { en: '[[kapha]] holds you together. Made of water and earth, it builds the body’s substance, lubricates its moving parts, and gives it stamina, steadiness and calm. Where Vata moves and Pitta transforms, Kapha holds and protects.' },
    },
    {
      type: 'verse',
      deva: 'गुरुशीतमृदुस्निग्धमधुरस्थिरपिच्छिलाः ।\nश्लेष्मणः प्रशमं यान्ति विपरीतगुणैर्गुणाः ॥',
      iast: 'guruśītamṛdusnigdhamadhurasthirapicchilāḥ |\nśleṣmaṇaḥ praśamaṃ yānti viparītaguṇair guṇāḥ ||',
      translation: { en: 'Heavy, cold, soft, oily, sweet, stable and sticky: these qualities of Kapha are calmed by their opposites.' },
      source: { text: 'charaka', sthana: 'sutra', chapter: 1 },
      translator: 'Plain-English rendering for this course',
    },
    {
      type: 'p',
      text: { en: 'Charaka’s word here is {sa|śleṣman}, another name for Kapha, meaning “that which binds”. Each quality shows in the body. Heavy: a solid, strong build. Cold and slow: a steady pace and an unhurried digestion. Soft and oily: smooth skin and thick hair. Stable: endurance and calm. Sticky: well-lubricated joints and, in excess, mucus. Sweet is a taste, which returns in Module 8.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Where Kapha lives' } },
    {
      type: 'p',
      text: { en: 'Kapha’s seats are the chest, the throat, the head, the joints, the stomach, plasma, fat, the nose and the tongue. Its main seat is the chest, the [[uras]].' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
    },
    {
      type: 'diagram',
      id: 'kapha-seats',
      alt: { en: 'A body outline with Kapha’s seats marked: chest, throat, head, nose, tongue, stomach and joints. The chest is ringed as the main seat.' },
      longDesc: { en: 'A neutral, clothed figure seen from the front. Dots mark the head, the nose, the tongue, the throat, the stomach and a knee joint. The chest is ringed as Kapha’s main seat. A note adds that plasma and fat are seats too.' },
      caption: { en: 'Kapha’s seats, after Ashtanga Hridayam, Sutrasthana ch. 12.' },
    },
    {
      type: 'p',
      text: { en: 'The seats explain why too much Kapha so often shows up as congestion in the chest, throat and nose, a heavy head, slow digestion or stiff, swollen joints.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'In balance and out' } },
    {
      type: 'p',
      text: { en: 'In balance, Kapha gives stability, lubrication, firmly knit joints and patience.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'p',
      text: { en: 'Charaka goes further: Kapha in its natural state is strength, [[bala]]; disturbed, it is called a waste, a [[mala]]. Many teachers link this strength to the body’s resistance to illness.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 17 }],
    },
    {
      type: 'compare',
      left: {
        title: { en: 'Kapha in balance' },
        items: [
          { en: 'Steady energy and stamina' },
          { en: 'Strong, well-knit joints' },
          { en: 'Calm, patience and forgiveness' },
          { en: 'Deep, restful sleep' },
          { en: 'Strength and resilience' },
        ],
      },
      right: {
        title: { en: 'Too much Kapha' },
        items: [
          { en: 'Heaviness and lethargy' },
          { en: 'Weak appetite and slow digestion' },
          { en: 'Congestion, cough and too much saliva' },
          { en: 'Feeling cold, and pale skin' },
          { en: 'Too much sleep' },
        ],
      },
    },
    {
      type: 'p',
      text: { en: 'Too little Kapha brings dizziness, a feeling of emptiness in its seats, palpitations and loose, weak joints.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Chest symptoms need a doctor' },
      text: { en: 'Breathlessness, wheezing, chest pain or a cough that lasts more than three weeks need a doctor. Sudden breathlessness or chest pain is an emergency: call for help straight away.' },
    },
  ],
  interactives: [
    { id: 'signs-sort', props: { dosha: 'kapha' }, prompt: { en: 'Sort each everyday sign: is it Kapha in balance, or out of balance? Each answer shows the quality behind it.' } },
  ],
  forYou: {
    vata: { en: 'Kapha is the steadiness Vata often lacks. Regular meals, enough sleep and warm, nourishing food build a little Kapha, and that grounds you.' },
    pitta: { en: 'Kapha’s calm and patience are a good counterweight to Pitta’s fire. Cooling, soothing food and unhurried time build it gently.' },
    kapha: { en: 'Kapha leads in you, giving stamina, loyalty and calm, and a tendency to heaviness and inertia. Move every day, eat light, warm food and get up early.' },
    unassessed: { en: 'Everyone has Kapha. Notice when you feel heavy, foggy, congested or reluctant to move: that is Kapha rising, whatever your constitution.' },
  },
  tryToday: {
    text: { en: 'Get moving within half an hour of waking today: a brisk ten-minute walk, a few rounds of sun salutation or a few flights of stairs. Notice whether the morning heaviness lifts sooner than usual.' },
    minutes: 10,
    habit: { id: 'morning-move', label: { en: 'Move within half an hour of waking' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Exercise against heaviness' },
        tradition: {
          text: { en: 'Regular exercise brings lightness, the capacity for work, a strong digestion and less fat, and it reduces Kapha. Vagbhata advises exercising to about half of your strength.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
        },
        research: {
          text: { en: 'The World Health Organization recommends that adults do 150–300 minutes of moderate activity, or 75–150 minutes of vigorous activity, each week, with muscle-strengthening work on two or more days, and that they cut down on time spent sitting. The evidence that activity improves health is strong.[^bull-2020] That fits the classical advice to move every day; Ayurveda adds that how much depends on your strength, the season and your constitution.' },
          evidence: 'strong',
          refs: ['bull-2020'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Kapha is the force of structure and cohesion, made of water and earth.' },
    { en: 'Kapha’s qualities: heavy, cold, soft, oily, slow, stable and sticky.' },
    { en: 'Kapha’s seats include the chest, throat, head, joints, stomach, nose and tongue; its main seat is the chest.' },
    { en: 'In balance Kapha gives stamina, stability, lubrication and patience; in excess, heaviness, congestion and too much sleep.' },
  ],
  quiz: [
    {
      id: '3.3-q1', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these are qualities of Kapha? Choose all that apply.' },
      options: [
        { text: { en: 'Heavy' }, correct: true, why: { en: '{sa|Guru}, the first word of Charaka’s verse.' } },
        { text: { en: 'Stable' }, correct: true, why: { en: '{sa|Sthira}: endurance and calm.' } },
        { text: { en: 'Sticky' }, correct: true, why: { en: '{sa|Picchila}: lubricated joints and, in excess, mucus.' } },
        { text: { en: 'Sharp' }, correct: false, why: { en: 'Sharpness belongs to Pitta. Kapha is slow.' } },
        { text: { en: 'Mobile' }, correct: false, why: { en: 'Mobility belongs to Vata. Kapha is stable.' } },
      ],
    },
    {
      id: '3.3-q2', kind: 'single',
      prompt: { en: 'Where is Kapha’s main seat?' },
      options: [
        { text: { en: 'The chest' }, correct: true, why: { en: 'The {sa|uras}, which is why excess Kapha so often shows as chest congestion.' } },
        { text: { en: 'The colon' }, correct: false, why: { en: 'The colon is Vata’s main seat.' } },
        { text: { en: 'The navel region' }, correct: false, why: { en: 'The navel region is Pitta’s main seat.' } },
        { text: { en: 'The skin' }, correct: false, why: { en: 'The skin is a seat of Vata and of Pitta.' } },
      ],
    },
    {
      id: '3.3-q3', kind: 'single',
      prompt: { en: 'Ana feels heavy, foggy and congested after sleeping late on a damp spring morning. What would bring her into balance?' },
      options: [
        { text: { en: 'A brisk walk and a cup of ginger tea' }, correct: true, why: { en: 'Movement and warmth: light, hot and sharp against heavy, cold and slow.' } },
        { text: { en: 'Going back to bed' }, correct: false, why: { en: 'More sleep adds heaviness.' } },
        { text: { en: 'A cold milkshake' }, correct: false, why: { en: 'Cold, heavy and sticky: three more Kapha qualities.' } },
        { text: { en: 'A large, creamy breakfast' }, correct: false, why: { en: 'Heavy and oily, when digestion is already slow.' } },
      ],
    },
    {
      id: '3.3-q4', kind: 'true-false',
      prompt: { en: 'In its natural state, Kapha is a source of strength.' },
      answer: true,
      whyTrue: { en: 'Right. Charaka calls Kapha in its natural state strength itself; only when it is disturbed does it become a problem.' },
      whyFalse: { en: 'It is: Charaka calls Kapha in its natural state strength itself.' },
    },
    {
      id: '3.3-q5', kind: 'match', examEligible: true,
      prompt: { en: 'Match each dosha to its main seat.' },
      pairs: [
        { left: { en: 'Vata' }, right: { en: 'The colon' }, why: { en: 'The {sa|pakvāśaya}.' } },
        { left: { en: 'Pitta' }, right: { en: 'The navel region' }, why: { en: 'The {sa|nābhi}.' } },
        { left: { en: 'Kapha' }, right: { en: 'The chest' }, why: { en: 'The {sa|uras}.' } },
      ],
    },
  ],
  introduces: ['uras', 'bala'],
  safety: ['see-a-doctor', 'urgent-signs'],
};
