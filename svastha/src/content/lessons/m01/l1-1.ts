import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '1.1',
  module: 'm1',
  title: { en: 'The Science of Life' },
  sa: { deva: 'आयुर्वेद', iast: 'āyurveda' },
  minutes: 9,
  tags: ['classical'],
  objectives: [
    { en: 'Explain what the word “Ayurveda” means' },
    { en: 'Name the four parts that make up life in Charaka’s definition' },
    { en: 'Spot everyday Ayurvedic habits in an ordinary kitchen' },
  ],
  hook: {
    setting: 'india',
    art: 'turmeric-milk',
    text: { en: 'It is the first cold evening of the year, and you have a scratchy throat. Before you can reach for a tablet, your grandmother is warming a pan of milk, stirring in turmeric and a pinch of black pepper. “Drink this, and sleep early,” she says. She has never read a Sanskrit text, yet she is drawing on ideas that were written down about two thousand years ago.' },
  },
  core: [
    { type: 'heading', text: { en: 'Knowledge of life' } },
    {
      type: 'p',
      text: { en: 'The word [[ayurveda]] joins two Sanskrit words: [[ayus]], **life**, and [[veda]], **knowledge**. It is usually translated as “the science of life”. Its subject is not only disease but life itself: how to live well, and for as long as possible.' },
    },
    {
      type: 'p',
      text: { en: 'What, then, is life? The Charaka Samhita, the oldest surviving textbook of Ayurveda, answers in its very first chapter. Life is a union of four things: the body ([[sharira]]), the senses ([[indriya]]), the mind ([[sattva]]) and the self ([[atman]]).' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'verse',
      deva: 'शरीरेन्द्रियसत्त्वात्मसंयोगो धारि जीवितम् ।\nनित्यगश्चानुबन्धश्च पर्यायैरायुरुच्यते ॥',
      iast: 'śarīrendriyasattvātmasaṃyogo dhāri jīvitam |\nnityagaś cānubandhaś ca paryāyair āyur ucyate ||',
      translation: { en: 'The union of body, senses, mind and self is called life ({sa|āyus}). Its other names are {sa|dhāri}, that which holds the body together; {sa|jīvita}, that which keeps it alive; {sa|nityaga}, that which never stands still; and {sa|anubandha}, that which carries on from moment to moment.' },
      source: { text: 'charaka', sthana: 'sutra', chapter: 1 },
      translator: 'Plain-English rendering for this course',
    },
    {
      type: 'diagram',
      id: 'four-strands',
      alt: { en: 'Four strands labelled body, senses, mind and self twist together into one cord labelled life.' },
      longDesc: { en: 'Four strands enter from the left, each a different colour: body ({sa|śarīra}), senses ({sa|indriya}), mind ({sa|sattva}) and self ({sa|ātman}). They twist around one another and become a single cord on the right, labelled life ({sa|āyus}). A note explains that if one strand frays, the whole cord is weaker.' },
      caption: { en: 'Charaka’s four strands of life. Ayurveda tends all four together.' },
    },
    {
      type: 'p',
      text: { en: 'Because life has four strands, Ayurveda looks at all of them together. A habit that helps the body but ruins your sleep or your peace of mind is not, by this measure, a healthy habit.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'A way of living, not a medicine cabinet' } },
    {
      type: 'p',
      text: { en: 'Charaka goes on to say what this knowledge covers: what is good and bad for life, what makes a life happy or unhappy, and how long life lasts. Most of that is about ordinary daily choices, long before any medicine is needed.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'list',
      items: [
        { en: '**Food and digestion**: what, how much and when you eat, and how well you digest it.' },
        { en: '**Rhythm**: a steady daily routine, adjusted through the seasons.' },
        { en: '**Sleep and rest**: enough, at the right time.' },
        { en: '**The mind**: steadiness, contentment and good conduct.' },
        { en: '**Remedies**: herbs, oils and treatments, used when they are needed, ideally by a trained physician.' },
      ],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Remedies come last, not first' },
      text: { en: 'Classical Ayurveda does use herbs, minerals and procedures. But it starts with food, routine and conduct, and its treatments were meant to be given by trained physicians, not chosen from a shop shelf.' },
      tags: ['classical'],
    },
    {
      type: 'p',
      text: { en: 'That is why so much of Ayurveda lives in ordinary kitchens. Many families in South Asia follow parts of it every day without calling it anything at all: cooking fresh food, adding spices that help digestion, drinking something warm when they feel cold.' },
    },
    { type: 'term', term: 'ayurveda' },
  ],
  interactives: [
    { id: 'kitchen-ayurveda', prompt: { en: 'Tap each object in the kitchen to find the Ayurvedic idea behind it, and where this course teaches it.' } },
  ],
  forYou: {
    vata: { en: 'If your result leans to Vata, you may find that warmth and routine steady you more than anything. A kitchen full of cooked food and warm drinks is one of the simplest places to start.' },
    pitta: { en: 'If your result leans to Pitta, you probably like to know the reasons behind a practice. Ayurveda gives its own reasons, which the next lessons explain, and where research has tested an idea, this course shows you what it found.' },
    kapha: { en: 'If your result leans to Kapha, you may be the keeper of your family’s routines and recipes. You probably carry more of this tradition than you realise.' },
    unassessed: { en: 'In lesson 1.4 you can take the two-minute Quick Dosha Quiz, and this box will then speak to your own constitution. For now, notice which of the kitchen habits you already practise.' },
  },
  tryToday: {
    text: { en: 'Tonight, look around your own kitchen. Find one thing you already do that fits this lesson, such as cooking fresh food, drinking something warm or eating at a regular time, and say to yourself why it helps.' },
    minutes: 5,
  },
  takeaways: [
    { en: '{sa|Āyurveda} means knowledge of life: {sa|āyus} (life) + {sa|veda} (knowledge).' },
    { en: 'Charaka defines life as body, senses, mind and self held together.' },
    { en: 'Ayurveda is mainly a way of living: food, rhythm, sleep and the mind come before remedies.' },
    { en: 'Many everyday kitchen habits in South Asia carry Ayurvedic ideas.' },
  ],
  quiz: [
    {
      id: '1.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What does the word {sa|āyurveda} literally mean?' },
      options: [
        { text: { en: 'Knowledge of life' }, correct: true, why: { en: '{sa|Āyus} means life and {sa|veda} means knowledge.' } },
        { text: { en: 'Medicine from plants' }, correct: false, why: { en: 'Plants are one tool among many; the word itself is about life and knowledge.' } },
        { text: { en: 'The ancient way' }, correct: false, why: { en: 'Nothing in the word refers to age.' } },
        { text: { en: 'Balance of the body' }, correct: false, why: { en: 'Balance is a central idea in Ayurveda, but it is not what the word means.' } },
      ],
    },
    {
      id: '1.1-q2', kind: 'multi',
      prompt: { en: 'In Charaka’s definition, which of these make up life? Choose all that apply.' },
      options: [
        { text: { en: 'The body' }, correct: true, why: { en: 'The body, {sa|śarīra}, is the first strand.' } },
        { text: { en: 'The senses' }, correct: true, why: { en: 'The senses, {sa|indriya}, are the second.' } },
        { text: { en: 'The mind' }, correct: true, why: { en: 'The mind, which Charaka here calls {sa|sattva}, is the third.' } },
        { text: { en: 'The self' }, correct: true, why: { en: 'The self, {sa|ātman}, is the fourth.' } },
        { text: { en: 'Wealth' }, correct: false, why: { en: 'Charaka discusses wealth elsewhere, as one of the things people rightly seek, but it is not part of life itself.' } },
        { text: { en: 'Diet' }, correct: false, why: { en: 'Food sustains life, but it is not one of its four parts.' } },
      ],
    },
    {
      id: '1.1-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'Ayurveda is mainly a collection of herbal remedies.' },
      answer: false,
      whyTrue: { en: 'Not quite. Herbs are one part, but Charaka describes Ayurveda as knowledge of what is good and bad for life, and most of it concerns daily living.' },
      whyFalse: { en: 'Right. Food, rhythm, sleep and the mind come first; remedies are only one part.' },
    },
    {
      id: '1.1-q4', kind: 'single',
      prompt: { en: 'Your aunt adds fresh ginger to the tea when someone feels cold and sluggish. Which idea from this lesson does this show?' },
      options: [
        { text: { en: 'Everyday kitchen habits often carry Ayurvedic ideas' }, correct: true, why: { en: 'Choosing a warming spice for someone who feels cold is a household version of Ayurveda’s logic, which later lessons explain.' } },
        { text: { en: 'Ayurveda can only be practised by doctors' }, correct: false, why: { en: 'Treatment of illness belongs with trained physicians, but daily self-care has always been part of the tradition.' } },
        { text: { en: 'Ginger cures colds' }, correct: false, why: { en: 'This course avoids words like “cure”. Ginger is valued in Ayurveda for its warming quality; the lesson is about everyday habits, not a cure.' } },
        { text: { en: 'Ayurveda rejects medicines' }, correct: false, why: { en: 'Ayurveda has its own medicines; it simply puts food and routine first.' } },
      ],
    },
    {
      id: '1.1-q5', kind: 'single',
      prompt: { en: 'In Charaka’s definition of life, what does {sa|sattva} refer to?' },
      options: [
        { text: { en: 'The mind' }, correct: true, why: { en: 'Here {sa|sattva} is a name for the mind. Later you will meet the same word as a quality of the mind.' } },
        { text: { en: 'The body' }, correct: false, why: { en: 'The body is {sa|śarīra}.' } },
        { text: { en: 'The self' }, correct: false, why: { en: 'The self is {sa|ātman}.' } },
        { text: { en: 'The senses' }, correct: false, why: { en: 'The senses are {sa|indriya}.' } },
      ],
    },
  ],
  introduces: ['ayurveda', 'ayus', 'veda', 'sharira', 'indriya', 'sattva', 'atman'],
};
