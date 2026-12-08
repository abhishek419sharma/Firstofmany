import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '12.2',
  module: 'm12',
  title: { en: 'How Doshas Build, Flare and Settle' },
  minutes: 10,
  tags: ['classical'],
  objectives: [
    { en: 'Trace the yearly tide of each dosha: the season it builds in, the season it flares in and the season it settles in' },
    { en: 'Explain why a dosha builds in one season but flares only in the next' },
    { en: 'Work out your own season to watch, and the season to act in, from your constitution' },
  ],
  hook: {
    setting: 'global',
    art: 'spring-sniffles',
    text: { en: 'Every year, as the cherry trees flower in Osaka, Kenji, a sushi chef, spends two weeks with a heavy head, a blocked nose and no appetite. He blames the pollen, and he may well be right. His wife has noticed something else, though. It is always worst after a winter of rich hotpots, late suppers and hardly any walking, and the year he took up running in February, spring was easier.' },
  },
  core: [
    { type: 'heading', text: { en: 'Build, flare, settle' } },
    {
      type: 'p',
      text: { en: 'The Ashtanga Hridayam’s chapter on the doshas describes a yearly tide. Each dosha first builds up quietly in its own seat, the [[sanchaya|accumulation]] of Lesson 7.1, called {sa|caya} here. In the next season it flares ([[prakopa|prakopa]]): it overflows its seat and starts to cause trouble. In the season after that it settles ([[prashama|praśama]]) and returns to its usual level.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
    },
    { type: 'term', term: 'prashama' },
    {
      type: 'list',
      items: [
        { en: '**Vata** builds in summer ({sa|grīṣma}), flares in the rains ({sa|varṣā}) and settles in autumn ({sa|śarad}).' },
        { en: '**Pitta** builds in the rains, flares in autumn and settles in early winter ({sa|hemanta}).' },
        { en: '**Kapha** builds in late winter ({sa|śiśira}), flares in spring ({sa|vasanta}) and settles in summer.' },
      ],
    },
    {
      type: 'diagram',
      id: 'dosha-tide-curves',
      alt: { en: 'Three tide curves across the year, one for each dosha, each rising in one season, peaking in the next and falling back in the third.' },
      longDesc: { en: 'A chart runs across the year from mid-January to mid-January, divided into the six seasons. Three curves rise and fall above a baseline. Kapha rises through {sa|śiśira}, peaks in {sa|vasanta} and falls back in {sa|grīṣma}. Vata rises through {sa|grīṣma}, peaks in {sa|varṣā} and falls back in {sa|śarad}. Pitta rises through {sa|varṣā}, peaks in {sa|śarad} and falls back in {sa|hemanta}. Each curve is labelled “builds”, “flares” and “settles” at its three stages, so the peaks fall in spring, the rains and autumn, one after another.' },
      caption: { en: 'One dosha after another: each peak follows a season of quiet build-up.' },
    },
    { type: 'heading', text: { en: 'Why the lag?' } },
    {
      type: 'p',
      text: { en: 'A dosha builds while the weather holds it in check, and flares when the weather turns in its favour. The chapter gives the reasons season by season.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
    },
    {
      type: 'list',
      items: [
        { en: '**Vata.** Summer’s dry heat and light, dry food let Vata build, but the heat itself, the opposite of Vata’s cold, keeps it from flaring. When the rains bring cold, damp winds and digestion weakens, it breaks loose. Autumn’s warm, settled weather calms it again.' },
        { en: '**Pitta.** In the rains, water and food turn sour in digestion and Pitta builds, but the cool of the rains keeps it down. When the hot autumn sun breaks through the clouds, it flares. The cold of early winter settles it.' },
        { en: '**Kapha.** In late winter, cold weather and heavy, oily food build Kapha, and the cold holds it solid, like ghee in a cold jar. In spring the sun’s warmth melts it, it flows, and it dampens digestion. The heat and dryness of summer dry it up.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'The Ashtanga Hridayam describes spring in just these terms: Kapha gathered in late winter is liquefied by the strengthening sun, weakens the digestive fire and causes illness.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Act one season early' } },
    {
      type: 'p',
      text: { en: 'The tide explains the logic of seasonal care: the best time to deal with a dosha is while it is building, before it flares. The classical physicians timed their main cleansing treatments to the same tide, removing each dosha as its flare season began: Vata in the rains, Pitta in autumn and Kapha in spring. Those treatments are medical procedures, covered with care in Module 18; the everyday version is simply to change your food and routine a season ahead.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 13 }],
    },
    {
      type: 'table',
      caption: { en: 'Your season to watch, and the season to act in' },
      columns: [{ en: 'Dominant dosha' }, { en: 'Act in' }, { en: 'Watch out in' }, { en: 'Signs it is flaring' }],
      rows: [
        [{ en: '**Vata**' }, { en: 'summer' }, { en: 'the rains' }, { en: 'gas and bloating, dry skin, aching joints, poor sleep, worry' }],
        [{ en: '**Pitta**' }, { en: 'the rains' }, { en: 'autumn' }, { en: 'heartburn, rashes, acne, irritability, feeling hot' }],
        [{ en: '**Kapha**' }, { en: 'late winter' }, { en: 'spring' }, { en: 'congestion, a heavy head, sluggishness, poor appetite' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The signs in the last column are modern teachers’ shorthand for each dosha in excess (Lesson 7.2 has the fuller lists). Outside India, use the seasons as your climate has them: in a temperate country, Kapha’s flare comes with the wet spring and Vata’s with the cold, windy late autumn and early winter.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Not everything in spring is Kapha' },
      text: { en: 'Hay fever is an allergy to pollen, and its timing follows the local pollen season. Ayurveda’s reading of spring does not replace an allergy diagnosis or treatment, and a cough, fever or breathlessness that lasts needs a doctor.' },
    },
  ],
  interactives: [
    { id: 'dosha-tides', prompt: { en: 'Play the year and watch the three doshas build, flare and settle. Your constitution, if you have taken the assessment, picks out your own season to watch and the season to act in.' } },
  ],
  forYou: {
    vata: { en: 'Your flare season is the rains, so act in summer: keep up warm, moist, regular meals even in the heat, and go easy on dry snacks, cold drinks and late nights.' },
    pitta: { en: 'Your flare season is autumn, so act in the rains: go easy on sour, fermented and fried food, and when the autumn sun arrives, favour sweet, bitter, cooling food and stay out of the midday sun.' },
    kapha: { en: 'Your flare season is spring, so act in late winter: keep winter’s rich, sweet and oily food modest, keep moving, and do not nap by day.' },
    dual: {
      VP: { en: 'Your two flare seasons come back to back: the rains for Vata, then autumn for Pitta. Keep meals warm and regular in the rains, then cooler as the autumn sun arrives.' },
      PK: { en: 'Spring for Kapha and autumn for Pitta. Lighten your food in late winter, and cool it down through the rains and into autumn.' },
      VK: { en: 'The rains for Vata and spring for Kapha. Warm, light, cooked food suits both; in late winter, go easy on heavy sweets.' },
    },
    tridoshic: { en: 'Each flare season stirs one dosha, so you may feel all three across the year. Watch whichever season brings you symptoms, and act in the season before it.' },
    unassessed: { en: 'Notice which season troubles you most. If it is spring, think Kapha; the rains, Vata; autumn, Pitta. The assessment in Module 4 can confirm it.' },
  },
  tryToday: {
    text: { en: 'Think back over the past year. In which season did you feel worst: colds, aches, rashes, poor sleep or low energy? Write it down, then find that season on the Dosha Tides chart and see which dosha flares then.' },
    minutes: 4,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do the doshas follow a yearly tide?' },
        tradition: {
          text: { en: 'Each dosha builds in one season, flares in the next and settles in the third.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
        },
        research: {
          text: { en: 'No study has measured the doshas across the year. Many illnesses do keep seasons, though: across 78 places worldwide, flu peaked in the cold, dry months in temperate places, and in the most humid, rainy months in places that stay warm and humid all year.' },
          evidence: 'limited',
          refs: ['tamerius-2013'],
        },
      },
      {
        topic: { en: 'Is spring congestion melting Kapha?' },
        tradition: {
          text: { en: 'Kapha gathered in late winter is melted by the spring sun, weakens digestion and causes illness.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
        },
        research: {
          text: { en: 'Spring hay fever is an allergic reaction to pollen, timed by the local pollen season. No study has linked it to what people ate in winter.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Each dosha builds in one season, flares in the next and settles in the third (Ashtanga Hridayam, Sutrasthana ch. 12).' },
    { en: 'Vata: summer, the rains, autumn. Pitta: the rains, autumn, early winter. Kapha: late winter, spring, summer.' },
    { en: 'A dosha builds while the weather holds it in check, and flares when the weather turns in its favour.' },
    { en: 'Act in the building season, one season before your dosha flares.' },
  ],
  quiz: [
    {
      id: '12.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'In which season does Vata flare?' },
      options: [
        { text: { en: 'The rains' }, correct: true, why: { en: 'Right. Cold, damp winds and weak digestion release the Vata that built up in summer.' } },
        { text: { en: 'Summer' }, correct: false, why: { en: 'Summer is when Vata builds; the heat stops it flaring.' } },
        { text: { en: 'Autumn' }, correct: false, why: { en: 'Autumn is when Vata settles, and Pitta flares.' } },
        { text: { en: 'Spring' }, correct: false, why: { en: 'Spring is Kapha’s flare season.' } },
      ],
    },
    {
      id: '12.2-q2', kind: 'match',
      prompt: { en: 'Match each dosha to the season it flares in.' },
      pairs: [
        { left: { en: 'Vata' }, right: { en: 'The rains' }, why: { en: 'Built up in summer, released by cold, damp winds.' } },
        { left: { en: 'Pitta' }, right: { en: 'Autumn' }, why: { en: 'Built up in the rains, released by the hot autumn sun.' } },
        { left: { en: 'Kapha' }, right: { en: 'Spring' }, why: { en: 'Built up in late winter, melted by the spring sun.' } },
      ],
    },
    {
      id: '12.2-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Kapha builds up in late winter. Why does it not flare until spring?' },
      options: [
        { text: { en: 'The cold holds it solid until the spring sun melts it' }, correct: true, why: { en: 'Right. Like ghee in a cold jar, it stays put until warmth makes it flow.' } },
        { text: { en: 'Winter food is light and dry' }, correct: false, why: { en: 'Winter food is heavy and oily, which is why Kapha builds.' } },
        { text: { en: 'Kapha exists only in spring' }, correct: false, why: { en: 'Kapha is always present; it only rises above its usual level through the year.' } },
        { text: { en: 'The rains wash it away first' }, correct: false, why: { en: 'The rains come after spring and summer; summer’s heat is what settles Kapha.' } },
      ],
    },
    {
      id: '12.2-q4', kind: 'true-false',
      prompt: { en: 'The best time to act on a dosha is while it is building, before it flares.' },
      answer: true,
      whyTrue: { en: 'Right. That is why seasonal advice works one season ahead: late winter for Kapha, summer for Vata, the rains for Pitta.' },
      whyFalse: { en: 'It is true. Acting while a dosha is building stops it from flaring; waiting means treating the flare.' },
    },
    {
      id: '12.2-q5', kind: 'multi',
      prompt: { en: 'Which of these are right about when a dosha settles? Choose all that apply.' },
      options: [
        { text: { en: 'Vata settles in autumn' }, correct: true, why: { en: 'Yes: autumn’s warm, settled weather calms the Vata stirred up in the rains.' } },
        { text: { en: 'Kapha settles in summer' }, correct: true, why: { en: 'Yes: summer’s heat and dryness dry up the Kapha that flowed in spring.' } },
        { text: { en: 'Pitta settles in early winter' }, correct: true, why: { en: 'Yes: the cold of early winter cools the Pitta that flared in autumn.' } },
        { text: { en: 'Pitta settles in spring' }, correct: false, why: { en: 'Pitta has already settled in early winter; spring belongs to Kapha’s flare.' } },
        { text: { en: 'Vata settles in the rains' }, correct: false, why: { en: 'The rains are Vata’s flare season, not its settling season.' } },
      ],
    },
  ],
  introduces: ['prashama'],
  safety: ['seasonal-cleansing'],
};
