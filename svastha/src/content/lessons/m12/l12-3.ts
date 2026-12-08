import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '12.3',
  module: 'm12',
  title: { en: 'Seasonal Food and Routine' },
  minutes: 12,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Describe the classical food and routine for each of the six seasons' },
    { en: 'Explain the rule behind them: meet each season with its opposite, and eat to the strength of your digestion' },
    { en: 'Tell a classical seasonal rule from a festival custom' },
  ],
  hook: {
    setting: 'india',
    art: 'monsoon-pakoras',
    text: { en: 'The first monsoon downpour has just reached Mumbai, and Imran’s office smells of frying: someone has ordered pakoras and cutting chai for everyone. His phone buzzes with his mother’s message, the same one every July: boil the drinking water, no salads from street stalls, ginger in everything, and no sleeping in the afternoon. Imran rolls his eyes and reaches for another pakora. Are her rules anything more than habit?' },
  },
  core: [
    { type: 'heading', text: { en: 'One rule, six seasons' } },
    {
      type: 'p',
      text: { en: 'The seasonal chapters of the Ashtanga Hridayam and the Charaka Samhita give a regimen, [[ritucharya|ritucaryā]], for each of the six seasons. The details differ, but one rule runs through them all, the rule of Lesson 2.3: meet each season with its opposite qualities. A second rule comes from Lesson 12.1: eat to the strength of your digestion, which is greatest in winter and weakest in the rains.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }, { text: 'charaka', sthana: 'sutra', chapter: 6 }],
    },
    {
      type: 'diagram',
      id: 'season-grid',
      alt: { en: 'Six tiles, one for each season, each showing what to favour, what to do and what to ease off.' },
      longDesc: { en: 'Six tiles in two columns follow the year from late winter to early winter. **Late winter** ({sa|śiśira}): favour rich, warm, oily food with sweet, sour and salty tastes; do oil massage and exercise and keep warm; ease off cold, dry, light food. **Spring** ({sa|vasanta}): favour light, warm food such as barley, and honey; do exercise and a dry powder rub; ease off heavy, oily, sweet food and daytime naps. **Summer** ({sa|grīṣma}): favour sweet, cool, liquid food; rest in the heat of the day and keep to the shade; ease off salty, sour and hot food and hard exercise. **The rains** ({sa|varṣā}): favour boiled water and warm, light, freshly cooked food; keep meals regular; ease off heavy food, daytime naps and hard exercise. **Autumn** ({sa|śarad}): favour sweet, bitter and astringent food and water warmed by the sun and cooled by the moon; enjoy the evening moonlight; ease off the midday sun, daytime naps and oily food. **Early winter** ({sa|hemanta}): favour rich, warm, oily food; do oil massage, exercise and wear warm clothes; ease off skipping meals and cold food.' },
      caption: { en: 'The six regimens at a glance: each meets the season with its opposite.' },
    },
    { type: 'heading', text: { en: 'Winter: feed the fire' } },
    {
      type: 'p',
      text: { en: 'In early winter ({sa|hemanta}) the cold holds the body’s heat inside and the digestive fire burns at its strongest. The Ashtanga Hridayam warns that a strong fire left without enough fuel turns on the body’s own tissues, so winter is the season for nourishing, oily food with the sweet, sour and salty tastes, together with oil massage, exercise, warm water, sunshine and warm clothes. Late winter ({sa|śiśira}) is colder and drier still, so the same regimen holds, followed more closely.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
    },
    {
      type: 'p',
      text: { en: 'Nourishing is not the same as overeating. The amount is still set by your appetite (Lesson 10.1), and a winter of rich food without exercise is just what builds the Kapha that flares in spring (Lesson 12.2).' },
    },
    { type: 'heading', text: { en: 'Spring: lighten up' } },
    {
      type: 'p',
      text: { en: 'As the spring sun melts winter’s Kapha, digestion dulls. The regimen turns light, warm and dry: barley and wheat, mung, honey, and the bitter, pungent and astringent tastes; plenty of exercise; a brisk dry powder rub, [[udvartana|udvartana]]; and no sleeping by day. Heavy, oily, sweet and cold food is kept for later in the year.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
    },
    { type: 'term', term: 'udvartana' },
    {
      type: 'callout', tone: 'note', title: { en: 'Honey, never heated' }, tags: ['classical'],
      text: { en: 'Honey is spring’s classic sweetener because it is said to scrape away Kapha. Stir it into a drink once it has cooled to warm: Lesson 10.4 explains why the classics count heated honey as an incompatible food.' },
    },
    { type: 'heading', text: { en: 'Summer: cool and rest' } },
    {
      type: 'p',
      text: { en: 'In the hot, dry summer ({sa|grīṣma}) the sun draws strength and moisture out of everything, the body included. The regimen favours sweet, cool, liquid food that is light to digest, plenty to drink, and less of the salty, sour and pungent tastes. Hard exercise and the strong sun are best avoided. Summer is also the one season when the Charaka Samhita allows a nap by day for everyone, because the nights are short.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }, { text: 'charaka', sthana: 'sutra', chapter: 21 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The rains: boiled water, light food' } },
    {
      type: 'p',
      text: { en: 'In the rains ({sa|varṣā}) digestion is at its weakest and Vata flares (Lesson 12.2). The texts advise water that has been boiled and cooled; warm, light, freshly cooked food such as soups and old grains; and, on the wettest days, a little sour, salty and oily food to keep Vata settled. Daytime sleep, hard exertion and unboiled river water are to be avoided.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }, { text: 'charaka', sthana: 'sutra', chapter: 6 }],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Old advice, current advice' }, tags: ['modern'],
      text: { en: 'Boiling is still a standard way to make doubtful water safe: a rolling boil is enough to kill the bacteria, viruses and parasites behind waterborne disease. Let it cool without adding ice, and keep it covered.[^who-boil-2015] When floods and heavy rain put water supplies at risk, the classical rule and public health advice agree.' },
    },
    {
      type: 'p',
      text: { en: 'So Imran’s mother is closer to the classics than he thinks. Boiled water, warm cooked food instead of raw salads, and no afternoon nap are all in the seasonal chapters; ginger, which teachers add to kindle a weak digestion, fits their spirit. The pakoras are the odd ones out: deep-fried food is heavy, the opposite of what a monsoon digestion needs. A few, hot and fresh, are one thing; a plateful every rainy evening is another.' },
    },
    { type: 'heading', text: { en: 'Autumn: cool the heat' } },
    {
      type: 'p',
      text: { en: 'When the hot autumn sun ({sa|śarad}) breaks through after the rains, Pitta flares. The regimen turns cooling: sweet, bitter and astringent food that is light to digest; little time in the midday sun; and no sleeping by day. The water to drink is [[hamsodaka|haṃsodaka]], warmed by the sun by day and cooled by the moon by night, and the early evenings are for enjoying the moonlight. The texts also time a purging treatment to this season; Module 18 explains why such treatments belong with a qualified practitioner.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 6 }, { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
    },
    { type: 'term', term: 'hamsodaka' },
    { type: 'heading', text: { en: 'Festival foods that fit the season' } },
    {
      type: 'table',
      caption: { en: 'Three festival foods and the season they fall in' },
      columns: [{ en: 'Festival' }, { en: 'Season' }, { en: 'Food' }, { en: 'How it fits' }],
      rows: [
        [{ en: '**Makar Sankranti**, mid-January' }, { en: 'late winter' }, { en: 'sweets of sesame and jaggery' }, { en: 'warm, oily and sweet, for the cold, dry months' }],
        [{ en: '**Ugadi**, the spring new year in the Deccan' }, { en: 'spring' }, { en: 'Ugadi pachadi, with all six tastes, from bitter neem flowers to sweet jaggery' }, { en: 'a taste of every part of the year ahead, bitter included' }],
        [{ en: '**Sharad Purnima**, the autumn full moon' }, { en: 'autumn' }, { en: 'kheer left out in the moonlight and eaten the next morning' }, { en: 'sweet, cool food at the height of Pitta’s season' }],
      ],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Customs, not classical rules' },
      text: { en: 'These festival foods are customs, kept differently from region to region, not regimens from the classical texts. They often fit the seasonal logic well, and the moonlit kheer of Sharad Purnima echoes the moonlit water of autumn, but no study has shown that moonlight changes food.' },
    },
    {
      type: 'p',
      text: { en: 'Outside India, follow the weather rather than the calendar, as Lesson 12.1 suggested: the rains’ advice in a cold, wet spell, summer’s in a heatwave, and winter’s whenever the cold sets in.' },
    },
  ],
  interactives: [
    { id: 'seasonal-menus', prompt: { en: 'Browse dishes for each season. The menus open on the season where you live today; filter them by your diet and your dosha, and pick one dish to try this week.' } },
  ],
  forYou: {
    vata: { en: 'The rains and the cold months are your seasons to follow closely: warm, cooked, slightly oily meals at regular times. In summer, take your cool drinks cool rather than iced, and in spring keep the light food warm.' },
    pitta: { en: 'Summer and autumn are your seasons to follow closely: sweet, cool, liquid food in the heat, bitter greens in autumn, and shade at midday. In winter, enjoy the rich food but go easy on sour and salty extras.' },
    kapha: { en: 'Spring is your season to follow closely: light food, exercise and no daytime naps. Late winter’s rich food is where to hold back most, and in summer keep any nap short.' },
    dual: {
      VP: { en: 'Follow the rains closely for Vata and autumn for Pitta: warm, light meals in the rains, then cooler, sweeter, bitter food as the autumn sun arrives.' },
      PK: { en: 'Follow spring closely for Kapha and summer and autumn for Pitta: light food and exercise in spring, cool food and shade in the heat.' },
      VK: { en: 'Warm, light, cooked food suits both your doshas in most seasons. Keep winter’s rich food modest, and in spring and the rains keep moving and skip the daytime nap.' },
    },
    tridoshic: { en: 'Follow each season’s regimen as it comes, and notice which season leaves you least well: that one deserves the closest attention.' },
    unassessed: { en: 'Start with the season you are in. The Seasonal Menus open on it, and the assessment in Module 4 will tell you which seasons to watch most.' },
  },
  tryToday: {
    text: { en: 'Make one seasonal swap today. Find your season in the Seasonal Menus, choose one dish or one habit from its regimen, and put it in place of something that belongs to another season.' },
    minutes: 5,
    habit: { id: 'season-swap', label: { en: 'Make one seasonal swap' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Boiled water in the rains' },
        tradition: {
          text: { en: 'In the rains, drink water that has been boiled and cooled, and avoid unboiled river water.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }, { text: 'charaka', sthana: 'sutra', chapter: 6 }],
        },
        research: {
          text: { en: 'A rolling boil is enough to kill the bacteria, viruses and parasites that cause waterborne disease. This is the basis of the World Health Organization’s advice to boil drinking water that may be unsafe.' },
          evidence: 'strong',
          refs: ['who-boil-2015'],
        },
      },
      {
        topic: { en: 'Eating by the season' },
        tradition: {
          text: { en: 'Following each season’s regimen keeps strength and digestion steady through the year and stops the doshas from flaring.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
        },
        research: {
          text: { en: 'No trial has tested the six classical regimens as a whole. Some parts, such as boiled water and freshly cooked food in the monsoon, match ordinary food-safety advice; the rest is untested.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'One rule runs through the year: meet each season with its opposite, and eat to the strength of your digestion.' },
    { en: 'Winter: nourishing, oily food and oil massage. Spring: light food, exercise, a dry rub and no daytime naps. Summer: sweet, cool, liquid food and rest.' },
    { en: 'The rains: boiled water and warm, light food. Autumn: sweet, bitter and astringent food, moonlit water and little midday sun.' },
    { en: 'Festival foods often fit the season, but they are customs, not classical rules.' },
  ],
  quiz: [
    {
      id: '12.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Why does the classical early-winter regimen favour rich, nourishing food?' },
      options: [
        { text: { en: 'Digestion is at its strongest, and a strong fire without enough fuel is said to turn on the body’s own tissues' }, correct: true, why: { en: 'Right. Winter is the season of greatest strength, and the food is matched to it.' } },
        { text: { en: 'Kapha is low in winter and needs building up' }, correct: false, why: { en: 'Kapha builds up in late winter on its own; the rich food is matched to strong digestion, not meant to raise Kapha.' } },
        { text: { en: 'Pitta flares in early winter' }, correct: false, why: { en: 'Early winter is when Pitta settles; it flares in autumn.' } },
        { text: { en: 'Rich food is the season’s taste' }, correct: false, why: { en: 'Early winter’s taste is sweet, but the reason for nourishing food is the strength of digestion.' } },
      ],
    },
    {
      id: '12.3-q2', kind: 'multi',
      prompt: { en: 'Which of these belong to the classical spring regimen? Choose all that apply.' },
      options: [
        { text: { en: 'Light food such as barley' }, correct: true, why: { en: 'Yes: light, warm, dry food answers the melting Kapha.' } },
        { text: { en: 'Plenty of exercise' }, correct: true, why: { en: 'Yes: exercise is central to the spring regimen.' } },
        { text: { en: 'A brisk dry powder rub' }, correct: true, why: { en: 'Yes: the dry rub is spring’s massage, drying and stimulating.' } },
        { text: { en: 'A long nap after lunch' }, correct: false, why: { en: 'Daytime sleep is avoided in spring because it adds to Kapha.' } },
        { text: { en: 'Heavy, sweet, oily food' }, correct: false, why: { en: 'That belongs to winter; in spring it would feed the Kapha that is flaring.' } },
      ],
    },
    {
      id: '12.3-q3', kind: 'match',
      prompt: { en: 'Match each season to its advice.' },
      pairs: [
        { left: { en: 'Summer' }, right: { en: 'Sweet, cool, liquid food, and rest in the heat of the day' }, why: { en: 'The sun draws moisture and strength out of the body, so the food is cooling and moistening.' } },
        { left: { en: 'The rains' }, right: { en: 'Boiled water and warm, light, freshly cooked food' }, why: { en: 'Digestion is at its weakest and Vata flares.' } },
        { left: { en: 'Autumn' }, right: { en: 'Sweet, bitter and astringent food, and water cooled by the moon' }, why: { en: 'Pitta flares in the autumn heat, so the regimen cools.' } },
        { left: { en: 'Early winter' }, right: { en: 'Nourishing, oily food, oil massage and warm clothes' }, why: { en: 'Digestion is strongest, and the cold calls for warmth and oil.' } },
      ],
    },
    {
      id: '12.3-q4', kind: 'true-false',
      prompt: { en: 'Leaving kheer out in the moonlight on Sharad Purnima is a regimen from the Charaka Samhita.' },
      answer: false,
      whyTrue: { en: 'It is false. The kheer is a festival custom. What Charaka gives for autumn is moonlit water: water warmed by the sun by day and cooled by the moon at night.' },
      whyFalse: { en: 'Right. The kheer is a festival custom; the classical autumn practice is moonlit water, warmed by the sun and cooled by the moon.' },
    },
    {
      id: '12.3-q5', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these does not follow the classical advice for the rains?' },
      options: [
        { text: { en: 'A plate of deep-fried pakoras every rainy evening' }, correct: true, why: { en: 'Right. Deep-fried food is heavy, the opposite of what a weak monsoon digestion needs.' } },
        { text: { en: 'Boiling the drinking water' }, correct: false, why: { en: 'Boiled and cooled water is the classical advice for the rains, and modern advice too.' } },
        { text: { en: 'Warm, freshly cooked meals' }, correct: false, why: { en: 'Warm, light, freshly cooked food is exactly what the rains call for.' } },
        { text: { en: 'No afternoon nap' }, correct: false, why: { en: 'Daytime sleep is to be avoided in the rains.' } },
      ],
    },
  ],
  introduces: ['udvartana', 'hamsodaka'],
  safety: ['seasonal-cleansing'],
};
