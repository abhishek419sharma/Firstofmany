import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '9.4',
  module: 'm9',
  title: { en: 'Dual Types, Seasons and Real Life' },
  minutes: 12,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Choose foods as a dual type, using the season and the dosha that is raised right now' },
    { en: 'Explain satmya, what suits you by habit, and why sudden changes can backfire' },
    { en: 'Cook one pot for a mixed family, eat out, and get enough protein on a budget in any diet style' },
  ],
  hook: {
    setting: 'india',
    art: 'family-pot',
    text: { en: 'In the Iyer household in Chennai, Meena used to cook three dinners. Her mother-in-law, thin and always cold, wanted soft, warm, oily food. Her husband, quick to anger and quick to sweat, wanted nothing spicy. Their sixteen-year-old son, sturdy and sleepy, would happily eat sweets three times a day. One evening, too tired for three pans, she made a single pot of khichdi and set out bowls of ghee, lime, grated coconut, coriander, black pepper and ginger. Everyone built their own plate, and for the first time in months nobody complained.' },
  },
  core: [
    { type: 'heading', text: { en: 'When two doshas share you' } },
    {
      type: 'p',
      text: { en: 'Most people are dual types, and the two doshas often want different things. The simple rule: **favour what calms one of your doshas and raises neither; go easy on what raises one and calms neither.** Everything else depends on two questions. Which dosha is raised right now? And which one is the season stirring?' },
    },
    {
      type: 'p',
      text: { en: 'In summer a Vata-Pitta type leans toward the Pitta plate; in a dry, windy autumn, toward the Vata plate. If your Vikriti from Module 4 shows one dosha clearly raised, that one leads until it settles. The Food Explorer, the resolver below and My Plate all work this way.' },
    },
    {
      type: 'diagram',
      id: 'dual-venn',
      alt: { en: 'Three overlapping circles for Vata, Pitta and Kapha. Each overlap names the common ground for that dual type, and the centre names foods that suit all three.' },
      longDesc: { en: 'Where Vata and Pitta overlap: sweet, nourishing foods such as wheat, sweet potato, milk, ghee, dates and coconut. Where Pitta and Kapha overlap: bitter and astringent foods such as barley, ragi, jowar, cabbage, broccoli and apple. Where Vata and Kapha overlap: warm, spiced foods such as ginger, garlic, black pepper, drumstick, mustard oil and lime. In the centre, foods that suit all three: mung dal, rice, amla, cumin, coriander, fennel and turmeric.' },
      caption: { en: 'The common ground for each dual type, and the foods at the centre that suit everyone.' },
    },
    { type: 'heading', text: { en: 'What your body is used to' } },
    {
      type: 'p',
      text: { en: 'Charaka adds a factor that no chart can show: [[satmya|satmya]], what suits you by habit and nature. Among the things that decide how a meal affects you, he counts the eater, and what that eater is accustomed to. A food you have eaten all your life is often handled better than a “better” food you have never eaten.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 1 }],
    },
    { type: 'term', term: 'satmya' },
    {
      type: 'p',
      text: { en: 'So a lifelong rice eater who reads that millets suit Kapha does not swap overnight. Add a millet meal or two a week and let the body get used to it. The next lesson gives Charaka’s method for changing habits gently.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'One pot, many plates' } },
    {
      type: 'p',
      text: { en: 'A family rarely shares one constitution. The answer is the Iyer kitchen’s: **cook one gentle base, and let each person finish their own plate.** Khichdi, plain dal and rice, or a vegetable soup suit almost everyone; the toppings do the tailoring.' },
    },
    {
      type: 'table',
      caption: { en: 'One pot of khichdi, three plates' },
      columns: [{ en: 'For' }, { en: 'Add' }, { en: 'Why' }],
      rows: [
        [{ en: 'Vata' }, { en: 'A generous spoon of ghee, a squeeze of lime, a pinch of rock salt' }, { en: 'Oil and sour for dryness, salt to ground' }],
        [{ en: 'Pitta' }, { en: 'Ghee, fresh coriander, grated coconut' }, { en: 'Cooling and sweet' }],
        [{ en: 'Kapha' }, { en: 'Black pepper, fresh ginger, mint chutney' }, { en: 'Light, pungent and warming' }],
      ],
    },
    { type: 'heading', text: { en: 'Eating out' } },
    {
      type: 'list',
      items: [
        { en: '**Order the simplest thing on the menu:** dal and rice, a grilled dish, a soup, idli or dosa.' },
        { en: '**Ask for changes:** less chilli or oil for Pitta, no cream for Kapha, something warm for Vata.' },
        { en: '**Share dessert,** and go easy on the bread basket and fried starters.' },
        { en: '**Let the next meal balance this one,** instead of worrying about a single dinner.' },
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Enough protein, whatever you eat' } },
    {
      type: 'p',
      text: { en: 'Every diet style can meet its protein needs. Vegetarians have pulses, dairy, nuts and seeds; vegans and Jains have pulses, soy, nuts and seeds; others add eggs, fish or meat. A review of the research found that adults on vegetarian and vegan diets get enough protein from legumes, nuts and seeds, and that worry about missing amino acids has been overstated.[^mariotti-2019] Have a pulse, dairy or other protein food at most meals.' },
    },
    { type: 'heading', text: { en: 'On a budget' } },
    {
      type: 'list',
      items: [
        { en: 'Dal and rice, khichdi and millet rotis are among the cheapest balanced meals there are.' },
        { en: 'Buy local vegetables in season: they are cheaper, and they suit the season too.' },
        { en: 'Buttermilk, home-roasted spice mixes and a jar of ghee go a long way.' },
        { en: 'No imported “superfood” is needed for any dosha.' },
      ],
    },
    { type: 'heading', text: { en: 'No food is banned' } },
    {
      type: 'p',
      text: { en: '“Go easy on” is about how much and how often, not never. A birthday sweet for a Kapha type or a spicy street snack for a Pitta type is part of a good life. What matters is what you eat most days, and a meal that leans one way is easily balanced by the next.' },
    },
  ],
  interactives: [
    { id: 'dual-type-resolver', prompt: { en: 'Set your two doshas and a season and watch the foods re-sort. Then try Family pot: add the people at your table and get a base dish with a topping for each.' } },
  ],
  forYou: {
    vata: { en: 'As a single type, you can follow the Vata plate most of the year. In hot weather, borrow a little from the Pitta plate.' },
    pitta: { en: 'As a single type, you can follow the Pitta plate most of the year. In cold, damp weather, add a little more warmth and spice.' },
    kapha: { en: 'As a single type, you can follow the Kapha plate most of the year. In very dry, windy weather, allow a little more oil and warmth.' },
    dual: {
      VP: { en: 'Your common ground is sweet, nourishing, cooked food. Lean Pitta in summer and early autumn, Vata in late autumn and early winter.' },
      PK: { en: 'Your common ground is bitter and astringent food: greens, pulses, barley, pomegranate. Lean Pitta in summer, Kapha in late winter and spring.' },
      VK: { en: 'Your common ground is warm, cooked, spiced food. Lean Vata when it is dry and windy, Kapha when it is damp and heavy.' },
    },
    tridoshic: { en: 'Let the season choose: Kapha’s plate in spring, Pitta’s in summer and early autumn, Vata’s in late autumn and early winter.' },
    unassessed: { en: 'Once you know your type from the assessment in Module 4, the resolver and My Plate will sort the foods for you.' },
  },
  tryToday: {
    text: { en: 'Cook one simple base tonight, such as dal and rice or khichdi, and put out two or three toppings: ghee, lime, coriander, black pepper. Let everyone, including you, finish their own plate.' },
    minutes: 5,
    habit: { id: 'family-pot', label: { en: 'Cook one base dish with toppings for each person' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Can a vegetarian or vegan diet give enough protein?' },
        tradition: {
          text: { en: 'Pulses, dairy, nuts and seeds have long been the protein of Indian vegetarian kitchens.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'A review found that legumes, nuts and seeds give adults on vegetarian and vegan diets enough protein, and that the old worry about combining proteins at every meal is overstated.[^mariotti-2019] Plant-only diets still need a reliable source of vitamin B12.' },
          evidence: 'moderate',
          refs: ['mariotti-2019'],
        },
      },
      {
        topic: { en: 'Do dual-type and family-pot rules work?' },
        tradition: {
          text: { en: 'Favour the common ground of your two doshas, follow the season, and tailor a shared base with toppings.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'These are practical teaching rules from modern Ayurvedic authors. They have not been studied.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'As a dual type, favour what calms one dosha and raises neither; let the season and the dosha raised now settle the rest.' },
    { en: 'Satmya, what suits you by habit, matters: change long-held food habits gradually (Charaka Samhita, Vimanasthana ch. 1).' },
    { en: 'For a mixed family, cook one gentle base and let toppings tailor each plate.' },
    { en: 'Every diet style can get enough protein from pulses, dairy, nuts, seeds, soy, eggs or fish.' },
    { en: 'No food is banned: go easy on means how much and how often, not never.' },
  ],
  quiz: [
    {
      id: '9.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'A Vata-Pitta type wonders whether to favour a food. Which rule applies?' },
      options: [
        { text: { en: 'Favour it if it calms one of the two doshas and raises neither' }, correct: true, why: { en: 'Right. A food that calms one and raises neither is safe common ground.' } },
        { text: { en: 'Favour it if it calms either dosha, whatever it does to the other' }, correct: false, why: { en: 'A food that calms Vata but heats Pitta could unsettle the other dosha.' } },
        { text: { en: 'Favour only foods that calm all three doshas' }, correct: false, why: { en: 'That is too strict: it would leave out many foods that suit both your doshas.' } },
        { text: { en: 'Ignore the doshas and eat anything' }, correct: false, why: { en: 'The lists are guides, but the common-ground rule is easy to follow.' } },
      ],
    },
    {
      id: '9.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'What does satmya mean?' },
      options: [
        { text: { en: 'What suits you by habit and nature' }, correct: true, why: { en: 'Right. Foods you are used to are often handled better than unfamiliar ones.' } },
        { text: { en: 'A fasting day' }, correct: false, why: { en: 'No. Satmya is about habituation, not fasting.' } },
        { text: { en: 'A food that is banned' }, correct: false, why: { en: 'No food is banned; satmya is about what agrees with you.' } },
        { text: { en: 'The six tastes in one meal' }, correct: false, why: { en: 'That is the six-taste plate from Module 8.' } },
      ],
    },
    {
      id: '9.4-q3', kind: 'match',
      prompt: { en: 'Match each dual type to its common ground.' },
      pairs: [
        { left: { en: 'Vata-Pitta' }, right: { en: 'Sweet, nourishing, cooked food' }, why: { en: 'Sweet calms both Vata and Pitta.' } },
        { left: { en: 'Pitta-Kapha' }, right: { en: 'Bitter and astringent food' }, why: { en: 'Bitter and astringent calm both Pitta and Kapha.' } },
        { left: { en: 'Vata-Kapha' }, right: { en: 'Warm, cooked, spiced food' }, why: { en: 'Both are cold, so warmth helps both.' } },
      ],
    },
    {
      id: '9.4-q4', kind: 'true-false',
      prompt: { en: 'Cooking one base dish and offering different toppings is a practical way to feed a family with mixed doshas.' },
      answer: true,
      whyTrue: { en: 'Right. A gentle base like khichdi suits most people; toppings like ghee, coconut or black pepper tailor each plate.' },
      whyFalse: { en: 'It is true: one gentle base with toppings for each person is the family-pot method.' },
    },
    {
      id: '9.4-q5', kind: 'multi',
      prompt: { en: 'Which are good protein sources for a vegan? Choose all that apply.' },
      options: [
        { text: { en: 'Lentils and other pulses' }, correct: true, why: { en: 'Yes: the backbone of plant protein.' } },
        { text: { en: 'Tofu and other soy foods' }, correct: true, why: { en: 'Yes: soy is a complete plant protein.' } },
        { text: { en: 'Nuts and seeds' }, correct: true, why: { en: 'Yes, in modest amounts.' } },
        { text: { en: 'Paneer' }, correct: false, why: { en: 'No. Paneer is dairy, so it is not vegan.' } },
        { text: { en: 'Eggs' }, correct: false, why: { en: 'No. Eggs are not vegan.' } },
      ],
    },
  ],
  introduces: ['satmya'],
  safety: ['plant-diets', 'food-worry'],
};
