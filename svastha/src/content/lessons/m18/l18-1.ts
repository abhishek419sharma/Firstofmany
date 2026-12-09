import type { Lesson } from '../../schema';

/** Ashtanga Hridayam, Sutrasthana ch. 14: the two kinds of therapy, and the two kinds of lightening. */
const AH_SU_14 = { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 14 } as const;
/** Ashtanga Hridayam, Sutrasthana ch. 1: basti, purgation and emesis, the best therapies for Vata, Pitta and Kapha. */
const AH_SU_1 = { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 } as const;
/** Charaka, Siddhisthana ch. 6: the complications of emesis and purgation done too much or too little. */
const CH_SI_6 = { text: 'charaka', sthana: 'siddhi', chapter: 6 } as const;

export const lesson: Lesson = {
  id: '18.1',
  module: 'm18',
  title: { en: 'Two Ways to Restore Balance' },
  sa: { deva: 'शमन, शोधन', iast: 'śamana, śodhana' },
  minutes: 9,
  tags: ['classical'],
  objectives: [
    { en: 'Explain the difference between pacifying and purifying treatment' },
    { en: 'Say why purification needs preparation and a qualified doctor' },
    { en: 'Tell the practices that are safe at home from those that belong in a clinic' },
  ],
  hook: {
    setting: 'global',
    art: 'detox-feed',
    text: { en: 'After a fortnight of birthday cake and late nights, Maya’s phone fills with “Ayurvedic detox” videos: a senna tea to take every night, a salt-water flush, a do-it-yourself “panchakarma kit” with an enema bag. When she mentions it to her grandmother in Pune, her grandmother laughs. “When we overdid it, we ate khichdi and went to bed early.” Which of them is closer to what Ayurveda teaches?' },
  },
  core: [
    { type: 'heading', text: { en: 'Two kinds of treatment' } },
    {
      type: 'p',
      text: { en: 'In Lesson 10.5 you met the two broad kinds of treatment: building the body up, and making it lighter. The Ashtanga Hridayam names them nourishing, [[brimhana|bṛṃhaṇa]], and lightening, [[langhana|laṅghana]], and then divides lightening in two. **Purifying**, [[shodhana|śodhana]], removes excess doshas from the body altogether. **Pacifying**, [[shamana|śamana]], calms them and brings them back into balance where they are, without expelling them.' },
      cite: [AH_SU_14],
    },
    { type: 'term', term: 'shamana' },
    { type: 'term', term: 'shodhana' },
    {
      type: 'diagram',
      id: 'two-paths',
      alt: { en: 'A branching tree: treatment divides into nourishing and lightening, and lightening divides into purifying, in a clinic, and pacifying, at home.' },
      longDesc: { en: 'At the top, treatment. It branches into nourishing ({sa|bṛṃhaṇa}), which builds the body up, and lightening ({sa|laṅghana}), which makes it lighter. Lightening branches again. On one side, purifying ({sa|śodhana}): the five actions, which expel excess doshas through the nearest exit, after preparation and with a qualified doctor, in a clinic. On the other side, pacifying ({sa|śamana}): seven measures, digestives, appetisers, bearing hunger, bearing thirst, exercise, sun and fresh air, together with food, routine and herbs chosen by opposite qualities, which calm the doshas where they are, at home.' },
      caption: { en: 'Two kinds of lightening: purifying expels the excess; pacifying calms it in place.' },
    },
    { type: 'heading', text: { en: 'Pacifying: the everyday path' } },
    {
      type: 'p',
      text: { en: 'The Ashtanga Hridayam gives pacifying seven measures: digestives, appetisers, bearing hunger, bearing thirst, exercise, sun and fresh air. Add food, routine and herbs chosen by their opposite qualities, and pacifying is everything this course has taught so far: warm meals at regular times, spices that kindle the fire, an early night, a walk, a cup of tulsi tea. It works slowly and gently, and for most healthy adults it is safe to do at home.' },
      cite: [AH_SU_14],
    },
    { type: 'heading', text: { en: 'Purifying: the clinical path' } },
    {
      type: 'p',
      text: { en: 'Purifying expels an excess dosha through the nearest exit: upward by therapeutic vomiting, downward by purging, through the colon by medicated enemas, and through the nose by nasal therapy. The Ashtanga Hridayam pairs each dosha with its best route out: enemas for Vata, purging for Pitta and vomiting for Kapha. Together these are the five actions, panchakarma, the subject of the next lesson.' },
      cite: [AH_SU_1],
    },
    {
      type: 'p',
      text: { en: 'Purification is not a weekend project. The doshas must first be loosened and drawn toward the gut, with days of oil and steam; the patient must be strong enough to bear it; and afterwards the digestive fire is weak and must be rebuilt slowly. The tradition itself warns of what goes wrong when a purge does too much or too little: Charaka gives a whole chapter to the complications. That is why the texts place purification in the hands of a physician.' },
      cite: [CH_SI_6],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What is safe at home' } },
    {
      type: 'compare',
      left: {
        title: { en: 'Pacifying: safe at home for most healthy adults' },
        items: [
          { en: 'Warm, freshly cooked meals at regular times' },
          { en: 'Digestive spices and teas, such as ginger or CCF tea' },
          { en: 'Waiting for real hunger before the next meal' },
          { en: 'A walk, yoga or other exercise at half your strength' },
          { en: 'Morning sun and fresh air' },
          { en: 'Self-massage with warm oil, and two drops of oil in each nostril' },
          { en: 'A simple kitchari day of rest (Lesson 18.3)' },
        ],
      },
      right: {
        title: { en: 'Purifying: only with a qualified doctor' },
        items: [
          { en: 'Therapeutic vomiting' },
          { en: 'Purging, and the days of drinking ghee that prepare for it' },
          { en: 'Medicated enemas' },
          { en: 'A course of strong medicated nasal therapy' },
          { en: 'Bloodletting and leech therapy' },
        ],
      },
    },
    {
      type: 'p',
      text: { en: 'The “detox” products sold online are not Ayurvedic purification, and they are not proven either. A 2015 review found no good evidence that commercial detox diets remove toxins or help weight loss, and warned of the risks of laxatives, diuretics and long fasts.[^klein-kiat-2015] Your liver, kidneys, gut, lungs and skin clear the body every day. What helps them most is the everyday, pacifying path.' },
    },
  ],
  interactives: [
    { id: 'which-path', prompt: { en: 'Sort each practice: is it pacifying and safe at home, or purifying and only for a clinic? Each answer explains why.' } },
  ],
  forYou: {
    vata: { en: 'Your path is mostly pacifying: warmth, oil, regular meals and early nights. In the tradition, medicated enemas are the purifying treatment for Vata, and only a doctor gives them.' },
    pitta: { en: 'Pacify Pitta with cool, regular meals, bitter greens and calm evenings. Purging is the tradition’s purifying treatment for Pitta, and it belongs in a clinic.' },
    kapha: { en: 'Exercise, light warm meals and waiting for real hunger are the pacifying measures that suit you best. Therapeutic vomiting, Kapha’s purifying treatment, is strictly for a clinic.' },
    unassessed: { en: 'Whatever your type, the pacifying path, food, routine, sleep and exercise, is where to start. It is also where to stay unless a qualified doctor advises more.' },
  },
  tryToday: {
    text: { en: 'Choose one of the seven pacifying measures and do it on purpose today: wait for real hunger before lunch, take a ten-minute walk in the morning sun, or sip ginger tea before your main meal. Notice how your digestion feels this evening.' },
    minutes: 10,
    habit: { id: 'pacifying-measure', label: { en: 'One pacifying measure on purpose' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Pacifying measures' },
        tradition: {
          text: { en: 'Digestives, appetisers, hunger, thirst, exercise, sun and fresh air calm the doshas where they are.' },
          tags: ['classical'],
          cite: [AH_SU_14],
        },
        research: {
          text: { en: 'Regular exercise and enough sleep are well supported for health in general. The seven measures have not been tested as a set.' },
          evidence: 'limited',
          refs: ['bull-2020', 'cappuccio-2010'],
        },
      },
      {
        topic: { en: '“Detox” products' },
        tradition: {
          text: { en: 'Not part of the tradition: classical purification is a supervised medical treatment, not a product.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'A 2015 review found no good evidence that commercial detox diets remove toxins or help weight loss, and noted their risks.' },
          evidence: 'none',
          refs: ['klein-kiat-2015'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Lightening comes in two kinds: pacifying (shamana) calms the doshas where they are; purifying (shodhana) expels them.' },
    { en: 'Pacifying is food, routine, herbs and seven simple measures, and for most healthy adults it is safe at home.' },
    { en: 'Purifying needs preparation, a patient strong enough to bear it, careful after-care and a qualified doctor.' },
    { en: 'Online “detox” kits and teas are neither Ayurvedic purification nor proven.' },
  ],
  quiz: [
    {
      id: '18.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What is the difference between pacifying and purifying?' },
      options: [
        { text: { en: 'Pacifying calms the doshas where they are; purifying expels the excess from the body' }, correct: true, why: { en: 'Right: both lighten, but only purifying removes the dosha.' } },
        { text: { en: 'Pacifying is for Vata; purifying is for Kapha' }, correct: false, why: { en: 'Both are used for all three doshas.' } },
        { text: { en: 'Pacifying uses herbs; purifying uses only food' }, correct: false, why: { en: 'Pacifying uses food, routine and herbs; purifying uses procedures such as purging.' } },
        { text: { en: 'There is no difference: both are names for fasting' }, correct: false, why: { en: 'Fasting is one lightening measure, but pacifying and purifying are different paths.' } },
      ],
    },
    {
      id: '18.1-q2', kind: 'multi',
      prompt: { en: 'Which of these are among the seven pacifying measures of the Ashtanga Hridayam?' },
      options: [
        { text: { en: 'Exercise' }, correct: true, why: { en: 'Yes: exercise is one of the seven.' } },
        { text: { en: 'Sun and fresh air' }, correct: true, why: { en: 'Yes: sun and wind are two of the seven.' } },
        { text: { en: 'Bearing hunger' }, correct: true, why: { en: 'Yes: waiting for real hunger, within reason.' } },
        { text: { en: 'Therapeutic vomiting' }, correct: false, why: { en: 'No: that is purifying, one of the five actions.' } },
        { text: { en: 'Medicated enemas' }, correct: false, why: { en: 'No: that is purifying too.' } },
      ],
    },
    {
      id: '18.1-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'Purification is safe to try at home if you follow a video carefully.' },
      answer: false,
      whyTrue: { en: 'No: purification needs preparation, a patient fit to bear it, after-care and a qualified doctor. The texts themselves describe its complications.' },
      whyFalse: { en: 'Right: it needs preparation, a patient fit to bear it, after-care and a qualified doctor. The texts themselves describe its complications.' },
    },
    {
      id: '18.1-q4', kind: 'match',
      prompt: { en: 'Match each dosha to the purifying route the Ashtanga Hridayam names as its best.' },
      pairs: [
        { left: { en: 'Vata' }, right: { en: 'Medicated enemas' }, why: { en: 'Vata’s main seat is the colon.' } },
        { left: { en: 'Pitta' }, right: { en: 'Purging' }, why: { en: 'Downward, through the bowel.' } },
        { left: { en: 'Kapha' }, right: { en: 'Therapeutic vomiting' }, why: { en: 'Upward, from the chest and stomach.' } },
      ],
    },
    {
      id: '18.1-q5', kind: 'single',
      prompt: { en: 'Maya has overdone it for two weeks and feels heavy and sluggish. What fits the tradition best?' },
      options: [
        { text: { en: 'A few days of simple warm meals, a walk and early nights' }, correct: true, why: { en: 'Right: her grandmother’s advice is the pacifying path, safe at home.' } },
        { text: { en: 'A home enema kit' }, correct: false, why: { en: 'Enemas are purifying and belong with a doctor.' } },
        { text: { en: 'Senna tea every night for two weeks' }, correct: false, why: { en: 'That is self-made purging, with risks such as low potassium.' } },
        { text: { en: 'A salt-water flush' }, correct: false, why: { en: 'Not part of the tradition, and it can upset the body’s salts.' } },
      ],
    },
  ],
  safety: ['no-home-purification'],
  introduces: ['brimhana', 'shamana', 'shodhana'],
};
