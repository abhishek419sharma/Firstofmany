/**
 * The food database: about 180 foods with their tastes, potency, post-digestive effect, qualities and effect on
 * each dosha. Energetics follow the standard tables of modern Ayurvedic authors and, for the classical foods,
 * Charaka's chapter on food and drink (Charaka Samhita, Sutrasthana ch. 27). Foods the classical texts do not
 * describe are tagged Modern. Notes cite a chapter only where it was checked (docs/05-source-checks.md).
 */
import type { GunaId } from '../visuals/m02';
import { dietsFor } from './diets';
import type { Contains, Effect, Food, FoodCategory, Taste } from './types';

type Spec = {
  /** Sanskrit name: Devanagari, IAST. */
  sa?: [string, string];
  aka?: string[];
  /** Tastes, strongest first, space-separated. */
  t: string;
  /** Heating or cooling; doubled for strongly. */
  v: 'H' | 'C' | 'HH' | 'CC';
  /** Post-digestive effect: sweet, sour or pungent. */
  p: 'S' | 'A' | 'P';
  /** Qualities, space-separated guna ids. */
  q: string;
  /** Effect on Vata, Pitta, Kapha. */
  e: [Effect, Effect, Effect];
  /** Contains, beyond what the category implies: root, allium, gluten, honey. */
  c?: string;
  /** Not among the foods the classical texts describe. */
  later?: true;
  /** Energetics follow the classical texts (C), or the texts and modern authors (CM). Default: modern authors. */
  src?: 'C' | 'CM';
  note?: string;
};

const BY_CATEGORY: Partial<Record<FoodCategory, Contains>> = { dairy: 'dairy', meat: 'meat', 'fish-seafood': 'fish', eggs: 'egg' };
const TOKEN: Record<string, Contains> = { root: 'root-vegetable', allium: 'onion-garlic', gluten: 'gluten', honey: 'honey', dairy: 'dairy' };
const VIPAKA = { S: 'sweet', A: 'sour', P: 'pungent' } as const;

function F(id: string, category: FoodCategory, en: string, hi: string, lat: string | null, s: Spec): Food {
  const contains: Contains[] = [];
  const implied = BY_CATEGORY[category];
  if (implied) contains.push(implied);
  for (const tok of (s.c ?? '').split(' ').filter(Boolean)) {
    const c = TOKEN[tok];
    if (!c) throw new Error(`Unknown contains token "${tok}" in ${id}`);
    if (!contains.includes(c)) contains.push(c);
  }
  return {
    id,
    name: { en, hi, ...(lat ? { lat } : {}), ...(s.sa ? { sa: { deva: s.sa[0], iast: s.sa[1] } } : {}) },
    ...(s.aka ? { aliases: s.aka } : {}),
    category,
    tastes: s.t.split(' ') as Taste[],
    virya: s.v.startsWith('H') ? 'heating' : 'cooling',
    ...(s.v.length === 2 ? { strong: true } : {}),
    vipaka: VIPAKA[s.p],
    qualities: s.q.split(' ') as GunaId[],
    effects: { vata: s.e[0], pitta: s.e[1], kapha: s.e[2] },
    ...(s.note ? { note: { en: s.note } } : {}),
    contains,
    diets: dietsFor(contains),
    era: s.later ? 'later' : 'classical',
    tags: s.later ? ['modern'] : s.src === 'C' ? ['classical'] : s.src === 'CM' ? ['classical', 'modern'] : ['modern'],
  };
}

export const FOODS: Food[] = [
  // ── Grains ──────────────────────────────────────────────────────────
  F('white-rice', 'grains', 'White rice', 'चावल', 'chawal', {
    sa: ['शालि', 'śāli'], t: 'sweet', v: 'C', p: 'S', q: 'laghu snigdha mridu', e: [-1, -1, 0], src: 'CM', aka: ['basmati', 'sona masoori', 'rice'],
    note: 'Rice is the staple grain of the classical texts, and Charaka puts shali rice on his list of foods for daily use (Sutrasthana ch. 5). Lighter kinds such as basmati suit most people; Kapha types keep portions modest.',
  }),
  F('red-rice', 'grains', 'Red rice', 'लाल चावल', 'laal chawal', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu', e: [-1, -1, 0], aka: ['matta rice'] }),
  F('brown-rice', 'grains', 'Brown rice', 'ब्राउन राइस', null, {
    t: 'sweet', v: 'H', p: 'S', q: 'guru', e: [-1, 1, 1],
    note: 'Unpolished rice is heavier and warmer than white, by modern accounts. Well cooked, it suits Vata.',
  }),
  F('wheat', 'grains', 'Wheat (whole)', 'गेहूँ', 'gehun', {
    sa: ['गोधूम', 'godhūma'], t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha sthira', e: [-1, -1, 1], c: 'gluten', src: 'CM', aka: ['atta', 'chapati flour'],
    note: 'Charaka lists wheat among the sweet foods that do not raise Kapha (Sutrasthana ch. 26), yet modern teachers count it heavy. Kapha types go easy on large portions, especially as bread.',
  }),
  F('barley', 'grains', 'Barley', 'जौ', 'jau', {
    sa: ['यव', 'yava'], t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu ruksha', e: [1, -1, -1], c: 'gluten', src: 'C',
    note: 'On Charaka’s list of foods for daily use (Sutrasthana ch. 5), and among the sweet foods that do not raise Kapha (ch. 26). Dry and light, so Vata types cook it soft with a little ghee.',
  }),
  F('oats', 'grains', 'Oats', 'जई', 'jai', {
    t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, -1, 1], later: true,
    note: 'Cooked into a warm porridge, oats calm Vata. Dry, uncooked oats are rough and light, and suit Vata far less.',
  }),
  F('pearl-millet', 'grains', 'Pearl millet (bajra)', 'बाजरा', 'bajra', { t: 'sweet astringent', v: 'H', p: 'S', q: 'laghu ruksha', e: [1, 1, -1], later: true, note: 'A cold-season grain in north-west India, warming and drying. Eat it with ghee if you are Vata.' }),
  F('finger-millet', 'grains', 'Finger millet (ragi)', 'रागी', 'ragi', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu ruksha', e: [1, -1, -1], later: true, aka: ['nachni', 'mandua'] }),
  F('sorghum', 'grains', 'Sorghum (jowar)', 'ज्वार', 'jowar', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu ruksha', e: [1, -1, -1], later: true }),
  F('foxtail-millet', 'grains', 'Foxtail millet (kangni)', 'कंगनी', 'kangni', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu ruksha', e: [1, -1, -1], later: true, aka: ['thinai', 'navane'] }),
  F('barnyard-millet', 'grains', 'Barnyard millet (samak)', 'सामक', 'samak', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu ruksha', e: [1, -1, -1], later: true, aka: ['sanwa', 'vrat ke chawal'] }),
  F('maize', 'grains', 'Corn (maize)', 'मक्का', 'makka', { t: 'sweet', v: 'H', p: 'S', q: 'laghu ruksha', e: [1, 1, -1], later: true, aka: ['sweetcorn', 'popcorn'], note: 'Arrived from the Americas long after the classical texts.' }),
  F('quinoa', 'grains', 'Quinoa', 'क्विनोआ', null, { t: 'sweet astringent', v: 'H', p: 'S', q: 'laghu', e: [-1, 0, -1], later: true }),
  F('buckwheat', 'grains', 'Buckwheat (kuttu)', 'कुट्टू', 'kuttu', { t: 'astringent sweet', v: 'H', p: 'P', q: 'laghu ruksha', e: [1, 1, -1], later: true }),
  F('semolina', 'grains', 'Semolina (sooji)', 'सूजी', 'sooji', { t: 'sweet', v: 'C', p: 'S', q: 'guru', e: [-1, -1, 1], c: 'gluten', later: true, aka: ['rava'] }),
  F('flattened-rice', 'grains', 'Flattened rice (poha)', 'पोहा', 'poha', { t: 'sweet', v: 'C', p: 'S', q: 'laghu', e: [0, -1, 0], aka: ['aval', 'chivda'] }),
  F('puffed-rice', 'grains', 'Puffed rice (murmura)', 'मुरमुरे', 'murmure', { t: 'sweet', v: 'C', p: 'S', q: 'laghu ruksha', e: [1, -1, -1], aka: ['mamra', 'kurmura'] }),
  F('sago', 'grains', 'Sago pearls (sabudana)', 'साबूदाना', 'sabudana', { t: 'sweet', v: 'C', p: 'S', q: 'guru picchila', e: [0, -1, 1], later: true, aka: ['tapioca pearls'], note: 'Made from cassava, a plant from the Americas.' }),
  F('amaranth-grain', 'grains', 'Amaranth grain (rajgira)', 'राजगिरा', 'rajgira', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu ruksha', e: [1, -1, -1], later: true }),
  F('yeasted-bread', 'grains', 'Bread (yeasted)', 'ब्रेड', null, {
    t: 'sweet sour', v: 'H', p: 'A', q: 'guru', e: [1, 1, 1], c: 'gluten', later: true, aka: ['toast', 'sandwich bread'],
    note: 'Modern authors count yeasted bread heavy and fermenting. Fresh flatbreads are the traditional alternative.',
  }),
  F('pasta', 'grains', 'Pasta', 'पास्ता', null, { t: 'sweet', v: 'C', p: 'S', q: 'guru', e: [-1, -1, 1], c: 'gluten', later: true, aka: ['noodles', 'spaghetti'] }),

  // ── Pulses ──────────────────────────────────────────────────────────
  F('mung-dal', 'pulses', 'Mung dal (split, hulled)', 'मूँग दाल', 'moong dal', {
    sa: ['मुद्ग', 'mudga'], t: 'astringent sweet', v: 'C', p: 'P', q: 'laghu ruksha shita', e: [0, -1, -1], src: 'C', aka: ['moong', 'yellow mung', 'split green gram'],
    note: 'Charaka calls mung the best of the pulses (Sutrasthana ch. 27). Dry and light, it can unsettle Vata on its own; split, hulled and cooked soft with ghee, cumin and ginger, it suits Vata too, which is why kitchari is the classic easy meal.',
  }),
  F('whole-mung', 'pulses', 'Whole mung beans', 'साबुत मूँग', 'sabut moong', { t: 'sweet astringent', v: 'C', p: 'P', q: 'laghu ruksha', e: [0, -1, -1], aka: ['green gram'], note: 'Soak overnight and cook well: the skins make them a little harder to digest than split mung.' }),
  F('mung-sprouts', 'pulses', 'Sprouted mung', 'अंकुरित मूँग', 'ankurit moong', { t: 'astringent sweet', v: 'C', p: 'P', q: 'laghu ruksha', e: [1, -1, -1], later: true, aka: ['bean sprouts'], note: 'Raw sprouts are light but rough for Vata. Steam them, or stir them into a warm dish.' }),
  F('red-lentils', 'pulses', 'Red lentils (masoor dal)', 'मसूर दाल', 'masoor dal', { sa: ['मसूर', 'masūra'], t: 'sweet astringent', v: 'C', p: 'P', q: 'laghu ruksha', e: [1, -1, -1], aka: ['masur'] }),
  F('toor-dal', 'pulses', 'Pigeon peas (toor dal)', 'तूर दाल', 'toor dal', { sa: ['आढकी', 'āḍhakī'], t: 'astringent sweet', v: 'H', p: 'P', q: 'laghu ruksha', e: [1, 0, -1], aka: ['arhar', 'tuvar'] }),
  F('chana-dal', 'pulses', 'Split chickpeas (chana dal)', 'चना दाल', 'chana dal', {
    sa: ['चणक', 'caṇaka'], t: 'sweet astringent', v: 'C', p: 'P', q: 'guru ruksha', e: [1, -1, -1], aka: ['bengal gram', 'besan', 'gram flour'],
    note: 'Ground into gram flour (besan), it binds pakoras, chillas and kadhi.',
  }),
  F('black-chickpeas', 'pulses', 'Black chickpeas (kala chana)', 'काला चना', 'kala chana', { t: 'sweet astringent', v: 'C', p: 'P', q: 'guru ruksha', e: [1, -1, -1], aka: ['desi chana'] }),
  F('chickpeas', 'pulses', 'Chickpeas (kabuli chana)', 'काबुली चना', 'kabuli chana', {
    t: 'sweet astringent', v: 'C', p: 'P', q: 'guru ruksha', e: [1, -1, -1], aka: ['garbanzo', 'hummus', 'chole'],
    note: 'Heavy and drying: soak well, cook until soft and add cumin or asafoetida, especially for Vata.',
  }),
  F('urad-dal', 'pulses', 'Black gram (urad dal)', 'उड़द दाल', 'urad dal', {
    sa: ['माष', 'māṣa'], t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 1], src: 'CM', aka: ['urad', 'black lentils'],
    note: 'Heavy and nourishing. Charaka lists black gram among the foods not to eat every day (Sutrasthana ch. 5).',
  }),
  F('kidney-beans', 'pulses', 'Kidney beans (rajma)', 'राजमा', 'rajma', { t: 'sweet astringent', v: 'C', p: 'P', q: 'guru ruksha', e: [2, -1, 0], later: true, note: 'From the Americas. Heavy and gas-forming: soak, cook thoroughly and spice well.' }),
  F('black-eyed-peas', 'pulses', 'Black-eyed peas (lobia)', 'लोबिया', 'lobia', { t: 'sweet astringent', v: 'C', p: 'P', q: 'guru ruksha', e: [1, -1, -1], later: true, aka: ['chawli', 'cowpeas'] }),
  F('horse-gram', 'pulses', 'Horse gram (kulthi)', 'कुलथी', 'kulthi', {
    sa: ['कुलत्थ', 'kulattha'], t: 'astringent', v: 'HH', p: 'A', q: 'laghu ruksha tikshna', e: [-1, 2, -1], aka: ['kollu', 'hurali'],
    note: 'One of the hottest pulses: traditionally a cold-season food, avoided in summer and by Pitta types.',
  }),
  F('green-peas', 'pulses', 'Green peas', 'हरी मटर', 'hari matar', { t: 'sweet astringent', v: 'C', p: 'S', q: 'guru ruksha', e: [1, -1, -1], later: true, aka: ['matar'] }),
  F('tofu', 'pulses', 'Tofu', 'टोफ़ू', null, { t: 'sweet astringent', v: 'C', p: 'S', q: 'guru shita', e: [0, -1, 1], later: true, aka: ['bean curd', 'soy'], note: 'Best warm and well spiced for Vata and Kapha.' }),

  // ── Vegetables ──────────────────────────────────────────────────────
  F('bottle-gourd', 'vegetables', 'Bottle gourd (lauki)', 'लौकी', 'lauki', { sa: ['अलाबू', 'alābū'], t: 'sweet', v: 'C', p: 'S', q: 'laghu drava', e: [-1, -1, 0], aka: ['doodhi', 'calabash'] }),
  F('ash-gourd', 'vegetables', 'Ash gourd (petha)', 'पेठा', 'petha', { sa: ['कूष्माण्ड', 'kūṣmāṇḍa'], t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -2, 1], aka: ['winter melon'] }),
  F('pumpkin', 'vegetables', 'Pumpkin (kaddu)', 'कद्दू', 'kaddu', { t: 'sweet', v: 'C', p: 'S', q: 'guru', e: [-1, -1, 1], later: true, aka: ['squash', 'sitaphal'], note: 'From the Americas. Cooked soft with warming spices, it is grounding for Vata.' }),
  F('bitter-gourd', 'vegetables', 'Bitter gourd (karela)', 'करेला', 'karela', { sa: ['कारवेल्ल', 'kāravella'], t: 'bitter', v: 'C', p: 'P', q: 'laghu ruksha', e: [1, -1, -1], aka: ['bitter melon'] }),
  F('pointed-gourd', 'vegetables', 'Pointed gourd (parwal)', 'परवल', 'parwal', { sa: ['पटोल', 'paṭola'], t: 'bitter sweet', v: 'C', p: 'P', q: 'laghu', e: [0, -1, -1], aka: ['potol'] }),
  F('ridge-gourd', 'vegetables', 'Ridge gourd (turai)', 'तुरई', 'turai', { t: 'sweet', v: 'C', p: 'S', q: 'laghu', e: [0, -1, -1], later: true, aka: ['luffa', 'turiya'] }),
  F('snake-gourd', 'vegetables', 'Snake gourd (chichinda)', 'चिचिंडा', 'chichinda', { t: 'sweet bitter', v: 'C', p: 'S', q: 'laghu', e: [0, -1, -1], later: true, aka: ['padwal'] }),
  F('ivy-gourd', 'vegetables', 'Ivy gourd (kundru)', 'कुंदरू', 'kundru', { t: 'bitter sweet', v: 'C', p: 'P', q: 'laghu', e: [0, -1, -1], later: true, aka: ['tindora', 'tendli'] }),
  F('apple-gourd', 'vegetables', 'Apple gourd (tinda)', 'टिंडा', 'tinda', { t: 'sweet', v: 'C', p: 'S', q: 'laghu drava', e: [-1, -1, 0], later: true, aka: ['round gourd'] }),
  F('zucchini', 'vegetables', 'Zucchini (courgette)', 'ज़ुकीनी', null, { t: 'sweet', v: 'C', p: 'S', q: 'laghu drava', e: [0, -1, 0], later: true }),
  F('cucumber', 'vegetables', 'Cucumber', 'खीरा', 'kheera', { sa: ['त्रपुस', 'trapusa'], t: 'sweet astringent', v: 'C', p: 'S', q: 'guru drava shita', e: [0, -1, 1], aka: ['kakdi'] }),
  F('carrot', 'vegetables', 'Carrot', 'गाजर', 'gajar', { t: 'sweet bitter', v: 'H', p: 'P', q: 'guru', e: [-1, 0, -1], c: 'root', later: true, note: 'Cooked carrots calm Vata; raw, they are lighter and suit Kapha.' }),
  F('beetroot', 'vegetables', 'Beetroot', 'चुकंदर', 'chukandar', { t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 0], c: 'root', later: true, aka: ['beets'] }),
  F('turnip', 'vegetables', 'Turnip (shalgam)', 'शलगम', 'shalgam', { t: 'pungent sweet', v: 'H', p: 'P', q: 'laghu ruksha', e: [0, 1, -1], c: 'root', later: true }),
  F('sweet-potato', 'vegetables', 'Sweet potato', 'शकरकंद', 'shakarkand', { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1], c: 'root', later: true, note: 'From the Americas.' }),
  F('potato', 'vegetables', 'Potato', 'आलू', 'aloo', {
    t: 'sweet astringent', v: 'C', p: 'S', q: 'guru ruksha', e: [1, -1, 0], c: 'root', later: true,
    note: 'From the Americas. Dry and gas-forming for Vata unless cooked with ghee and spices; deep-fried, it turns heavy and oily.',
  }),
  F('taro', 'vegetables', 'Taro root (arbi)', 'अरबी', 'arbi', { t: 'sweet astringent', v: 'C', p: 'S', q: 'guru picchila', e: [0, -1, 1], c: 'root', aka: ['colocasia'] }),
  F('elephant-yam', 'vegetables', 'Elephant foot yam (suran)', 'सूरन', 'suran', { sa: ['सूरण', 'sūraṇa'], t: 'pungent astringent', v: 'H', p: 'P', q: 'laghu ruksha', e: [-1, 1, -1], c: 'root', aka: ['jimikand', 'oal'] }),
  F('radish', 'vegetables', 'Radish (mooli)', 'मूली', 'mooli', { sa: ['मूलक', 'mūlaka'], t: 'pungent', v: 'H', p: 'P', q: 'tikshna laghu', e: [0, 1, -1], c: 'root', aka: ['daikon'] }),
  F('onion', 'vegetables', 'Onion', 'प्याज़', 'pyaz', {
    sa: ['पलाण्डु', 'palāṇḍu'], t: 'pungent sweet', v: 'H', p: 'S', q: 'guru tikshna', e: [1, 1, -1], c: 'allium',
    note: 'Raw onion is sharp and heating. Cooked slowly until soft and sweet, it calms Vata.',
  }),
  F('spring-onion', 'vegetables', 'Spring onions', 'हरा प्याज़', 'hara pyaz', { t: 'pungent', v: 'H', p: 'P', q: 'laghu tikshna', e: [0, 1, -1], c: 'allium', later: true, aka: ['scallions', 'green onions'] }),
  F('garlic', 'vegetables', 'Garlic', 'लहसुन', 'lahsun', { sa: ['लशुन', 'laśuna'], t: 'pungent', v: 'HH', p: 'P', q: 'snigdha tikshna guru', e: [-1, 2, -1], c: 'allium', note: 'Warming and sharp: good for Vata and Kapha, too hot for Pitta in quantity.' }),
  F('spinach', 'vegetables', 'Spinach', 'पालक', 'palak', { t: 'astringent bitter', v: 'H', p: 'P', q: 'laghu ruksha', e: [0, 1, -1], later: true }),
  F('fenugreek-leaves', 'vegetables', 'Fenugreek leaves (methi)', 'मेथी', 'methi', { t: 'bitter', v: 'H', p: 'P', q: 'laghu ruksha', e: [-1, 1, -1] }),
  F('mustard-greens', 'vegetables', 'Mustard greens (sarson)', 'सरसों का साग', 'sarson ka saag', { t: 'pungent bitter', v: 'H', p: 'P', q: 'tikshna ruksha', e: [0, 1, -1] }),
  F('amaranth-leaves', 'vegetables', 'Amaranth leaves (chaulai)', 'चौलाई', 'chaulai', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu ruksha', e: [0, -1, -1], aka: ['red spinach', 'thotakura'] }),
  F('drumstick', 'vegetables', 'Drumstick (moringa pods)', 'सहजन', 'sahjan', { sa: ['शिग्रु', 'śigru'], t: 'pungent bitter', v: 'H', p: 'P', q: 'laghu tikshna', e: [-1, 1, -1], aka: ['moringa', 'murungakkai'] }),
  F('okra', 'vegetables', 'Okra (bhindi)', 'भिंडी', 'bhindi', { t: 'sweet astringent', v: 'C', p: 'S', q: 'picchila', e: [-1, -1, 0], later: true, aka: ['lady’s finger'] }),
  F('eggplant', 'vegetables', 'Eggplant (baingan)', 'बैंगन', 'baingan', { sa: ['वार्ताक', 'vārtāka'], t: 'pungent bitter', v: 'H', p: 'P', q: 'laghu tikshna', e: [1, 1, -1], aka: ['brinjal', 'aubergine'] }),
  F('cauliflower', 'vegetables', 'Cauliflower', 'फूलगोभी', 'phool gobhi', { t: 'sweet astringent', v: 'C', p: 'P', q: 'ruksha guru', e: [1, -1, -1], later: true, note: 'Gas-forming: cook it well with cumin, ginger or asafoetida.' }),
  F('cabbage', 'vegetables', 'Cabbage', 'पत्ता गोभी', 'patta gobhi', { t: 'sweet astringent', v: 'C', p: 'P', q: 'ruksha', e: [1, -1, -1], later: true }),
  F('broccoli', 'vegetables', 'Broccoli', 'ब्रोकली', null, { t: 'sweet astringent bitter', v: 'C', p: 'P', q: 'ruksha', e: [1, -1, -1], later: true }),
  F('green-beans', 'vegetables', 'Green beans', 'फ्रेंच बीन्स', 'french beans', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu', e: [0, -1, -1], later: true }),
  F('bell-pepper', 'vegetables', 'Bell pepper (capsicum)', 'शिमला मिर्च', 'shimla mirch', { t: 'sweet astringent', v: 'C', p: 'P', q: 'laghu ruksha', e: [0, -1, -1], later: true }),
  F('tomato', 'vegetables', 'Tomato', 'टमाटर', 'tamatar', { t: 'sour sweet', v: 'H', p: 'A', q: 'laghu drava', e: [1, 1, 1], later: true, note: 'From the Americas. Sour and heating; cooked with cumin and a little ghee, it troubles Vata less.' }),
  F('mushroom', 'vegetables', 'Mushrooms', 'खुम्ब', 'khumb', { t: 'sweet astringent', v: 'C', p: 'P', q: 'guru ruksha', e: [1, -1, 0], later: true, aka: ['mushroom'] }),
  F('lettuce', 'vegetables', 'Lettuce and salad leaves', 'सलाद पत्ता', null, { t: 'bitter astringent', v: 'C', p: 'P', q: 'laghu ruksha shita', e: [1, -1, -1], later: true, aka: ['salad', 'rocket'] }),
  F('kale', 'vegetables', 'Kale', 'केल', null, { t: 'bitter astringent', v: 'C', p: 'P', q: 'ruksha', e: [1, -1, -1], later: true }),
  F('celery', 'vegetables', 'Celery', 'अजमोद', null, { t: 'astringent bitter salty', v: 'C', p: 'P', q: 'laghu ruksha', e: [1, -1, -1], later: true }),
  F('asparagus', 'vegetables', 'Asparagus', 'एस्पैरेगस', null, { t: 'sweet bitter astringent', v: 'C', p: 'S', q: 'laghu snigdha', e: [-1, -1, -1], later: true }),
  F('raw-banana', 'vegetables', 'Raw banana (plantain)', 'कच्चा केला', 'kachcha kela', { t: 'astringent sweet', v: 'C', p: 'S', q: 'guru ruksha', e: [0, -1, 0], aka: ['plantain', 'vazhakkai'] }),

  // ── Fruits ──────────────────────────────────────────────────────────
  F('mango', 'fruits', 'Mango (ripe)', 'आम', 'aam', { sa: ['आम्र', 'āmra'], t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 0, 1], note: 'Ripe, sweet mangoes suit Vata. Many people find them warming, so Pitta types enjoy them in moderation.' }),
  F('banana', 'fruits', 'Banana (ripe)', 'केला', 'kela', {
    sa: ['कदली', 'kadalī'], t: 'sweet astringent', v: 'C', p: 'A', q: 'guru snigdha picchila', e: [-1, 1, 1],
    note: 'Heavy and sticky: lovely for Vata, but Kapha types go easy. Modern tables give it a sour after-effect, which is why Pitta types are told to choose very ripe ones.',
  }),
  F('apple', 'fruits', 'Apple', 'सेब', 'seb', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu ruksha', e: [1, -1, -1], later: true, note: 'Raw apples are light and dry. Stewed with cinnamon and cloves, they suit Vata too.' }),
  F('pomegranate', 'fruits', 'Pomegranate', 'अनार', 'anar', { sa: ['दाडिम', 'dāḍima'], t: 'sweet sour astringent', v: 'C', p: 'S', q: 'laghu snigdha', e: [0, -1, -1], src: 'CM', note: 'One of Charaka’s two named exceptions: though sour, it does not raise Pitta (Sutrasthana ch. 26).' }),
  F('amla', 'fruits', 'Amla (Indian gooseberry)', 'आँवला', 'aanvla', {
    sa: ['आमलकी', 'āmalakī'], t: 'sour astringent sweet', v: 'C', p: 'S', q: 'laghu ruksha', e: [-1, -1, -1], src: 'C', aka: ['amalaki', 'emblic'],
    note: 'Sour, yet cooling and kind to Pitta: Charaka’s best-known exception (Sutrasthana ch. 26), and on his list of foods for daily use (ch. 5).',
  }),
  F('dates', 'fruits', 'Dates', 'खजूर', 'khajoor', { sa: ['खर्जूर', 'kharjūra'], t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1] }),
  F('figs', 'fruits', 'Figs (anjeer)', 'अंजीर', 'anjeer', { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1], later: true }),
  F('grapes', 'fruits', 'Grapes (black, sweet)', 'अंगूर', 'angoor', { sa: ['द्राक्षा', 'drākṣā'], t: 'sweet', v: 'C', p: 'S', q: 'snigdha drava', e: [-1, -1, 0] }),
  F('raisins', 'fruits', 'Raisins (soaked)', 'किशमिश', 'kishmish', { t: 'sweet', v: 'C', p: 'S', q: 'guru', e: [-1, -1, 1], aka: ['munakka'], note: 'Dry raisins are drying; soaked overnight, they suit Vata.' }),
  F('coconut', 'fruits', 'Coconut (fresh)', 'नारियल', 'nariyal', { sa: ['नारिकेल', 'nārikela'], t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -2, 1], aka: ['thengai'] }),
  F('papaya', 'fruits', 'Papaya', 'पपीता', 'papita', { t: 'sweet', v: 'H', p: 'S', q: 'guru', e: [-1, 1, 0], later: true }),
  F('pineapple', 'fruits', 'Pineapple', 'अनानास', 'ananas', { t: 'sweet sour', v: 'H', p: 'S', q: 'guru', e: [-1, 1, 0], later: true }),
  F('orange', 'fruits', 'Orange', 'संतरा', 'santra', { t: 'sweet sour', v: 'H', p: 'S', q: 'drava', e: [-1, 0, 1], later: true, aka: ['mosambi', 'sweet lime'] }),
  F('lime', 'fruits', 'Lime and lemon', 'नींबू', 'nimbu', { t: 'sour', v: 'H', p: 'A', q: 'laghu tikshna', e: [-1, 1, -1], later: true, aka: ['lemon', 'lime juice'], note: 'Used a squeeze at a time, it wakes up the appetite.' }),
  F('watermelon', 'fruits', 'Watermelon', 'तरबूज़', 'tarbooz', { t: 'sweet', v: 'C', p: 'S', q: 'guru drava shita', e: [1, -1, 1], later: true, note: 'Best eaten on its own, as many teachers advise for melons.' }),
  F('muskmelon', 'fruits', 'Muskmelon', 'ख़रबूज़ा', 'kharbooza', { t: 'sweet', v: 'C', p: 'S', q: 'guru drava', e: [0, -1, 1], later: true, aka: ['cantaloupe'] }),
  F('pear', 'fruits', 'Pear', 'नाशपाती', 'nashpati', { t: 'sweet astringent', v: 'C', p: 'S', q: 'guru ruksha', e: [1, -1, -1], later: true }),
  F('guava', 'fruits', 'Guava', 'अमरूद', 'amrood', { t: 'sweet astringent', v: 'C', p: 'S', q: 'guru', e: [0, -1, 0], later: true }),
  F('jamun', 'fruits', 'Jamun (Java plum)', 'जामुन', 'jamun', { sa: ['जम्बू', 'jambū'], t: 'astringent sweet', v: 'C', p: 'P', q: 'laghu ruksha', e: [1, -1, -1] }),
  F('jackfruit', 'fruits', 'Jackfruit (ripe)', 'कटहल', 'kathal', { sa: ['पनस', 'panasa'], t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha picchila', e: [-1, -1, 2] }),
  F('avocado', 'fruits', 'Avocado', 'एवोकाडो', null, { t: 'sweet astringent', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1], later: true }),
  F('berries', 'fruits', 'Berries (sour)', 'बेरी', null, { t: 'sour sweet', v: 'H', p: 'A', q: 'laghu', e: [-1, 1, 0], later: true, aka: ['strawberries', 'raspberries'] }),
  F('plums', 'fruits', 'Plums (sweet)', 'आलूबुखारा', 'aloo bukhara', { t: 'sweet sour', v: 'C', p: 'S', q: 'guru', e: [-1, -1, 0], later: true }),
  F('peaches', 'fruits', 'Peaches', 'आड़ू', 'aadu', { t: 'sweet sour', v: 'H', p: 'S', q: 'guru', e: [-1, 1, 0], later: true }),
  F('apricots', 'fruits', 'Apricots', 'खुबानी', 'khubani', { t: 'sweet sour', v: 'H', p: 'S', q: 'guru', e: [-1, 1, 0], later: true }),
  F('lychee', 'fruits', 'Lychee', 'लीची', 'litchi', { t: 'sweet sour', v: 'H', p: 'S', q: 'guru', e: [-1, 1, 1], later: true }),
  F('custard-apple', 'fruits', 'Custard apple (sitaphal)', 'शरीफ़ा', 'sharifa', { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1], later: true, aka: ['sitaphal', 'sugar apple'] }),
  F('sapota', 'fruits', 'Sapota (chikoo)', 'चीकू', 'chikoo', { t: 'sweet', v: 'C', p: 'S', q: 'guru', e: [-1, -1, 1], later: true, aka: ['sapodilla'] }),

  // ── Dairy ───────────────────────────────────────────────────────────
  F('milk', 'dairy', 'Cow’s milk', 'दूध', 'doodh', {
    sa: ['क्षीर', 'kṣīra'], t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha shlakshna', e: [-1, -1, 1], src: 'CM',
    note: 'On Charaka’s list of foods for daily use (Sutrasthana ch. 5). Best warm, with a pinch of spice; Kapha types take it diluted and spiced, in small amounts.',
  }),
  F('goat-milk', 'dairy', 'Goat’s milk', 'बकरी का दूध', 'bakri ka doodh', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu', e: [0, -1, 0] }),
  F('ghee', 'dairy', 'Ghee', 'घी', 'ghee', {
    sa: ['घृत', 'ghṛta'], t: 'sweet', v: 'C', p: 'S', q: 'snigdha mridu', e: [-2, -2, 1], src: 'CM', aka: ['clarified butter'],
    note: 'On Charaka’s list of foods for daily use (Sutrasthana ch. 5). Ayurveda values it above other fats; Kapha types use it sparingly.',
  }),
  F('butter', 'dairy', 'Butter (unsalted)', 'मक्खन', 'makkhan', { sa: ['नवनीत', 'navanīta'], t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1] }),
  F('cream', 'dairy', 'Cream', 'मलाई', 'malai', { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 2], later: true }),
  F('yogurt', 'dairy', 'Yogurt (curd)', 'दही', 'dahi', {
    sa: ['दधि', 'dadhi'], t: 'sour', v: 'H', p: 'A', q: 'guru snigdha', e: [-1, 1, 1], src: 'CM', aka: ['curd'],
    note: 'Charaka lists curd among the foods not to eat every day (Sutrasthana ch. 5), and many teachers advise against it at night. Thinned and churned into buttermilk, it becomes light.',
  }),
  F('buttermilk', 'dairy', 'Buttermilk (chaas)', 'छाछ', 'chhachh', {
    sa: ['तक्र', 'takra'], t: 'sour astringent', v: 'H', p: 'S', q: 'laghu', e: [-1, 0, -1], aka: ['takra', 'mattha', 'majjige'],
    note: 'Thin, spiced buttermilk after lunch is an old Indian habit, and Ayurveda counts it light and good for digestion.',
  }),
  F('paneer', 'dairy', 'Paneer', 'पनीर', 'paneer', { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1], later: true, aka: ['cottage cheese'] }),
  F('cheese', 'dairy', 'Hard cheese', 'चीज़', null, { t: 'sour salty', v: 'H', p: 'A', q: 'guru snigdha', e: [0, 1, 2], later: true }),
  F('ice-cream', 'dairy', 'Ice cream', 'आइसक्रीम', null, { t: 'sweet', v: 'CC', p: 'S', q: 'guru shita snigdha', e: [1, -1, 2], later: true, note: 'Cold, heavy and sweet: the classic Kapha-raiser, and hard on digestion in any season.' }),

  // ── Oils and fats ───────────────────────────────────────────────────
  F('sesame-oil', 'oils-fats', 'Sesame oil', 'तिल का तेल', 'til ka tel', { sa: ['तिलतैल', 'tilataila'], t: 'sweet bitter', v: 'H', p: 'S', q: 'guru snigdha', e: [-2, 1, 0], aka: ['gingelly oil'] }),
  F('coconut-oil', 'oils-fats', 'Coconut oil', 'नारियल का तेल', 'nariyal ka tel', { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -2, 1] }),
  F('mustard-oil', 'oils-fats', 'Mustard oil', 'सरसों का तेल', 'sarson ka tel', { t: 'pungent', v: 'HH', p: 'P', q: 'tikshna snigdha', e: [-1, 2, -1] }),
  F('olive-oil', 'oils-fats', 'Olive oil', 'जैतून का तेल', 'jaitoon ka tel', { t: 'sweet', v: 'C', p: 'S', q: 'snigdha', e: [-1, 0, 1], later: true }),
  F('sunflower-oil', 'oils-fats', 'Sunflower oil', 'सूरजमुखी का तेल', 'surajmukhi ka tel', { t: 'sweet', v: 'C', p: 'S', q: 'laghu snigdha', e: [0, -1, 0], later: true }),
  F('groundnut-oil', 'oils-fats', 'Groundnut oil', 'मूँगफली का तेल', 'moongphali ka tel', { t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 1], later: true, aka: ['peanut oil'] }),

  // ── Spices and herbs ────────────────────────────────────────────────
  F('fresh-ginger', 'spices-herbs', 'Ginger (fresh)', 'अदरक', 'adrak', {
    sa: ['आर्द्रक', 'ārdraka'], t: 'pungent', v: 'H', p: 'S', q: 'guru tikshna', e: [-1, 1, -1], c: 'root',
    note: 'A thin slice with a pinch of salt before a meal is a traditional appetiser. Many Jains avoid fresh ginger, a root, and use dry ginger instead.',
  }),
  F('dry-ginger', 'spices-herbs', 'Dry ginger (sonth)', 'सोंठ', 'sonth', {
    sa: ['शुण्ठी', 'śuṇṭhī'], t: 'pungent', v: 'H', p: 'S', q: 'laghu snigdha', e: [-1, 1, -2], src: 'CM', aka: ['ginger powder'],
    note: 'Pungent foods are generally not aphrodisiac, says Charaka, but dry ginger and long pepper are his two exceptions (Sutrasthana ch. 26).',
  }),
  F('black-pepper', 'spices-herbs', 'Black pepper', 'काली मिर्च', 'kali mirch', { sa: ['मरिच', 'marica'], t: 'pungent', v: 'HH', p: 'P', q: 'laghu ruksha tikshna', e: [0, 2, -2] }),
  F('long-pepper', 'spices-herbs', 'Long pepper (pippali)', 'पिप्पली', 'pippali', { sa: ['पिप्पली', 'pippalī'], t: 'pungent', v: 'H', p: 'S', q: 'laghu snigdha tikshna', e: [-1, 1, -2], src: 'CM', note: 'Pungent, yet counted an aphrodisiac: with dry ginger, one of Charaka’s two exceptions (Sutrasthana ch. 26).' }),
  F('turmeric', 'spices-herbs', 'Turmeric', 'हल्दी', 'haldi', { sa: ['हरिद्रा', 'haridrā'], t: 'bitter pungent', v: 'H', p: 'P', q: 'laghu ruksha', e: [-1, 0, -1] }),
  F('cumin', 'spices-herbs', 'Cumin', 'जीरा', 'jeera', { sa: ['जीरक', 'jīraka'], t: 'pungent bitter', v: 'C', p: 'P', q: 'laghu ruksha', e: [-1, -1, -1], note: 'Modern authors call cumin cooling; some older texts call it warming. Either way it is gentle on all three doshas.' }),
  F('coriander-seed', 'spices-herbs', 'Coriander seed', 'धनिया', 'dhaniya', { sa: ['धान्यक', 'dhānyaka'], t: 'bitter astringent sweet', v: 'C', p: 'S', q: 'laghu snigdha', e: [0, -2, -1] }),
  F('fennel', 'spices-herbs', 'Fennel seed', 'सौंफ़', 'saunf', { t: 'sweet pungent', v: 'C', p: 'S', q: 'laghu snigdha', e: [-1, -2, 0], note: 'Chewed after meals in India, often with rock sugar, to freshen the breath and settle digestion.' }),
  F('cardamom', 'spices-herbs', 'Green cardamom', 'इलायची', 'elaichi', { sa: ['एला', 'elā'], t: 'sweet pungent', v: 'C', p: 'S', q: 'laghu ruksha', e: [-1, 0, -1], note: 'Some authors call cardamom cooling and others mildly warming. Either way it is gentle, and it is said to help milk and coffee digest.' }),
  F('cinnamon', 'spices-herbs', 'Cinnamon', 'दालचीनी', 'dalchini', { sa: ['त्वक्', 'tvak'], t: 'pungent sweet bitter', v: 'H', p: 'P', q: 'laghu ruksha tikshna', e: [-1, 1, -1] }),
  F('clove', 'spices-herbs', 'Clove', 'लौंग', 'laung', { sa: ['लवङ्ग', 'lavaṅga'], t: 'pungent bitter', v: 'H', p: 'P', q: 'laghu tikshna', e: [-1, 1, -1] }),
  F('bay-leaf', 'spices-herbs', 'Bay leaf (tej patta)', 'तेज पत्ता', 'tej patta', { t: 'pungent', v: 'H', p: 'P', q: 'laghu tikshna', e: [-1, 1, -1], later: true }),
  F('asafoetida', 'spices-herbs', 'Asafoetida (hing)', 'हींग', 'hing', { sa: ['हिङ्गु', 'hiṅgu'], t: 'pungent', v: 'HH', p: 'P', q: 'laghu tikshna snigdha', e: [-2, 2, -1], note: 'A pinch in dal or beans eases wind, which is why it is a Vata staple.' }),
  F('ajwain', 'spices-herbs', 'Carom seeds (ajwain)', 'अजवाइन', 'ajwain', { sa: ['यवानी', 'yavānī'], t: 'pungent bitter', v: 'HH', p: 'P', q: 'laghu ruksha tikshna', e: [-1, 2, -2], aka: ['carom', 'omam'] }),
  F('mustard-seeds', 'spices-herbs', 'Mustard seeds', 'राई', 'rai', { sa: ['सर्षप', 'sarṣapa'], t: 'pungent', v: 'HH', p: 'P', q: 'tikshna snigdha', e: [-1, 2, -1] }),
  F('fenugreek-seeds', 'spices-herbs', 'Fenugreek seeds', 'मेथी दाना', 'methi dana', { sa: ['मेथिका', 'methikā'], t: 'bitter pungent', v: 'H', p: 'P', q: 'laghu snigdha', e: [-1, 1, -1] }),
  F('nutmeg', 'spices-herbs', 'Nutmeg', 'जायफल', 'jaiphal', { t: 'pungent', v: 'H', p: 'P', q: 'tikshna snigdha', e: [-1, 1, -1], note: 'A pinch in warm milk at bedtime is a traditional aid to sleep.' }),
  F('chilli', 'spices-herbs', 'Chilli (green or red)', 'मिर्च', 'mirch', {
    t: 'pungent', v: 'HH', p: 'P', q: 'tikshna ruksha laghu', e: [0, 2, -1], later: true, aka: ['chili', 'cayenne', 'paprika'],
    note: 'From the Americas, brought by Portuguese traders in the sixteenth century. Before that, Indian food took its heat from black and long pepper.',
  }),
  F('curry-leaves', 'spices-herbs', 'Curry leaves', 'करी पत्ता', 'kari patta', { t: 'bitter pungent', v: 'C', p: 'P', q: 'laghu', e: [0, -1, -1], later: true, aka: ['kadi patta'] }),
  F('mint', 'spices-herbs', 'Mint (pudina)', 'पुदीना', 'pudina', { t: 'pungent sweet', v: 'C', p: 'P', q: 'laghu ruksha', e: [0, -1, -1], later: true }),
  F('coriander-leaves', 'spices-herbs', 'Coriander leaves (cilantro)', 'हरा धनिया', 'hara dhaniya', { t: 'bitter astringent', v: 'C', p: 'P', q: 'laghu snigdha', e: [0, -2, -1], aka: ['cilantro', 'dhania'] }),
  F('tulsi', 'spices-herbs', 'Holy basil (tulsi)', 'तुलसी', 'tulsi', { sa: ['तुलसी', 'tulasī'], t: 'pungent bitter', v: 'H', p: 'P', q: 'laghu ruksha', e: [-1, 1, -1] }),

  // ── Nuts and seeds ──────────────────────────────────────────────────
  F('almonds', 'nuts-seeds', 'Almonds (soaked, peeled)', 'बादाम', 'badam', { t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 0, 1], later: true, note: 'Traditionally soaked overnight and peeled, which makes them easier to digest.' }),
  F('walnuts', 'nuts-seeds', 'Walnuts', 'अखरोट', 'akhrot', { t: 'sweet astringent', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 1], later: true }),
  F('cashews', 'nuts-seeds', 'Cashews', 'काजू', 'kaju', { t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 1], later: true, note: 'Brought to India by Portuguese traders in the sixteenth century.' }),
  F('peanuts', 'nuts-seeds', 'Peanuts', 'मूँगफली', 'moongphali', { t: 'sweet astringent', v: 'H', p: 'S', q: 'guru snigdha', e: [0, 1, 1], later: true, aka: ['groundnuts'] }),
  F('pistachios', 'nuts-seeds', 'Pistachios', 'पिस्ता', 'pista', { t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 1], later: true }),
  F('sesame-seeds', 'nuts-seeds', 'Sesame seeds', 'तिल', 'til', {
    sa: ['तिल', 'tila'], t: 'sweet bitter astringent', v: 'H', p: 'S', q: 'guru snigdha', e: [-2, 1, 1], aka: ['tahini', 'gingelly'],
    note: 'Sweet, yet heating: one of the foods whose potency does not follow its taste. In India, sesame sweets belong to the cold season.',
  }),
  F('flaxseed', 'nuts-seeds', 'Flaxseed', 'अलसी', 'alsi', { t: 'sweet astringent', v: 'H', p: 'P', q: 'snigdha guru', e: [-1, 1, 0], later: true, aka: ['linseed'] }),
  F('sunflower-seeds', 'nuts-seeds', 'Sunflower seeds', 'सूरजमुखी के बीज', null, { t: 'sweet', v: 'C', p: 'S', q: 'laghu snigdha', e: [-1, -1, 0], later: true }),
  F('pumpkin-seeds', 'nuts-seeds', 'Pumpkin seeds', 'कद्दू के बीज', null, { t: 'sweet bitter', v: 'H', p: 'S', q: 'snigdha', e: [-1, 0, 0], later: true }),
  F('fox-nuts', 'nuts-seeds', 'Fox nuts (makhana)', 'मखाना', 'makhana', { t: 'sweet astringent', v: 'C', p: 'S', q: 'laghu', e: [-1, -1, 0], later: true, aka: ['lotus seeds', 'phool makhana'], note: 'Roasted in a little ghee, a light snack for every dosha.' }),

  // ── Sweeteners ──────────────────────────────────────────────────────
  F('sugar', 'sweeteners', 'Sugar (white)', 'चीनी', 'cheeni', { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [0, -1, 2], later: true }),
  F('rock-sugar', 'sweeteners', 'Rock sugar (mishri)', 'मिश्री', 'mishri', { sa: ['सिता', 'sitā'], t: 'sweet', v: 'C', p: 'S', q: 'snigdha', e: [-1, -2, 1], aka: ['crystal sugar'] }),
  F('jaggery', 'sweeteners', 'Jaggery (gur)', 'गुड़', 'gur', { sa: ['गुड', 'guḍa'], t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 1], aka: ['panela', 'vellam'] }),
  F('honey', 'sweeteners', 'Honey (raw)', 'शहद', 'shahad', {
    sa: ['मधु', 'madhu'], t: 'sweet astringent', v: 'H', p: 'S', q: 'laghu ruksha', e: [0, 0, -2], c: 'honey', src: 'CM',
    note: 'Sweet, yet it does not raise Kapha: Charaka exempts it from the rule that sweet foods do (Sutrasthana ch. 26), and he counts heated honey, and honey with ghee in equal amounts, as incompatible. Sources disagree on its potency, some calling it cooling and others heating.',
  }),
  F('maple-syrup', 'sweeteners', 'Maple syrup', 'मेपल सिरप', null, { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1], later: true }),

  // ── Drinks ──────────────────────────────────────────────────────────
  F('coconut-water', 'drinks', 'Coconut water', 'नारियल पानी', 'nariyal pani', { t: 'sweet', v: 'C', p: 'S', q: 'laghu drava shita', e: [-1, -2, 0], aka: ['tender coconut'] }),
  F('sugarcane-juice', 'drinks', 'Sugarcane juice', 'गन्ने का रस', 'ganne ka ras', { sa: ['इक्षुरस', 'ikṣurasa'], t: 'sweet', v: 'C', p: 'S', q: 'guru drava', e: [-1, -2, 1] }),
  F('coffee', 'drinks', 'Coffee', 'कॉफ़ी', null, { t: 'bitter', v: 'H', p: 'P', q: 'laghu ruksha tikshna', e: [2, 1, -1], later: true, note: 'Drying and stimulating: hard on Vata, heating for Pitta, and best tolerated by Kapha.' }),
  F('black-tea', 'drinks', 'Black tea', 'काली चाय', 'kali chai', { t: 'astringent bitter', v: 'H', p: 'P', q: 'laghu ruksha', e: [1, 1, -1], later: true, aka: ['chai', 'tea'] }),
  F('green-tea', 'drinks', 'Green tea', 'ग्रीन टी', null, { t: 'bitter astringent', v: 'C', p: 'P', q: 'laghu ruksha', e: [1, -1, -1], later: true }),
  F('fizzy-drinks', 'drinks', 'Fizzy drinks', 'कोल्ड ड्रिंक', null, { t: 'sweet', v: 'CC', p: 'S', q: 'shita chala', e: [2, 0, 2], later: true, aka: ['soda', 'soft drinks', 'cola'], note: 'Cold, sweet and full of gas: modern authors put them on every dosha’s reduce list.' }),
  F('almond-milk', 'drinks', 'Almond milk', 'बादाम का दूध', 'badam ka doodh', { t: 'sweet', v: 'C', p: 'S', q: 'snigdha', e: [-1, -1, 0], later: true }),
  F('oat-milk', 'drinks', 'Oat milk', 'जई का दूध', null, { t: 'sweet', v: 'C', p: 'S', q: 'guru', e: [-1, -1, 1], later: true }),
  F('coconut-milk', 'drinks', 'Coconut milk', 'नारियल का दूध', 'nariyal ka doodh', { t: 'sweet', v: 'C', p: 'S', q: 'guru snigdha', e: [-1, -1, 1] }),

  // ── Meat, fish and eggs ─────────────────────────────────────────────
  F('chicken', 'meat', 'Chicken', 'चिकन', 'murga', { sa: ['कुक्कुट', 'kukkuṭa'], t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 0, 0] }),
  F('goat-meat', 'meat', 'Goat meat (mutton)', 'बकरे का मांस', 'mutton', { t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 1], aka: ['lamb'] }),
  F('freshwater-fish', 'fish-seafood', 'Fish (freshwater)', 'मछली', 'machhli', {
    sa: ['मत्स्य', 'matsya'], t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 0], src: 'CM', aka: ['rohu', 'catla', 'trout'],
    note: 'Charaka lists fish among the foods not to eat every day (Sutrasthana ch. 5), and gives fish with milk as a classic incompatible pair (ch. 26).',
  }),
  F('sea-fish', 'fish-seafood', 'Sea fish', 'समुद्री मछली', 'samudri machhli', { t: 'sweet salty', v: 'HH', p: 'S', q: 'guru snigdha', e: [-1, 2, 1], later: true, aka: ['pomfret', 'mackerel', 'salmon'] }),
  F('prawns', 'fish-seafood', 'Prawns', 'झींगा', 'jhinga', { t: 'sweet salty', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 1], later: true, aka: ['shrimp'] }),
  F('eggs', 'eggs', 'Eggs', 'अंडे', 'ande', { t: 'sweet', v: 'H', p: 'S', q: 'guru snigdha', e: [-1, 1, 0], later: true, note: 'Boiled or scrambled rather than fried, modern authors say, for Kapha.' }),

  // ── Condiments ──────────────────────────────────────────────────────
  F('rock-salt', 'condiments', 'Rock salt (saindhava)', 'सेंधा नमक', 'sendha namak', {
    sa: ['सैन्धव', 'saindhava'], t: 'salty sweet', v: 'C', p: 'S', q: 'laghu snigdha', e: [-1, 0, 0], src: 'C', aka: ['himalayan salt', 'pink salt'],
    note: 'On Charaka’s list of foods for daily use (Sutrasthana ch. 5), and an exception: though salty, it is not heating (ch. 26).',
  }),
  F('black-salt', 'condiments', 'Black salt (kala namak)', 'काला नमक', 'kala namak', { t: 'salty pungent', v: 'H', p: 'S', q: 'laghu', e: [-1, 1, 0] }),
  F('sea-salt', 'condiments', 'Sea salt and table salt', 'नमक', 'namak', { t: 'salty', v: 'H', p: 'S', q: 'guru snigdha tikshna', e: [-1, 1, 1], aka: ['salt'] }),
  F('tamarind', 'condiments', 'Tamarind', 'इमली', 'imli', { t: 'sour sweet', v: 'H', p: 'A', q: 'guru snigdha', e: [-1, 2, 1] }),
  F('pickle', 'condiments', 'Pickles (achar)', 'अचार', 'achar', { t: 'sour salty pungent', v: 'HH', p: 'A', q: 'tikshna snigdha', e: [-1, 2, 1], note: 'A teaspoon wakes up a plain meal; more than that is hot, salty and oily.' }),
  F('vinegar', 'condiments', 'Vinegar', 'सिरका', 'sirka', { t: 'sour', v: 'H', p: 'A', q: 'tikshna', e: [0, 2, 1], later: true }),
  F('soy-sauce', 'condiments', 'Soy sauce', 'सोया सॉस', null, { t: 'salty', v: 'H', p: 'S', q: 'drava', e: [-1, 1, 1], later: true }),
];

export const FOOD_BY_ID: Record<string, Food> = Object.fromEntries(FOODS.map((f) => [f.id, f]));
