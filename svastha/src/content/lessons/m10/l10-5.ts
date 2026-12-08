import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '10.5',
  module: 'm10',
  title: { en: 'Fasting and Mindful Eating' },
  minutes: 11,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Explain where fasting fits in Ayurveda, and whom it suits' },
    { en: 'Know who should not fast, and how to lighten gently instead' },
    { en: 'Practise Charaka’s rules of eating, and see what research says about eating with attention' },
  ],
  hook: {
    setting: 'india',
    art: 'fasting-challenge',
    text: { en: 'In an office in Gurugram, the whole team has signed up for a challenge: nothing but black coffee until 2 pm. By eleven, Deepak is cheerful and focused. Kavya has a pounding headache, snaps at a colleague and, when two o’clock finally comes, eats her lunch at her desk in four minutes flat, scrolling through her phone. Same fast, two very different mornings.' },
  },
  core: [
    { type: 'heading', text: { en: 'Making the body lighter' } },
    {
      type: 'p',
      text: { en: 'Ayurveda sorts its treatments into two broad kinds: those that build the body up, and those that make it lighter. The lightening kind is [[langhana|laṅghana]]. Charaka lists ten forms of it: four kinds of cleansing therapy, bearing thirst, exposure to wind, exposure to sun, digestive remedies, fasting and exercise.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 22 }],
    },
    { type: 'term', term: 'langhana' },
    {
      type: 'p',
      text: { en: 'So fasting, [[upavasa|upavāsa]], is only one way to lighten, and not always the best. Charaka gives lightening to people with an excess of Kapha, Pitta, blood or wastes, who are only slightly troubled by Vata, and who are large and strong. And he sets a limit: lightening must never go so far that it harms strength.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 22 }],
    },
    { type: 'term', term: 'upavasa' },
    {
      type: 'callout', tone: 'note', title: { en: 'Fasting by dosha' }, tags: ['modern'],
      text: { en: 'Modern teachers turn this into advice by dosha. **Kapha** types usually do well on a light day or a skipped snack. **Pitta** types get headaches and short tempers when meals are missed, so a lighter meal suits them better than none. **Vata** types, already light and irregular, are usually told not to fast at all, but to eat simple, warm meals at regular times.' },
    },
    { type: 'heading', text: { en: 'Gentle ways to lighten' } },
    {
      type: 'list',
      items: [
        { en: 'An **early, light dinner**, leaving a long, easy gap until breakfast.' },
        { en: 'A **day of simple meals**: khichdi, soups and cooked vegetables.' },
        { en: '**Skipping a snack**, not a meal.' },
        { en: '**Waiting for real hunger** before eating, using the signs of digestion from Lesson 10.2.' },
        { en: '**Warm water or ginger tea** between meals, instead of something to nibble.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Research on intermittent fasting is promising but young. Studies in animals are strong; in people, short trials show modest benefits for weight, blood sugar and blood pressure [^de-cabo-2019]. In one small trial, men with prediabetes who ate all their meals within six hours, finishing by mid-afternoon, improved their insulin sensitivity and blood pressure even without losing weight [^sutton-2018].' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How to eat: Charaka’s rules' } },
    {
      type: 'diagram',
      id: 'place-setting',
      alt: { en: 'A calm place setting seen from above: a steaming plate, a cup of warm water and a folded napkin, with small labels around it for Charaka’s rules of eating.' },
      longDesc: { en: 'In the middle is a plate of warm food with steam rising from it, beside a cup of warm water. Around it, ten small labels point in: warm; a little ghee; the right amount; after the last meal is digested; foods that do not clash; a pleasant place, everything at hand; not too fast, not too slowly; no talking or laughing; with attention; knowing what suits you. A phone lies face down at the edge, crossed out.' },
      caption: { en: 'Charaka’s rules of eating, gathered around one plate.' },
    },
    {
      type: 'p',
      text: { en: 'The eighth of Charaka’s factors (Lesson 10.3) is how you eat. He spells it out as a set of rules for the meal itself. Eat:' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 1 }],
    },
    {
      type: 'list',
      items: [
        { en: '**warm** food;' },
        { en: 'food with **a little oil or ghee**;' },
        { en: 'the **right amount**;' },
        { en: 'only once the **last meal is digested**;' },
        { en: 'foods that **do not clash**;' },
        { en: 'in a **pleasant place**, with everything you need at hand;' },
        { en: '**neither too fast nor too slowly**;' },
        { en: '**without talking or laughing** while you chew;' },
        { en: '**with attention**;' },
        { en: 'and **knowing what suits you**.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Research has looked at two of these rules. Eating while distracted, by a screen for example, makes people eat more later on, while paying attention to a meal helps them eat less afterwards [^robinson-2013]. And people who eat fast tend to weigh more, though trials are needed to show that one causes the other [^ohkuma-2015].' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'One mindful bite' },
      text: { en: 'At your next meal, take one bite slowly. Look at it, smell it, then chew until it is smooth and notice how the taste changes. The guided timer below walks you through five minutes of it.' },
    },
    {
      type: 'p',
      text: { en: 'For Kavya, the fast was only half the problem. Her headache and short temper are, in modern teaching, classic signs of Pitta going without food; then she broke most of Charaka’s rules in one sitting: fast, distracted and at her desk. A lighter breakfast instead of none, and ten calm minutes for lunch, would serve her far better than the challenge.' },
    },
  ],
  interactives: [
    { id: 'fasting-guide', prompt: { en: 'Answer a few safety questions first. If fasting is safe for you, see which gentle way of lightening suits your constitution, and the signs that tell you to stop.' } },
    { id: 'mindful-bite', prompt: { en: 'A guided five minutes with one bite of food. Start the timer and follow each step at your own pace.' } },
  ],
  forYou: {
    vata: { en: 'Fasting is rarely for you: Vata is already light and dry. Lighten gently instead, with simple, warm meals at regular times, and keep above all to warmth and calm while you eat.' },
    pitta: { en: 'Long gaps make Pitta sharp: headaches, irritability, acidity. Choose a lighter meal over no meal, and never skip lunch.' },
    kapha: { en: 'Of the three doshas, you gain most from lightening: an early, light dinner, no snacking, and waiting for real hunger. Keep it gentle all the same.' },
    dual: {
      VP: { en: 'Neither of your doshas does well on fasting: keep your meals regular, and make them lighter instead of skipping them.' },
      PK: { en: 'An early, light dinner suits your Kapha side; a regular lunch keeps your Pitta side calm.' },
      VK: { en: 'Lighten with warm, simple food rather than by skipping meals: your Vata side needs regular meals.' },
    },
    tridoshic: { en: 'An occasional light day suits most balanced constitutions. Let real hunger, not a clock or a challenge, decide when you eat.' },
    unassessed: { en: 'Start with the gentlest step, an early, light dinner, and notice how you feel the next morning.' },
  },
  tryToday: {
    text: { en: 'Eat one meal today by Charaka’s rules: warm, at a table, with no screen, and at an unhurried pace. Notice how full you feel at the end, and again an hour later.' },
    minutes: 10,
    habit: { id: 'mindful-meal', label: { en: 'Eat one meal without a screen' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Fasting' },
        tradition: {
          text: { en: 'Fasting is one of ten lightening therapies, for those with excess Kapha, Pitta, blood or wastes, and never to the point of harming strength.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 22 }],
        },
        research: {
          text: { en: 'Intermittent fasting shows modest benefits for weight, blood sugar and blood pressure in short trials, with stronger results in animals. Long-term evidence in people is still thin.' },
          evidence: 'moderate',
          refs: ['de-cabo-2019', 'sutton-2018'],
        },
      },
      {
        topic: { en: 'Eating with attention' },
        tradition: {
          text: { en: 'Eat with attention, neither too fast nor too slowly, without talking or laughing.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'vimana', chapter: 1 }],
        },
        research: {
          text: { en: 'Distracted eating raises later intake, and eating fast is linked to a higher weight. Trials of mindful eating are still small.' },
          evidence: 'limited',
          refs: ['robinson-2013', 'ohkuma-2015'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Fasting is one of ten lightening therapies in Charaka (Charaka Samhita, Sutrasthana ch. 22), and it must never harm strength.' },
    { en: 'Lightening suits excess Kapha and strong, heavy bodies; modern teachers advise Vata and Pitta types to lighten meals rather than skip them.' },
    { en: 'Many people should not fast: in pregnancy or while breastfeeding, with diabetes treated by medicines, when underweight, under 18, or with a history of an eating disorder.' },
    { en: 'Charaka’s rules of eating: warm, a little oily, the right amount, after digestion, in calm, unhurried and with attention (Vimanasthana ch. 1).' },
    { en: 'Research agrees in part: distraction and fast eating go with eating more, and early time-restricted eating shows promise.' },
  ],
  quiz: [
    {
      id: '10.5-q1', kind: 'single', examEligible: true,
      prompt: { en: 'According to Charaka, whom does lightening therapy, fasting included, suit best?' },
      options: [
        { text: { en: 'Large, strong people with excess Kapha' }, correct: true, why: { en: 'Right: lightening suits excess Kapha, Pitta, blood or wastes, in people who are large and strong.' } },
        { text: { en: 'Thin, tired people with high Vata' }, correct: false, why: { en: 'No: Vata is already light, and lightening would weaken them further.' } },
        { text: { en: 'Everyone, once a week' }, correct: false, why: { en: 'No: Charaka chooses lightening for particular people and conditions.' } },
        { text: { en: 'Anyone recovering from a long illness' }, correct: false, why: { en: 'No: lightening must never harm strength, and recovery calls for building up.' } },
      ],
    },
    {
      id: '10.5-q2', kind: 'multi', examEligible: true,
      prompt: { en: 'Who should not fast? Choose all that apply.' },
      options: [
        { text: { en: 'Someone who is pregnant or breastfeeding' }, correct: true, why: { en: 'Yes: mother and baby both need steady nourishment.' } },
        { text: { en: 'Someone taking medicine for diabetes' }, correct: true, why: { en: 'Yes: fasting on these medicines can make blood sugar fall dangerously low.' } },
        { text: { en: 'A teenager under 18' }, correct: true, why: { en: 'Yes: a growing body needs regular meals.' } },
        { text: { en: 'Someone with a history of an eating disorder' }, correct: true, why: { en: 'Yes: fasting can trigger old patterns.' } },
        { text: { en: 'A healthy Kapha adult trying an early, light dinner' }, correct: false, why: { en: 'No: that is the gentlest form of lightening, and it suits Kapha well.' } },
      ],
    },
    {
      id: '10.5-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these is one of Charaka’s rules of eating?' },
      options: [
        { text: { en: 'Eat with attention, without talking or laughing' }, correct: true, why: { en: 'Right: attention, and no chatter while chewing, are among his rules.' } },
        { text: { en: 'Drink a big glass of water just before the meal' }, correct: false, why: { en: 'No: Ashtanga Hridayam says water before a meal dampens digestion (Lesson 10.2).' } },
        { text: { en: 'Eat quickly, while the food is hot' }, correct: false, why: { en: 'No: Charaka asks you to eat neither too fast nor too slowly.' } },
        { text: { en: 'Eat cold food in summer' }, correct: false, why: { en: 'No: warm food is his first rule.' } },
      ],
    },
    {
      id: '10.5-q4', kind: 'true-false',
      prompt: { en: 'Eating while distracted, for example in front of a screen, tends to make people eat more later on.' },
      answer: true,
      whyTrue: { en: 'Right. A review of studies found that distraction raises later intake, and attentive eating lowers it.' },
      whyFalse: { en: 'It is true: a review of studies found that distraction raises how much people eat later.' },
    },
    {
      id: '10.5-q5', kind: 'single',
      prompt: { en: 'Kavya feels awful on the black-coffee fast. What fits both Ayurveda and the research?' },
      options: [
        { text: { en: 'A lighter breakfast instead of none, and an unhurried lunch away from her desk' }, correct: true, why: { en: 'Right: lighten rather than skip, and keep the rules of eating.' } },
        { text: { en: 'Fast for longer until her body adapts' }, correct: false, why: { en: 'No: lightening must never harm strength, and her body is already protesting.' } },
        { text: { en: 'Eat lunch faster so she can get back to work' }, correct: false, why: { en: 'No: rushed, distracted eating is just what the rules warn against.' } },
        { text: { en: 'Drink more coffee to get through the morning' }, correct: false, why: { en: 'No: more coffee on an empty stomach makes a sharp, Pitta-type morning sharper still.' } },
      ],
    },
  ],
  introduces: ['langhana', 'upavasa'],
  safety: ['fasting-safety', 'food-worry'],
};
