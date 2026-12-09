import type { Lesson } from '../../schema';

/** Charaka, Sutrasthana ch. 5: the right quantity of food, and the daily regimen. */
const CH_SU_5 = { text: 'charaka', sthana: 'sutra', chapter: 5 } as const;

export const lesson: Lesson = {
  id: '19.2',
  module: 'm19',
  title: { en: 'Generate Your Plan' },
  minutes: 12,
  tags: ['modern'],
  objectives: [
    { en: 'Build a personal plan from your profile and the choices you made in the course' },
    { en: 'Explain how the plan chooses your meals, routine, practices and seasonal changes' },
    { en: 'Adapt the plan so that you will actually follow it' },
  ],
  hook: {
    setting: 'india',
    art: 'fridge-door',
    text: { en: 'Arjun, a software engineer in Pune, has tried three wellness apps and two diet plans this year. Each lasted about a fortnight. “They were all someone else’s plan,” he says: a breakfast he never has time for, a dinner his family would not eat, a workout at an hour when he is still on calls. This time he wants a plan built from his own type, his own kitchen and his own hours, short enough to fit on the fridge door.' },
  },
  core: [
    { type: 'heading', text: { en: 'A plan made from your choices' } },
    {
      type: 'p',
      text: { en: 'The plan generator gathers what you have already decided across the course: your constitution and current state (Module 4), your diet (Lesson 9.5), your wake and sleep times and the routine you built (Lesson 11.4), the season where you live (Module 12), the practices for your dosha (Module 16) and the habits you chose in each lesson’s Try it today. From these it makes five parts: a daily routine, seven days of meals, practices, changes for the season, and your habits.' },
    },
    {
      type: 'diagram',
      id: 'plan-parts',
      alt: { en: 'Five things you chose flow into your plan, and five parts flow out of it: a routine, seven days of meals, practices, seasonal changes and habits.' },
      longDesc: { en: 'On the left, what you chose in the course: your type and current state, your diet and kitchen, your wake and sleep times, where you live, and your habits. Arrows lead into a circle in the middle, your plan. On the right, what you get: a daily routine, seven days of meals, practices, seasonal changes and habits to track. Below, one line: print it, follow it, review it each season.' },
      caption: { en: 'Your choices in, a plan you can follow out.' },
    },
    { type: 'heading', text: { en: 'Which dosha does it balance?' } },
    {
      type: 'p',
      text: { en: 'The rule is the one from Lesson 4.4: live by your nature, correct your current state. If your current state shows one dosha clearly above your nature, the plan calms that dosha first; otherwise it follows your constitution. Dual types get a blend of the two, and if all three are even, the plan follows the dosha the season stirs. With no result at all, the plan gives general guidance and invites you to take the assessment.' },
    },
    { type: 'heading', text: { en: 'How the menu is chosen' } },
    {
      type: 'p',
      text: { en: 'Each meal is filled from the course’s dishes that suit your diet and kitchen: an Indian lunch has a grain or bread, a dal and a vegetable, and a global meal one main dish. Every dish in the course carries its effect on each dosha (Module 9), and the planner favours the dishes that calm the dosha you are balancing, weighed for the season. It also spreads the six tastes across each day (Lesson 8.5), never repeats a dish in a day, and avoids the same dish in the same place two days running. The same choices always give the same week; ask for a new menu and it reshuffles, keeping any swaps you made.' },
    },
    {
      type: 'p',
      text: { en: 'The routine comes from your own routine if you saved one in Lesson 11.4, and otherwise from a suggested one timed from your wake and sleep times. The practices are a breath, a set of postures and a meditation that suit your dosha (Module 16). The seasonal part shows what to favour and what to go easy on now, and when the next junction between seasons falls (Lesson 12.4).' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Make it yours' } },
    {
      type: 'list',
      items: [
        { en: '**Swap** any dish you do not want for another that suits you. Your swaps are kept, even when you ask for a new menu.' },
        { en: '**Choose your kitchen**: Indian or global dishes, or switch between them week by week.' },
        { en: '**Hide** any section you are not ready for. A short plan you follow beats a complete one you do not.' },
        { en: '**Write one intention** in your own words, such as: to sleep by ten and wake rested.' },
        { en: '**Print it** as your one-page summary with the full plan after it, and put it where you will see it each morning.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Charaka’s advice on the daily regimen begins with the amount of food: the right quantity is what your fire can digest in good time, so it depends on your digestion, not on a fixed portion. Treat the plan the same way. It is a starting point, not a prescription: if a dish leaves you heavy, swap it; if a practice does not suit you, change it.' },
      cite: [CH_SU_5],
    },
    {
      type: 'callout',
      tone: 'safety',
      title: { en: 'A plan for everyday balance' },
      text: { en: 'This plan is for everyday self-care, not for treating an illness. If you are pregnant, have a long-term illness or take medicines, show it to your doctor before you change your diet or start new practices, and see a qualified Ayurvedic doctor for anything more.' },
    },
    { type: 'heading', text: { en: 'Why a written plan helps' } },
    {
      type: 'p',
      text: { en: 'Deciding in advance exactly when and where you will act, an if-then plan, makes people more likely to follow through. Across 94 tests, such plans had a medium to large effect on reaching goals compared with good intentions alone.[^gollwitzer-2006] “If it is 12:30, I eat lunch at the table” is that kind of plan; “eat better” is not.' },
    },
  ],
  interactives: [
    { id: 'plan-generator', prompt: { en: 'Here is your plan, made from your profile. Choose your kitchen, swap any dish, hide what you are not ready for and add one intention. It is saved on this device, and the print button opens it ready to print or save as a PDF.' } },
  ],
  forYou: {
    vata: { en: 'Your plan leans warm, moist and regular: cooked breakfasts, soupy dinners and the same times each day. If it feels like a lot, keep the routine and the meals, and add the rest later.' },
    pitta: { en: 'Your plan leans cooling and calm: no skipped lunches, fewer chillies, and an evening that is not a second working day. Hide a section rather than trying to do it all perfectly.' },
    kapha: { en: 'Your plan leans light, warm and active: a small breakfast or none, a lighter dinner and movement every morning. Start it this week, not next month.' },
    unassessed: { en: 'Without a result, your plan gives general guidance that suits most people. Take the Quick Dosha Quiz and it will rebuild itself around you.' },
  },
  tryToday: {
    text: { en: 'Open your plan and look at tomorrow. Choose one meal from it and check that you have what it needs. Then print the plan, or take a photo of it, and put it where you will see it in the morning.' },
    minutes: 10,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Planning ahead' },
        tradition: {
          text: { en: 'A daily and seasonal regimen, followed day by day, keeps a healthy person well.' },
          tags: ['classical'],
          cite: [CH_SU_5],
        },
        research: {
          text: { en: 'Across 94 tests, if-then plans about when and where to act had a medium to large effect on reaching goals.' },
          evidence: 'moderate',
          refs: ['gollwitzer-2006'],
        },
      },
      {
        topic: { en: 'Meals chosen by dosha' },
        tradition: {
          text: { en: 'Choose food by its qualities to balance your dosha, with the season and your digestion in mind.' },
          tags: ['classical', 'modern'],
        },
        research: {
          text: { en: 'No trials have compared menus chosen by dosha with ordinary healthy eating. The dishes themselves are home-cooked and mostly plant-based.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Your plan is built from your own choices: type and state, diet, routine, season, practices and habits.' },
    { en: 'It balances your current state first if one dosha runs high, and otherwise your constitution.' },
    { en: 'The menu favours dishes that calm your dosha in this season, spreads the six tastes and avoids repeats.' },
    { en: 'Make it yours: swap dishes, hide sections, write one intention and put the printed plan where you will see it.' },
  ],
  quiz: [
    {
      id: '19.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Your constitution is Kapha, but your current state shows Vata well above your nature. What does the plan balance first?' },
      options: [
        { text: { en: 'Vata, the dosha running high now' }, correct: true, why: { en: 'Right: live by your nature, but correct your current state first.' } },
        { text: { en: 'Kapha, because it is your constitution' }, correct: false, why: { en: 'Your constitution guides the plan once the current imbalance has settled.' } },
        { text: { en: 'Pitta, to be fair to all three' }, correct: false, why: { en: 'The plan works on the dosha that is out of balance, not in turn.' } },
        { text: { en: 'Nothing until you see a doctor' }, correct: false, why: { en: 'Everyday self-care can start now; see a doctor if you are unwell.' } },
      ],
    },
    {
      id: '19.2-q2', kind: 'multi',
      prompt: { en: 'Which of these does the plan generator use to make your plan?' },
      options: [
        { text: { en: 'Your assessment result' }, correct: true, why: { en: 'Yes: it decides which dosha the plan balances.' } },
        { text: { en: 'Your diet' }, correct: true, why: { en: 'Yes: only dishes that suit it are chosen.' } },
        { text: { en: 'The season where you live' }, correct: true, why: { en: 'Yes: it weighs the food and adds seasonal changes.' } },
        { text: { en: 'Your blood test results' }, correct: false, why: { en: 'The course never asks for medical data; a plan for illness belongs with a doctor.' } },
      ],
    },
    {
      id: '19.2-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'An if-then plan, such as “if it is 12:30, I eat lunch at the table”, makes you more likely to follow through than a general intention.' },
      answer: true,
      whyTrue: { en: 'Right: across 94 tests, such plans had a medium to large effect compared with good intentions alone.' },
      whyFalse: { en: 'Research finds the opposite: across 94 tests, if-then plans had a medium to large effect compared with good intentions alone.' },
    },
    {
      id: '19.2-q4', kind: 'single',
      prompt: { en: 'You do not like a dish the plan chose for Tuesday’s lunch. What should you do?' },
      options: [
        { text: { en: 'Swap it for another that suits you; the swap is kept' }, correct: true, why: { en: 'Right: the plan is a starting point, and your swaps survive a new menu.' } },
        { text: { en: 'Eat it anyway: the plan must be followed exactly' }, correct: false, why: { en: 'A plan you follow beats a perfect one you give up.' } },
        { text: { en: 'Delete the whole plan and start again' }, correct: false, why: { en: 'One swap is enough.' } },
        { text: { en: 'Skip lunch that day' }, correct: false, why: { en: 'Lunch is the main meal of the day: swap the dish, not the meal.' } },
      ],
    },
    {
      id: '19.2-q5', kind: 'single',
      prompt: { en: 'Who should show the plan to their doctor before starting it?' },
      options: [
        { text: { en: 'Anyone who is pregnant, has a long-term illness or takes medicines' }, correct: true, why: { en: 'Right: the plan is for everyday self-care, not for treating illness.' } },
        { text: { en: 'No one: everything in it is natural' }, correct: false, why: { en: 'Natural is not the same as safe for everyone.' } },
        { text: { en: 'Only people over 70' }, correct: false, why: { en: 'Age alone is not the point; health and medicines are.' } },
        { text: { en: 'Only people with a Vata constitution' }, correct: false, why: { en: 'Your constitution does not decide this; your health does.' } },
      ],
    },
  ],
  introduces: [],
};
