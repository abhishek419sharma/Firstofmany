/**
 * Glossary. Each term is introduced in exactly one lesson (introducedIn); lessons may only use a term
 * from that lesson onwards. Meanings stay under 120 characters. Pronunciation guides use plain English
 * respellings with the stressed syllable in capitals.
 */
import type { GlossaryTerm } from './schema';

export const GLOSSARY: GlossaryTerm[] = [
  // ── Lesson 1.1 ─────────────────────────────────────────────
  {
    id: 'ayurveda', sa: { deva: 'आयुर्वेद', iast: 'āyurveda' }, say: 'AA-yoor-VAY-duh',
    meaning: { en: 'The traditional medical system of India: knowledge of how to live a long, healthy life.' },
    literal: { en: 'knowledge (veda) of life (āyus)' },
    detail: { en: 'Charaka describes it as the knowledge that teaches what is good and bad for life, what makes life happy or unhappy, and how long life lasts.' },
    category: 'foundations', introducedIn: '1.1', seeAlso: ['ayus', 'veda'],
  },
  {
    id: 'ayus', sa: { deva: 'आयुस्', iast: 'āyus' }, say: 'AA-yoos',
    meaning: { en: 'Life. Charaka defines it as body, senses, mind and self held together.' },
    literal: { en: 'life, lifespan' },
    category: 'foundations', introducedIn: '1.1', seeAlso: ['sharira', 'indriya', 'sattva', 'atman'],
  },
  {
    id: 'veda', sa: { deva: 'वेद', iast: 'veda' }, say: 'VAY-duh',
    meaning: { en: 'Knowledge; also the name of the four oldest sacred texts of India, the Vedas.' },
    literal: { en: 'knowledge' },
    category: 'texts', introducedIn: '1.1',
  },
  {
    id: 'sharira', sa: { deva: 'शरीर', iast: 'śarīra' }, say: 'shuh-REE-ruh',
    meaning: { en: 'The physical body.' },
    literal: { en: 'that which wears away (a traditional explanation)' },
    category: 'body', introducedIn: '1.1', seeAlso: ['ayus'],
  },
  {
    id: 'indriya', sa: { deva: 'इन्द्रिय', iast: 'indriya' }, say: 'IN-dree-yuh',
    meaning: { en: 'A sense faculty, such as sight, hearing, smell, taste or touch.' },
    category: 'body', introducedIn: '1.1', seeAlso: ['ayus', 'manas'],
  },
  {
    id: 'sattva', sa: { deva: 'सत्त्व', iast: 'sattva' }, say: 'SUT-vuh',
    meaning: { en: 'In Charaka’s definition of life, the mind. Later in the course, also the clear, balanced quality of mind.' },
    category: 'mind', introducedIn: '1.1', seeAlso: ['manas', 'ayus'],
  },
  {
    id: 'atman', sa: { deva: 'आत्मन्', iast: 'ātman' }, say: 'AAT-mun',
    meaning: { en: 'The self: the conscious knower, which Indian philosophy treats as distinct from body and mind.' },
    category: 'foundations', introducedIn: '1.1', seeAlso: ['ayus', 'prasanna'],
  },

  // ── Lesson 1.2 ─────────────────────────────────────────────
  {
    id: 'samhita', sa: { deva: 'संहिता', iast: 'saṃhitā' }, say: 'SUM-hi-taa',
    meaning: { en: 'A compendium: a large collected text, such as the Charaka Samhita.' },
    literal: { en: 'put together' },
    category: 'texts', introducedIn: '1.2', seeAlso: ['brihat-trayi'],
  },
  {
    id: 'brihat-trayi', sa: { deva: 'बृहत्त्रयी', iast: 'bṛhat-trayī' }, say: 'bri-hut TRUH-yee',
    meaning: { en: 'The great three classical texts: the Charaka Samhita, the Sushruta Samhita and the Ashtanga Hridayam.' },
    literal: { en: 'the great three' },
    category: 'texts', introducedIn: '1.2', seeAlso: ['samhita'],
  },
  {
    id: 'ashtanga-ayurveda', sa: { deva: 'अष्टाङ्ग आयुर्वेद', iast: 'aṣṭāṅga āyurveda' }, say: 'usht-AANG-guh AA-yoor-vay-duh',
    meaning: { en: 'The eight branches of Ayurveda, from internal medicine and surgery to rejuvenation.' },
    literal: { en: 'eight-limbed Ayurveda' },
    category: 'texts', introducedIn: '1.2',
    seeAlso: ['kayachikitsa', 'kaumarabhritya', 'bhutavidya', 'shalakya', 'shalya', 'agada-tantra', 'rasayana', 'vajikarana'],
  },
  {
    id: 'vaidya', sa: { deva: 'वैद्य', iast: 'vaidya' }, say: 'VYDE-yuh',
    meaning: { en: 'A physician trained in Ayurveda.' },
    literal: { en: 'one who is learned' },
    category: 'foundations', introducedIn: '1.2',
  },
  {
    id: 'kayachikitsa', sa: { deva: 'कायचिकित्सा', iast: 'kāyacikitsā' }, say: 'KAA-yuh-chi-KIT-saa',
    meaning: { en: 'Internal medicine, the first of the eight branches.' },
    literal: { en: 'treatment of the body' },
    category: 'practices', introducedIn: '1.2', seeAlso: ['ashtanga-ayurveda'],
  },
  {
    id: 'kaumarabhritya', sa: { deva: 'कौमारभृत्य', iast: 'kaumārabhṛtya' }, say: 'kow-MAA-ruh-BRIT-yuh',
    meaning: { en: 'Care of children, from newborns onwards, including care of mothers and nurses.' },
    literal: { en: 'nurturing the young' },
    category: 'practices', introducedIn: '1.2', seeAlso: ['ashtanga-ayurveda'],
  },
  {
    id: 'bhutavidya', sa: { deva: 'भूतविद्या', iast: 'bhūtavidyā' }, say: 'BHOO-tuh-VID-yaa',
    meaning: { en: 'The branch for mental disorders the texts attribute to unseen beings; today often compared to psychiatry.' },
    literal: { en: 'knowledge of beings (bhūta)' },
    category: 'practices', introducedIn: '1.2', seeAlso: ['ashtanga-ayurveda'],
  },
  {
    id: 'shalakya', sa: { deva: 'शालाक्य', iast: 'śālākya' }, say: 'shaa-LAAK-yuh',
    meaning: { en: 'Treatment of the eyes, ears, nose, mouth and head: everything above the collarbones.' },
    literal: { en: 'work with a probe (śalākā)' },
    category: 'practices', introducedIn: '1.2', seeAlso: ['ashtanga-ayurveda'],
  },
  {
    id: 'shalya', sa: { deva: 'शल्य', iast: 'śalya' }, say: 'SHUL-yuh',
    meaning: { en: 'Surgery, the branch for which Sushruta is famous.' },
    literal: { en: 'a dart or thorn (something to be removed)' },
    category: 'practices', introducedIn: '1.2', seeAlso: ['ashtanga-ayurveda'],
  },
  {
    id: 'agada-tantra', sa: { deva: 'अगदतन्त्र', iast: 'agadatantra' }, say: 'uh-guh-duh-TUN-truh',
    meaning: { en: 'Toxicology: poisons, bites and stings, and their antidotes.' },
    literal: { en: 'the teaching of antidotes' },
    category: 'practices', introducedIn: '1.2', seeAlso: ['ashtanga-ayurveda'],
  },
  {
    id: 'rasayana', sa: { deva: 'रसायन', iast: 'rasāyana' }, say: 'ruh-SAA-yuh-nuh',
    meaning: { en: 'Rejuvenation: practices, foods and remedies that support vitality and healthy ageing.' },
    literal: { en: 'the path of rasa, the nourishing essence' },
    category: 'practices', introducedIn: '1.2', seeAlso: ['ashtanga-ayurveda'],
  },
  {
    id: 'vajikarana', sa: { deva: 'वाजीकरण', iast: 'vājīkaraṇa' }, say: 'VAA-jee-kuh-ruh-nuh',
    meaning: { en: 'Reproductive health, fertility and sexual vitality: the eighth branch.' },
    literal: { en: 'making strong like a stallion (vājin)' },
    category: 'practices', introducedIn: '1.2', seeAlso: ['ashtanga-ayurveda'],
  },

  // ── Lesson 1.3 ─────────────────────────────────────────────
  {
    id: 'svastha', sa: { deva: 'स्वस्थ', iast: 'svastha' }, say: 'SVUS-thuh',
    meaning: { en: 'Healthy. Literally “established in oneself” (sva, one’s own self + stha, standing).' },
    literal: { en: 'established in oneself' },
    detail: { en: 'Sushruta’s definition of the healthy person gives this course its name: balanced doshas, agni, tissues and wastes, with a clear and content self, senses and mind.' },
    category: 'foundations', introducedIn: '1.3', seeAlso: ['sama', 'prasanna'],
  },
  {
    id: 'sama', sa: { deva: 'सम', iast: 'sama' }, say: 'SUM-uh',
    meaning: { en: 'Balanced or even: the healthy state of the doshas, agni, tissues and wastes.' },
    category: 'foundations', introducedIn: '1.3', seeAlso: ['svastha'],
  },
  {
    id: 'dosha', sa: { deva: 'दोष', iast: 'doṣa' }, say: 'DOH-shuh',
    meaning: { en: 'One of three functional forces, Vata, Pitta and Kapha, that run the body and mind.' },
    literal: { en: 'that which can go wrong (a fault)' },
    category: 'doshas', introducedIn: '1.3', seeAlso: ['vata', 'pitta', 'kapha'],
  },
  {
    id: 'agni', sa: { deva: 'अग्नि', iast: 'agni' }, say: 'UG-nee',
    meaning: { en: 'The digestive and metabolic “fire” that turns food into the body.' },
    literal: { en: 'fire' },
    category: 'body', introducedIn: '1.3', seeAlso: ['svastha'],
  },
  {
    id: 'dhatu', sa: { deva: 'धातु', iast: 'dhātu' }, say: 'DHAA-too',
    meaning: { en: 'A body tissue. Ayurveda names seven, from plasma to reproductive tissue.' },
    literal: { en: 'that which supports' },
    category: 'body', introducedIn: '1.3', seeAlso: ['mala'],
  },
  {
    id: 'mala', sa: { deva: 'मल', iast: 'mala' }, say: 'MUH-luh',
    meaning: { en: 'A waste product of the body, chiefly stool, urine and sweat.' },
    literal: { en: 'that which soils' },
    category: 'body', introducedIn: '1.3', seeAlso: ['dhatu'],
  },
  {
    id: 'prasanna', sa: { deva: 'प्रसन्न', iast: 'prasanna' }, say: 'pruh-SUN-nuh',
    meaning: { en: 'Clear, calm and content: Sushruta’s word for the self, senses and mind of a healthy person.' },
    category: 'mind', introducedIn: '1.3', seeAlso: ['svastha', 'manas'],
  },
  {
    id: 'manas', sa: { deva: 'मनस्', iast: 'manas' }, say: 'MUN-us',
    meaning: { en: 'The mind, which links the senses to the self.' },
    category: 'mind', introducedIn: '1.3', seeAlso: ['sattva', 'indriya', 'atman'],
  },

  // ── Lesson 1.4 ─────────────────────────────────────────────
  {
    id: 'trayopastambha', sa: { deva: 'त्रयोपस्तम्भ', iast: 'trayopastambha' }, say: 'truh-yoh-puh-STUM-bhuh',
    meaning: { en: 'The three supports of life: food, sleep and brahmacarya.' },
    literal: { en: 'the three supporting pillars' },
    category: 'foundations', introducedIn: '1.4', seeAlso: ['ahara', 'nidra', 'brahmacharya'],
  },
  {
    id: 'ahara', sa: { deva: 'आहार', iast: 'āhāra' }, say: 'aa-HAA-ruh',
    meaning: { en: 'Food and drink: everything we take in.' },
    literal: { en: 'that which is taken in' },
    category: 'food', introducedIn: '1.4', seeAlso: ['trayopastambha'],
  },
  {
    id: 'nidra', sa: { deva: 'निद्रा', iast: 'nidrā' }, say: 'NID-raa',
    meaning: { en: 'Sleep.' },
    category: 'practices', introducedIn: '1.4', seeAlso: ['trayopastambha'],
  },
  {
    id: 'brahmacharya', sa: { deva: 'ब्रह्मचर्य', iast: 'brahmacarya' }, say: 'bruh-muh-CHUR-yuh',
    meaning: { en: 'Restraint in sexual activity; many teachers today read it as the wise use of energy.' },
    literal: { en: 'conduct that leads towards brahman' },
    category: 'practices', introducedIn: '1.4', seeAlso: ['trayopastambha'],
  },
  {
    id: 'vata', sa: { deva: 'वात', iast: 'vāta' }, say: 'VAA-tuh',
    meaning: { en: 'The dosha of movement, formed from air and space: light, dry, cold and mobile.' },
    literal: { en: 'that which moves; wind' },
    category: 'doshas', introducedIn: '1.4', seeAlso: ['dosha', 'pitta', 'kapha'],
  },
  {
    id: 'pitta', sa: { deva: 'पित्त', iast: 'pitta' }, say: 'PIT-tuh',
    meaning: { en: 'The dosha of transformation, formed mainly from fire with some water: hot, sharp, light and slightly oily.' },
    literal: { en: 'that which heats (a traditional explanation)' },
    category: 'doshas', introducedIn: '1.4', seeAlso: ['dosha', 'vata', 'kapha'],
  },
  {
    id: 'kapha', sa: { deva: 'कफ', iast: 'kapha' }, say: 'KUH-fuh',
    meaning: { en: 'The dosha of structure and cohesion, formed from water and earth: heavy, slow, cool and stable.' },
    literal: { en: 'that which flourishes through water (a traditional explanation)' },
    category: 'doshas', introducedIn: '1.4', seeAlso: ['dosha', 'vata', 'pitta'],
  },

  // ── Terms shown on the Today screen, taught fully in Modules 11–12 ──
  {
    id: 'dinacharya', sa: { deva: 'दिनचर्या', iast: 'dinacaryā' }, say: 'di-nuh-CHUR-yaa',
    meaning: { en: 'Daily routine: the rhythm of a healthy day.' },
    category: 'time', introducedIn: '11.1', seeAlso: ['brahma-muhurta', 'ritucharya'],
  },
  {
    id: 'brahma-muhurta', sa: { deva: 'ब्राह्म मुहूर्त', iast: 'brāhma muhūrta' }, say: 'BRAA-muh moo-HOOR-tuh',
    meaning: { en: 'The time before dawn, traditionally about an hour and a half before sunrise: the classical time to wake.' },
    category: 'time', introducedIn: '11.1', seeAlso: ['dinacharya'],
  },
  {
    id: 'ritu', sa: { deva: 'ऋतु', iast: 'ṛtu' }, say: 'RI-too',
    meaning: { en: 'A season. The Indian year has six.' },
    category: 'time', introducedIn: '12.1', seeAlso: ['ritucharya', 'ritu-sandhi'],
  },
  {
    id: 'ritucharya', sa: { deva: 'ऋतुचर्या', iast: 'ṛtucaryā' }, say: 'ri-too-CHUR-yaa',
    meaning: { en: 'Seasonal routine: adjusting food and habits to each season.' },
    category: 'time', introducedIn: '12.1', seeAlso: ['ritu', 'dinacharya'],
  },
  {
    id: 'ritu-sandhi', sa: { deva: 'ऋतुसन्धि', iast: 'ṛtusandhi' }, say: 'ri-too-SUN-dhee',
    meaning: { en: 'The 14-day junction between two seasons, when habits should change gradually.' },
    literal: { en: 'the joint of the seasons' },
    category: 'time', introducedIn: '12.4', seeAlso: ['ritu'],
  },
  {
    id: 'shishira', sa: { deva: 'शिशिर', iast: 'śiśira' }, say: 'shi-SHI-ruh',
    meaning: { en: 'Late winter, from about mid-January to mid-March: cold, dry and windy.' },
    category: 'time', introducedIn: '12.1', seeAlso: ['ritu'],
  },
  {
    id: 'vasanta', sa: { deva: 'वसन्त', iast: 'vasanta' }, say: 'vuh-SUN-tuh',
    meaning: { en: 'Spring, from about mid-March to mid-May, when Kapha flares.' },
    category: 'time', introducedIn: '12.1', seeAlso: ['ritu'],
  },
  {
    id: 'grishma', sa: { deva: 'ग्रीष्म', iast: 'grīṣma' }, say: 'GREESH-muh',
    meaning: { en: 'Summer, from about mid-May to mid-July: hot and dry.' },
    category: 'time', introducedIn: '12.1', seeAlso: ['ritu'],
  },
  {
    id: 'varsha', sa: { deva: 'वर्षा', iast: 'varṣā' }, say: 'VUR-shaa',
    meaning: { en: 'The rains, from about mid-July to mid-September, when Vata flares.' },
    category: 'time', introducedIn: '12.1', seeAlso: ['ritu'],
  },
  {
    id: 'sharad', sa: { deva: 'शरद्', iast: 'śarad' }, say: 'SHUH-rud',
    meaning: { en: 'Autumn, from about mid-September to mid-November, when Pitta flares.' },
    category: 'time', introducedIn: '12.1', seeAlso: ['ritu'],
  },
  {
    id: 'hemanta', sa: { deva: 'हेमन्त', iast: 'hemanta' }, say: 'hay-MUN-tuh',
    meaning: { en: 'Early winter, from about mid-November to mid-January: cool, with strong digestion.' },
    category: 'time', introducedIn: '12.1', seeAlso: ['ritu'],
  },
];

export const TERMS: Record<string, GlossaryTerm> = Object.fromEntries(GLOSSARY.map((t) => [t.id, t]));
