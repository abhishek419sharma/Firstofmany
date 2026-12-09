import type { Lesson } from '../../schema';

const GITA = { text: 'bhagavad-gita', chapter: 17, verse: '8–10', checkedIn: 'holy-bhagavad-gita.org' } as const;

export const lesson: Lesson = {
  id: '13.3',
  module: 'm13',
  title: { en: 'Food, Habits and the Mind' },
  minutes: 11,
  tags: ['classical', 'yoga-tantra'],
  objectives: [
    { en: 'Describe sattvic, rajasic and tamasic food as the Bhagavad Gita does, and as later yoga teaching fills it in' },
    { en: 'Explain why Ayurveda and yoga disagree about garlic and onion, and why both views make sense' },
    { en: 'Sort everyday habits, not just foods, by their effect on the mind' },
  ],
  hook: {
    setting: 'global',
    art: 'garlic-question',
    text: { en: 'In an ashram kitchen in Rishikesh, Lena, a volunteer from Berlin, is told to leave the onion and garlic out of the dal: they stir up the mind, the cook says. That evening, in the library, she opens an Ayurveda textbook and finds garlic praised as a rejuvenating medicine, especially for Vata. So is garlic good for you or not?' },
  },
  core: [
    { type: 'heading', text: { en: 'What the Gita says' } },
    {
      type: 'p',
      text: { en: 'The best-known account of food and the three qualities comes not from an Ayurvedic text but from the Bhagavad Gita. In three verses it describes the food that each kind of person likes.' },
      cite: [GITA],
    },
    {
      type: 'list',
      items: [
        { en: '**Sattvic** food promotes life, strength, health, happiness and satisfaction; it is savoury, smooth, substantial and agreeable.' },
        { en: '**Rajasic** food is very bitter, sour, salty, hot, pungent, dry and burning, and brings pain, grief and illness.' },
        { en: '**Tamasic** food is stale, tasteless, putrid, left over and impure.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Two things stand out. The Gita names no particular foods, only qualities. And its rajasic list is about excess: very sour, very salty, very hot. A pinch of salt or a little chilli is not rajasic in itself; a diet built on them is.' },
    },
    { type: 'heading', text: { en: 'How the lists grew' } },
    {
      type: 'p',
      text: { en: 'Later yoga texts made the advice concrete. The Hatha Yoga Pradipika, for one, lists foods a yogi should avoid, among them very sour, pungent and salty food, alcohol, meat, asafoetida and garlic. Modern teachers have built on such lists to sort everyday food into three bowls.' },
      cite: [{ text: 'hatha-yoga-pradipika', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'three-bowls',
      alt: { en: 'Three bowls side by side: a sattvic bowl of fresh fruit, grains and milk, a rajasic bowl of chillies and coffee, and a tamasic bowl of stale leftovers, each with its qualities written underneath.' },
      longDesc: { en: 'Three bowls stand in a row. The first, sattvic, holds fresh fruit on a mound of grain, with a cup of milk beside it, and the words fresh, light and nourishing. The second, rajasic, holds chillies, a cup of strong coffee and salty crisps, with the words stimulating, hot and hurried. The third, tamasic, holds a reheated takeaway box and a bottle, with the words stale, heavy and dulling. Under the row, a note says the Gita gives qualities, not lists, and the lists are later teaching.' },
      caption: { en: 'The Gita gives qualities; the lists in each bowl are later teaching.' },
    },
    {
      type: 'table',
      caption: { en: 'Food and the three qualities in modern yoga teaching' },
      columns: [{ en: 'Bowl' }, { en: 'Often listed' }, { en: 'Why' }],
      rows: [
        [{ en: '**Sattvic**' }, { en: 'fresh fruit and vegetables, whole grains, mung beans, milk, ghee, nuts and honey, freshly cooked and eaten calmly' }, { en: 'fresh, light and nourishing' }],
        [{ en: '**Rajasic**' }, { en: 'chilli-hot, very salty or very sour food, strong coffee and tea, a lot of fried food, and eating in a hurry' }, { en: 'stimulating: they rev the mind up' }],
        [{ en: '**Tamasic**' }, { en: 'stale, reheated or heavily processed food, alcohol, heavy meals late at night, and overeating' }, { en: 'heavy and dulling' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'How you eat counts as much as what: the same teaching calls eating in a hurry rajasic and overeating tamasic, which fits Ayurveda’s own rules for meals in Module 10.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The garlic question' } },
    {
      type: 'p',
      text: { en: 'Here Ayurveda and yoga part ways. Yogic and some devotional traditions keep garlic and onion out of the kitchen, calling them rajasic or tamasic: they are said to stir the passions and unsettle a mind trying to meditate. Ayurveda prizes garlic as a medicine. The Ashtanga Hridayam includes it among its rejuvenating remedies, above all for Vata, and the Kashyapa Samhita gives garlic a chapter of its own.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'uttara', chapter: 39 }],
    },
    {
      type: 'p',
      text: { en: 'Both can be true at once, because they answer different questions. The yogi asks what helps a mind sit still in meditation; the physician asks what helps a body recover. For most people, onion and garlic cooked into everyday meals are wholesome food. Leaving them out is a choice of practice or faith, and a respected one.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Cooking for both kitchens' },
      text: { en: 'Many Jain and Vaishnava cooks leave out onion and garlic and use asafoetida (hing) and ginger for a similar savoury depth. If you cook for guests who avoid them, ask; it is easy to make one pot without.' },
    },
    { type: 'heading', text: { en: 'Habits feed the mind too' } },
    {
      type: 'p',
      text: { en: 'Charaka names three root causes of illness, and one of them is the wrong use of the senses: too much, too little or the wrong kind of what we see, hear, touch, taste and smell. What comes in through the eyes and ears is food for the mind.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'p',
      text: { en: 'So the three-way sort works for habits as well. Modern teachers would put a walk at dawn, quiet company and a regular bedtime in the sattvic bowl; endless notifications, rushing and arguing online in the rajasic one; and sleeping late into the day, numbing out in front of a screen and staying indoors for days in the tamasic one.' },
    },
  ],
  interactives: [
    { id: 'three-bowls', prompt: { en: 'Sort twenty foods and habits into the sattvic, rajasic and tamasic bowls. Every choice is explained, including the ones the traditions disagree about.' } },
  ],
  forYou: {
    vata: { en: 'Warm, regular, freshly cooked meals are both sattvic and Vata-calming. Of the rajasic stimulants, coffee unsettles you most: keep it to one cup, before noon. Cooked garlic is one of Ayurveda’s classic Vata remedies, if your practice allows it.' },
    pitta: { en: 'Chilli, sour and salty food are rajasic and Pitta-raising at once. Favour sweet, cooling, fresh food, and do not eat while angry or while working.' },
    kapha: { en: 'Leftovers, heavy late meals and overeating are tamasic and Kapha-raising at once. Eat light, warm and fresh, and keep a little warming spice such as ginger and black pepper.' },
    dual: {
      VP: { en: 'Both your doshas are stirred by rajasic food: coffee unsettles Vata and chilli heats Pitta. Fresh, warm, mildly spiced meals at regular times suit both.' },
      PK: { en: 'Watch both ends: chilli and sour food heat Pitta, and heavy, late or reheated food weighs Kapha down. Fresh, light and mildly spiced is your middle way.' },
      VK: { en: 'Warm, freshly cooked, lightly spiced food suits both your doshas and is sattvic too. Go easy on cold leftovers, which neither dosha likes.' },
    },
    tridoshic: { en: 'Fresh, simple, freshly cooked food eaten calmly suits all three doshas and is the heart of the sattvic bowl. Adjust the spice to the season.' },
    unassessed: { en: 'Start with what everyone shares: eat fresh rather than stale, calmly rather than in a hurry, and enough rather than too much. The assessment in Module 4 will show your own adjustments.' },
  },
  tryToday: {
    text: { en: 'Think back over yesterday. Put each meal and each habit you remember into one of the three bowls. Then choose one item to move one bowl closer to sattva tomorrow: reheated takeaway to a simple fresh meal, say, or late-night scrolling to an earlier bedtime.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does food affect mood?' },
        tradition: {
          text: { en: 'Sattvic food promotes life, strength, health and happiness; rajasic food brings pain and illness; tamasic food is stale and impure.' },
          tags: ['yoga-tantra'],
          cite: [GITA],
        },
        research: {
          text: { en: 'In a small 12-week trial, adults with moderate to severe depression who were coached to eat more vegetables, fruit, whole grains, legumes, fish and olive oil, and fewer sweets and processed foods, improved more than those given social support instead. Promising, but one small trial.' },
          evidence: 'limited',
          refs: ['jacka-2017'],
        },
      },
      {
        topic: { en: 'Garlic: medicine or a disturbance?' },
        tradition: {
          text: { en: 'Ayurveda uses garlic as a rejuvenating medicine, above all for Vata; yoga texts list it among foods a yogi should avoid.' },
          tags: ['classical', 'yoga-tantra'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'uttara', chapter: 39 }, { text: 'hatha-yoga-pradipika', chapter: 1 }],
        },
        research: {
          text: { en: 'Across 20 trials, garlic supplements lowered blood pressure a little, and by more in people whose blood pressure was high to begin with. No study has tested garlic’s effect on meditation or on the mind.' },
          evidence: 'moderate',
          refs: ['ried-2016'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The Bhagavad Gita (ch. 17) describes sattvic, rajasic and tamasic food by its qualities, not by name.' },
    { en: 'Rajasic means too much: very sour, salty, hot or burning. Tamasic means stale, left over or impure.' },
    { en: 'The food lists came later, from yoga texts and modern teachers.' },
    { en: 'Garlic and onion are avoided in yogic practice and prized as medicine in Ayurveda; both views have their reasons.' },
    { en: 'Habits, and what you take in through the senses, feed the mind as food does.' },
  ],
  quiz: [
    {
      id: '13.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these does the Gita use to describe rajasic food?' },
      options: [
        { text: { en: 'Very bitter, sour, salty, hot, pungent and dry' }, correct: true, why: { en: 'Right. Food that brings pain, grief and illness, through excess.' } },
        { text: { en: 'Stale, tasteless and left over' }, correct: false, why: { en: 'That is the Gita’s tamasic food.' } },
        { text: { en: 'Savoury, smooth and substantial' }, correct: false, why: { en: 'That is the Gita’s sattvic food.' } },
        { text: { en: 'Raw and uncooked' }, correct: false, why: { en: 'The Gita’s three verses do not mention raw food.' } },
      ],
    },
    {
      id: '13.3-q2', kind: 'true-false', examEligible: true,
      prompt: { en: 'The Bhagavad Gita lists garlic and onion as tamasic food.' },
      answer: false,
      whyTrue: { en: 'Not so. The Gita names no particular foods, only qualities. The bans on garlic and onion come from later yoga and devotional traditions.' },
      whyFalse: { en: 'Right. The Gita describes qualities only; the bans on garlic and onion came later.' },
    },
    {
      id: '13.3-q3', kind: 'multi',
      prompt: { en: 'Which of these lean towards tamas in modern yoga teaching? Choose all that apply.' },
      options: [
        { text: { en: 'Last night’s reheated takeaway' }, correct: true, why: { en: 'Yes: stale, left-over food is the Gita’s own example of tamasic food.' } },
        { text: { en: 'A heavy meal late at night' }, correct: true, why: { en: 'Yes: heavy food eaten late dulls body and mind.' } },
        { text: { en: 'Sleeping until noon' }, correct: true, why: { en: 'Yes: too much sleep is a classic sign of tamas.' } },
        { text: { en: 'A freshly cooked bowl of mung dal' }, correct: false, why: { en: 'Fresh, light, nourishing food sits in the sattvic bowl.' } },
        { text: { en: 'A strong espresso' }, correct: false, why: { en: 'Coffee stimulates: it sits in the rajasic bowl.' } },
      ],
    },
    {
      id: '13.3-q4', kind: 'single', examEligible: true,
      prompt: { en: 'Why does Ayurveda value garlic even though yoga texts tell a yogi to avoid it?' },
      options: [
        { text: { en: 'Ayurveda uses it as a rejuvenating medicine, especially for Vata' }, correct: true, why: { en: 'Right. The physician and the yogi are asking different questions: what heals the body, and what stills the mind.' } },
        { text: { en: 'Ayurveda does not recognise the three qualities of mind' }, correct: false, why: { en: 'It does: the mind’s qualities are classical Ayurveda (Lesson 13.1). The two traditions simply ask different questions.' } },
        { text: { en: 'The Gita calls garlic sattvic' }, correct: false, why: { en: 'The Gita names no foods at all.' } },
        { text: { en: 'Garlic loses its effect on the mind when it is cooked' }, correct: false, why: { en: 'Neither tradition says so. The disagreement is about purpose, not cooking.' } },
      ],
    },
    {
      id: '13.3-q5', kind: 'match',
      prompt: { en: 'Match each habit to the quality it leans towards.' },
      pairs: [
        { left: { en: 'A quiet walk at dawn' }, right: { en: 'Sattva' }, why: { en: 'Calm, fresh air and light settle the mind.' } },
        { left: { en: 'Answering emails while eating lunch' }, right: { en: 'Rajas' }, why: { en: 'Hurry and divided attention stir the mind up.' } },
        { left: { en: 'Watching television until 2 a.m.' }, right: { en: 'Tamas' }, why: { en: 'Numbing out and losing sleep dull the mind.' } },
      ],
    },
  ],
  introduces: [],
  safety: [],
};
