/**
 * Dishes for the Thali Builder and the sample menus. Tastes, potency and dosha effects are given for the dish as
 * usually cooked, following the same modern tables as the foods; what a dish contains, and so which diets it suits,
 * is worked out from its ingredients. Cooking fat is left out unless the dish depends on it.
 */
import { dietsFor } from './diets';
import { FOOD_BY_ID } from './foods';
import type { Contains, Course, Cuisine, Dish, Effect, Meal, Taste } from './types';

type Spec = {
  /** Meals: b, l, d, s. */
  m: string;
  /** Global cuisine; Indian when left out. */
  g?: true;
  /** Ingredient food ids, space-separated. */
  i: string;
  t: string;
  v: 'H' | 'C';
  e: [Effect, Effect, Effect];
  note?: string;
};

const MEALS: Record<string, Meal> = { b: 'breakfast', l: 'lunch', d: 'dinner', s: 'snack' };

function D(id: string, course: Course, en: string, hi: string | null, lat: string | null, s: Spec): Dish {
  const ingredients = s.i.split(' ');
  const contains: Contains[] = [];
  for (const f of ingredients) {
    const food = FOOD_BY_ID[f];
    if (!food) throw new Error(`Dish ${id}: unknown ingredient "${f}"`);
    for (const c of food.contains) if (!contains.includes(c)) contains.push(c);
  }
  const cuisine: Cuisine = s.g ? 'global' : 'indian';
  return {
    id,
    name: { en, ...(hi ? { hi } : {}), ...(lat ? { lat } : {}) },
    course,
    meals: s.m.split(' ').map((m) => MEALS[m]!),
    cuisine,
    ingredients,
    tastes: s.t.split(' ') as Taste[],
    virya: s.v === 'H' ? 'heating' : 'cooling',
    effects: { vata: s.e[0], pitta: s.e[1], kapha: s.e[2] },
    ...(s.note ? { note: { en: s.note } } : {}),
    contains,
    diets: dietsFor(contains),
  };
}

export const DISHES: Dish[] = [
  // ── Grains ──────────────────────────────────────────────────────────
  D('steamed-rice', 'grain', 'Steamed rice', 'चावल', 'chawal', { m: 'l d', i: 'white-rice', t: 'sweet', v: 'C', e: [-1, -1, 0] }),
  D('jeera-rice', 'grain', 'Jeera rice', 'जीरा चावल', 'jeera chawal', { m: 'l d', i: 'white-rice cumin', t: 'sweet pungent', v: 'C', e: [-1, -1, 0] }),
  D('lemon-rice', 'grain', 'Lemon rice', 'नींबू चावल', 'nimbu chawal', { m: 'l', i: 'white-rice lime peanuts mustard-seeds curry-leaves turmeric', t: 'sour sweet pungent', v: 'H', e: [-1, 1, 0] }),
  D('curd-rice', 'grain', 'Curd rice', 'दही चावल', 'dahi chawal', {
    m: 'l', i: 'white-rice yogurt mustard-seeds curry-leaves', t: 'sweet sour', v: 'C', e: [-1, 0, 1],
    note: 'Southern India eats curd rice to cool down after spicy food, though Ayurveda counts curd itself as heating; thinned with buttermilk, it is lighter.',
  }),
  D('veg-pulao', 'grain', 'Vegetable pulao', 'सब्ज़ी पुलाव', 'sabzi pulao', { m: 'l d', i: 'white-rice green-peas carrot green-beans cumin bay-leaf cardamom clove', t: 'sweet astringent', v: 'H', e: [-1, 0, 0] }),

  // ── Breads ──────────────────────────────────────────────────────────
  D('chapati', 'bread', 'Chapati (roti)', 'रोटी', 'roti', { m: 'l d', i: 'wheat', t: 'sweet', v: 'C', e: [-1, -1, 1] }),
  D('bajra-roti', 'bread', 'Bajra roti', 'बाजरे की रोटी', 'bajre ki roti', {
    m: 'l d', i: 'pearl-millet', t: 'sweet astringent', v: 'H', e: [1, 1, -1],
    note: 'A cold-season bread in Rajasthan and Gujarat, eaten with ghee and jaggery, which soften its dryness.',
  }),
  D('jowar-bhakri', 'bread', 'Jowar bhakri', 'ज्वार की भाकरी', 'jowar bhakri', { m: 'l d', i: 'sorghum', t: 'sweet astringent', v: 'C', e: [1, -1, -1] }),
  D('ragi-roti', 'bread', 'Ragi roti', 'रागी रोटी', 'ragi roti', { m: 'b l d', i: 'finger-millet', t: 'sweet astringent', v: 'C', e: [1, -1, -1] }),
  D('makki-roti', 'bread', 'Makki ki roti', 'मक्के की रोटी', 'makke ki roti', { m: 'l', i: 'maize', t: 'sweet', v: 'H', e: [1, 1, -1] }),
  D('paratha', 'bread', 'Plain paratha', 'पराठा', 'paratha', { m: 'b l', i: 'wheat', t: 'sweet', v: 'C', e: [-1, 0, 1], note: 'Layered with ghee or oil, so richer and heavier than a chapati.' }),
  D('aloo-paratha', 'bread', 'Aloo paratha', 'आलू पराठा', 'aloo paratha', { m: 'b', i: 'wheat potato cumin coriander-leaves chilli', t: 'sweet pungent', v: 'H', e: [0, 1, 1] }),
  D('methi-thepla', 'bread', 'Methi thepla', 'मेथी थेपला', 'methi thepla', { m: 'b s', i: 'wheat fenugreek-leaves turmeric sesame-seeds', t: 'sweet bitter', v: 'H', e: [-1, 0, 0] }),

  // ── Dals and soups ──────────────────────────────────────────────────
  D('moong-dal', 'dal', 'Moong dal', 'मूँग दाल', 'moong dal', {
    m: 'l d', i: 'mung-dal cumin turmeric asafoetida dry-ginger', t: 'astringent sweet', v: 'C', e: [-1, -1, -1],
    note: 'Light and easy to digest: cooked soft and tempered with cumin, the everyday dal that suits all three doshas.',
  }),
  D('masoor-dal', 'dal', 'Masoor dal', 'मसूर दाल', 'masoor dal', { m: 'l d', i: 'red-lentils cumin turmeric coriander-leaves', t: 'sweet astringent', v: 'C', e: [0, -1, -1] }),
  D('toor-dal-tadka', 'dal', 'Toor dal tadka', 'तूर दाल तड़का', 'arhar dal', { m: 'l', i: 'toor-dal tomato garlic cumin turmeric chilli', t: 'astringent sour pungent', v: 'H', e: [0, 1, -1] }),
  D('sambar', 'dal', 'Sambar', 'सांबर', 'sambar', { m: 'b l d', i: 'toor-dal tamarind drumstick bottle-gourd tomato mustard-seeds fenugreek-seeds curry-leaves asafoetida', t: 'sour astringent pungent', v: 'H', e: [-1, 1, 0] }),
  D('pepper-rasam', 'dal', 'Pepper rasam', 'रसम', 'rasam', {
    m: 'l d', i: 'toor-dal tamarind tomato black-pepper cumin curry-leaves asafoetida', t: 'sour pungent', v: 'H', e: [-1, 1, -1],
    note: 'A thin, peppery broth, eaten with rice or sipped like soup, and a southern standby when a cold is coming.',
  }),
  D('kadhi', 'dal', 'Kadhi', 'कढ़ी', 'kadhi', { m: 'l', i: 'yogurt chana-dal fenugreek-seeds cumin curry-leaves turmeric', t: 'sour astringent', v: 'H', e: [-1, 1, 0], note: 'Yogurt and gram flour simmered together: sour and warming, a Vata favourite.' }),
  D('rajma', 'dal', 'Rajma', 'राजमा', 'rajma', {
    m: 'l', i: 'kidney-beans tomato onion garlic fresh-ginger cumin', t: 'sweet astringent sour', v: 'H', e: [1, 0, 0],
    note: 'Heavy: soak the beans overnight, cook them until very soft and keep the portion small, especially for Vata.',
  }),
  D('chole', 'dal', 'Chole', 'छोले', 'chole', { m: 'l', i: 'chickpeas tomato onion garlic fresh-ginger cumin coriander-seed', t: 'astringent sweet sour', v: 'H', e: [1, 1, 0] }),
  D('dal-makhani', 'dal', 'Dal makhani', 'दाल मखनी', 'dal makhani', {
    m: 'l d', i: 'urad-dal kidney-beans butter cream tomato garlic fresh-ginger', t: 'sweet sour', v: 'H', e: [-1, 1, 2],
    note: 'Rich and slow-cooked: a feast dish rather than an everyday one, and heavy for Kapha.',
  }),
  D('lentil-soup', 'soup', 'Red lentil soup', null, null, { m: 'l d', g: true, i: 'red-lentils carrot celery cumin turmeric', t: 'sweet astringent', v: 'C', e: [0, -1, -1] }),
  D('mung-soup', 'soup', 'Mung bean soup', null, null, { m: 'l d', g: true, i: 'whole-mung cumin dry-ginger black-pepper coriander-leaves', t: 'astringent sweet', v: 'C', e: [0, -1, -1] }),
  D('vegetable-soup', 'soup', 'Vegetable soup', null, null, { m: 'l d', g: true, i: 'zucchini green-beans celery coriander-leaves black-pepper', t: 'sweet astringent', v: 'C', e: [0, -1, -1] }),
  D('pumpkin-soup', 'soup', 'Pumpkin and coconut soup', null, null, { m: 'l d', g: true, i: 'pumpkin coconut-milk cumin black-pepper', t: 'sweet', v: 'C', e: [-1, -1, 1] }),
  D('barley-soup', 'soup', 'Barley and vegetable soup', null, null, { m: 'l d', g: true, i: 'barley carrot celery black-pepper', t: 'sweet astringent', v: 'C', e: [0, -1, -1] }),
  D('chicken-soup', 'soup', 'Clear chicken soup', null, null, { m: 'l d', g: true, i: 'chicken carrot celery black-pepper fresh-ginger', t: 'sweet pungent', v: 'H', e: [-1, 0, -1] }),

  // ── Sabzis and curries ──────────────────────────────────────────────
  D('lauki-sabzi', 'vegetable', 'Lauki sabzi (bottle gourd)', 'लौकी की सब्ज़ी', 'lauki ki sabzi', { m: 'l d', i: 'bottle-gourd cumin turmeric coriander-leaves', t: 'sweet', v: 'C', e: [-1, -1, 0] }),
  D('bhindi-sabzi', 'vegetable', 'Bhindi sabzi (okra)', 'भिंडी की सब्ज़ी', 'bhindi ki sabzi', { m: 'l d', i: 'okra cumin turmeric coriander-seed', t: 'sweet astringent', v: 'C', e: [-1, -1, 0] }),
  D('karela-sabzi', 'vegetable', 'Karela sabzi (bitter gourd)', 'करेले की सब्ज़ी', 'karele ki sabzi', { m: 'l', i: 'bitter-gourd fennel turmeric coriander-seed', t: 'bitter', v: 'C', e: [1, -1, -1] }),
  D('pumpkin-sabzi', 'vegetable', 'Kaddu sabzi (pumpkin)', 'कद्दू की सब्ज़ी', 'kaddu ki sabzi', { m: 'l d', i: 'pumpkin fenugreek-seeds jaggery turmeric', t: 'sweet', v: 'H', e: [-1, 0, 1] }),
  D('mixed-veg', 'vegetable', 'Mixed vegetable sabzi', 'मिक्स सब्ज़ी', 'mix veg', { m: 'l d', i: 'carrot green-beans green-peas cauliflower cumin turmeric', t: 'sweet astringent', v: 'C', e: [0, -1, -1] }),
  D('aloo-gobi', 'vegetable', 'Aloo gobi', 'आलू गोभी', 'aloo gobhi', { m: 'l d', i: 'potato cauliflower tomato turmeric cumin fresh-ginger', t: 'sweet astringent', v: 'C', e: [1, 0, 0] }),
  D('palak-paneer', 'vegetable', 'Palak paneer', 'पालक पनीर', 'palak paneer', { m: 'l d', i: 'spinach paneer onion garlic fresh-ginger cumin', t: 'astringent sweet', v: 'C', e: [-1, 0, 1] }),
  D('matar-paneer', 'vegetable', 'Matar paneer', 'मटर पनीर', 'matar paneer', { m: 'l d', i: 'green-peas paneer tomato onion fresh-ginger', t: 'sweet', v: 'C', e: [0, 0, 1] }),
  D('baingan-bharta', 'vegetable', 'Baingan bharta', 'बैंगन का भरता', 'baingan bharta', { m: 'l', i: 'eggplant onion tomato garlic chilli', t: 'pungent sour', v: 'H', e: [1, 1, -1] }),
  D('beans-poriyal', 'vegetable', 'Beans poriyal', 'बीन्स पोरियल', 'beans poriyal', { m: 'l d', i: 'green-beans coconut mustard-seeds curry-leaves', t: 'sweet astringent', v: 'C', e: [0, -1, 0] }),
  D('cabbage-thoran', 'vegetable', 'Cabbage thoran', 'पत्तागोभी थोरन', 'cabbage thoran', { m: 'l d', i: 'cabbage coconut mustard-seeds turmeric curry-leaves', t: 'sweet astringent', v: 'C', e: [0, -1, 0] }),
  D('avial', 'vegetable', 'Avial', 'अवियल', 'avial', { m: 'l', i: 'raw-banana ash-gourd drumstick green-beans coconut yogurt curry-leaves cumin', t: 'sweet sour', v: 'C', e: [-1, -1, 0] }),
  D('sarson-saag', 'vegetable', 'Sarson ka saag', 'सरसों का साग', 'sarson ka saag', { m: 'l', i: 'mustard-greens spinach garlic fresh-ginger chilli', t: 'pungent bitter', v: 'H', e: [0, 1, -1] }),
  D('chicken-curry', 'vegetable', 'Chicken curry', 'चिकन करी', 'chicken curry', { m: 'l d', i: 'chicken onion tomato garlic fresh-ginger turmeric cumin coriander-seed', t: 'sweet pungent', v: 'H', e: [-1, 1, 0] }),
  D('chicken-ishtu', 'vegetable', 'Chicken stew (Kerala ishtu)', 'चिकन इश्टू', 'chicken ishtu', {
    m: 'l d', i: 'chicken coconut-milk black-pepper cardamom cinnamon curry-leaves onion', t: 'sweet pungent', v: 'H', e: [-1, 0, 0],
    note: 'Mild and coconut-based, so gentler on Pitta than a chilli-hot curry.',
  }),
  D('fish-curry', 'vegetable', 'Fish curry', 'मछली करी', 'machhli curry', { m: 'l', i: 'freshwater-fish coconut-milk tamarind turmeric chilli onion garlic curry-leaves', t: 'sour pungent sweet', v: 'H', e: [-1, 1, 0] }),
  D('egg-curry', 'vegetable', 'Egg curry', 'अंडा करी', 'anda curry', { m: 'l d', i: 'eggs onion tomato garlic fresh-ginger turmeric', t: 'sweet sour pungent', v: 'H', e: [-1, 1, 0] }),
  D('mutton-curry', 'vegetable', 'Mutton curry', 'मटन करी', 'mutton curry', { m: 'l', i: 'goat-meat onion garlic fresh-ginger cinnamon clove turmeric', t: 'sweet pungent', v: 'H', e: [-1, 1, 1], note: 'Heavy and warming: a cold-season dish, and best at lunch.' }),

  // ── Raitas and salads ───────────────────────────────────────────────
  D('cucumber-raita', 'raita', 'Cucumber raita', 'खीरे का रायता', 'kheere ka raita', {
    m: 'l', i: 'yogurt cucumber cumin mint', t: 'sour sweet', v: 'C', e: [-1, 0, 1],
    note: 'Curd is heating, but cucumber, mint and roasted cumin make a gentler side; Kapha types keep it to a spoonful.',
  }),
  D('boondi-raita', 'raita', 'Boondi raita', 'बूँदी रायता', 'boondi raita', { m: 'l', i: 'yogurt chana-dal cumin black-salt', t: 'sour salty', v: 'H', e: [-1, 1, 1] }),
  D('kachumber', 'salad', 'Kachumber salad', 'कचूमर', 'kachumber', { m: 'l', i: 'cucumber tomato onion lime coriander-leaves', t: 'sweet sour astringent', v: 'C', e: [1, 0, -1] }),
  D('sprouts-salad', 'salad', 'Sprouted mung salad', 'अंकुरित मूँग सलाद', 'ankurit moong salad', { m: 'b l s', i: 'mung-sprouts cucumber tomato lime coriander-leaves', t: 'astringent sour', v: 'C', e: [1, -1, -1] }),
  D('carrot-salad', 'salad', 'Carrot koshimbir', 'गाजर कोशिंबीर', 'gajar koshimbir', { m: 'l', i: 'carrot peanuts lime coriander-leaves mustard-seeds', t: 'sweet sour', v: 'H', e: [0, 0, -1] }),
  D('green-salad', 'salad', 'Green salad', null, null, { m: 'l d', g: true, i: 'lettuce cucumber olive-oil lime', t: 'bitter astringent', v: 'C', e: [1, -1, -1] }),

  // ── Chutneys and pickles ────────────────────────────────────────────
  D('mint-chutney', 'chutney', 'Mint-coriander chutney', 'पुदीना-धनिया चटनी', 'pudina chutney', { m: 'b l d s', i: 'mint coriander-leaves lime cumin', t: 'pungent bitter sour', v: 'C', e: [0, -1, -1] }),
  D('coconut-chutney', 'chutney', 'Coconut chutney', 'नारियल की चटनी', 'nariyal chutney', { m: 'b l', i: 'coconut chana-dal mustard-seeds curry-leaves', t: 'sweet', v: 'C', e: [-1, -1, 1] }),
  D('amla-chutney', 'chutney', 'Amla chutney', 'आँवले की चटनी', 'aanvle ki chutney', { m: 'l d', i: 'amla coriander-leaves cumin rock-salt', t: 'sour astringent', v: 'C', e: [-1, -1, -1] }),
  D('tamarind-chutney', 'chutney', 'Tamarind-date chutney', 'इमली की चटनी', 'imli chutney', { m: 'l s', i: 'tamarind dates jaggery dry-ginger cumin', t: 'sour sweet', v: 'H', e: [-1, 1, 1] }),
  D('mango-pickle', 'pickle', 'Mango pickle', 'आम का अचार', 'aam ka achar', { m: 'l', i: 'pickle mustard-oil fenugreek-seeds', t: 'sour salty pungent', v: 'H', e: [-1, 2, 1] }),
  D('ginger-lime-pickle', 'pickle', 'Ginger-lime pickle', 'अदरक-नींबू अचार', 'adrak nimbu achar', {
    m: 'l d', i: 'fresh-ginger lime rock-salt', t: 'pungent sour salty', v: 'H', e: [-1, 1, -1],
    note: 'Fresh ginger with lime and rock salt: a few slivers before the meal are a traditional way to wake up the appetite.',
  }),

  // ── Sweets ──────────────────────────────────────────────────────────
  D('kheer', 'sweet', 'Rice kheer', 'खीर', 'kheer', { m: 'l d', i: 'milk white-rice sugar cardamom', t: 'sweet', v: 'C', e: [-1, -1, 1] }),
  D('sooji-halwa', 'sweet', 'Sooji halwa (sheera)', 'सूजी हलवा', 'sooji halwa', { m: 'b l', i: 'semolina ghee sugar cardamom', t: 'sweet', v: 'C', e: [-1, -1, 2] }),
  D('date-laddu', 'sweet', 'Date and almond laddu', 'खजूर के लड्डू', 'khajoor laddu', { m: 's', i: 'dates almonds cardamom', t: 'sweet', v: 'C', e: [-1, 0, 1] }),
  D('til-laddu', 'sweet', 'Til-gur laddu', 'तिल-गुड़ लड्डू', 'til gur laddu', {
    m: 's', i: 'sesame-seeds jaggery', t: 'sweet', v: 'H', e: [-2, 1, 1],
    note: 'A cold-season sweet, made for Makar Sankranti in many parts of India.',
  }),
  D('coconut-laddu', 'sweet', 'Coconut laddu', 'नारियल के लड्डू', 'nariyal laddu', { m: 's', i: 'coconut rock-sugar cardamom', t: 'sweet', v: 'C', e: [-1, -2, 1] }),

  // ── Drinks ──────────────────────────────────────────────────────────
  D('spiced-buttermilk', 'drink', 'Spiced buttermilk (masala chaas)', 'मसाला छाछ', 'masala chhachh', { m: 'l', i: 'buttermilk cumin rock-salt mint', t: 'sour astringent', v: 'H', e: [-1, 0, -1] }),
  D('sweet-lassi', 'drink', 'Sweet lassi', 'मीठी लस्सी', 'meethi lassi', { m: 'l s', i: 'yogurt sugar cardamom', t: 'sweet sour', v: 'C', e: [-1, 0, 1], note: 'Sweet and thinned, it cools after a hot day; Kapha types skip it.' }),
  D('masala-chai', 'drink', 'Masala chai', 'मसाला चाय', 'masala chai', { m: 'b s', i: 'black-tea milk dry-ginger cardamom sugar', t: 'sweet astringent pungent', v: 'H', e: [0, 1, 0] }),
  D('ginger-tea', 'drink', 'Fresh ginger tea', 'अदरक का पानी', 'adrak ka pani', { m: 'b s', i: 'fresh-ginger', t: 'pungent', v: 'H', e: [-1, 1, -1] }),
  D('ccf-tea', 'drink', 'Cumin, coriander and fennel tea', 'जीरा-धनिया-सौंफ़ पानी', 'jeera dhaniya saunf pani', {
    m: 'b l d s', i: 'cumin coriander-seed fennel', t: 'pungent bitter sweet', v: 'C', e: [-1, -1, -1],
    note: 'A modern Ayurvedic favourite for every dosha: a teaspoon of the three seeds simmered in water and sipped through the day.',
  }),
  D('golden-milk', 'drink', 'Turmeric milk (haldi doodh)', 'हल्दी वाला दूध', 'haldi doodh', { m: 'd s', i: 'milk turmeric dry-ginger black-pepper', t: 'sweet bitter', v: 'H', e: [-1, 0, 0] }),

  // ── Breakfasts, one-pot meals and snacks ────────────────────────────
  D('kitchari', 'one-pot', 'Kitchari', 'खिचड़ी', 'khichdi', {
    m: 'l d', i: 'white-rice mung-dal cumin turmeric dry-ginger', t: 'sweet astringent', v: 'C', e: [-1, -1, -1],
    note: 'Rice and split mung cooked soft together: light, nourishing and suited to every dosha, which is why Ayurveda turns to it when digestion needs a rest.',
  }),
  D('millet-kitchari', 'one-pot', 'Millet kitchari', 'कंगनी खिचड़ी', 'kangni khichdi', { m: 'l d', i: 'foxtail-millet mung-dal cumin turmeric black-pepper', t: 'sweet astringent', v: 'C', e: [0, -1, -1] }),
  D('dalia', 'breakfast', 'Vegetable dalia', 'सब्ज़ी दलिया', 'sabzi dalia', { m: 'b d', i: 'wheat green-peas carrot cumin', t: 'sweet', v: 'C', e: [-1, -1, 0] }),
  D('upma', 'breakfast', 'Upma', 'उपमा', 'upma', { m: 'b', i: 'semolina green-peas chana-dal mustard-seeds curry-leaves', t: 'sweet', v: 'C', e: [-1, -1, 1] }),
  D('poha', 'breakfast', 'Poha', 'पोहा', 'poha', { m: 'b s', i: 'flattened-rice green-peas peanuts mustard-seeds curry-leaves turmeric coriander-leaves', t: 'sweet', v: 'C', e: [0, -1, 0] }),
  D('idli', 'breakfast', 'Idli', 'इडली', 'idli', { m: 'b', i: 'white-rice urad-dal', t: 'sweet sour', v: 'H', e: [-1, 1, 0], note: 'Steamed and fermented: light for most people, a little sour for Pitta.' }),
  D('dosa', 'breakfast', 'Plain dosa', 'डोसा', 'dosa', { m: 'b d', i: 'white-rice urad-dal', t: 'sweet sour', v: 'H', e: [-1, 1, 0] }),
  D('besan-chilla', 'breakfast', 'Besan chilla', 'बेसन चीला', 'besan cheela', { m: 'b s', i: 'chana-dal tomato coriander-leaves ajwain turmeric', t: 'astringent sweet', v: 'H', e: [1, 0, -1] }),
  D('moong-chilla', 'breakfast', 'Moong dal chilla', 'मूँग दाल चीला', 'moong dal cheela', { m: 'b s', i: 'mung-dal cumin coriander-leaves', t: 'astringent sweet', v: 'C', e: [0, -1, -1] }),
  D('ragi-porridge', 'breakfast', 'Ragi porridge', 'रागी दलिया', 'ragi malt', { m: 'b', i: 'finger-millet jaggery cardamom', t: 'sweet astringent', v: 'C', e: [0, -1, 0] }),
  D('egg-bhurji', 'breakfast', 'Egg bhurji', 'अंडा भुर्जी', 'anda bhurji', { m: 'b', i: 'eggs onion tomato turmeric chilli', t: 'sweet pungent', v: 'H', e: [-1, 1, 0] }),
  D('dhokla', 'snack', 'Dhokla', 'ढोकला', 'dhokla', { m: 'b s', i: 'chana-dal mustard-seeds curry-leaves lime', t: 'sour sweet', v: 'H', e: [0, 1, -1] }),
  D('roasted-chana', 'snack', 'Roasted chana', 'भुने चने', 'bhune chane', { m: 's', i: 'black-chickpeas', t: 'astringent sweet', v: 'C', e: [1, -1, -1] }),
  D('bhel', 'snack', 'Bhel', 'भेल', 'bhel', { m: 's', i: 'puffed-rice tomato onion coriander-leaves tamarind', t: 'sour sweet', v: 'C', e: [1, 0, -1] }),
  D('soaked-nuts', 'snack', 'Soaked almonds and raisins', 'भीगे बादाम और किशमिश', 'bhige badam kishmish', { m: 'b s', i: 'almonds raisins', t: 'sweet', v: 'H', e: [-1, 0, 1] }),
  D('spiced-popcorn', 'snack', 'Spiced popcorn', null, null, { m: 's', g: true, i: 'maize black-pepper turmeric', t: 'sweet pungent', v: 'H', e: [1, 1, -1] }),
  D('oats-porridge', 'breakfast', 'Warm oat porridge', null, null, { m: 'b', g: true, i: 'oats raisins cardamom', t: 'sweet', v: 'H', e: [-1, 0, 1] }),
  D('stewed-apples', 'breakfast', 'Stewed apples with cinnamon', null, null, { m: 'b s', g: true, i: 'apple cinnamon clove', t: 'sweet astringent', v: 'H', e: [-1, 0, -1] }),
  D('buckwheat-porridge', 'breakfast', 'Buckwheat porridge with apple', null, null, { m: 'b', g: true, i: 'buckwheat apple cinnamon', t: 'astringent sweet', v: 'H', e: [1, 1, -1] }),
  D('scrambled-eggs', 'breakfast', 'Scrambled eggs with herbs', null, null, { m: 'b', g: true, i: 'eggs black-pepper coriander-leaves', t: 'sweet', v: 'H', e: [-1, 1, 0] }),
  D('tofu-scramble', 'breakfast', 'Tofu scramble with spinach', null, null, { m: 'b', g: true, i: 'tofu spinach turmeric black-pepper', t: 'sweet astringent', v: 'H', e: [0, 0, 0] }),
  D('shakshuka', 'breakfast', 'Shakshuka (eggs in tomato sauce)', null, null, { m: 'b l', g: true, i: 'eggs tomato bell-pepper onion garlic cumin', t: 'sour sweet', v: 'H', e: [0, 1, 0] }),

  // ── Global mains ────────────────────────────────────────────────────
  D('quinoa-bowl', 'main', 'Quinoa bowl with roast vegetables', null, null, { m: 'l d', g: true, i: 'quinoa zucchini broccoli chickpeas coriander-leaves', t: 'sweet astringent', v: 'C', e: [0, -1, -1] }),
  D('rice-bowl', 'main', 'Rice bowl with tofu and greens', null, null, { m: 'l d', g: true, i: 'white-rice tofu broccoli zucchini sesame-seeds', t: 'sweet astringent', v: 'C', e: [0, -1, 0] }),
  D('pasta-vegetables', 'main', 'Pasta with vegetables', null, null, { m: 'l d', g: true, i: 'pasta zucchini bell-pepper tomato garlic olive-oil', t: 'sweet sour', v: 'C', e: [0, 0, 1] }),
  D('chicken-stew', 'main', 'Chicken and vegetable stew', null, null, { m: 'l d', g: true, i: 'chicken carrot celery potato black-pepper bay-leaf', t: 'sweet', v: 'H', e: [-1, 0, 0] }),
  D('baked-fish', 'main', 'Baked fish with lemon and greens', null, null, { m: 'l d', g: true, i: 'freshwater-fish lime black-pepper green-beans', t: 'sweet sour', v: 'H', e: [-1, 1, 0] }),
  D('sweet-potato-stew', 'main', 'Sweet potato and lentil stew', null, null, { m: 'l d', g: true, i: 'sweet-potato red-lentils coconut-milk cumin fresh-ginger', t: 'sweet', v: 'C', e: [-1, -1, 0] }),
  D('stir-fry', 'main', 'Vegetable stir-fry with rice', null, null, { m: 'l d', g: true, i: 'white-rice broccoli bell-pepper cabbage fresh-ginger garlic soy-sauce', t: 'sweet pungent salty', v: 'H', e: [0, 0, -1] }),
];

export const DISH_BY_ID: Record<string, Dish> = Object.fromEntries(DISHES.map((d) => [d.id, d]));
