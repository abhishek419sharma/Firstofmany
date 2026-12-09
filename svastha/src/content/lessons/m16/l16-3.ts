import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '16.3',
  module: 'm16',
  title: { en: 'Asana Sequences for Your Dosha' },
  sa: { deva: 'क्रम', iast: 'krama' },
  minutes: 12,
  tags: ['modern'],
  objectives: [
    { en: 'Follow a fifteen-minute sequence for your dosha, with its holds and easier versions' },
    { en: 'Explain why each sequence is built the way it is' },
    { en: 'Adapt a sequence safely for injuries, pregnancy and other conditions' },
  ],
  hook: {
    setting: 'global',
    art: 'fifteen-minutes',
    text: { en: 'In Lisbon, Inês has fifteen minutes each morning between waking up and leaving for her shift as a nurse. She has tried following hour-long yoga videos and given up within a week, every time. Is fifteen minutes of yoga worth doing at all, and if so, what should go into it?' },
  },
  core: [
    { type: 'heading', text: { en: 'How a sequence is built' } },
    {
      type: 'p',
      text: { en: 'A good short sequence has a shape. It settles and warms up, moves into stronger poses in the middle, then comes down through seated and lying poses to a rest. The three sequences here keep that shape, but change what goes into it and how it is done, following the principles of Lesson 16.1. Each takes about fifteen minutes, and each pose comes with an easier version.' },
    },
    {
      type: 'diagram',
      id: 'sequence-strips',
      alt: { en: 'Three strips of small figures showing the poses of the Grounding, Cooling and Energising sequences in order, each with its time; each strip lasts about fifteen minutes.' },
      longDesc: { en: 'Three coloured panels, one for each sequence, show its poses as small line figures in order, each with its time underneath. Vata, Grounding, 15 minutes: Easy Pose 1:00, Cat and Cow 1:30, Child’s Pose 1:00, Mountain Pose 0:30, Tree Pose 2 × 0:45, Warrior II 2 × 1:00, Seated Forward Bend 1:30, Bound Angle 1:00, Bridge 1:00, Knees to Chest 1:00 and Corpse Pose 3:00. Pitta, Cooling, 15 minutes: Easy Pose 1:00, Cat and Cow 1:00, Child’s Pose 1:00, two half-rounds of the Sun Salutation, 2 × 0:48, Mountain Pose 0:24, Triangle 2 × 0:45, Tree Pose 2 × 0:45, Seated Forward Bend 2:00, Cobra 1:00, Bound Angle 1:00 and Corpse Pose 3:00. Kapha, Energising, 15 minutes: Arm Raises 1:00, six half-rounds of the Sun Salutation, 6 × 0:30, Chair Pose 1:00, Warrior II 2 × 1:00, Triangle 2 × 0:45, Locust 1:00, Cobra 1:00, Boat Pose 1:00, Bridge 1:00 and Corpse Pose 2:30. A note says that a pose done on both sides is drawn once.' },
      caption: { en: 'Three fifteen-minute sequences: same shape, different pace and poses.' },
    },
    { type: 'heading', text: { en: 'Vata: Grounding' } },
    {
      type: 'p',
      text: { en: 'Slow, steady and warm, close to the ground. It opens with easy sitting, Cat and Cow and Child’s Pose, then stands for the Tree and for Warrior II with a short stance, before coming down into a seated forward bend, Bound Angle, a few slow Bridges and Knees to Chest. It ends with three minutes of rest under a blanket. Each breath takes about ten seconds: long, slow and smooth.' },
    },
    { type: 'heading', text: { en: 'Pitta: Cooling' } },
    {
      type: 'p',
      text: { en: 'Easy and unhurried, at about three quarters of your effort. It opens with a minute of the cooling breath (Lesson 16.4) and two half-rounds of the Sun Salutation at a moderate pace, then balances in Triangle and Tree without strain. The heart of it is a long, cooling forward bend, followed by a gentle Cobra, Bound Angle and a cool rest.' },
    },
    { type: 'heading', text: { en: 'Kapha: Energising' } },
    {
      type: 'p',
      text: { en: 'Brisk and warming, with longer holds. It opens with arm raises and six brisk half-rounds of the Sun Salutation, then holds Chair, Warrior II with a long stance and Triangle with the chest wide open. Locust, Cobra, Boat and Bridge work the back and belly, and the rest is kept short.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Making it yours' } },
    {
      type: 'list',
      items: [
        { en: '**Every pose has an easier version.** Use it whenever you need it, not as a last resort.' },
        { en: '**Use props.** Pad the knees, sit on a cushion, hold a chair or a wall: props are tools, not crutches.' },
        { en: '**Do both sides** of each one-sided pose, right first, then left.' },
        { en: '**Keep the rest.** The final [[savasana|Corpse Pose]] is part of the practice, not an extra.' },
        { en: '**Come out of any pose that hurts.** Pain is a signal, not a challenge.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'So is fifteen minutes worth it? The World Health Organization’s guidelines say that some activity is better than none, and recommend exercises that strengthen the muscles on two or more days a week, and for older adults, balance training on three or more.[^bull-2020] A short sequence done most mornings meets much of that, and is far more likely to last than an hour you never find.' },
    },
    { type: 'heading', text: { en: 'Cautions' } },
    {
      type: 'list',
      items: [
        { en: '**Pregnancy:** practise with a qualified prenatal teacher. Leave out poses lying on the belly, such as Locust and Cobra, avoid long spells lying on the back after the first three months, and avoid anything hot or fast.' },
        { en: '**High blood pressure or glaucoma:** ask your doctor first, keep the head above the heart, and leave out upside-down poses.' },
        { en: '**Back problems:** go gently with the Cobra, Locust, Bridge and forward bends, or leave them out.' },
        { en: '**Knee problems:** pad or skip Child’s Pose, and keep the front knee over the ankle in Warrior II.' },
        { en: '**Neck problems:** keep the head still in the Bridge, and never put weight on the head or neck.' },
      ],
    },
  ],
  interactives: [
    { id: 'pose-player', prompt: { en: 'Choose a sequence (yours comes first) and press Start. The player shows each pose with its breath count, a cue and an easier version; you can pause, go back or skip at any time.' } },
  ],
  forYou: {
    vata: { en: 'The Grounding sequence is yours. Keep the room warm, move slowly, and do not cut the three-minute rest: it is where Vata settles.' },
    pitta: { en: 'The Cooling sequence is yours. Practise in the cool of the morning or evening, at three quarters of your effort, and let the forward bend be long and easy.' },
    kapha: { en: 'The Energising sequence is yours. Practise first thing in the morning, keep moving between poses, and keep the rest short.' },
    tridoshic: { en: 'Rotate the three with the seasons: Grounding in the cold, windy months, Cooling in summer, and Energising in late winter and spring.' },
    unassessed: { en: 'Choose by how you feel today: Grounding when you feel scattered or anxious, Cooling when you feel hot or driven, Energising when you feel heavy or slow.' },
  },
  tryToday: {
    text: { en: 'Play your sequence, using the easier versions wherever you need them. If you have only ten minutes, skip to the final rest when they are up. Afterwards, write down one pose that felt good and one that felt hard.' },
    minutes: 10,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is a short daily session worth doing?' },
        tradition: {
          text: { en: 'Teachers value a short practice done every day above a long one done now and then.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'The World Health Organization’s guidelines say some activity is better than none, and recommend strengthening exercise on two or more days a week, with balance training for older adults.' },
          evidence: 'strong',
          refs: ['bull-2020'],
        },
      },
      {
        topic: { en: 'Is a sequence matched to your dosha better?' },
        tradition: {
          text: { en: 'Modern teachers build sequences to balance each dosha: grounding for Vata, cooling for Pitta, energising for Kapha.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'No trial has compared sequences matched to dosha with any others, so the matching is untested. Yoga in general is about as safe as other exercise.' },
          evidence: 'none',
          refs: ['cramer-2015'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'A good sequence warms up, builds to stronger poses, comes down to the floor and ends with a rest.' },
    { en: 'Grounding for Vata: slow and close to the ground, with a long rest.' },
    { en: 'Cooling for Pitta: easy and unhurried, with a long forward bend and a cool rest.' },
    { en: 'Energising for Kapha: brisk sun salutations, longer holds and a short rest.' },
    { en: 'Use the easier version whenever you need it, and come out of any pose that hurts.' },
  ],
  quiz: [
    {
      id: '16.3-q1', kind: 'order',
      prompt: { en: 'Put the parts of a well-built sequence in order.' },
      items: [
        { text: { en: 'Settle and warm up' }, why: { en: 'Start gently: sitting, Cat and Cow, or arm raises.' } },
        { text: { en: 'Standing and stronger poses' }, why: { en: 'The middle of the practice, once the body is warm.' } },
        { text: { en: 'Seated and floor poses' }, why: { en: 'Coming down: forward bends and gentle backbends.' } },
        { text: { en: 'Lying poses' }, why: { en: 'Bridge and Knees to Chest prepare you to rest.' } },
        { text: { en: 'Final rest' }, why: { en: 'Corpse Pose ends every sequence.' } },
      ],
    },
    {
      id: '16.3-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Which sequence includes six brisk half-rounds of the Sun Salutation?' },
      options: [
        { text: { en: 'Energising, for Kapha' }, correct: true, why: { en: 'Right: brisk movement warms and lightens Kapha.' } },
        { text: { en: 'Grounding, for Vata' }, correct: false, why: { en: 'No: Vata’s sequence stays slow and close to the ground, without sun salutations.' } },
        { text: { en: 'Cooling, for Pitta' }, correct: false, why: { en: 'Pitta’s has two half-rounds at a moderate pace, not six brisk ones.' } },
        { text: { en: 'None of them' }, correct: false, why: { en: 'The Energising sequence does.' } },
      ],
    },
    {
      id: '16.3-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Why does the Grounding sequence end with three minutes of rest?' },
      options: [
        { text: { en: 'Vata is light and mobile, and a long, warm rest settles it' }, correct: true, why: { en: 'Right: for Vata, the rest is where the practice settles in.' } },
        { text: { en: 'Because Vata has the least stamina' }, correct: false, why: { en: 'Not stamina: the long rest is about settling, not recovering.' } },
        { text: { en: 'To cool down after hard work' }, correct: false, why: { en: 'Cooling is the aim for Pitta; Vata needs warmth.' } },
        { text: { en: 'It does not matter how long you rest' }, correct: false, why: { en: 'For Vata the rest matters most.' } },
      ],
    },
    {
      id: '16.3-q4', kind: 'true-false', examEligible: true,
      prompt: { en: 'If a pose hurts, it is best to hold it until the pain passes.' },
      answer: false,
      whyTrue: { en: 'No: pain is a signal to come out of the pose, or to use the easier version.' },
      whyFalse: { en: 'Right: come out of the pose, or use the easier version.' },
    },
    {
      id: '16.3-q5', kind: 'multi',
      prompt: { en: 'In pregnancy, which of these does the lesson advise? Choose all that apply.' },
      options: [
        { text: { en: 'Practise with a qualified prenatal teacher' }, correct: true, why: { en: 'Yes: a teacher can adapt each pose as the pregnancy goes on.' } },
        { text: { en: 'Leave out poses lying on the belly, such as Locust and Cobra' }, correct: true, why: { en: 'Yes.' } },
        { text: { en: 'Avoid long spells lying on the back after the first three months' }, correct: true, why: { en: 'Yes.' } },
        { text: { en: 'Do the Energising sequence to keep fit' }, correct: false, why: { en: 'No: brisk sun salutations and belly-down poses are not for pregnancy without a teacher.' } },
        { text: { en: 'Hold every pose for longer than usual' }, correct: false, why: { en: 'No: shorter, easier holds are wiser.' } },
      ],
    },
  ],
  safety: ['yoga-safety'],
  introduces: ['savasana'],
};
