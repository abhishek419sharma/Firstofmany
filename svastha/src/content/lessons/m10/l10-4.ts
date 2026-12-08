import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '10.4',
  module: 'm10',
  title: { en: 'Incompatible Foods' },
  minutes: 12,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Explain what Ayurveda means by incompatible food, and name some of the kinds Charaka describes' },
    { en: 'Tell Charaka’s own examples from later, modern teachings' },
    { en: 'Weigh the evidence calmly, without becoming afraid of food' },
  ],
  hook: {
    setting: 'global',
    art: 'smoothie-clash',
    text: { en: 'Every morning in Toronto, Priya blends a smoothie of banana, strawberries, yogurt and milk. A friend who has just started reading about Ayurveda tells her it is “the worst combination in the book” and that she is slowly making herself ill. Priya has felt fine on it for years. She does not know whether to laugh, or to pour it down the sink.' },
  },
  core: [
    { type: 'heading', text: { en: 'Food that works against you' } },
    {
      type: 'p',
      text: { en: 'Charaka calls a food [[viruddha-ahara|incompatible]] when it stirs up the doshas but does not let them out: it unsettles the body without being cleared. He describes eighteen kinds of incompatibility, among them place, time, digestive fire, quantity, processing, potency, order, cooking and combination.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    {
      type: 'p',
      text: { en: 'So incompatibility is much wider than pairs of foods. In the spirit of Charaka’s list, heavy food for a weak digestion, an iced drink on a cold day or a big meal eaten before the last one is digested are all “against” the body. Time counts too: elsewhere Charaka advises against curd at night. Most popular advice, though, is about [[samyoga|combination]], {sa|saṃyoga}: foods that are said to clash when eaten together.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 7 }],
    },
    { type: 'term', term: 'samyoga' },
    { type: 'heading', text: { en: 'Classical and modern rules' } },
    {
      type: 'diagram',
      id: 'combination-chart',
      alt: { en: 'A chart in two columns. On the left, Charaka’s classical incompatible combinations; on the right, modern teachings, each with a small picture.' },
      longDesc: { en: 'The left column, headed “Classical: Charaka”, shows five: fish with milk (a clash of potency), sour things with milk (a clash of combination), honey and ghee in equal amounts (a clash of quantity), heated honey (a clash of processing) and curd at night (a clash of time). The right column, headed “Modern teaching”, shows four: banana with milk, yogurt with fruit, eggs with milk, and melons with other food. A strip along the bottom reads: “Research: little or no evidence either way”.' },
      caption: { en: 'Charaka’s own examples beside later teachings. Research offers little or no evidence on either side.' },
    },
    {
      type: 'p',
      text: { en: 'Charaka’s best-known examples are **fish with milk**, whose potencies clash; **sour things with milk**; **honey and ghee in equal amounts**, a clash of quantity; and **honey that has been heated**, a clash of processing.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    {
      type: 'p',
      text: { en: 'Modern books add more: banana with milk, yogurt with fruit, eggs with milk, melons with other food. Some stretch a classical principle (yogurt with fruit echoes Charaka’s warning about sour things with milk); others are newer teaching. The chart above and the checker below tag each rule, so you can see which is which.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Honey, ghee and quantity' }, tags: ['classical'],
      text: { en: 'The honey and ghee rule is about **equal amounts** only. Many traditional remedies use honey and ghee together, in clearly unequal amounts. It is a good example of how a rule changes meaning once quantity is taken into account.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What the evidence says' } },
    {
      type: 'p',
      text: { en: 'Almost none of these combinations has been tested in people. Some come with a plausible-sounding explanation, such as acid curdling milk, but milk curdles in every stomach that receives it, and many of the world’s cuisines combine fish with dairy, or fruit with yogurt, without obvious harm. On the evidence available, research offers little or nothing either way.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'A balanced way to use the rules' }, tags: ['modern'],
      text: { en: 'Treat each rule as an experiment, not a commandment. If a combination leaves you heavy, bloated or unsettled, try eating the two foods at different meals. If it never bothers you, there is nothing to worry about. Ayurveda’s own idea of [[satmya|sātmya]] points the same way: a combination you have eaten all your life may simply suit you.' },
    },
    {
      type: 'p',
      text: { en: 'By the book, Priya’s smoothie collects three warnings: sour berries with milk is one of Charaka’s own, while banana with milk and yogurt with fruit are modern rules. None of them has been shown to cause harm. For Priya, that means paying attention rather than panicking. If her smoothie leaves her heavy or bloated, she could try the fruit on its own and the yogurt at lunch. If it never does, she can keep enjoying it.' },
    },
  ],
  interactives: [
    { id: 'combination-checker', prompt: { en: 'Pick two to four foods. The checker looks for any combination the tradition warns about, and shows the reason, whether it is classical or modern, the evidence, and a kinder alternative.' } },
  ],
  forYou: {
    vata: { en: 'Cold, heavy combinations straight from the fridge, such as fruit with yogurt, sit worst with Vata digestion. A warm drink of milk spiced with cardamom, on its own, suits you better.' },
    pitta: { en: 'Sour combinations are the ones to watch: sour fruit with milk, or yogurt with tangy fruit, can stir heat and acidity. Sweet fruit and cooling foods combine more easily for you.' },
    kapha: { en: 'Heavy, sweet, cold combinations such as banana with milk or yogurt with fruit add up quickly for Kapha. Keep dairy and sweet fruit apart, and small.' },
    dual: {
      VP: { en: 'Warm milk suits both your doshas, but keep it away from sour fruit; have fruit on its own between meals.' },
      PK: { en: 'Combinations that are both heavy and sour, such as yogurt with fruit, are the ones to try apart first.' },
      VK: { en: 'Cold dairy combinations are hard on both your doshas: favour warm, spiced milk on its own.' },
    },
    tridoshic: { en: 'Use the rules as experiments: notice which combinations, if any, leave you heavy, and keep the rest.' },
    unassessed: { en: 'Use the rules as experiments, not commandments: if a combination bothers you, try the foods apart.' },
  },
  tryToday: {
    text: { en: 'Pick one combination from this lesson that you eat often. For three days, eat the two foods at different meals instead, and notice whether anything changes. If nothing does, enjoy them together again.' },
    minutes: 2,
    habit: { id: 'combination-experiment', label: { en: 'Try one traditional combination apart' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Charaka’s classical combinations' },
        tradition: {
          text: { en: 'Fish with milk, sour things with milk, honey and ghee in equal amounts, and heated honey are incompatible.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
        },
        research: {
          text: { en: 'Not tested in people. Many cuisines combine fish with dairy without obvious harm, and no trial has looked for the effects the texts describe.' },
          evidence: 'none',
          refs: [],
        },
      },
      {
        topic: { en: 'Modern rules such as fruit with yogurt' },
        tradition: {
          text: { en: 'Banana with milk, yogurt with fruit, eggs with milk and melons with other food are said to be heavy or to ferment.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'No good evidence for or against. If a combination bothers you, eating the foods apart is a harmless experiment.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Incompatible food stirs up the doshas without letting them out (Charaka Samhita, Sutrasthana ch. 26).' },
    { en: 'Charaka describes eighteen kinds of incompatibility, from place and time to quantity, processing and combination.' },
    { en: 'His best-known examples: fish with milk, sour things with milk, honey with ghee in equal amounts, and heated honey.' },
    { en: 'Rules such as banana with milk or yogurt with fruit are later teaching.' },
    { en: 'Research offers little or no evidence either way: treat the rules as experiments, not reasons to fear food.' },
  ],
  quiz: [
    {
      id: '10.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'How does Charaka define incompatible food?' },
      options: [
        { text: { en: 'Food that stirs up the doshas but does not let them out' }, correct: true, why: { en: 'Right: it unsettles the body without being cleared.' } },
        { text: { en: 'Any food you dislike' }, correct: false, why: { en: 'Dislike is not the definition.' } },
        { text: { en: 'Food from another country' }, correct: false, why: { en: 'Place is one kind of incompatibility, but not the definition.' } },
        { text: { en: 'A meal with more than three tastes' }, correct: false, why: { en: 'No: a meal with all six tastes is the ideal.' } },
      ],
    },
    {
      id: '10.4-q2', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these are Charaka’s own examples? Choose all that apply.' },
      options: [
        { text: { en: 'Fish with milk' }, correct: true, why: { en: 'Yes: a clash of potencies.' } },
        { text: { en: 'Honey and ghee in equal amounts' }, correct: true, why: { en: 'Yes: a clash of quantity.' } },
        { text: { en: 'Heated honey' }, correct: true, why: { en: 'Yes: a clash of processing.' } },
        { text: { en: 'Banana with milk' }, correct: false, why: { en: 'No. That is a later teaching.' } },
        { text: { en: 'Eggs with milk' }, correct: false, why: { en: 'No. That is modern teaching.' } },
      ],
    },
    {
      id: '10.4-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'Research has shown that eating fish with milk causes disease.' },
      answer: false,
      whyTrue: { en: 'It is false. No study has shown this; it is a traditional teaching, untested.' },
      whyFalse: { en: 'Right. The combination has not been tested, and many cuisines combine the two.' },
    },
    {
      id: '10.4-q4', kind: 'single',
      prompt: { en: 'According to Charaka, honey and ghee are incompatible when…' },
      options: [
        { text: { en: 'they are mixed in equal amounts' }, correct: true, why: { en: 'Right: an incompatibility of quantity.' } },
        { text: { en: 'they are eaten on the same day' }, correct: false, why: { en: 'Only equal amounts are the problem.' } },
        { text: { en: 'either of them is warmed' }, correct: false, why: { en: 'Heating is a separate rule, and it applies to honey only.' } },
        { text: { en: 'they are eaten with rice' }, correct: false, why: { en: 'Rice plays no part in the rule.' } },
      ],
    },
    {
      id: '10.4-q5', kind: 'single',
      prompt: { en: 'Priya’s banana, berry, yogurt and milk smoothie has suited her for years. What is the balanced response?' },
      options: [
        { text: { en: 'Pay attention: if it never bothers her, there is no need to worry' }, correct: true, why: { en: 'Right. The rules are experiments, and what you are used to may simply suit you.' } },
        { text: { en: 'Stop at once: it is dangerous' }, correct: false, why: { en: 'None of these rules is a danger warning, and research has not shown harm.' } },
        { text: { en: 'Add more yogurt to balance it' }, correct: false, why: { en: 'That adds to the combination rather than easing it.' } },
        { text: { en: 'Drink it faster' }, correct: false, why: { en: 'Speed does not change a combination, and gulping is against the rules of eating.' } },
      ],
    },
  ],
  introduces: ['samyoga'],
  safety: ['food-worry'],
};
