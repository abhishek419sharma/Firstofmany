/**
 * Text for Module 12's interactives and diagrams: the year as a wheel of six seasons, the doshas' yearly tides,
 * the six regimens and a menu for each season, the junction between seasons, and the seasons of a life. Plain text
 * throughout (checked in app-text.test.ts); Sanskrit only in iast and deva fields. Season names, summaries and
 * the favour, go-easy and routine lists come from content/time/seasons.ts; dates from engine/seasons.ts.
 */
import type { Dosha, LText, Season } from '../schema';
import type { Taste } from '../foods';

// ── 12.1 Six seasons and the sun's two journeys ──────────────────────
export type Strength = 'high' | 'middling' | 'low';

/** The taste each season strengthens and bodily strength in it (Ashtanga Hridayam, Sutrasthana ch. 3). */
export const SEASON_TASTE: Record<Season, Taste> = {
  shishira: 'bitter', vasanta: 'astringent', grishma: 'pungent', varsha: 'sour', sharad: 'salty', hemanta: 'sweet',
};
export const SEASON_STRENGTH: Record<Season, Strength> = {
  shishira: 'high', vasanta: 'middling', grishma: 'low', varsha: 'low', sharad: 'middling', hemanta: 'high',
};
/** The sun's northward half-year (taking) and southward half-year (giving back). */
export const SEASON_HALF: Record<Season, 'taking' | 'giving'> = {
  shishira: 'taking', vasanta: 'taking', grishma: 'taking', varsha: 'giving', sharad: 'giving', hemanta: 'giving',
};

/** The year wheel diagram. */
export const YEAR_WHEEL = {
  centre: { en: 'One year' } as LText,
  taking: { iast: 'ādāna', deva: 'आदान', text: { en: 'The sun moves north: strength is taken' } as LText },
  giving: { iast: 'visarga', deva: 'विसर्ग', text: { en: 'The sun moves south: strength is given back' } as LText },
  strength: { en: 'Bodily strength' } as LText,
  levels: { high: { en: 'High' }, middling: { en: 'Middling' }, low: { en: 'Low' } } as Record<Strength, LText>,
  from: { en: 'from {{date}}' } as LText,
  key: { en: 'The band inside the ring is wider where strength is higher.' } as LText,
};

export const SEASON_WHEEL_TITLE: LText = { en: 'Season Wheel' };

export const SEASON_WHEEL_TEXT = {
  choose: { en: 'Choose a season' } as LText,
  prev: { en: 'Previous season' } as LText,
  next: { en: 'Next season' } as LText,
  now: { en: 'Now' } as LText,
  today: { en: 'Today is day {{day}} of {{length}} of this season where you live.' } as LText,
  dates: { en: 'Where you live: {{start}} to {{end}}' } as LText,
  north: { en: 'Dates from the classical calendar for north India.' } as LText,
  south: { en: 'South of the equator: the classical dates moved six months on.' } as LText,
  custom: { en: 'Your own dates, set on the Me page.' } as LText,
  three: { en: 'You use the three-season model, and today falls in {{season}}. The wheel shows the six classical seasons that the lesson describes.' } as LText,
  taste: { en: 'Taste it strengthens' } as LText,
  strength: { en: 'Bodily strength' } as LText,
  half: { en: 'Half of the year' } as LText,
  taking: { en: 'Taking: the sun moves north' } as LText,
  giving: { en: 'Giving back: the sun moves south' } as LText,
  doshas: { en: 'The doshas this season' } as LText,
  junction: { en: 'You are in a seasonal junction: day {{day}} of 14, between {{from}} and {{to}}. Lesson 12.4 shows how to change over a quarter at a time.' } as LText,
  wheelLabel: { en: 'The year as a wheel of six seasons. Selected: {{season}}. {{dates}}. Today’s season: {{today}}.' } as LText,
  note: { en: 'The season’s taste describes the world around you, not a diet. Read your own weather too: a cold snap in spring is treated as the cold it is.' } as LText,
  setRegion: { en: 'Change your region and season calendar' } as LText,
};

// ── 12.2 How doshas build, flare and settle ──────────────────────────
/** The tide curves diagram. */
export const DOSHA_TIDE_CURVES = {
  builds: { en: 'builds' } as LText,
  flares: { en: 'flares' } as LText,
  settles: { en: 'settles' } as LText,
  start: { en: 'from mid-January' } as LText,
  level: { en: 'Higher means stronger' } as LText,
};

export const TIDES_TITLE: LText = { en: 'Dosha Tides' };

export const TIDES_TEXT = {
  play: { en: 'Play the year' } as LText,
  pause: { en: 'Pause' } as LText,
  position: { en: 'Time of year' } as LText,
  when: { en: '{{season}}, around {{date}}' } as LText,
  rest: { en: '{{dosha}} at rest' } as LText,
  yours: { en: 'yours' } as LText,
  meaning: {
    builds: { en: 'Building quietly in its seat, held in check by the weather. The time to act.' },
    flares: { en: 'Overflowing its seat now that the weather favours it. The time to watch.' },
    settles: { en: 'Returning to its usual level as the weather turns against it.' },
    rest: { en: 'Neither building nor flaring.' },
  } as Record<'builds' | 'flares' | 'settles' | 'rest', LText>,
  chartLabel: { en: 'The three doshas through the year, with the marker at {{when}}: {{states}}.' } as LText,
  mine: { en: 'Your dominant dosha is {{dosha}}: act in {{act}}, watch out in {{watch}}.' } as LText,
  mineAct: { en: 'This is your season to act: lighter changes now head off the flare.' } as LText,
  mineWatch: { en: 'This is your season to watch: keep to the season’s regimen and notice the early signs.' } as LText,
  mineNone: { en: 'Take the assessment in Module 4 to see your own season to act in and season to watch.' } as LText,
  note: { en: 'The curves draw the classical teaching as a picture. They are not a measurement.' } as LText,
};

// ── 12.3 Seasonal food and routine ───────────────────────────────────
/** The six regimens at a glance, as the season grid diagram shows them. */
export const SEASON_GRID = {
  favour: { en: 'Favour' } as LText,
  do: { en: 'Do' } as LText,
  ease: { en: 'Ease off' } as LText,
  tiles: {
    shishira: { favour: { en: 'Rich, warm, oily food; sweet, sour, salty' }, do: { en: 'Oil massage, exercise, keep warm' }, ease: { en: 'Cold, dry, light food' } },
    vasanta: { favour: { en: 'Light, warm food: barley, honey' }, do: { en: 'Exercise, a dry powder rub' }, ease: { en: 'Heavy, oily, sweet food; naps' } },
    grishma: { favour: { en: 'Sweet, cool, liquid food' }, do: { en: 'Rest in the heat, keep to the shade' }, ease: { en: 'Salty, sour, hot food; hard exercise' } },
    varsha: { favour: { en: 'Boiled water; warm, light, fresh food' }, do: { en: 'Keep meals regular' }, ease: { en: 'Heavy food, naps, hard exercise' } },
    sharad: { favour: { en: 'Sweet, bitter, astringent; moonlit water' }, do: { en: 'Enjoy the evening moonlight' }, ease: { en: 'Midday sun, naps, oily food' } },
    hemanta: { favour: { en: 'Rich, warm, oily food' }, do: { en: 'Oil massage, exercise, warm clothes' }, ease: { en: 'Skipping meals, cold food' } },
  } as Record<Season, { favour: LText; do: LText; ease: LText }>,
};

/** Dishes for each season, from the food database, with the reason each one fits the season's regimen. */
export const SEASON_MENUS: Record<Season, { id: string; why: LText }[]> = {
  shishira: [
    { id: 'sarson-saag', why: { en: 'Mustard greens cooked down with ghee: a Punjabi winter dish, warm and pungent against the Kapha that builds in the cold.' } },
    { id: 'makki-roti', why: { en: 'Maize bread, eaten with the greens and a little ghee in the coldest weeks.' } },
    { id: 'bajra-roti', why: { en: 'A millet bread for the cold season, eaten with ghee and jaggery, which soften its dryness.' } },
    { id: 'til-laddu', why: { en: 'Sesame and jaggery: warm, oily and sweet, made for Makar Sankranti at the start of late winter.' } },
    { id: 'ginger-tea', why: { en: 'Warming and pungent, and it keeps the Kapha building in the cold on the move.' } },
    { id: 'pumpkin-sabzi', why: { en: 'Soft, sweet and served warm: comfort for a cold, windy day.' } },
    { id: 'chicken-soup', why: { en: 'A warm, clear broth for those who eat meat, with ginger and black pepper.' } },
    { id: 'stewed-apples', why: { en: 'Fruit cooked warm with cinnamon in place of cold, raw fruit.' } },
  ],
  vasanta: [
    { id: 'barley-soup', why: { en: 'Barley is the spring grain: light, dry and easy on a weakened fire.' } },
    { id: 'moong-chilla', why: { en: 'Light mung pancakes: astringent and easy to digest.' } },
    { id: 'besan-chilla', why: { en: 'Gram flour is light and astringent, good while Kapha is melting.' } },
    { id: 'karela-sabzi', why: { en: 'Bitter gourd brings the bitter taste the spring regimen favours.' } },
    { id: 'millet-kitchari', why: { en: 'Millet in place of rice makes kitchari lighter for spring.' } },
    { id: 'jowar-bhakri', why: { en: 'A dry, light millet bread in place of rich, buttery breads.' } },
    { id: 'roasted-chana', why: { en: 'A dry, light snack in place of sweets.' } },
    { id: 'ginger-tea', why: { en: 'Pungent and warm, to clear the heaviness of the Kapha season.' } },
    { id: 'buckwheat-porridge', why: { en: 'A light, warm breakfast in place of heavy, sweet cereals.' } },
    { id: 'mung-soup', why: { en: 'Light and astringent, a soup for evenings when digestion is slow.' } },
    { id: 'stir-fry', why: { en: 'Quickly cooked vegetables with pungent spices: light and warm.' } },
  ],
  grishma: [
    { id: 'steamed-rice', why: { en: 'Plain rice is sweet and cooling, just what the summer regimen asks for.' } },
    { id: 'lauki-sabzi', why: { en: 'Bottle gourd is watery, sweet and cooling.' } },
    { id: 'moong-dal', why: { en: 'Light, cooling and easy to digest when the heat weakens appetite.' } },
    { id: 'coconut-chutney', why: { en: 'Sweet and cooling, in place of hot chilli chutneys.' } },
    { id: 'mint-chutney', why: { en: 'Mint cools; keep the green chilli mild.' } },
    { id: 'kheer', why: { en: 'Rice and milk cooked together: sweet, cool and nourishing in the heat.' } },
    { id: 'coconut-laddu', why: { en: 'A cooling sweet: sweet is the taste summer calls for.' } },
    { id: 'ccf-tea', why: { en: 'Cumin, coriander and fennel: a cooling tea to sip at room temperature.' } },
    { id: 'quinoa-bowl', why: { en: 'A cool, light bowl of grain and vegetables; leave out the chilli.' } },
    { id: 'rice-bowl', why: { en: 'Rice and greens, sweet and light.' } },
    { id: 'lentil-soup', why: { en: 'Light and liquid, as summer food should be; serve it warm, not hot.' } },
  ],
  varsha: [
    { id: 'kitchari', why: { en: 'Light, warm and freshly cooked: the standby when digestion is weak, as it is in the rains.' } },
    { id: 'pepper-rasam', why: { en: 'A thin, peppery, sour broth: a little sour and salty taste is favoured in the rains.' } },
    { id: 'sambar', why: { en: 'Sour, spiced lentils, cooked fresh each day.' } },
    { id: 'ginger-tea', why: { en: 'Ginger supports the weak appetite of the rains.' } },
    { id: 'ginger-lime-pickle', why: { en: 'Slivers of fresh ginger with lime and salt before a meal: a traditional way to wake up the appetite.' } },
    { id: 'idli', why: { en: 'Steamed, light and a little sour.' } },
    { id: 'dalia', why: { en: 'Broken wheat cooked soft: an old grain, light and warm.' } },
    { id: 'mung-soup', why: { en: 'Light and warm; make it fresh rather than reheating yesterday’s.' } },
    { id: 'vegetable-soup', why: { en: 'A light soup, freshly made, with ginger and a pinch of pepper.' } },
    { id: 'chicken-soup', why: { en: 'A light, warm broth for those who eat meat.' } },
  ],
  sharad: [
    { id: 'steamed-rice', why: { en: 'Sweet, light and cooling, as autumn food should be.' } },
    { id: 'moong-dal', why: { en: 'Light and cooling, with a sweet and astringent taste.' } },
    { id: 'amla-chutney', why: { en: 'Amla is sour but cooling, so it soothes Pitta rather than raising it.' } },
    { id: 'karela-sabzi', why: { en: 'Bitter, the taste that cools the Pitta flaring in the autumn sun.' } },
    { id: 'chapati', why: { en: 'Wheat is a light, cooling grain for autumn.' } },
    { id: 'kheer', why: { en: 'Sweet and cooling. On Sharad Purnima it is set out under the full moon, a custom rather than a classical rule.' } },
    { id: 'coconut-laddu', why: { en: 'A cooling sweet for a hot autumn afternoon.' } },
    { id: 'cabbage-thoran', why: { en: 'Lightly cooked with coconut: astringent and cooling.' } },
    { id: 'beans-poriyal', why: { en: 'Sweet and astringent, with coconut and only a little chilli.' } },
    { id: 'ccf-tea', why: { en: 'A cooling tea to sip through the day.' } },
    { id: 'rice-bowl', why: { en: 'Rice and greens: sweet, astringent and cool.' } },
    { id: 'quinoa-bowl', why: { en: 'Grain and vegetables, cool and light; go easy on the chilli and salt.' } },
  ],
  hemanta: [
    { id: 'dal-makhani', why: { en: 'Rich, slow-cooked and sour-sweet: a heavy dish the strong winter fire can take.' } },
    { id: 'rajma', why: { en: 'Hearty beans, cooked very soft: winter digestion can handle heavier pulses.' } },
    { id: 'veg-pulao', why: { en: 'Rice cooked with ghee and whole spices: warm and nourishing.' } },
    { id: 'golden-milk', why: { en: 'Warm milk with turmeric at night: warm milk suits the winter regimen.' } },
    { id: 'til-laddu', why: { en: 'Sesame and jaggery: warm, oily and sweet, as the cold months call for.' } },
    { id: 'soaked-nuts', why: { en: 'Nourishing and oily; a handful suits the strong appetite of winter.' } },
    { id: 'sweet-potato-stew', why: { en: 'A thick, warm stew of roots and lentils.' } },
    { id: 'oats-porridge', why: { en: 'A warm, sweet breakfast that keeps winter hunger at bay.' } },
    { id: 'pumpkin-soup', why: { en: 'Thick, warm and sweet; add warming spices.' } },
    { id: 'chicken-stew', why: { en: 'A warm, slow-cooked stew for those who eat meat.' } },
  ],
};

export const SEASON_MENUS_TITLE: LText = { en: 'Seasonal Menus' };

export const SEASON_MENUS_TEXT = {
  season: { en: 'Season' } as LText,
  now: { en: '{{season}} (now)' } as LText,
  diet: { en: 'Diet' } as LText,
  anyDiet: { en: 'Any diet' } as LText,
  cuisine: { en: 'Cooking' } as LText,
  all: { en: 'All' } as LText,
  indian: { en: 'Indian' } as LText,
  global: { en: 'Global' } as LText,
  dosha: { en: 'Suits' } as LText,
  everyone: { en: 'Everyone' } as LText,
  yours: { en: '{{dosha}} (yours)' } as LText,
  count: { en: '{{n}} dishes for {{season}}' } as LText,
  countOne: { en: '1 dish for {{season}}' } as LText,
  tastes: { en: 'Tastes: {{tastes}}' } as LText,
  calms: { en: 'Calms {{doshas}}' } as LText,
  raises: { en: 'Raises {{doshas}}' } as LText,
  none: { en: 'No dish in this list fits all your choices. Try another diet, dosha or style of cooking.' } as LText,
  pick: { en: 'Try this week' } as LText,
  pickFor: { en: 'Try {{dish}} this week' } as LText,
  picked: { en: 'Your pick for this week: {{dish}}.' } as LText,
  pickedTag: { en: 'Your pick' } as LText,
  note: { en: 'Suggestions in the spirit of each season’s regimen, not classical prescriptions: the classics list foods and qualities, not these dishes.' } as LText,
};

// ── 12.4 Junctions and the seasons of a life ─────────────────────────
/** The junction band diagram. */
export const JUNCTION_BAND = {
  from: { en: 'Late winter' } as LText,
  to: { en: 'Spring' } as LText,
  boundary: { en: 'Spring begins' } as LText,
  window: { en: 'Fourteen days' } as LText,
  old: { en: 'Old season’s habits' } as LText,
  new: { en: 'New season’s habits' } as LText,
  quarter: { en: 'A quarter at a time' } as LText,
};

export type Swap = { title: LText; text: LText };

/** Four quarter steps into each of the six seasons, keyed by the season being entered. */
export const JUNCTION_SWAPS_SIX: Record<Season, [Swap, Swap, Swap, Swap]> = {
  vasanta: [
    { title: { en: 'Lighten one meal' }, text: { en: 'Swap one rich meal a day for a lighter one, such as a mung or vegetable soup in place of a heavy stew.' } },
    { title: { en: 'Move more' }, text: { en: 'Add a brisk morning walk or a longer workout, and give up the afternoon nap.' } },
    { title: { en: 'Change the tastes' }, text: { en: 'More bitter greens, barley, millet and pungent spices; fewer sweets and less fried food.' } },
    { title: { en: 'The last quarter' }, text: { en: 'Keep the lighter meals, and on some days use a dry powder rub before your shower in place of the oil massage.' } },
  ],
  grishma: [
    { title: { en: 'Cool the drinks' }, text: { en: 'Swap one hot, spiced drink a day for cool (not iced) water or a sweet, cooling drink.' } },
    { title: { en: 'Sweeten the plate' }, text: { en: 'Let sweet, juicy food such as rice, milk and ripe fruit take the place of some pungent and sour dishes.' } },
    { title: { en: 'Move earlier' }, text: { en: 'Shift exercise to the cool of early morning or evening, and make it gentler.' } },
    { title: { en: 'Rest in the heat' }, text: { en: 'Keep to the shade at midday. A short afternoon rest is fine in this season.' } },
  ],
  varsha: [
    { title: { en: 'Boil the water' }, text: { en: 'Start drinking water that has been boiled and cooled, and keep it covered.' } },
    { title: { en: 'Cook it fresh' }, text: { en: 'Swap one raw or leftover meal a day for a warm, freshly cooked one.' } },
    { title: { en: 'Add ginger' }, text: { en: 'A little fresh ginger, and a little sour and salty taste, with meals to help a weak appetite.' } },
    { title: { en: 'Drop the nap' }, text: { en: 'Give up the summer afternoon rest, keep exercise moderate and keep your feet dry.' } },
  ],
  sharad: [
    { title: { en: 'Cool the spices' }, text: { en: 'Swap one hot, spicy dish a day for a sweet, bitter or astringent one, such as mung dal with rice.' } },
    { title: { en: 'Add bitter greens' }, text: { en: 'Bring in leafy greens and a bitter vegetable a few times a week.' } },
    { title: { en: 'Shade at midday' }, text: { en: 'Keep out of the strong midday sun, and walk in the cool of the evening instead.' } },
    { title: { en: 'Less oil' }, text: { en: 'Ease off fried and very oily food, and keep meals light.' } },
  ],
  hemanta: [
    { title: { en: 'Warm the meals' }, text: { en: 'Swap one light or cold meal a day for a warm, nourishing one with a little ghee.' } },
    { title: { en: 'Bring back the oil' }, text: { en: 'Start an oil massage before your bath a few times a week.' } },
    { title: { en: 'Build the exercise' }, text: { en: 'Exercise a little harder, within your capacity: winter strength can take it.' } },
    { title: { en: 'No skipped meals' }, text: { en: 'Eat regular, satisfying meals. Winter is no season for going hungry.' } },
  ],
  shishira: [
    { title: { en: 'Guard against the wind' }, text: { en: 'Add a warm layer against cold, dry wind, and have a warm drink when you come in.' } },
    { title: { en: 'Keep the oil' }, text: { en: 'Keep up the oil massage: dry winter skin needs it more now.' } },
    { title: { en: 'Act early for Kapha' }, text: { en: 'Late winter is when Kapha builds: add pungent and bitter food, such as ginger and greens, to the rich meals.' } },
    { title: { en: 'Keep moving' }, text: { en: 'Keep exercising every day, so the rich food builds strength and not heaviness.' } },
  ],
};

/** Four quarter steps into each of the three temperate seasons, keyed by the season being entered. */
export const JUNCTION_SWAPS_THREE: Record<Dosha, [Swap, Swap, Swap, Swap]> = {
  kapha: [
    { title: { en: 'Lighten one meal' }, text: { en: 'Swap one heavy, oily meal a day for a light, warm, spiced one.' } },
    { title: { en: 'Move more' }, text: { en: 'Add a brisk walk or a longer workout most mornings.' } },
    { title: { en: 'Change the tastes' }, text: { en: 'More pungent, bitter and astringent food, such as greens, beans and spices; fewer sweets and less cold dairy.' } },
    { title: { en: 'Dry, not oily' }, text: { en: 'On some days, a dry rub before your shower in place of the oil massage, and no long naps.' } },
  ],
  pitta: [
    { title: { en: 'Cool the drinks' }, text: { en: 'Cool (not iced) water and fresh, cooling food in place of some hot, spicy dishes.' } },
    { title: { en: 'Sweet, bitter, astringent' }, text: { en: 'Sweet fruit, cucumber and leafy greens; less salt, sour food and chilli.' } },
    { title: { en: 'Move earlier' }, text: { en: 'Exercise in the cool of the morning or evening, not in the midday heat.' } },
    { title: { en: 'Slow the pace' }, text: { en: 'Time near water or in green places, and a less competitive pace.' } },
  ],
  vata: [
    { title: { en: 'Warm the meals' }, text: { en: 'Swap one raw or cold meal a day for a warm, moist one, such as a soup or stew.' } },
    { title: { en: 'Bring back the oil' }, text: { en: 'Start a warm oil massage a few times a week.' } },
    { title: { en: 'Fix the hours' }, text: { en: 'Keep regular times for meals and sleep, at weekends too.' } },
    { title: { en: 'Gentler exercise' }, text: { en: 'Steady, gentle movement in place of long, draining workouts.' } },
  ],
};

export const JUNCTION_TITLE: LText = { en: 'Junction Planner' };

export const JUNCTION_TEXT = {
  next: { en: 'Your next change of season' } as LText,
  other: { en: 'Another change of season' } as LText,
  inNow: { en: 'You are in this junction now: day {{day}} of 14.' } as LText,
  past: { en: 'This junction has passed.' } as LText,
  later: { en: 'Later junction' } as LText,
  earlier: { en: 'Earlier junction' } as LText,
  heading: { en: '{{from}} to {{to}}' } as LText,
  window: { en: 'The junction runs from {{start}} to {{end}}. {{to}} begins on {{boundary}}.' } as LText,
  step: { en: 'Step {{n}}, from {{date}}' } as LText,
  done: { en: 'Done' } as LText,
  doneFor: { en: 'Step {{n}} done: {{title}}' } as LText,
  progress: { en: '{{n}} of 4 steps done' } as LText,
  allDone: { en: 'All four quarters done: the new season’s regimen is now yours.' } as LText,
  add: { en: 'Add step 1 to my habits' } as LText,
  added: { en: 'Added to your habits.' } as LText,
  inHabits: { en: 'This one is already in your habits.' } as LText,
  three: { en: 'You use the three-season model, so these are its junctions.' } as LText,
  note: { en: 'The fourteen-day junction is traditional teaching. The quarter steps follow the Charaka Samhita’s rule for changing any habit.' } as LText,
};

/** The life-stage arc diagram. */
export const LIFE_STAGE_ARC = {
  childhood: { en: 'Childhood' } as LText,
  middle: { en: 'The middle years' } as LText,
  old: { en: 'Old age' } as LText,
  sushruta: { en: 'Sushruta' } as LText,
  charaka: { en: 'Charaka' } as LText,
  age: { en: 'Age' } as LText,
};

export const LIFE_TITLE: LText = { en: 'Seasons of a Life' };

export const LIFE_TEXT = {
  age: { en: 'Age' } as LText,
  years: { en: '{{n}} years' } as LText,
  birth: { en: 'Birth' } as LText,
  sushruta: { en: 'Sushruta' } as LText,
  charaka: { en: 'Charaka' } as LText,
  stages: {
    child: { en: 'childhood' },
    young: { en: 'the young years' },
    middle: { en: 'the middle years' },
    old: { en: 'old age' },
  } as Record<'child' | 'young' | 'middle' | 'old', LText>,
  ranges: {
    sushruta: { child: { en: 'birth to 16' }, middle: { en: '16 to 70' }, old: { en: 'from 70' } },
    charaka: { young: { en: 'birth to 30' }, middle: { en: '30 to 60' }, old: { en: 'from 60' } },
  } as { sushruta: Record<'child' | 'middle' | 'old', LText>; charaka: Record<'young' | 'middle' | 'old', LText> },
  leads: { en: 'Leading dosha: {{dosha}}' } as LText,
  turning: { en: 'Turning from {{from}} to {{to}}: the two classics draw the line in different places.' } as LText,
  readings: {
    kapha: { en: 'Growth and building, soft tissues, deep sleep, and plenty of colds and congestion.' },
    pitta: { en: 'Drive, ambition and a strong appetite, with the risk of overwork and burning out.' },
    vata: { en: 'The body turns lighter, drier and stiffer; sleep grows lighter and digestion less steady.' },
  } as Record<Dosha, LText>,
  readingsNote: { en: 'Modern teachers’ readings of the classical verse.' } as LText,
  energy: { en: 'Energy used each day, for body size: about {{pct}}% of the adult level' } as LText,
  energyBeyond: { en: 'The study’s oldest people were 95, so it does not cover this age.' } as LText,
  energySource: { en: 'The upright line marks the adult level. Simplified from Pontzer and colleagues (2021), who measured more than 6,000 people.' } as LText,
  figure: { en: 'At {{age}}: {{stage}}' } as LText,
};

// ── The cheat sheet ──────────────────────────────────────────────────
export const SEASON_SHEET = {
  title: { en: 'Your seasons' } as LText,
  six: { en: 'The six seasons where you live' } as LText,
  three: { en: 'Your three seasons' } as LText,
  now: { en: 'now' } as LText,
  from: { en: 'from {{date}}' } as LText,
  nextJunction: { en: 'Next junction: {{from}} to {{to}}, from {{start}} to {{end}}.' } as LText,
  inJunction: { en: 'In a junction now: day {{day}} of 14, {{from}} to {{to}}.' } as LText,
  watch: { en: 'For {{dosha}}: act in {{act}}, watch out in {{watch}}.' } as LText,
  watchNone: { en: 'Take the assessment in Module 4 to see your season to watch.' } as LText,
  change: { en: 'Change your region' } as LText,
};
