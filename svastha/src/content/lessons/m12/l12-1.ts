import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '12.1',
  module: 'm12',
  title: { en: 'Six Seasons and the Sun\'s Two Journeys' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Name the six Indian seasons in order, and roughly when each one falls' },
    { en: 'Explain the sun’s two half-years, adana and visarga, and how strength rises and falls through them' },
    { en: 'Match each season to the taste it strengthens, and map the seasons onto your own climate' },
  ],
  hook: {
    setting: 'global',
    art: 'two-calendars',
    text: { en: 'Meera grew up in Pune, where her grandmother changed the kitchen with the weather: sesame and jaggery sweets in January, neem with jaggery at the spring new year, raw-mango panha in May, ginger in everything once the rains came. Meera now lives in Melbourne. This January her grandmother sent a photo of the sesame sweets, “to keep you warm”, while Meera sat in shorts through a 38-degree afternoon. Should she follow her grandmother’s calendar, or the one outside her window?' },
  },
  core: [
    { type: 'heading', text: { en: 'A year of six seasons' } },
    {
      type: 'p',
      text: { en: 'Ayurveda divides the year into six seasons of two months each. The Ashtanga Hridayam counts them from the month of Magha, in late winter: [[shishira|Śiśira]], [[vasanta|Vasanta]], [[grishma|Grīṣma]], [[varsha|Varṣā]], [[sharad|Śarad]] and [[hemanta|Hemanta]]. Charaka gives the same six, and builds his chapter on daily food around them. Each season is a [[ritu|ṛtu]], and the routine for living with them is [[ritucharya|ṛtucaryā]], the subject of this module.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }, { text: 'charaka', sthana: 'sutra', chapter: 6 }],
    },
    { type: 'term', term: 'ritu' },
    { type: 'term', term: 'ritucharya' },
    {
      type: 'table',
      caption: { en: 'The six seasons on the plains of north India' },
      columns: [{ en: 'Season' }, { en: 'Roughly' }, { en: 'Weather' }, { en: 'Taste it strengthens' }, { en: 'Bodily strength' }],
      rows: [
        [{ en: '{sa|śiśira}, late winter' }, { en: 'mid-January to mid-March' }, { en: 'cold, dry, windy' }, { en: 'bitter' }, { en: 'high' }],
        [{ en: '{sa|vasanta}, spring' }, { en: 'mid-March to mid-May' }, { en: 'warming, flowering' }, { en: 'astringent' }, { en: 'middling' }],
        [{ en: '{sa|grīṣma}, summer' }, { en: 'mid-May to mid-July' }, { en: 'hot and dry' }, { en: 'pungent' }, { en: 'low' }],
        [{ en: '{sa|varṣā}, the rains' }, { en: 'mid-July to mid-September' }, { en: 'wet, cloudy, humid' }, { en: 'sour' }, { en: 'low' }],
        [{ en: '{sa|śarad}, autumn' }, { en: 'mid-September to mid-November' }, { en: 'clear skies, a hot sun after the rain' }, { en: 'salty' }, { en: 'middling' }],
        [{ en: '{sa|hemanta}, early winter' }, { en: 'mid-November to mid-January' }, { en: 'cool and dewy' }, { en: 'sweet' }, { en: 'high' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The scheme was always fitted to a place. Sushruta’s own chapter on the seasons records more than one way of dividing the year, and today the monsoon reaches most of India in June, inside what the old calendar calls summer.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 6 }],
    },
    { type: 'heading', text: { en: 'The sun’s two journeys' } },
    {
      type: 'p',
      text: { en: 'The texts split the year in two by the path of the sun. While it travels north ({sa|uttarāyaṇa}), through late winter, spring and summer, its rays and the dry winds grow stronger and draw moisture and strength out of the land, its plants and its people. This half is [[adana-kala|ādāna kāla]], the time of taking. While the sun travels south ({sa|dakṣiṇāyana}), through the rains, autumn and early winter, the moon, the clouds, the rain and the cool winds restore them. This half is [[visarga-kala|visarga kāla]], the time of giving back.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }, { text: 'charaka', sthana: 'sutra', chapter: 6 }],
    },
    { type: 'term', term: 'adana-kala' },
    { type: 'term', term: 'visarga-kala' },
    {
      type: 'diagram',
      id: 'year-wheel',
      alt: { en: 'The year as a wheel of six seasons, split into the sun’s two half-years, with each season’s taste and a band showing bodily strength.' },
      longDesc: { en: 'A circle is divided into six segments, clockwise from the top: {sa|śiśira} (from mid-January), {sa|vasanta} (mid-March), {sa|grīṣma} (mid-May), {sa|varṣā} (mid-July), {sa|śarad} (mid-September) and {sa|hemanta} (mid-November). Each segment names its taste: bitter, astringent, pungent, sour, salty and sweet. An outer arc over the first three, marked with a sun, reads “{sa|ādāna}: the sun moves north, strength is taken”; an arc over the last three, marked with a moon, reads “{sa|visarga}: the sun moves south, strength is given back”. Inside the ring a band swells and narrows to show bodily strength: widest in {sa|hemanta} and {sa|śiśira}, middling in {sa|vasanta} and {sa|śarad}, narrowest in {sa|grīṣma} and {sa|varṣā}.' },
      caption: { en: 'Strength drains through the half-year of taking and returns through the half-year of giving back. The low point is where summer meets the rains.' },
    },
    {
      type: 'p',
      text: { en: 'Strength follows the sun. It falls through the half-year of taking and builds again through the half-year of giving back, so it is lowest at the end of summer and the start of the rains, middling in spring and autumn, and highest in early and late winter. Digestion follows a similar curve: in the cold months the fire is held inside the body and burns strongly, which is why winter is the season for nourishing food.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'A taste for every season' } },
    {
      type: 'p',
      text: { en: 'Each season also strengthens one taste in the land and what grows on it. In the half-year of taking the drying, lightening tastes grow strong: bitter in late winter, astringent in spring, pungent in summer. In the half-year of giving back the moistening, building tastes take over: sour in the rains, salty in autumn, sweet in early winter (Lesson 8.1 links each taste to its elements).' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }, { text: 'charaka', sthana: 'sutra', chapter: 6 }],
    },
    {
      type: 'p',
      text: { en: 'The season’s taste describes the world around you; it is not an order to eat more of it. Summer is strong in pungency, and the advice for summer is sweet, cool food to balance it. What to eat in each season follows the dosha that is building or flaring then, which is the subject of the next two lessons.' },
    },
    { type: 'heading', text: { en: 'Your own seasons' } },
    {
      type: 'p',
      text: { en: 'The six seasons describe the plains of north India. Elsewhere, modern teachers read them by their character rather than by the calendar: a cold, dry stretch; a warming, wet one; a hot, dry one; the rains; a hot spell after the rain; a cool, still one. South of the equator the year runs six months apart, so mid-January in Melbourne is summer.' },
    },
    {
      type: 'p',
      text: { en: 'Many teachers in temperate countries use three seasons instead, one for each dosha: a cold, dry, windy Vata season from about October to January, a wet, heavy Kapha season from about February to May, and a hot Pitta season from about June to September (six months later south of the equator). In the tropics, the rains and the dry season matter more than the temperature. Svastha lets you choose the Indian six, the three-season model or your own dates, on the Me page.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Read the weather, not the date' },
      text: { en: 'If a cold snap comes in spring, eat and dress for winter for a few days. The texts describe the seasons by their qualities, so a season out of step is treated by what it actually is.' },
      tags: ['modern'],
    },
    {
      type: 'p',
      text: { en: 'For Meera, the answer is the window. Her grandmother’s sesame sweets belong to a cold, dry January; in Melbourne that weather comes round in July. Same wisdom, six months later.' },
    },
  ],
  interactives: [
    { id: 'season-wheel', prompt: { en: 'Svastha works out today’s season from the date and your region. Turn the wheel, or use the arrow buttons, to explore any season and see its dates where you live.' } },
  ],
  forYou: {
    vata: { en: 'Your stretch to watch runs from the end of summer into the rains, when Vata builds in the heat and flares in the damp. Cold, dry winter winds can unsettle you too. Warm, moist, regular meals and oil on the skin carry you through.' },
    pitta: { en: 'Your seasons to watch are the rains, when Pitta quietly builds, and the hot sun of autumn that follows, when it flares. Summer’s pungent heat adds to it. Cool, sweet and bitter food helps most from late summer to late autumn.' },
    kapha: { en: 'Spring is your season. The Kapha stored up in the cold of late winter melts and flares when the sun returns. Start eating lighter and moving more in late winter, before the thaw, not after it.' },
    dual: {
      VP: { en: 'From late summer to late autumn your two doshas take turns: Vata flares in the rains and Pitta in the autumn that follows. Keep meals warm and regular in the rains, then cooler in autumn.' },
      PK: { en: 'Spring and autumn are your turning points: Kapha flares in spring, Pitta in autumn. Lighten up in spring; cool down in autumn.' },
      VK: { en: 'Cold and damp are your common enemies: late winter builds Kapha and the rains unsettle Vata. Warm, light, cooked food and steady movement suit you most of the year.' },
    },
    tridoshic: { en: 'Each season tips one dosha: watch Kapha in spring, Vata in the rains and Pitta in autumn, and adjust a little as each comes round.' },
    unassessed: { en: 'Whatever your type, notice which season you find hardest each year. That is often a clue to your dominant dosha, which the assessment in Module 4 can confirm.' },
  },
  tryToday: {
    text: { en: 'Open the Season Wheel and find today’s season where you live. Then look in your kitchen: name one thing you eat that suits the season, and one that belongs to another.' },
    minutes: 3,
    habit: { id: 'eat-in-season', label: { en: 'Eat one food that is in season' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does the body change with the seasons?' },
        tradition: {
          text: { en: 'Strength and digestion rise and fall through the year: lowest at the end of summer and in the rains, highest in winter.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
        },
        research: {
          text: { en: 'In blood samples from thousands of people, about a quarter of genes changed their activity with the season, with more inflammatory activity in the European winter and the pattern reversed in Australia. The body does follow the year, though nobody has measured strength or digestion the classical way.' },
          evidence: 'limited',
          refs: ['dopico-2015'],
        },
      },
      {
        topic: { en: 'Does each season strengthen one taste?' },
        tradition: {
          text: { en: 'Bitter, astringent and pungent grow strong as the sun takes; sour, salty and sweet as it gives back.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 6 }],
        },
        research: {
          text: { en: 'No study has tested the idea. It is best read as a way of describing how each season feels and what grows in it, not as a measurement.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The Indian year has six seasons of about two months each: {sa|śiśira}, {sa|vasanta}, {sa|grīṣma}, {sa|varṣā}, {sa|śarad} and {sa|hemanta}.' },
    { en: 'In the sun’s northward half-year, {sa|ādāna}, strength is taken; in its southward half-year, {sa|visarga}, it is given back. Strength is lowest in summer and the rains, highest in winter.' },
    { en: 'Each season strengthens one taste: bitter, astringent and pungent, then sour, salty and sweet. That describes the season; it is not a diet.' },
    { en: 'Outside north India, read the seasons by their weather: six months later in the southern hemisphere, or three seasons in a temperate climate.' },
  ],
  quiz: [
    {
      id: '12.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which three seasons make up {sa|ādāna}, the half-year of taking?' },
      options: [
        { text: { en: 'Late winter, spring and summer' }, correct: true, why: { en: 'Right. As the sun moves north through {sa|śiśira}, {sa|vasanta} and {sa|grīṣma}, its heat and the dry winds draw strength out of the land.' } },
        { text: { en: 'The rains, autumn and early winter' }, correct: false, why: { en: 'Those make up visarga, the half-year of giving back, when the sun moves south.' } },
        { text: { en: 'Spring, summer and the rains' }, correct: false, why: { en: 'Close, but the rains belong to the half-year of giving back; {sa|ādāna} begins with late winter.' } },
        { text: { en: 'Early winter, late winter and spring' }, correct: false, why: { en: 'Early winter, {sa|hemanta}, ends the half-year of giving back. The half-year of taking runs from late winter to summer.' } },
      ],
    },
    {
      id: '12.1-q2', kind: 'order',
      prompt: { en: 'Put the six seasons in order, starting from late winter.' },
      items: [
        { text: { en: '{sa|śiśira}, late winter' }, why: { en: 'From about mid-January: cold, dry and windy.' } },
        { text: { en: '{sa|vasanta}, spring' }, why: { en: 'From about mid-March, as the sun grows stronger.' } },
        { text: { en: '{sa|grīṣma}, summer' }, why: { en: 'From about mid-May: the hottest, driest stretch.' } },
        { text: { en: '{sa|varṣā}, the rains' }, why: { en: 'From about mid-July, when the sun begins its southward half-year.' } },
        { text: { en: '{sa|śarad}, autumn' }, why: { en: 'From about mid-September: clear skies and a hot sun after the rain.' } },
        { text: { en: '{sa|hemanta}, early winter' }, why: { en: 'From about mid-November: cool and dewy, with strong digestion.' } },
      ],
    },
    {
      id: '12.1-q3', kind: 'match',
      prompt: { en: 'Match each season to the taste it strengthens.' },
      pairs: [
        { left: { en: 'Late winter ({sa|śiśira})' }, right: { en: 'Bitter' }, why: { en: 'The first season of the half-year of taking.' } },
        { left: { en: 'Summer ({sa|grīṣma})' }, right: { en: 'Pungent' }, why: { en: 'The hottest, driest taste for the hottest, driest season.' } },
        { left: { en: 'The rains ({sa|varṣā})' }, right: { en: 'Sour' }, why: { en: 'The first season of the half-year of giving back.' } },
        { left: { en: 'Early winter ({sa|hemanta})' }, right: { en: 'Sweet' }, why: { en: 'The most building taste, at the peak of the half-year of giving back.' } },
      ],
    },
    {
      id: '12.1-q4', kind: 'single', examEligible: true,
      prompt: { en: 'According to the classical texts, when is bodily strength at its lowest?' },
      options: [
        { text: { en: 'At the end of summer and the start of the rains' }, correct: true, why: { en: 'Right. The half-year of taking has drained it, and the half-year of giving back has only just begun.' } },
        { text: { en: 'In midwinter' }, correct: false, why: { en: 'Winter is when strength and digestion are highest.' } },
        { text: { en: 'In spring' }, correct: false, why: { en: 'Strength is middling in spring, falling but not yet at its lowest.' } },
        { text: { en: 'It stays the same all year' }, correct: false, why: { en: 'The texts describe it rising and falling with the sun’s two journeys.' } },
      ],
    },
    {
      id: '12.1-q5', kind: 'true-false',
      prompt: { en: 'Someone living in Sydney should follow the north Indian season dates exactly.' },
      answer: false,
      whyTrue: { en: 'It is false. South of the equator the year runs six months apart, and modern teachers read the seasons by their weather, not by north Indian dates.' },
      whyFalse: { en: 'Right. In Sydney, January is summer. Shift the calendar by six months, or follow the local weather.' },
    },
  ],
  introduces: ['ritu', 'ritucharya', 'shishira', 'vasanta', 'grishma', 'varsha', 'sharad', 'hemanta', 'adana-kala', 'visarga-kala'],
};
