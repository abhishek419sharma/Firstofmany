import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '2.3',
  module: 'm2',
  title: { en: 'Like Increases Like, Opposites Balance' },
  sa: { deva: 'सामान्यविशेष', iast: 'sāmānya-viśeṣa' },
  minutes: 9,
  tags: ['classical'],
  objectives: [
    { en: 'State Ayurveda’s master rule: like increases like, and opposites balance' },
    { en: 'Use it to predict how food, weather and habits will affect you' },
    { en: 'Choose remedies by their opposite qualities, in sensible proportion' },
  ],
  hook: {
    setting: 'global',
    art: 'windy-window',
    text: { en: 'On a cold, blustery November evening, Lena comes home chilled, with chapped lips and a head full of chatter. She reaches for a cold salad and a glass of iced water. Her grandmother, without a word, puts a bowl of hot lentil soup with a spoon of ghee in front of her instead. Her grandmother has never read Charaka, but she knows his rule.' },
  },
  core: [
    { type: 'heading', text: { en: 'The master rule' } },
    {
      type: 'p',
      text: { en: 'If the twenty qualities are Ayurveda’s vocabulary, this rule is its grammar. Charaka states it in a single verse in the first chapter of his treatise:' },
    },
    {
      type: 'verse',
      deva: 'सर्वदा सर्वभावानां सामान्यं वृद्धिकारणम् ।\nह्रासहेतुर्विशेषश्च प्रवृत्तिरुभयस्य तु ॥',
      iast: 'sarvadā sarvabhāvānāṃ sāmānyaṃ vṛddhikāraṇam |\nhrāsahetur viśeṣaś ca pravṛttir ubhayasya tu ||',
      translation: { en: 'In all things and at all times, likeness ({sa|sāmānya}) is the cause of increase and difference ({sa|viśeṣa}) the cause of decrease; both take effect when they are applied.' },
      source: { text: 'charaka', sthana: 'sutra', chapter: 1 },
      translator: 'Plain-English rendering for this course',
    },
    {
      type: 'p',
      text: { en: 'Likeness ([[samanya]]) increases; difference ([[vishesha]]) decreases. Add cold to cold and things get colder; add warmth to cold and they warm up. It sounds obvious, and that is the point: it is a rule you can test against your own experience every day.' },
    },
    {
      type: 'p',
      text: { en: 'The rule matters because of what Charaka means by health. In the same chapter he calls imbalance disease and balance health, and says the purpose of his whole treatise is to restore balance. The master rule is the tool for doing it.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'like-and-opposite',
      alt: { en: 'Two see-saws. On the first, a cold weight added to an already cold side tips it further. On the second, a warm weight on the other side brings it level.' },
      longDesc: { en: 'Two see-saws, one above the other. In the first, headed “Like increases like”, one end already holds a weight labelled cold; a second cold weight is added to the same end and the beam tips down further. In the second, headed “Opposites balance”, the same cold weight sits on one end, a weight labelled hot is placed on the other, and the beam comes level.' },
      caption: { en: 'Likeness increases, difference decreases: Charaka Samhita, Sutrasthana ch. 1.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Reading life with the rule' } },
    {
      type: 'p',
      text: { en: 'Every recommendation in this course comes from this rule. To see what something will do to you, ask what its qualities are. Then ask which qualities you already have too much of right now.' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Name the qualities of the situation' }, text: { en: 'A cold, dry, windy evening: cold, dry, light, rough and mobile.' } },
        { title: { en: 'Notice what is in excess in you' }, text: { en: 'Chapped lips, cold hands and a racing mind: the same qualities, now in you.' } },
        { title: { en: 'Choose the opposites' }, text: { en: 'Warm, oily, heavy, smooth and stable: hot soup with ghee, a warm oil massage, an early night.' } },
        { title: { en: 'Avoid more of the same' }, text: { en: 'A cold salad, crackers and a long walk in the wind would only add weight to the side that is already heavy.' } },
      ],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Opposites, in proportion' },
      text: { en: 'The rule is about balance, not extremes. Too much of the opposite becomes a new imbalance: if you are chilled, a warm bath helps, but an evening in a sauna does not. Small, steady corrections work better than dramatic ones.' },
      tags: ['modern'],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'When like is what you need' } },
    {
      type: 'p',
      text: { en: 'Likeness is not always the problem; sometimes it is the remedy. When something in the body is too low, you build it up with its like. Someone thin and worn out after an illness needs heavy, nourishing, oily food, the qualities of the tissue they need to rebuild. The rule cuts both ways: like is the tool for building up, opposite the tool for bringing down.' },
    },
    {
      type: 'p',
      text: { en: 'The rule always works on whatever is out of balance right now. That is why the same bowl of soup can be just right for one person and too heavy for another, or just right in November and too heavy in May. Module 3 shows how the rule applies to each dosha, and Module 4 how it applies to you.' },
    },
  ],
  interactives: [
    { id: 'rebalance-it', prompt: { en: 'Each scenario tips the scale. Choose what you would do: remedies with opposite qualities bring it level, and each choice tells you why.' } },
  ],
  forYou: {
    vata: { en: 'For Vata, cold, dry, light and mobile things are “like”: windy days, travel, cold snacks and late nights all add up. Warm, oily, heavy and steady things are your opposites.' },
    pitta: { en: 'For Pitta, hot, sharp and oily things are “like”: the midday sun, chilli, deadlines and arguments. Cool, slow and gentle things are your opposites.' },
    kapha: { en: 'For Kapha, heavy, cold, slow and sticky things are “like”: damp mornings, rich desserts and long naps. Light, warm, sharp and active things are your opposites.' },
    unassessed: { en: 'Whatever your type, look at what you have had a lot of lately, cold or heat, rushing or resting, and try a little of the opposite today.' },
  },
  tryToday: {
    text: { en: 'Notice one moment today when you feel too much of something: too cold, too rushed, too heavy or too heated. Name the quality, then answer it with one small opposite: a warm drink, five slow breaths, a short walk or a glass of cool water.' },
    minutes: 5,
    habit: { id: 'one-opposite', label: { en: 'Answer one quality with its opposite' } },
  },
  takeaways: [
    { en: 'The master rule: like increases like ({sa|sāmānya}), and opposites balance ({sa|viśeṣa}).' },
    { en: 'To use it, name the qualities that are in excess, then choose their opposites.' },
    { en: 'Use opposites in proportion: too much of the opposite becomes a new imbalance.' },
    { en: 'Like is also a remedy: what is depleted is rebuilt with what resembles it.' },
  ],
  quiz: [
    {
      id: '2.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'You feel cold, dry and restless on a windy evening. Which choice follows the master rule?' },
      options: [
        { text: { en: 'Hot soup with ghee, and an early night' }, correct: true, why: { en: 'Warm, oily, heavy and stable: the opposites of cold, dry, light and mobile.' } },
        { text: { en: 'A cold salad and a walk in the wind' }, correct: false, why: { en: 'Cold, dry and moving: more of the same.' } },
        { text: { en: 'An iced coffee to perk you up' }, correct: false, why: { en: 'Cold and stimulating: it adds to both the cold and the restlessness.' } },
        { text: { en: 'A packet of crackers' }, correct: false, why: { en: 'Dry, light and rough, like the wind itself.' } },
      ],
    },
    {
      id: '2.3-q2', kind: 'true-false',
      prompt: { en: 'By the master rule, the best answer to feeling very hot is as much cold as possible.' },
      answer: false,
      whyTrue: { en: 'No. Opposites balance, but in proportion: too much cold becomes a new imbalance.' },
      whyFalse: { en: 'Right. Choose the opposite, but in proportion; too much of it becomes a new imbalance.' },
    },
    {
      id: '2.3-q3', kind: 'single',
      prompt: { en: 'What does {sa|sāmānya} mean?' },
      options: [
        { text: { en: 'Likeness, which causes increase' }, correct: true, why: { en: 'Similar things increase each other: the first half of the rule.' } },
        { text: { en: 'Difference, which causes decrease' }, correct: false, why: { en: 'That is {sa|viśeṣa}, the second half of the rule.' } },
        { text: { en: 'Perfect balance' }, correct: false, why: { en: 'Balance is the goal; likeness and difference are the tools for reaching it.' } },
        { text: { en: 'A herbal remedy' }, correct: false, why: { en: 'It is a principle, not a remedy, although every remedy relies on it.' } },
      ],
    },
    {
      id: '2.3-q4', kind: 'order',
      prompt: { en: 'Put the steps for using the master rule in order.' },
      items: [
        { text: { en: 'Name the qualities of the situation' }, why: { en: 'First, see what is going on: cold, dry and windy, for example.' } },
        { text: { en: 'Notice which qualities are in excess in you' }, why: { en: 'Then see how those qualities show up in you.' } },
        { text: { en: 'Choose things with the opposite qualities' }, why: { en: 'Then pick their opposites.' } },
        { text: { en: 'Use them in proportion and watch what changes' }, why: { en: 'Finally, correct gently and notice the result.' } },
      ],
    },
    {
      id: '2.3-q5', kind: 'multi', examEligible: true,
      prompt: { en: 'On a hot afternoon you have eaten a spicy, fried lunch. Which choices bring balance? Choose all that apply.' },
      options: [
        { text: { en: 'A quiet rest in the shade' }, correct: true, why: { en: 'Cool and slow: the opposites of hot and sharp.' } },
        { text: { en: 'Cucumber slices' }, correct: true, why: { en: 'Cool and watery: they soothe the heat.' } },
        { text: { en: 'Extra chilli pickle' }, correct: false, why: { en: 'Hot, sharp and oily: exactly what you already have.' } },
        { text: { en: 'A run at noon' }, correct: false, why: { en: 'Heat and effort under the midday sun stoke the fire further.' } },
        { text: { en: 'A hot coffee in the sun' }, correct: false, why: { en: 'Hot and sharp, in the heat of the day.' } },
      ],
    },
  ],
  introduces: ['samanya', 'vishesha'],
};
