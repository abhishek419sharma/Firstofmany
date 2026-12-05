import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '1.4',
  module: 'm1',
  title: { en: 'The Three Pillars and Using This Course Safely' },
  sa: { deva: 'त्रयोपस्तम्भ', iast: 'trayopastambha' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Name the three pillars of life and why each matters' },
    { en: 'Read the course’s four source tags, and know when to see a doctor' },
    { en: 'Take a first, provisional look at your own constitution' },
  ],
  hook: {
    setting: 'global',
    art: 'stool',
    text: { en: 'Sam eats well and works out every day, but sleeps about five hours a night, and cannot understand why every afternoon feels like wading through mud. A stool with one short leg wobbles, however well the other two are made.' },
  },
  core: [
    { type: 'heading', text: { en: 'Three pillars hold up a life' } },
    {
      type: 'p',
      text: { en: 'Charaka names three supports of life, the [[trayopastambha]]: food ([[ahara]]), sleep ([[nidra]]; Charaka’s own word here is {sa|svapna}) and [[brahmacharya]]. Supported by these three, used wisely, the body keeps its strength, complexion and growth for the whole of life.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'list',
      items: [
        { en: '**Food** ([[ahara]]): what, how much and when you eat, and how well you digest it. Level 3 of the course is all about food.' },
        { en: '**Sleep** ([[nidra]]): enough of it, at the right time. Charaka says that happiness and unhappiness, strength and weakness, even knowledge and ignorance depend on sleep (Charaka Samhita, Sutrasthana ch. 21).' },
        { en: '**[[brahmacharya]]**: in the texts, restraint in sexual activity: celibacy for students, moderation for householders. Many teachers today read it more broadly as using your energy wisely and not wasting it on what drains you.' },
      ],
    },
    {
      type: 'diagram',
      id: 'pillars-tripod',
      alt: { en: 'A three-legged stool. Its legs are labelled food, sleep and brahmacarya, and its seat is labelled life.' },
      longDesc: { en: 'A low wooden stool, drawn in the manuscript style, with three legs. The legs are labelled food ({sa|āhāra}), sleep ({sa|nidrā}) and the wise use of energy ({sa|brahmacarya}). The round seat is labelled life. A note says: if one leg is short, the whole seat tips.' },
      caption: { en: 'The three supports of life, after Charaka Samhita, Sutrasthana ch. 11.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Mind the short leg' },
      text: { en: 'If one leg is short, the whole stool wobbles. A perfect diet will not make up for chronic lack of sleep, and good sleep will not undo constant overwork.' },
      tags: ['classical', 'modern'],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Using this course safely' } },
    {
      type: 'p',
      text: { en: 'This course mixes several kinds of knowledge and never blurs them. Every claim carries one of four tags, so you always know where an idea comes from and how far to trust it.' },
    },
    {
      type: 'diagram',
      id: 'source-tags',
      alt: { en: 'The four source tags used in the course, each with what it promises.' },
      longDesc: { en: 'Four tags are shown with a short promise each. Classical: what the classical Ayurvedic texts say, cited by name and chapter. Yoga and Tantra: ideas from the yoga and tantra traditions, related to Ayurveda but from different texts. Modern: modern interpretations, adaptations and simplifications, including foods that reached India after the classical texts. Research: what scientific studies have found, rated strong, moderate, limited or no evidence.' },
      caption: { en: 'Classical tells you what the tradition teaches; only Research tells you what has been tested.' },
    },
    {
      type: 'p',
      text: { en: 'Charaka himself cared about how we know things. He lists four ways of knowing: the word of trustworthy experts, direct observation, inference and reasoning. This course adds one more: modern research.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'p',
      text: { en: 'In India, a qualified Ayurvedic doctor holds a BAMS degree. Elsewhere, ask about training and registration, and always keep your own doctor informed.' },
    },
    {
      type: 'p',
      text: { en: 'Finally, a first look at your own nature. Ayurveda describes three doshas: [[vata]], the force of movement; [[pitta]], the force of transformation; and [[kapha]], the force of structure. Everyone has all three, in their own proportions. The Quick Dosha Quiz in this lesson asks ten questions about your lifelong tendencies and gives a provisional picture. The full assessment comes in Module 4.' },
    },
  ],
  interactives: [
    { id: 'pillars-tripod', prompt: { en: 'Rate each pillar for the last two weeks. Watch which way the stool tips, then read where to start.' } },
    { id: 'quick-dosha-quiz', prompt: { en: 'Answer for how you have been for most of your life, not just this week. It takes about two minutes.' } },
  ],
  forYou: {
    vata: { en: 'For Vata, sleep is often the short leg: light sleep and a busy mind. Protect a regular bedtime above everything else.' },
    pitta: { en: 'For Pitta, the wobble often comes from overwork: skipped meals and late nights for a deadline. Eat on time, even on busy days.' },
    kapha: { en: 'For Kapha, the pillars are usually sturdy. The risk is too much of a good thing, such as oversleeping or eating when not hungry. A little less can be more.' },
    unassessed: { en: 'If you skipped the Quick Dosha Quiz, you can take it any time from the Me page. Until then, start with whichever pillar scored lowest on the stool.' },
  },
  tryToday: {
    text: { en: 'Pick the shortest leg of your stool and make one small change tonight: go to bed 30 minutes earlier, eat dinner without a screen, or say no to one thing that drains you.' },
    minutes: 5,
    habit: { id: 'shortest-pillar', label: { en: 'One small step for my shortest pillar' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Sleep as a pillar of health' },
        tradition: {
          text: { en: 'Happiness and unhappiness, strength and weakness depend on sleep.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 21 }],
        },
        research: {
          text: { en: 'Large prospective studies link habitually short sleep, and also very long sleep, with higher mortality.[^cappuccio-2010] Sleep experts recommend that adults regularly sleep seven hours or more.[^watson-2015] These studies show associations; they cannot prove cause on their own.' },
          evidence: 'moderate',
          refs: ['cappuccio-2010', 'watson-2015'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The three pillars of life are food, sleep and brahmacarya, the wise use of energy.' },
    { en: 'If one pillar is weak, the whole of health wobbles.' },
    { en: 'Every claim in the course is tagged Classical, Yoga & Tantra, Modern or Research.' },
    { en: 'See your doctor and a qualified Ayurvedic doctor before making changes if you are pregnant, caring for a child, ill long-term or taking medicines.' },
    { en: 'The Quick Dosha Quiz gives a provisional picture; the full assessment comes in Module 4.' },
  ],
  quiz: [
    {
      id: '1.4-q1', kind: 'multi', examEligible: true,
      prompt: { en: 'Which are the three pillars of life, the {sa|trayopastambha}? Choose all that apply.' },
      options: [
        { text: { en: 'Food' }, correct: true, why: { en: '{sa|Āhāra}, the first pillar.' } },
        { text: { en: 'Sleep' }, correct: true, why: { en: '{sa|Nidrā}, the second pillar.' } },
        { text: { en: '{sa|Brahmacarya}' }, correct: true, why: { en: 'The third pillar: restraint, or the wise use of energy.' } },
        { text: { en: 'Exercise' }, correct: false, why: { en: 'Ayurveda recommends daily exercise, but it is not one of the three pillars.' } },
        { text: { en: 'Herbs' }, correct: false, why: { en: 'Herbs are treatments, not pillars.' } },
      ],
    },
    {
      id: '1.4-q2', kind: 'single',
      prompt: { en: 'A claim in the course is tagged “Research: limited evidence”. What does that mean?' },
      options: [
        { text: { en: 'Some studies exist, but they are few, small or inconsistent' }, correct: true, why: { en: 'Limited means the evidence is thin; it neither proves nor disproves the claim.' } },
        { text: { en: 'It has been proven false' }, correct: false, why: { en: 'That would be evidence against it. Limited means the evidence is thin either way.' } },
        { text: { en: 'It is a classical teaching' }, correct: false, why: { en: 'Classical teachings carry the Classical tag.' } },
        { text: { en: 'It is dangerous' }, correct: false, why: { en: 'Evidence ratings describe how well something has been studied. Safety notes are shown separately.' } },
      ],
    },
    {
      id: '1.4-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'If you take medicine for blood pressure, it is fine to swap it for Ayurvedic herbs without telling your doctor.' },
      answer: false,
      whyTrue: { en: 'No. Never stop a prescribed medicine without your doctor’s advice, and remember that herbs can interact with medicines.' },
      whyFalse: { en: 'Right. Talk to your doctor first. Never stop a prescribed medicine on your own, and remember that herbs can interact with medicines.' },
    },
    {
      id: '1.4-q4', kind: 'single',
      prompt: { en: 'Sam eats well and works out daily but sleeps five hours a night. Which pillar is the short leg?' },
      options: [
        { text: { en: 'Sleep' }, correct: true, why: { en: 'Five hours a night is well short of what most adults need, and no amount of good food makes up for it.' } },
        { text: { en: 'Food' }, correct: false, why: { en: 'Sam eats well; food is the strong leg here.' } },
        { text: { en: '{sa|Brahmacarya}' }, correct: false, why: { en: 'Possibly, if the late nights come from overwork, but the clearest short leg is sleep.' } },
        { text: { en: 'None of them' }, correct: false, why: { en: 'Afternoon exhaustion is a sign that something is missing.' } },
      ],
    },
    {
      id: '1.4-q5', kind: 'single',
      prompt: { en: 'What does the Quick Dosha Quiz give you?' },
      options: [
        { text: { en: 'A provisional picture of your constitution, to be refined in Module 4' }, correct: true, why: { en: 'It is a first look, based on ten questions.' } },
        { text: { en: 'A medical diagnosis' }, correct: false, why: { en: 'No quiz can diagnose you. For health problems, see a doctor.' } },
        { text: { en: 'A permanent label' }, correct: false, why: { en: 'Even the full assessment describes tendencies, not a fixed box.' } },
        { text: { en: 'A list of your current illnesses' }, correct: false, why: { en: 'It asks about lifelong tendencies, not illness.' } },
      ],
    },
  ],
  introduces: ['trayopastambha', 'ahara', 'nidra', 'brahmacharya', 'vata', 'pitta', 'kapha'],
  safety: ['see-a-doctor', 'urgent-signs', 'herbal-products'],
};
