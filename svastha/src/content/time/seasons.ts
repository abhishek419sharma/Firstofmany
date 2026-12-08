/**
 * Season guidance for the Today screen. The six Indian seasons follow Ashtanga Hridayam, Sutrasthana ch. 3 and
 * Charaka Samhita, Sutrasthana ch. 6; build, flare and settle follow the accuracy anchors. The temperate
 * three-season guidance is a modern interpretation built from each dosha's own balancing guidance.
 */
import type { Dosha, LText, SeasonInfo, SourceTag } from '../schema';

const CITE = [
  { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 },
  { text: 'charaka', sthana: 'sutra', chapter: 6 },
] satisfies SeasonInfo['cite'];

export const SIX_SEASONS: SeasonInfo[] = [
  {
    id: 'shishira', sa: { deva: 'शिशिर', iast: 'śiśira' }, english: { en: 'Late winter' }, startsAround: { month: 1, day: 15 },
    doshaCycle: { kapha: 'builds' },
    summary: { en: 'The coldest, driest stretch of the year. Digestion stays strong, so the body can handle warm, nourishing food, while Kapha quietly builds up in the cold.' },
    favour: [{ en: 'Warm, freshly cooked, nourishing meals with a little ghee or oil' }, { en: 'Sweet, sour and salty tastes in sensible amounts' }, { en: 'Warm water and warm drinks' }],
    reduce: [{ en: 'Cold, dry and very light food' }, { en: 'Skipping meals or fasting' }, { en: 'Iced drinks' }],
    routine: [{ en: 'An oil massage before your bath' }, { en: 'Regular exercise to stay warm and light' }, { en: 'Warm clothes, especially against cold wind' }],
    tags: ['classical'], cite: CITE,
  },
  {
    id: 'vasanta', sa: { deva: 'वसन्त', iast: 'vasanta' }, english: { en: 'Spring' }, startsAround: { month: 3, day: 15 },
    doshaCycle: { kapha: 'flares' },
    summary: { en: 'As the sun grows stronger, the Kapha stored up in winter melts and flares, and digestion becomes weaker. This is the season to eat lighter and move more.' },
    favour: [{ en: 'Light, warm, easily digested food' }, { en: 'Pungent, bitter and astringent tastes' }, { en: 'Barley, old grains and a little honey (never heated)' }],
    reduce: [{ en: 'Heavy, oily, sour and very sweet food' }, { en: 'Cold food and drinks' }, { en: 'Sleeping during the day' }],
    routine: [{ en: 'Brisk daily exercise' }, { en: 'A dry, invigorating rub before bathing' }, { en: 'Warm water to drink' }],
    tags: ['classical'], cite: CITE,
  },
  {
    id: 'grishma', sa: { deva: 'ग्रीष्म', iast: 'grīṣma' }, english: { en: 'Summer' }, startsAround: { month: 5, day: 15 },
    doshaCycle: { vata: 'builds', kapha: 'settles' },
    summary: { en: 'Strong sun dries the land and the body. Strength is at its lowest, Kapha settles and dry, light Vata begins to build. Keep cool, moist and unhurried.' },
    favour: [{ en: 'Sweet, cool, light and liquid food' }, { en: 'Rice, milk and ghee' }, { en: 'Plenty of cool (not iced) water' }],
    reduce: [{ en: 'Pungent, sour and salty food' }, { en: 'Very hot, spicy or fried dishes' }, { en: 'Alcohol' }],
    routine: [{ en: 'Gentle exercise, early or late in the day' }, { en: 'Shade and light cotton clothing' }, { en: 'A short rest in the afternoon is fine in this season' }],
    tags: ['classical'], cite: CITE,
  },
  {
    id: 'varsha', sa: { deva: 'वर्षा', iast: 'varṣā' }, english: { en: 'The rains' }, startsAround: { month: 7, day: 15 },
    doshaCycle: { vata: 'flares', pitta: 'builds' },
    summary: { en: 'Damp, changeable weather after the dry heat. Digestion is at its weakest, Vata flares and Pitta starts to build. Keep food warm, light and fresh.' },
    favour: [{ en: 'Warm, light, freshly cooked food' }, { en: 'Old grains such as rice, wheat and barley; light soups' }, { en: 'A little sour and salty taste, and ginger to support digestion' }],
    reduce: [{ en: 'Raw, cold and leftover food' }, { en: 'Heavy meals that are hard to digest' }, { en: 'Sleeping during the day' }],
    routine: [{ en: 'Drink water that has been boiled' }, { en: 'Keep feet and clothes dry' }, { en: 'Moderate exercise rather than strenuous workouts' }],
    tags: ['classical', 'modern'], cite: CITE,
  },
  {
    id: 'sharad', sa: { deva: 'शरद्', iast: 'śarad' }, english: { en: 'Autumn' }, startsAround: { month: 9, day: 15 },
    doshaCycle: { pitta: 'flares', vata: 'settles' },
    summary: { en: 'The sun returns hot after the rains. The Pitta built up in the rains now flares, while Vata settles. Choose cooling, light food and avoid too much sun.' },
    favour: [{ en: 'Sweet, bitter and astringent tastes' }, { en: 'Light, cooling food such as rice, wheat, mung dal and ghee' }, { en: 'Leafy greens and bitter vegetables' }],
    reduce: [{ en: 'Hot, spicy, sour and salty food' }, { en: 'Fried and very oily food' }, { en: 'Long hours in strong sun' }],
    routine: [{ en: 'Cool evenings and moonlit walks' }, { en: 'Moderate exercise at cooler times of day' }, { en: 'Light, breathable clothing' }],
    tags: ['classical'], cite: CITE,
  },
  {
    id: 'hemanta', sa: { deva: 'हेमन्त', iast: 'hemanta' }, english: { en: 'Early winter' }, startsAround: { month: 11, day: 15 },
    doshaCycle: { pitta: 'settles' },
    summary: { en: 'Cool weather settles Pitta and makes digestion strong. The body can now take heavier, nourishing food; the risk is going hungry or eating too little.' },
    favour: [{ en: 'Warm, nourishing, well-cooked meals' }, { en: 'Sweet, sour and salty tastes' }, { en: 'Ghee, sesame, warming spices and warm milk' }],
    reduce: [{ en: 'Light, dry and cold food' }, { en: 'Skipping meals or fasting' }, { en: 'Cold drinks' }],
    routine: [{ en: 'A daily oil massage' }, { en: 'Vigorous exercise, within your capacity' }, { en: 'Warm clothes and warm rooms' }],
    tags: ['classical'], cite: CITE,
  },
];

/** The six seasons by id. */
export const SEASON_BY_ID = Object.fromEntries(SIX_SEASONS.map((s) => [s.id, s])) as Record<SeasonInfo['id'], SeasonInfo>;

export type TemperateSeason = {
  dosha: Dosha;
  name: LText;
  months: LText;
  summary: LText;
  favour: LText[];
  reduce: LText[];
  routine: LText[];
  tags: SourceTag[];
};

/** The three-season temperate model (Modern interpretation), for learners outside South Asia. */
export const TEMPERATE_SEASONS: Record<Dosha, TemperateSeason> = {
  vata: {
    dosha: 'vata', name: { en: 'Vata season' }, months: { en: 'about October to January (April to July in the southern hemisphere)' },
    summary: { en: 'Cold, dry, windy and changeable weather raises Vata. Favour warmth, moisture and routine.' },
    favour: [{ en: 'Warm, moist, grounding food such as soups, stews and cooked grains' }, { en: 'Sweet, sour and salty tastes' }, { en: 'Healthy oils and ghee' }],
    reduce: [{ en: 'Raw, cold and dry food' }, { en: 'Irregular meals' }, { en: 'Late nights and over-scheduling' }],
    routine: [{ en: 'Regular times for meals and sleep' }, { en: 'Warm oil massage' }, { en: 'Gentle, steady exercise' }],
    tags: ['modern'],
  },
  kapha: {
    dosha: 'kapha', name: { en: 'Kapha season' }, months: { en: 'about February to May (August to November in the southern hemisphere)' },
    summary: { en: 'Late winter turns to wet spring: cool, damp and heavy. Favour lightness, warmth and movement.' },
    favour: [{ en: 'Light, warm, spiced food' }, { en: 'Pungent, bitter and astringent tastes' }, { en: 'Plenty of vegetables and legumes' }],
    reduce: [{ en: 'Heavy, oily and very sweet food' }, { en: 'Cold dairy and iced drinks' }, { en: 'Long naps' }],
    routine: [{ en: 'Brisk daily exercise' }, { en: 'Early rising' }, { en: 'A dry, invigorating rub before bathing' }],
    tags: ['modern'],
  },
  pitta: {
    dosha: 'pitta', name: { en: 'Pitta season' }, months: { en: 'about June to September (December to March in the southern hemisphere)' },
    summary: { en: 'Summer heat raises Pitta. Favour cooling food, shade and a less competitive pace.' },
    favour: [{ en: 'Cooling, fresh food: sweet fruit, cucumber, leafy greens' }, { en: 'Sweet, bitter and astringent tastes' }, { en: 'Cool (not iced) water' }],
    reduce: [{ en: 'Hot, spicy, salty and sour food' }, { en: 'Alcohol and fried food' }, { en: 'Exercise in the midday heat' }],
    routine: [{ en: 'Exercise in the cool of morning or evening' }, { en: 'Time in nature, near water' }, { en: 'Breathable clothing and shade' }],
    tags: ['modern'],
  },
};
