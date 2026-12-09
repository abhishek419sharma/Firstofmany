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

  // ── Lesson 2.1 ─────────────────────────────────────────────
  {
    id: 'pancha-mahabhuta', sa: { deva: 'पञ्चमहाभूत', iast: 'pañcamahābhūta' }, say: 'PUN-chuh-muh-HAA-bhoo-tuh',
    meaning: { en: 'The five great elements, space, air, fire, water and earth, of which everything is made.' },
    literal: { en: 'the five great elements' },
    detail: { en: 'Not chemical elements but five states and qualities of matter: what makes room, what moves, what heats, what flows and what is solid. Every substance contains all five, with one or two in the lead.' },
    category: 'foundations', introducedIn: '2.1', seeAlso: ['akasha', 'vayu', 'tejas', 'jala', 'prithvi'],
  },
  {
    id: 'akasha', sa: { deva: 'आकाश', iast: 'ākāśa' }, say: 'aa-KAA-shuh',
    meaning: { en: 'Space, the first element: what makes room. It is linked with sound and the ears.' },
    literal: { en: 'open space, the sky' },
    category: 'foundations', introducedIn: '2.1', seeAlso: ['pancha-mahabhuta', 'vayu'],
  },
  {
    id: 'vayu', sa: { deva: 'वायु', iast: 'vāyu' }, say: 'VAA-yoo',
    meaning: { en: 'Air, the second element: what moves. It is linked with touch and the skin.' },
    literal: { en: 'wind, air' },
    detail: { en: 'In the medical texts {sa|vāyu} is also a common name for the Vata dosha; the context shows which is meant.' },
    category: 'foundations', introducedIn: '2.1', seeAlso: ['pancha-mahabhuta', 'akasha', 'tejas'],
  },
  {
    id: 'tejas', sa: { deva: 'तेजस्', iast: 'tejas' }, say: 'TAY-jus',
    meaning: { en: 'Fire, the third element: what heats and transforms. It is linked with sight and the eyes.' },
    literal: { en: 'brilliance, heat' },
    detail: { en: 'The fire element is also called {sa|agni}, the same word as the digestive fire. Modern teachers also use {sa|tejas} for the subtle radiance of Pitta (Lesson 6.4).' },
    category: 'foundations', introducedIn: '2.1', seeAlso: ['pancha-mahabhuta', 'agni', 'jala'],
  },
  {
    id: 'jala', sa: { deva: 'जल', iast: 'jala' }, say: 'JUH-luh',
    meaning: { en: 'Water, the fourth element: what flows and binds. It is linked with taste and the tongue.' },
    literal: { en: 'water' },
    detail: { en: 'Also called {sa|āpas} or {sa|ap}, the waters.' },
    category: 'foundations', introducedIn: '2.1', seeAlso: ['pancha-mahabhuta', 'tejas', 'prithvi'],
  },
  {
    id: 'prithvi', sa: { deva: 'पृथ्वी', iast: 'pṛthvī' }, say: 'PRITH-vee',
    meaning: { en: 'Earth, the fifth element: what is solid and steady. It is linked with smell and the nose.' },
    literal: { en: 'the broad one; the earth' },
    category: 'foundations', introducedIn: '2.1', seeAlso: ['pancha-mahabhuta', 'jala'],
  },

  // ── Lesson 2.2 ─────────────────────────────────────────────
  {
    id: 'guna', sa: { deva: 'गुण', iast: 'guṇa' }, say: 'GOO-nuh',
    meaning: { en: 'A quality or property. Ayurveda describes twenty physical qualities, in ten pairs of opposites.' },
    literal: { en: 'a strand; a quality' },
    detail: { en: 'The same word names the three qualities of the mind, {sa|sattva}, {sa|rajas} and {sa|tamas}, which Module 13 explores. In this module {sa|guṇa} always means the twenty physical qualities.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['guru', 'laghu'],
  },
  {
    id: 'guru', sa: { deva: 'गुरु', iast: 'guru' }, say: 'GOO-roo',
    meaning: { en: 'Heavy: slow to digest, nourishing and steadying. The opposite of light.' },
    detail: { en: 'The same word means a teacher: someone “heavy” with knowledge.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['laghu', 'guna'],
  },
  {
    id: 'laghu', sa: { deva: 'लघु', iast: 'laghu' }, say: 'LUH-ghoo',
    meaning: { en: 'Light: easy to digest, quick and airy. The opposite of heavy.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['guru', 'guna'],
  },
  {
    id: 'manda', sa: { deva: 'मन्द', iast: 'manda' }, say: 'MUN-duh',
    meaning: { en: 'Slow or dull: acting gently and gradually. The opposite of sharp.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['tikshna', 'guna'],
  },
  {
    id: 'tikshna', sa: { deva: 'तीक्ष्ण', iast: 'tīkṣṇa' }, say: 'TEEK-shnuh',
    meaning: { en: 'Sharp: quick, intense and penetrating, like garlic. The opposite of slow.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['manda', 'guna'],
  },
  {
    id: 'shita', sa: { deva: 'शीत', iast: 'śīta' }, say: 'SHEE-tuh',
    meaning: { en: 'Cold: cooling, calming and slowing. The opposite of hot.' },
    detail: { en: 'Vagbhata’s list of the twenty qualities uses {sa|hima}, another word for cold.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['ushna', 'guna'],
  },
  {
    id: 'ushna', sa: { deva: 'उष्ण', iast: 'uṣṇa' }, say: 'OOSH-nuh',
    meaning: { en: 'Hot: warming and stimulating, and a help to digestion. The opposite of cold.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['shita', 'guna'],
  },
  {
    id: 'snigdha', sa: { deva: 'स्निग्ध', iast: 'snigdha' }, say: 'SNIG-dhuh',
    meaning: { en: 'Oily or unctuous: moistening and softening, like ghee. The opposite of dry.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['ruksha', 'guna'],
  },
  {
    id: 'ruksha', sa: { deva: 'रूक्ष', iast: 'rūkṣa' }, say: 'ROOK-shuh',
    meaning: { en: 'Dry: absorbing moisture and roughening, like crackers or a desert wind. The opposite of oily.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['snigdha', 'guna'],
  },
  {
    id: 'shlakshna', sa: { deva: 'श्लक्ष्ण', iast: 'ślakṣṇa' }, say: 'SHLUK-shnuh',
    meaning: { en: 'Smooth: slippery and even, like butter or silk. The opposite of rough.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['khara', 'guna'],
  },
  {
    id: 'khara', sa: { deva: 'खर', iast: 'khara' }, say: 'KHUH-ruh',
    meaning: { en: 'Rough: coarse and scratchy, like raw vegetables. The opposite of smooth.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['shlakshna', 'guna'],
  },
  {
    id: 'sandra', sa: { deva: 'सान्द्र', iast: 'sāndra' }, say: 'SAAN-druh',
    meaning: { en: 'Dense: thick and solid, like fudge or thick yoghurt. The opposite of liquid.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['drava', 'guna'],
  },
  {
    id: 'drava', sa: { deva: 'द्रव', iast: 'drava' }, say: 'DRUH-vuh',
    meaning: { en: 'Liquid: flowing and spreading, like soup or juice. The opposite of dense.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['sandra', 'guna'],
  },
  {
    id: 'mridu', sa: { deva: 'मृदु', iast: 'mṛdu' }, say: 'MRI-doo',
    meaning: { en: 'Soft: yielding and gentle, like a ripe banana. The opposite of hard.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['kathina', 'guna'],
  },
  {
    id: 'kathina', sa: { deva: 'कठिन', iast: 'kaṭhina' }, say: 'KUH-thi-nuh',
    meaning: { en: 'Hard: firm and rigid, like almonds or bone. The opposite of soft.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['mridu', 'guna'],
  },
  {
    id: 'sthira', sa: { deva: 'स्थिर', iast: 'sthira' }, say: 'STHI-ruh',
    meaning: { en: 'Stable: steady and still, like a mountain. The opposite of mobile.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['chala', 'guna'],
  },
  {
    id: 'chala', sa: { deva: 'चल', iast: 'cala' }, say: 'CHUH-luh',
    meaning: { en: 'Mobile: moving and changeable, like the wind. The opposite of stable.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['sthira', 'guna'],
  },
  {
    id: 'sukshma', sa: { deva: 'सूक्ष्म', iast: 'sūkṣma' }, say: 'SOOK-shmuh',
    meaning: { en: 'Subtle: fine and penetrating, reaching the smallest channels, like a fragrance. The opposite of gross.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['sthula', 'guna'],
  },
  {
    id: 'sthula', sa: { deva: 'स्थूल', iast: 'sthūla' }, say: 'STHOO-luh',
    meaning: { en: 'Gross: bulky and coarse, like a lump of dough. The opposite of subtle.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['sukshma', 'guna'],
  },
  {
    id: 'vishada', sa: { deva: 'विशद', iast: 'viśada' }, say: 'VI-shuh-duh',
    meaning: { en: 'Clear: clean and not sticky, so that it clears things away. The opposite of sticky.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['picchila', 'guna'],
  },
  {
    id: 'picchila', sa: { deva: 'पिच्छिल', iast: 'picchila' }, say: 'PICH-chi-luh',
    meaning: { en: 'Sticky or slimy: binding and coating, like okra. The opposite of clear.' },
    category: 'foundations', introducedIn: '2.2', seeAlso: ['vishada', 'guna'],
  },

  // ── Lesson 2.3 ─────────────────────────────────────────────
  {
    id: 'samanya', sa: { deva: 'सामान्य', iast: 'sāmānya' }, say: 'SAA-maan-yuh',
    meaning: { en: 'Likeness. Similar things increase each other: the first half of Ayurveda’s master rule.' },
    literal: { en: 'sameness, what is shared' },
    detail: { en: 'Charaka Samhita, Sutrasthana ch. 1: likeness is always the cause of increase, and difference the cause of decrease.' },
    category: 'foundations', introducedIn: '2.3', seeAlso: ['vishesha', 'guna'],
  },
  {
    id: 'vishesha', sa: { deva: 'विशेष', iast: 'viśeṣa' }, say: 'vi-SHAY-shuh',
    meaning: { en: 'Difference. Opposite things decrease each other: the second half of the master rule.' },
    literal: { en: 'distinction, difference' },
    category: 'foundations', introducedIn: '2.3', seeAlso: ['samanya', 'guna'],
  },

  // ── Lesson 2.4 ─────────────────────────────────────────────
  {
    id: 'tridosha', sa: { deva: 'त्रिदोष', iast: 'tridoṣa' }, say: 'tri-DOH-shuh',
    meaning: { en: 'The three doshas together, Vata, Pitta and Kapha; also the theory of health built on them.' },
    literal: { en: 'the three doshas' },
    category: 'doshas', introducedIn: '2.4', seeAlso: ['dosha', 'vata', 'pitta', 'kapha'],
  },

  // ── Lesson 3.1 ─────────────────────────────────────────────
  {
    id: 'pakvashaya', sa: { deva: 'पक्वाशय', iast: 'pakvāśaya' }, say: 'PUK-vaa-shuh-yuh',
    meaning: { en: 'The large intestine, or colon: the main seat of Vata.' },
    literal: { en: 'the container of what has been digested' },
    category: 'body', introducedIn: '3.1', seeAlso: ['vata', 'amashaya'],
  },
  {
    id: 'vriddhi', sa: { deva: 'वृद्धि', iast: 'vṛddhi' }, say: 'VRID-dhee',
    meaning: { en: 'Increase: a dosha grown beyond its healthy measure, showing as signs of excess.' },
    category: 'doshas', introducedIn: '3.1', seeAlso: ['kshaya', 'dosha'],
  },
  {
    id: 'kshaya', sa: { deva: 'क्षय', iast: 'kṣaya' }, say: 'KSHUH-yuh',
    meaning: { en: 'Decrease: a dosha fallen below its healthy measure, so that its work is not done.' },
    category: 'doshas', introducedIn: '3.1', seeAlso: ['vriddhi', 'dosha'],
  },

  // ── Lesson 3.2 ─────────────────────────────────────────────
  {
    id: 'nabhi', sa: { deva: 'नाभि', iast: 'nābhi' }, say: 'NAA-bhee',
    meaning: { en: 'The navel, and the region around it: the main seat of Pitta.' },
    detail: { en: 'Many modern teachers read the navel region as the small intestine, where most digestion happens.' },
    category: 'body', introducedIn: '3.2', seeAlso: ['pitta', 'amashaya'],
  },
  {
    id: 'amashaya', sa: { deva: 'आमाशय', iast: 'āmāśaya' }, say: 'AA-maa-shuh-yuh',
    meaning: { en: 'The stomach and upper digestive tract, where food is first received: a seat of both Pitta and Kapha.' },
    literal: { en: 'the container of what is not yet digested' },
    category: 'body', introducedIn: '3.2', seeAlso: ['pakvashaya', 'nabhi'],
  },

  // ── Lesson 3.3 ─────────────────────────────────────────────
  {
    id: 'uras', sa: { deva: 'उरस्', iast: 'uras' }, say: 'OO-rus',
    meaning: { en: 'The chest: the main seat of Kapha.' },
    category: 'body', introducedIn: '3.3', seeAlso: ['kapha'],
  },
  {
    id: 'bala', sa: { deva: 'बल', iast: 'bala' }, say: 'BUH-luh',
    meaning: { en: 'Strength, including the strength to resist illness. Balanced Kapha gives it.' },
    category: 'body', introducedIn: '3.3', seeAlso: ['kapha'],
  },

  // ── Lesson 3.4 ─────────────────────────────────────────────
  {
    id: 'prana-vayu', sa: { deva: 'प्राण वायु', iast: 'prāṇa vāyu' }, say: 'PRAA-nuh VAA-yoo',
    meaning: { en: 'Vata in the head: breathing in and swallowing; it steadies the heart, the senses and the mind.' },
    literal: { en: 'the forward breath' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['vata', 'udana-vayu'],
  },
  {
    id: 'udana-vayu', sa: { deva: 'उदान वायु', iast: 'udāna vāyu' }, say: 'oo-DAA-nuh VAA-yoo',
    meaning: { en: 'Vata in the chest: speech, effort, energy, strength and memory.' },
    literal: { en: 'the upward breath' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['vata', 'prana-vayu'],
  },
  {
    id: 'vyana-vayu', sa: { deva: 'व्यान वायु', iast: 'vyāna vāyu' }, say: 'VYAA-nuh VAA-yoo',
    meaning: { en: 'Vata seated in the heart and moving through the whole body: almost every movement you make.' },
    literal: { en: 'the pervading breath' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['vata', 'samana-vayu'],
  },
  {
    id: 'samana-vayu', sa: { deva: 'समान वायु', iast: 'samāna vāyu' }, say: 'suh-MAA-nuh VAA-yoo',
    meaning: { en: 'Vata beside the digestive fire: takes in food, aids digestion and separates nourishment from waste.' },
    literal: { en: 'the balancing breath' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['vata', 'agni'],
  },
  {
    id: 'apana-vayu', sa: { deva: 'अपान वायु', iast: 'apāna vāyu' }, say: 'uh-PAA-nuh VAA-yoo',
    meaning: { en: 'Vata in the lowest part of the gut: moves stool, urine, menstrual blood and a baby down and out.' },
    literal: { en: 'the downward breath' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['vata', 'pakvashaya'],
  },
  {
    id: 'pachaka-pitta', sa: { deva: 'पाचक पित्त', iast: 'pācaka pitta' }, say: 'PAA-chuh-kuh PIT-tuh',
    meaning: { en: 'Pitta between the stomach and the large intestine: digests food and supports the other four forms.' },
    literal: { en: 'the digester' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['pitta', 'agni'],
  },
  {
    id: 'ranjaka-pitta', sa: { deva: 'रञ्जक पित्त', iast: 'rañjaka pitta' }, say: 'RUN-juh-kuh PIT-tuh',
    meaning: { en: 'Pitta that colours the nourishing fluid red, turning it into blood.' },
    literal: { en: 'the colourer' },
    detail: { en: 'Vagbhata places it in the stomach; Sushruta places it in the liver and spleen.' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['pitta'],
  },
  {
    id: 'sadhaka-pitta', sa: { deva: 'साधक पित्त', iast: 'sādhaka pitta' }, say: 'SAA-dhuh-kuh PIT-tuh',
    meaning: { en: 'Pitta in the heart: understanding, intelligence and self-respect, which help you reach your goals.' },
    literal: { en: 'the accomplisher' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['pitta'],
  },
  {
    id: 'alochaka-pitta', sa: { deva: 'आलोचक पित्त', iast: 'ālocaka pitta' }, say: 'AA-loh-chuh-kuh PIT-tuh',
    meaning: { en: 'Pitta in the eyes: sight.' },
    literal: { en: 'the seer' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['pitta', 'tejas'],
  },
  {
    id: 'bhrajaka-pitta', sa: { deva: 'भ्राजक पित्त', iast: 'bhrājaka pitta' }, say: 'BHRAA-juh-kuh PIT-tuh',
    meaning: { en: 'Pitta in the skin: its colour and lustre.' },
    literal: { en: 'the brightener' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['pitta'],
  },
  {
    id: 'avalambaka-kapha', sa: { deva: 'अवलम्बक कफ', iast: 'avalambaka kapha' }, say: 'uh-vuh-LUM-buh-kuh KUH-fuh',
    meaning: { en: 'Kapha in the chest: supports the heart and the other seats of Kapha.' },
    literal: { en: 'the supporter' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['kapha', 'uras'],
  },
  {
    id: 'kledaka-kapha', sa: { deva: 'क्लेदक कफ', iast: 'kledaka kapha' }, say: 'KLAY-duh-kuh KUH-fuh',
    meaning: { en: 'Kapha in the stomach: moistens food so that it can be digested.' },
    literal: { en: 'the moistener' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['kapha', 'amashaya'],
  },
  {
    id: 'bodhaka-kapha', sa: { deva: 'बोधक कफ', iast: 'bodhaka kapha' }, say: 'BOH-dhuh-kuh KUH-fuh',
    meaning: { en: 'Kapha in the tongue: perceiving taste.' },
    literal: { en: 'the perceiver' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['kapha', 'jala'],
  },
  {
    id: 'tarpaka-kapha', sa: { deva: 'तर्पक कफ', iast: 'tarpaka kapha' }, say: 'TUR-puh-kuh KUH-fuh',
    meaning: { en: 'Kapha in the head: nourishes the senses.' },
    literal: { en: 'the nourisher' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['kapha', 'indriya'],
  },
  {
    id: 'shleshaka-kapha', sa: { deva: 'श्लेषक कफ', iast: 'śleṣaka kapha' }, say: 'SHLAY-shuh-kuh KUH-fuh',
    meaning: { en: 'Kapha in the joints: binds and lubricates them.' },
    literal: { en: 'the binder' },
    category: 'doshas', introducedIn: '3.4', seeAlso: ['kapha'],
  },

  // ── Terms shown on the Today screen, taught fully in Modules 11–12 ──
  // ── Module 4 ──
  {
    id: 'prakriti', sa: { deva: 'प्रकृति', iast: 'prakṛti' }, say: 'PRUH-kri-tee',
    meaning: { en: 'Your constitution: the blend of the three doshas you are born with, which stays the same through life.' },
    literal: { en: 'nature' },
    detail: { en: 'Charaka says it is set at conception, shaped by the parents’ seed, the season and the state of the womb, the mother’s food and habits, and the elements (Charaka Samhita, Vimana Sthana ch. 8). It describes tendencies, not destiny.' },
    category: 'doshas', introducedIn: '4.1', seeAlso: ['vikriti', 'dosha'],
  },
  {
    id: 'vikriti', sa: { deva: 'विकृति', iast: 'vikṛti' }, say: 'VI-kri-tee',
    meaning: { en: 'Your current state: how far the doshas have moved away from your prakriti right now.' },
    literal: { en: 'altered' },
    detail: { en: 'In the classical texts the word also means a disorder, the change that an illness makes. Modern teachers use it for your present balance, which shifts with the season, food, sleep and stress.' },
    category: 'doshas', introducedIn: '4.2', seeAlso: ['prakriti', 'vriddhi'],
  },
  {
    id: 'prashna', sa: { deva: 'प्रश्न', iast: 'praśna' }, say: 'PRUSH-nuh',
    meaning: { en: 'Questioning: one of the three classical ways of examining a person, with looking and touching.' },
    literal: { en: 'question' },
    detail: { en: 'Vagbhata names three ways to examine a patient: looking ({sa|darśana}), touching ({sa|sparśana}) and asking ({sa|praśna}) (Ashtanga Hridayam, Sutrasthana ch. 1). A questionnaire is a careful form of asking.' },
    category: 'practices', introducedIn: '4.3', seeAlso: ['vaidya'],
  },
  {
    id: 'dashavidha-pariksha', sa: { deva: 'दशविध परीक्षा', iast: 'daśavidha parīkṣā' }, say: 'DUSH-uh-vi-dhuh puh-REEK-shaa',
    meaning: { en: 'The tenfold examination: the ten things a physician assesses before treating, including prakriti and vikriti.' },
    literal: { en: 'examination of ten kinds' },
    detail: { en: 'Charaka’s ten are constitution, the disorder, the quality of the tissues, build, body proportions, what suits the person, strength of mind, capacity for food, capacity for exercise, and age (Charaka Samhita, Vimana Sthana ch. 8).' },
    category: 'practices', introducedIn: '4.4', seeAlso: ['prakriti', 'vikriti', 'vaidya'],
  },
  // ── Module 5 ──
  {
    id: 'jatharagni', sa: { deva: 'जाठराग्नि', iast: 'jāṭharāgni' }, say: 'JAA-tuh-RAAG-nee',
    meaning: { en: 'The digestive fire of the stomach and gut, chief of the thirteen agnis.' },
    literal: { en: 'fire of the belly' },
    detail: { en: 'Charaka counts thirteen agnis: this one, five elemental fires and seven tissue fires, and the other twelve depend on it (Charaka Samhita, Chikitsa Sthana ch. 15).' },
    category: 'body', introducedIn: '5.1', seeAlso: ['agni', 'bhutagni', 'dhatvagni'],
  },
  {
    id: 'bhutagni', sa: { deva: 'भूताग्नि', iast: 'bhūtāgni' }, say: 'BHOO-taag-nee',
    meaning: { en: 'The five elemental fires, which turn the five elements in food into the body’s own.' },
    literal: { en: 'fire of the elements' },
    category: 'body', introducedIn: '5.1', seeAlso: ['jatharagni', 'pancha-mahabhuta'],
  },
  {
    id: 'dhatvagni', sa: { deva: 'धात्वग्नि', iast: 'dhātvagni' }, say: 'DHAAT-vug-nee',
    meaning: { en: 'The seven tissue fires, one in each tissue, which build it from the nourishment it receives.' },
    literal: { en: 'fire of the tissue' },
    category: 'body', introducedIn: '5.1', seeAlso: ['jatharagni', 'dhatu'],
  },
  {
    id: 'samagni', sa: { deva: 'समाग्नि', iast: 'samāgni' }, say: 'suh-MAAG-nee',
    meaning: { en: 'Balanced agni: a normal meal is digested fully and on time, without discomfort.' },
    category: 'body', introducedIn: '5.2', seeAlso: ['vishamagni', 'tikshnagni', 'mandagni'],
  },
  {
    id: 'vishamagni', sa: { deva: 'विषमाग्नि', iast: 'viṣamāgni' }, say: 'vi-shuh-MAAG-nee',
    meaning: { en: 'Irregular agni, linked with Vata: strong one day and weak the next, with wind and bloating.' },
    category: 'body', introducedIn: '5.2', seeAlso: ['samagni', 'vata'],
  },
  {
    id: 'tikshnagni', sa: { deva: 'तीक्ष्णाग्नि', iast: 'tīkṣṇāgni' }, say: 'teek-SHNAAG-nee',
    meaning: { en: 'Sharp agni, linked with Pitta: fast digestion and strong hunger, which can tip into heartburn or loose stools.' },
    category: 'body', introducedIn: '5.2', seeAlso: ['samagni', 'pitta'],
  },
  {
    id: 'mandagni', sa: { deva: 'मन्दाग्नि', iast: 'mandāgni' }, say: 'mun-DAAG-nee',
    meaning: { en: 'Slow agni, linked with Kapha: slow digestion, with heaviness and sleepiness after meals.' },
    category: 'body', introducedIn: '5.2', seeAlso: ['samagni', 'kapha'],
  },
  {
    id: 'ama', sa: { deva: 'आम', iast: 'āma' }, say: 'AA-muh',
    meaning: { en: 'The heavy, sticky residue of incomplete digestion, which Ayurveda sees as the start of many disorders.' },
    literal: { en: 'unripe, uncooked' },
    detail: { en: 'Described in Ashtanga Hridayam, Sutrasthana ch. 13. Its traditional signs include a thick coating on the tongue, heaviness, a dull appetite and sluggishness.' },
    category: 'body', introducedIn: '5.3', seeAlso: ['agni', 'adhyashana'],
  },
  {
    id: 'adhyashana', sa: { deva: 'अध्यशन', iast: 'adhyaśana' }, say: 'udh-YUSH-uh-nuh',
    meaning: { en: 'Eating again before the last meal has been digested: a chief cause of ama.' },
    literal: { en: 'eating on top' },
    category: 'food', introducedIn: '5.3', seeAlso: ['ama'],
  },
  {
    id: 'deepana', sa: { deva: 'दीपन', iast: 'dīpana' }, say: 'DEE-puh-nuh',
    meaning: { en: 'Kindling: a food or spice that wakes up appetite and agni.' },
    literal: { en: 'lighting' },
    category: 'food', introducedIn: '5.4', seeAlso: ['pachana', 'agni'],
  },
  {
    id: 'pachana', sa: { deva: 'पाचन', iast: 'pācana' }, say: 'PAA-chuh-nuh',
    meaning: { en: 'Digestive: a food or spice that helps digest ama.' },
    literal: { en: 'cooking' },
    detail: { en: 'Modern teachers describe many kitchen spices, such as ginger, black pepper and cumin, as both kindling ({sa|dīpana}) and digestive ({sa|pācana}).' },
    category: 'food', introducedIn: '5.4', seeAlso: ['deepana', 'ama'],
  },
  // ── Module 6 ──
  {
    id: 'rasa-dhatu', sa: { deva: 'रस धातु', iast: 'rasa dhātu' }, say: 'RUH-suh DHAA-too',
    meaning: { en: 'Plasma: the first tissue, the nourishing fluid made from digested food, which feeds all the others.' },
    literal: { en: 'juice, essence' },
    detail: { en: 'Its main work is nourishing ({sa|prīṇana}) (Ashtanga Hridayam, Sutrasthana ch. 11). The same word {sa|rasa} also means taste, the subject of Module 8.' },
    category: 'body', introducedIn: '6.1', seeAlso: ['dhatu', 'rakta'],
  },
  {
    id: 'rakta', sa: { deva: 'रक्त', iast: 'rakta' }, say: 'RUK-tuh',
    meaning: { en: 'Blood: the second tissue, whose work is keeping the body alive.' },
    literal: { en: 'red' },
    detail: { en: 'Its main work is giving life ({sa|jīvana}) (Ashtanga Hridayam, Sutrasthana ch. 11). Charaka names Pitta as its by-product, and the two are closely linked.' },
    category: 'body', introducedIn: '6.1', seeAlso: ['dhatu', 'pitta'],
  },
  {
    id: 'mamsa', sa: { deva: 'मांस', iast: 'māṃsa' }, say: 'MAAM-suh',
    meaning: { en: 'Muscle: the third tissue, which covers and shapes the body.' },
    literal: { en: 'flesh' },
    detail: { en: 'Its main work is covering, like plaster on a wall ({sa|lepana}) (Ashtanga Hridayam, Sutrasthana ch. 11).' },
    category: 'body', introducedIn: '6.1', seeAlso: ['dhatu'],
  },
  {
    id: 'meda', sa: { deva: 'मेद', iast: 'meda' }, say: 'MAY-duh',
    meaning: { en: 'Fat: the fourth tissue, which oils and cushions the body.' },
    detail: { en: 'Its main work is oiling ({sa|snehana}) (Ashtanga Hridayam, Sutrasthana ch. 11). Charaka names sweat as its by-product.' },
    category: 'body', introducedIn: '6.1', seeAlso: ['dhatu', 'sveda'],
  },
  {
    id: 'asthi', sa: { deva: 'अस्थि', iast: 'asthi' }, say: 'US-thee',
    meaning: { en: 'Bone: the fifth tissue, which holds the body up.' },
    detail: { en: 'Its main work is support ({sa|dhāraṇa}) (Ashtanga Hridayam, Sutrasthana ch. 11). Charaka names the hair of the head and body as its by-product.' },
    category: 'body', introducedIn: '6.1', seeAlso: ['dhatu'],
  },
  {
    id: 'majja', sa: { deva: 'मज्जा', iast: 'majjā' }, say: 'MUJ-jaa',
    meaning: { en: 'Marrow: the sixth tissue, which fills the bones. Modern teachers include nerve tissue.' },
    detail: { en: 'Its main work is filling ({sa|pūraṇa}) (Ashtanga Hridayam, Sutrasthana ch. 11).' },
    category: 'body', introducedIn: '6.1', seeAlso: ['dhatu', 'asthi'],
  },
  {
    id: 'shukra', sa: { deva: 'शुक्र', iast: 'śukra' }, say: 'SHOO-kruh',
    meaning: { en: 'Reproductive tissue: the seventh and most refined tissue, whose work is creating new life.' },
    literal: { en: 'bright, clear' },
    detail: { en: 'Its main work is conception ({sa|garbhotpāda}) (Ashtanga Hridayam, Sutrasthana ch. 11). In women the seventh tissue is often called {sa|ārtava}, a word that also means menstrual blood.' },
    category: 'body', introducedIn: '6.1', seeAlso: ['dhatu', 'ojas'],
  },
  {
    id: 'upadhatu', sa: { deva: 'उपधातु', iast: 'upadhātu' }, say: 'OO-puh-DHAA-too',
    meaning: { en: 'A secondary tissue: a by-product of one of the seven tissues, such as breast milk, tendons or skin.' },
    literal: { en: 'sub-tissue' },
    detail: { en: 'Charaka names secondary tissues for the first four tissues: breast milk and menstrual blood from plasma, tendons and vessels from blood, muscle fat and the six layers of skin from muscle, and sinews from fat (Charaka Samhita, Chikitsa Sthana ch. 15).' },
    category: 'body', introducedIn: '6.1', seeAlso: ['dhatu', 'mala'],
  },
  {
    id: 'purisha', sa: { deva: 'पुरीष', iast: 'purīṣa' }, say: 'poo-REE-shuh',
    meaning: { en: 'Stool: the solid waste of digestion, and one of the three main malas.' },
    detail: { en: 'While in the body it gives support and firmness (Ashtanga Hridayam, Sutrasthana ch. 11).' },
    category: 'body', introducedIn: '6.2', seeAlso: ['mala', 'mutra', 'sveda'],
  },
  {
    id: 'mutra', sa: { deva: 'मूत्र', iast: 'mūtra' }, say: 'MOO-truh',
    meaning: { en: 'Urine: the liquid waste, which carries excess fluid out of the body.' },
    detail: { en: 'Its work is carrying away excess moisture (Ashtanga Hridayam, Sutrasthana ch. 11).' },
    category: 'body', introducedIn: '6.2', seeAlso: ['mala', 'purisha', 'sveda'],
  },
  {
    id: 'sveda', sa: { deva: 'स्वेद', iast: 'sveda' }, say: 'SVAY-duh',
    meaning: { en: 'Sweat: the third main waste, which keeps the skin moist and carries heat away.' },
    detail: { en: 'Charaka names it the by-product of the fat tissue (Charaka Samhita, Chikitsa Sthana ch. 15).' },
    category: 'body', introducedIn: '6.2', seeAlso: ['mala', 'meda'],
  },
  {
    id: 'vega', sa: { deva: 'वेग', iast: 'vega' }, say: 'VAY-guh',
    meaning: { en: 'A natural urge, such as to pass urine, sneeze or sleep. Charaka lists thirteen never to hold back.' },
    literal: { en: 'impulse, force' },
    detail: { en: 'Charaka’s chapter on not holding back urges also lists urges that should be held back: greed, grief, fear, anger and the like (Charaka Samhita, Sutrasthana ch. 7).' },
    category: 'body', introducedIn: '6.2', seeAlso: ['mala', 'apana-vayu'],
  },
  {
    id: 'srotas', sa: { deva: 'स्रोतस्', iast: 'srotas' }, say: 'SROH-tus',
    meaning: { en: 'A channel of the body, through which something flows: breath, water, food, a tissue or a waste.' },
    literal: { en: 'stream, flow' },
    detail: { en: 'Charaka describes thirteen main channels (Charaka Samhita, Vimana Sthana ch. 5). The plural is also {sa|srotas}, or {sa|srotāṃsi}.' },
    category: 'body', introducedIn: '6.3', seeAlso: ['srotodushti', 'dhatu', 'mala'],
  },
  {
    id: 'srotodushti', sa: { deva: 'स्रोतोदुष्टि', iast: 'srotoduṣṭi' }, say: 'SROH-toh-DOOSH-tee',
    meaning: { en: 'A disturbed channel. Charaka names four kinds: too much flow, blockage, knots or swelling, and flow out of its path.' },
    detail: { en: 'In Sanskrit: {sa|atipravṛtti}, {sa|saṅga}, {sa|sirāgranthi} and {sa|vimārgagamana} (Charaka Samhita, Vimana Sthana ch. 5).' },
    category: 'body', introducedIn: '6.3', seeAlso: ['srotas'],
  },
  {
    id: 'ojas', sa: { deva: 'ओजस्', iast: 'ojas' }, say: 'OH-jus',
    meaning: { en: 'The refined essence of all seven tissues: vitality, strength and resilience.' },
    literal: { en: 'vigour' },
    detail: { en: 'Sushruta calls it the finest essence of the tissues from plasma to reproductive tissue (Sushruta Samhita, Sutrasthana ch. 15). Charaka lists its ten qualities (Chikitsa Sthana ch. 24) and what depletes it (Sutrasthana ch. 17).' },
    category: 'body', introducedIn: '6.4', seeAlso: ['dhatu', 'shukra', 'prana'],
  },
  {
    id: 'prana', sa: { deva: 'प्राण', iast: 'prāṇa' }, say: 'PRAA-nuh',
    meaning: { en: 'Life-force, and the breath that carries it.' },
    literal: { en: 'breathing forth' },
    detail: { en: 'Modern teachers pair it with {sa|tejas} and {sa|ojas} as the subtle sides of Vata, Pitta and Kapha. Module 14 explores prana in depth.' },
    category: 'subtle-body', introducedIn: '6.4', seeAlso: ['prana-vayu', 'ojas', 'tejas'],
  },
  // ── Module 7 ──
  {
    id: 'kriyakala', sa: { deva: 'क्रियाकाल', iast: 'kriyākāla' }, say: 'kri-YAA-KAA-luh',
    meaning: { en: 'A time for action: one of Sushruta’s six stages in which an imbalance grows into a disease.' },
    literal: { en: 'time for treatment' },
    detail: { en: 'The six are accumulation, aggravation, spread, localisation, manifestation and differentiation (Sushruta Samhita, Sutrasthana ch. 21). Together they are called {sa|ṣaṭ kriyākāla}.' },
    category: 'foundations', introducedIn: '7.1', seeAlso: ['sanchaya', 'prakopa', 'prasara', 'sthana-samshraya', 'vyakti', 'bheda'],
  },
  {
    id: 'sanchaya', sa: { deva: 'सञ्चय', iast: 'sañcaya' }, say: 'SUN-chuh-yuh',
    meaning: { en: 'Accumulation, the first stage: a dosha quietly builds up in its own seat.' },
    category: 'foundations', introducedIn: '7.1', seeAlso: ['kriyakala', 'prakopa'],
  },
  {
    id: 'prakopa', sa: { deva: 'प्रकोप', iast: 'prakopa' }, say: 'pruh-KOH-puh',
    meaning: { en: 'Aggravation, the second stage: the built-up dosha is stirred up and pushes at its seat.' },
    literal: { en: 'provocation' },
    category: 'foundations', introducedIn: '7.1', seeAlso: ['kriyakala', 'sanchaya', 'prasara'],
  },
  {
    id: 'prasara', sa: { deva: 'प्रसर', iast: 'prasara' }, say: 'PRUH-suh-ruh',
    meaning: { en: 'Spread, the third stage: the dosha overflows its seat and travels through the body.' },
    category: 'foundations', introducedIn: '7.1', seeAlso: ['kriyakala', 'prakopa', 'sthana-samshraya'],
  },
  {
    id: 'sthana-samshraya', sa: { deva: 'स्थानसंश्रय', iast: 'sthānasaṃśraya' }, say: 'STHAA-nuh-SUM-shruh-yuh',
    meaning: { en: 'Localisation, the fourth stage: the travelling dosha settles in a weak spot, and early warning signs appear.' },
    literal: { en: 'taking up a place' },
    category: 'foundations', introducedIn: '7.1', seeAlso: ['kriyakala', 'prasara', 'purvarupa'],
  },
  {
    id: 'vyakti', sa: { deva: 'व्यक्ति', iast: 'vyakti' }, say: 'VYUK-tee',
    meaning: { en: 'Manifestation, the fifth stage: the disease shows itself with its full signs.' },
    literal: { en: 'becoming visible' },
    category: 'foundations', introducedIn: '7.1', seeAlso: ['kriyakala', 'bheda'],
  },
  {
    id: 'bheda', sa: { deva: 'भेद', iast: 'bheda' }, say: 'BHAY-duh',
    meaning: { en: 'Differentiation, the sixth stage: the disease takes its particular form, and may become long-lasting.' },
    literal: { en: 'division, distinction' },
    category: 'foundations', introducedIn: '7.1', seeAlso: ['kriyakala', 'vyakti'],
  },
  {
    id: 'purvarupa', sa: { deva: 'पूर्वरूप', iast: 'pūrvarūpa' }, say: 'POOR-vuh-ROO-puh',
    meaning: { en: 'Early warning signs: the first hints of a particular disease, before its full form appears.' },
    literal: { en: 'earlier form' },
    category: 'foundations', introducedIn: '7.1', seeAlso: ['sthana-samshraya', 'vyakti'],
  },
  {
    id: 'khavaigunya', sa: { deva: 'खवैगुण्य', iast: 'khavaiguṇya' }, say: 'khuh-vy-GOON-yuh',
    meaning: { en: 'A weak spot in a channel, left by past illness, injury or strain, where a travelling dosha can settle.' },
    literal: { en: 'defect of the space (channel)' },
    category: 'body', introducedIn: '7.2', seeAlso: ['srotas', 'sthana-samshraya'],
  },
  {
    id: 'ashtavidha-pariksha', sa: { deva: 'अष्टविध परीक्षा', iast: 'aṣṭavidha parīkṣā' }, say: 'USH-tuh-vi-dhuh puh-REEK-shaa',
    meaning: { en: 'The eightfold examination: pulse, urine, stool, tongue, voice, touch, eyes and overall appearance.' },
    literal: { en: 'examination of eight kinds' },
    detail: { en: 'It is set out in the Yogaratnakara, a work of the seventeenth century by an unknown author, long after Charaka and Sushruta.' },
    category: 'practices', introducedIn: '7.3', seeAlso: ['dashavidha-pariksha', 'nadi-pariksha', 'vaidya'],
  },
  {
    id: 'darshana', sa: { deva: 'दर्शन', iast: 'darśana' }, say: 'DUR-shuh-nuh',
    meaning: { en: 'Observation: looking carefully at a person, the first of the three classical ways to examine.' },
    literal: { en: 'seeing' },
    category: 'practices', introducedIn: '7.3', seeAlso: ['sparshana', 'prashna'],
  },
  {
    id: 'sparshana', sa: { deva: 'स्पर्शन', iast: 'sparśana' }, say: 'SPUR-shuh-nuh',
    meaning: { en: 'Examination by touch: feeling the skin, the pulse and the belly.' },
    literal: { en: 'touching' },
    category: 'practices', introducedIn: '7.3', seeAlso: ['darshana', 'prashna'],
  },
  {
    id: 'nadi-pariksha', sa: { deva: 'नाडी परीक्षा', iast: 'nāḍī parīkṣā' }, say: 'NAA-dee puh-REEK-shaa',
    meaning: { en: 'Pulse reading: feeling the pulse at the wrist with three fingers, as described in later Ayurvedic texts.' },
    literal: { en: 'examination of the vessel' },
    detail: { en: 'It is not described as a method by Charaka or Sushruta. It appears in later works, from the Sharngadhara Samhita onward.' },
    category: 'practices', introducedIn: '7.4', seeAlso: ['ashtavidha-pariksha'],
  },
  // ── Lesson 8.1 ─────────────────────────────────────────────
  {
    id: 'rasa', sa: { deva: 'रस', iast: 'rasa' }, say: 'RUH-suh',
    meaning: { en: 'Taste: the first thing you know about a food, felt on the tongue. Ayurveda counts six.' },
    literal: { en: 'juice, essence, taste' },
    detail: { en: 'The same word names rasa dhatu, the nourishing fluid made from digested food (Module 6). In food, rasa means taste: sweet, sour, salty, pungent, bitter or astringent.' },
    category: 'food', introducedIn: '8.1', seeAlso: ['madhura', 'amla-rasa', 'lavana', 'katu', 'tikta', 'kashaya', 'rasa-dhatu'],
  },
  {
    id: 'madhura', sa: { deva: 'मधुर', iast: 'madhura' }, say: 'MUD-hoo-ruh',
    meaning: { en: 'Sweet taste: earth and water; heavy, oily and cool. The most nourishing taste.' },
    category: 'food', introducedIn: '8.1', seeAlso: ['rasa'],
  },
  {
    id: 'amla-rasa', sa: { deva: 'अम्ल', iast: 'amla' }, say: 'UM-luh',
    meaning: { en: 'Sour taste: earth and fire; light, oily and hot. It wakes up the appetite.' },
    detail: { en: 'Not to be confused with amla, the everyday Hindi name for amalaki, the sour fruit.' },
    category: 'food', introducedIn: '8.1', seeAlso: ['rasa', 'amalaki'],
  },
  {
    id: 'lavana', sa: { deva: 'लवण', iast: 'lavaṇa' }, say: 'LUH-vuh-nuh',
    meaning: { en: 'Salty taste: water and fire; oily and hot. It softens and helps digestion.' },
    category: 'food', introducedIn: '8.1', seeAlso: ['rasa'],
  },
  {
    id: 'katu', sa: { deva: 'कटु', iast: 'kaṭu' }, say: 'kuh-TOO',
    meaning: { en: 'Pungent taste: air and fire; light, dry and hot. It kindles digestion and clears congestion.' },
    category: 'food', introducedIn: '8.1', seeAlso: ['rasa'],
  },
  {
    id: 'tikta', sa: { deva: 'तिक्त', iast: 'tikta' }, say: 'TIK-tuh',
    meaning: { en: 'Bitter taste: air and space; light, dry and cool. It cools and cleanses.' },
    category: 'food', introducedIn: '8.1', seeAlso: ['rasa'],
  },
  {
    id: 'kashaya', sa: { deva: 'कषाय', iast: 'kaṣāya' }, say: 'kuh-SHAA-yuh',
    meaning: { en: 'Astringent taste: air and earth; dry, cool and binding. It dries and tightens.' },
    category: 'food', introducedIn: '8.1', seeAlso: ['rasa'],
  },
  // ── Lesson 8.2 ─────────────────────────────────────────────
  {
    id: 'amalaki', sa: { deva: 'आमलकी', iast: 'āmalakī' }, say: 'AA-muh-luh-kee',
    meaning: { en: 'Indian gooseberry, or amla: a sour fruit that, unusually, cools and does not raise Pitta.' },
    detail: { en: 'Charaka names it as an exception to the rule that sour foods raise Pitta, and lists it among the foods fit for daily use.' },
    category: 'herbs', introducedIn: '8.2', seeAlso: ['amla-rasa'],
  },
  // ── Lesson 8.3 ─────────────────────────────────────────────
  {
    id: 'virya', sa: { deva: 'वीर्य', iast: 'vīrya' }, say: 'VEER-yuh',
    meaning: { en: 'Potency: a food’s active power, usually described as heating or cooling.' },
    literal: { en: 'strength, power' },
    category: 'food', introducedIn: '8.3', seeAlso: ['rasa', 'vipaka', 'ushna', 'shita'],
  },
  {
    id: 'viruddha-ahara', sa: { deva: 'विरुद्ध आहार', iast: 'viruddha āhāra' }, say: 'vi-ROOD-duh aa-HAA-ruh',
    meaning: { en: 'Incompatible food: a combination or preparation the texts say upsets the doshas, such as fish with milk.' },
    literal: { en: 'opposed food' },
    category: 'food', introducedIn: '8.3', seeAlso: ['virya', 'ahara'],
  },
  // ── Lesson 8.4 ─────────────────────────────────────────────
  {
    id: 'vipaka', sa: { deva: 'विपाक', iast: 'vipāka' }, say: 'vi-PAA-kuh',
    meaning: { en: 'Post-digestive effect: what a food’s taste turns into after digestion, shaping its long-term action.' },
    literal: { en: 'ripening, transformation' },
    category: 'food', introducedIn: '8.4', seeAlso: ['rasa', 'virya', 'prabhava'],
  },
  {
    id: 'prabhava', sa: { deva: 'प्रभाव', iast: 'prabhāva' }, say: 'pruh-BHAA-vuh',
    meaning: { en: 'Special action: an effect that a substance’s taste, potency and vipaka cannot explain.' },
    literal: { en: 'power, influence' },
    category: 'food', introducedIn: '8.4', seeAlso: ['vipaka', 'virya'],
  },
  // ── Lesson 8.5 ─────────────────────────────────────────────
  {
    id: 'samskara', sa: { deva: 'संस्कार', iast: 'saṃskāra' }, say: 'sum-SKAA-ruh',
    meaning: { en: 'Processing: cooking, soaking, grinding or mixing, which changes a food’s qualities.' },
    literal: { en: 'preparing, refining' },
    category: 'food', introducedIn: '8.5', seeAlso: ['guna'],
  },
  // ── Lesson 9.1 ─────────────────────────────────────────────
  {
    id: 'pathya', sa: { deva: 'पथ्य', iast: 'pathya' }, say: 'PUTH-yuh',
    meaning: { en: 'Wholesome: what suits you and keeps you well at present.' },
    literal: { en: 'fit for the path' },
    category: 'food', introducedIn: '9.1', seeAlso: ['apathya', 'satmya'],
  },
  {
    id: 'apathya', sa: { deva: 'अपथ्य', iast: 'apathya' }, say: 'uh-PUTH-yuh',
    meaning: { en: 'Unwholesome: what does not suit you at present, though it may suit someone else.' },
    category: 'food', introducedIn: '9.1', seeAlso: ['pathya'],
  },
  // ── Lesson 9.4 ─────────────────────────────────────────────
  {
    id: 'satmya', sa: { deva: 'सात्म्य', iast: 'sātmya' }, say: 'SAAT-myuh',
    meaning: { en: 'What suits you by habit and nature: foods and routines your body has grown used to.' },
    category: 'food', introducedIn: '9.4', seeAlso: ['pathya'],
  },
  // ── Module 10 ──────────────────────────────────────────────
  {
    id: 'matra', sa: { deva: 'मात्रा', iast: 'mātrā' }, say: 'MAA-traa',
    meaning: { en: 'The right amount of food: enough to satisfy without weighing you down. It depends on your digestive fire and the food.' },
    literal: { en: 'measure' },
    category: 'food', introducedIn: '10.2', seeAlso: ['trividha-kukshi', 'agni'],
  },
  {
    id: 'trividha-kukshi', sa: { deva: 'त्रिविध कुक्षि', iast: 'trividha kukṣi' }, say: 'TRI-vi-dhuh KOOK-shee',
    meaning: { en: 'The three-part stomach: one part for solid food, one for liquid, and one left empty so that digestion can work.' },
    literal: { en: 'the threefold belly' },
    detail: { en: 'Charaka Samhita, Vimanasthana ch. 2: the empty third is left for Vata, Pitta and Kapha to do their work.' },
    category: 'food', introducedIn: '10.2', seeAlso: ['matra'],
  },
  {
    id: 'ahara-vidhi', sa: { deva: 'आहारविधि', iast: 'āhāra vidhi' }, say: 'aa-HAA-ruh VI-dhee',
    meaning: { en: 'The method of eating: how, when, where and how much to eat, as well as what.' },
    literal: { en: 'the rule of food' },
    category: 'food', introducedIn: '10.3', seeAlso: ['ahara', 'kala'],
  },
  {
    id: 'kala', sa: { deva: 'काल', iast: 'kāla' }, say: 'KAA-luh',
    meaning: { en: 'Time: the hour of the day, the season, your stage of life, and whether the last meal is digested.' },
    detail: { en: 'One of Charaka’s eight factors of eating (Charaka Samhita, Vimanasthana ch. 1).' },
    category: 'time', introducedIn: '10.3', seeAlso: ['ahara-vidhi'],
  },
  {
    id: 'samyoga', sa: { deva: 'संयोग', iast: 'saṃyoga' }, say: 'sum-YO-guh',
    meaning: { en: 'Combination: foods eaten together can act differently from each one alone.' },
    literal: { en: 'joining together' },
    detail: { en: 'One of Charaka’s eight factors of eating (Charaka Samhita, Vimanasthana ch. 1), and one of his eighteen kinds of incompatible food (Sutrasthana ch. 26).' },
    category: 'food', introducedIn: '10.4', seeAlso: ['viruddha-ahara', 'ahara-vidhi'],
  },
  {
    id: 'langhana', sa: { deva: 'लङ्घन', iast: 'laṅghana' }, say: 'LUNG-guh-nuh',
    meaning: { en: 'Lightening: therapies that make the body lighter, such as fasting, exercise and digestive remedies.' },
    detail: { en: 'Charaka lists ten forms, from cleansing therapies to fasting and exercise (Charaka Samhita, Sutrasthana ch. 22). It suits heaviness and excess Kapha, and should never go as far as weakness.' },
    category: 'practices', introducedIn: '10.5', seeAlso: ['upavasa'],
  },
  {
    id: 'upavasa', sa: { deva: 'उपवास', iast: 'upavāsa' }, say: 'u-puh-VAA-suh',
    meaning: { en: 'Fasting: going without food, or eating very little, for a set time. One of the lightening therapies.' },
    category: 'practices', introducedIn: '10.5', seeAlso: ['langhana'],
  },
  {
    id: 'dinacharya', sa: { deva: 'दिनचर्या', iast: 'dinacaryā' }, say: 'di-nuh-CHUR-yaa',
    meaning: { en: 'Daily routine: the rhythm of a healthy day.' },
    category: 'time', introducedIn: '11.1', seeAlso: ['brahma-muhurta', 'ritucharya'],
  },
  {
    id: 'brahma-muhurta', sa: { deva: 'ब्राह्म मुहूर्त', iast: 'brāhma muhūrta' }, say: 'BRAA-muh moo-HOOR-tuh',
    meaning: { en: 'The last part of the night, roughly 96 to 48 minutes before sunrise: the classical time to wake.' },
    literal: { en: 'the hour of Brahma' },
    detail: { en: 'A muhurta is 48 minutes, a thirtieth of a day and night. The Ashtanga Hridayam opens its daily routine by telling the healthy person to rise in brahma muhurta to protect their life (Sutrasthana ch. 2).' },
    category: 'time', introducedIn: '11.1', seeAlso: ['dinacharya'],
  },
  {
    id: 'gandusha', sa: { deva: 'गण्डूष', iast: 'gaṇḍūṣa' }, say: 'gun-DOO-shuh',
    meaning: { en: 'Holding a mouthful of oil or another liquid, then spitting it out: the root of modern oil pulling.' },
    detail: { en: 'Strictly, gandusha fills the mouth and is held still, while kavala is a smaller amount swished round; modern oil pulling is closer to kavala (Ashtanga Hridayam, Sutrasthana ch. 22).' },
    category: 'practices', introducedIn: '11.2', seeAlso: ['dinacharya'],
  },
  {
    id: 'nasya', sa: { deva: 'नस्य', iast: 'nasya' }, say: 'NUS-yuh',
    meaning: { en: 'Medicine given through the nose; in the daily routine, a drop or two of oil in each nostril.' },
    detail: { en: 'Charaka advises a course of nasal oil each year in the rains, autumn and spring (Sutrasthana ch. 5). Not in pregnancy, for young children, or with a fresh cold or fever.' },
    category: 'practices', introducedIn: '11.2', seeAlso: ['dinacharya'],
  },
  {
    id: 'abhyanga', sa: { deva: 'अभ्यङ्ग', iast: 'abhyaṅga' }, say: 'uh-BHYUNG-guh',
    meaning: { en: 'Massaging the body with warm oil, a daily practice in the classical routine.' },
    literal: { en: 'anointing' },
    detail: { en: 'The Ashtanga Hridayam advises it daily, above all for the head, ears and feet, but not with excess Kapha, right after purification therapy or with indigestion (Sutrasthana ch. 2).' },
    category: 'practices', introducedIn: '11.2', seeAlso: ['dinacharya', 'padabhyanga'],
  },
  {
    id: 'vyayama', sa: { deva: 'व्यायाम', iast: 'vyāyāma' }, say: 'vyaa-YAA-muh',
    meaning: { en: 'Exercise: effort that steadies and strengthens the body, done to about half your capacity.' },
    detail: { en: 'Half capacity is traditionally known by sweat on the forehead, armpits and joints and a dry mouth. The Ashtanga Hridayam advises more exercise in winter and spring and only a little at other times (Sutrasthana ch. 2).' },
    category: 'practices', introducedIn: '11.2', seeAlso: ['dinacharya'],
  },
  {
    id: 'padabhyanga', sa: { deva: 'पादाभ्यङ्ग', iast: 'pādābhyaṅga' }, say: 'PAA-daa-bhyung-guh',
    meaning: { en: 'Oil massage of the feet, traditionally done before sleep.' },
    detail: { en: 'Charaka’s chapter on daily care includes oiling the feet (Sutrasthana ch. 5); the tradition says it eases tired, dry feet and brings sound sleep.' },
    category: 'practices', introducedIn: '11.3', seeAlso: ['abhyanga'],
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
  {
    id: 'adana-kala', sa: { deva: 'आदानकाल', iast: 'ādānakāla' }, say: 'aa-DAA-nuh-KAA-luh',
    meaning: { en: 'The half-year of taking, late winter to summer, when sun and wind draw strength away.' },
    literal: { en: 'the time of taking' },
    detail: { en: 'Late winter, spring and summer, while the sun moves north ({sa|uttarāyaṇa}). The bitter, astringent and pungent tastes grow strong, and bodily strength falls (Ashtanga Hridayam, Sutrasthana ch. 3).' },
    category: 'time', introducedIn: '12.1', seeAlso: ['visarga-kala', 'ritu'],
  },
  {
    id: 'visarga-kala', sa: { deva: 'विसर्गकाल', iast: 'visargakāla' }, say: 'vi-SUR-guh-KAA-luh',
    meaning: { en: 'The half-year of giving back, the rains to early winter, when the moon restores strength.' },
    literal: { en: 'the time of release' },
    detail: { en: 'The rains, autumn and early winter, while the sun moves south ({sa|dakṣiṇāyana}). The sour, salty and sweet tastes grow strong, and strength returns (Ashtanga Hridayam, Sutrasthana ch. 3).' },
    category: 'time', introducedIn: '12.1', seeAlso: ['adana-kala', 'ritu'],
  },
  {
    id: 'prashama', sa: { deva: 'प्रशम', iast: 'praśama' }, say: 'PRUH-shuh-muh',
    meaning: { en: 'Settling: the season in which a flared dosha calms down and returns to its usual level.' },
    literal: { en: 'calming' },
    detail: { en: 'The third step of the yearly tide in the Ashtanga Hridayam (Sutrasthana ch. 12): a dosha builds, flares, then settles, one season after another.' },
    category: 'time', introducedIn: '12.2', seeAlso: ['sanchaya', 'prakopa', 'ritu'],
  },
  {
    id: 'udvartana', sa: { deva: 'उद्वर्तन', iast: 'udvartana' }, say: 'ood-VUR-tuh-nuh',
    meaning: { en: 'A brisk massage with dry herbal powder, a classical spring practice to reduce Kapha.' },
    literal: { en: 'rubbing upward' },
    category: 'practices', introducedIn: '12.3', seeAlso: ['abhyanga', 'ritucharya'],
  },
  {
    id: 'hamsodaka', sa: { deva: 'हंसोदक', iast: 'haṃsodaka' }, say: 'hum-SO-duh-kuh',
    meaning: { en: 'Water warmed by the sun by day and cooled by the moon at night: autumn’s drinking water.' },
    literal: { en: 'swan water' },
    detail: { en: 'Given in the Charaka Samhita’s chapter on the seasons (Sutrasthana ch. 6) for autumn, the season when Pitta flares.' },
    category: 'food', introducedIn: '12.3', seeAlso: ['sharad', 'ritucharya'],
  },
  {
    id: 'padamshika-krama', sa: { deva: 'पादांशिक क्रम', iast: 'pādāṃśika krama' }, say: 'paa-DAAM-shi-kuh KRUH-muh',
    meaning: { en: 'Changing a habit by quarters: giving up the old and taking up the new a step at a time.' },
    literal: { en: 'the way of quarters' },
    detail: { en: 'From the Charaka Samhita (Sutrasthana ch. 7), which warns that a sudden change, even a good one, can itself cause illness.' },
    category: 'practices', introducedIn: '12.4', seeAlso: ['ritu-sandhi'],
  },
  {
    id: 'vayas', sa: { deva: 'वयस्', iast: 'vayas' }, say: 'VUH-yus',
    meaning: { en: 'Age, or a stage of life: childhood, the middle years and old age.' },
    literal: { en: 'age' },
    detail: { en: 'Kapha predominates in childhood, Pitta in the middle years and Vata in old age (Ashtanga Hridayam, Sutrasthana ch. 1). Sushruta starts old age at 70, Charaka at 60.' },
    category: 'time', introducedIn: '12.4', seeAlso: ['ritu'],
  },
  {
    id: 'triguna', sa: { deva: 'त्रिगुण', iast: 'triguṇa' }, say: 'tri-GOO-nuh',
    meaning: { en: 'The three great qualities of nature and of the mind: sattva, rajas and tamas.' },
    literal: { en: 'the three qualities' },
    detail: { en: 'Ayurveda takes the idea from Samkhya philosophy, in which all of nature is woven from the three. The Bhagavad Gita gives them a chapter of their own (ch. 14).' },
    category: 'mind', introducedIn: '13.1', seeAlso: ['sattva', 'rajas', 'tamas'],
  },
  {
    id: 'rajas', sa: { deva: 'रजस्', iast: 'rajas' }, say: 'RUH-jus',
    meaning: { en: 'The quality of movement, desire and drive. One of the mind’s two doshas: in excess, thoughts race.' },
    detail: { en: 'Charaka names rajas and tamas as the doshas of the mind (Charaka Samhita, Sutrasthana ch. 1). In its place, rajas gets you up and through a busy day.' },
    category: 'mind', introducedIn: '13.1', seeAlso: ['tamas', 'triguna'],
  },
  {
    id: 'tamas', sa: { deva: 'तमस्', iast: 'tamas' }, say: 'TUH-mus',
    meaning: { en: 'The quality of heaviness, inertia and dullness. The mind’s second dosha: it brings rest, and in excess fog.' },
    literal: { en: 'darkness' },
    category: 'mind', introducedIn: '13.1', seeAlso: ['rajas', 'triguna'],
  },
  {
    id: 'manasa-prakriti', sa: { deva: 'मानस प्रकृति', iast: 'mānasa prakṛti' }, say: 'MAA-nuh-suh PRUK-ri-tee',
    meaning: { en: 'Mental constitution: the character of mind a person is born with.' },
    literal: { en: 'the nature of the mind' },
    detail: { en: 'Charaka describes sixteen kinds of mind: seven sattvic, six rajasic and three tamasic, each named after a being whose character it shares (Charaka Samhita, Sharirasthana ch. 4).' },
    category: 'mind', introducedIn: '13.2', seeAlso: ['prakriti', 'sattva-bala'],
  },
  {
    id: 'sattva-bala', sa: { deva: 'सत्त्व बल', iast: 'sattva bala' }, say: 'SUT-vuh BUH-luh',
    meaning: { en: 'Strength of mind: how well the mind bears pain, fear and setbacks. Graded superior, medium or inferior.' },
    literal: { en: 'strength of mind' },
    detail: { en: 'One of the ten things Charaka’s physician examines before treatment (Charaka Samhita, Vimanasthana ch. 8). It falls with illness and grief, and can be built up.' },
    category: 'mind', introducedIn: '13.2', seeAlso: ['manasa-prakriti', 'sattva'],
  },
  {
    id: 'achara-rasayana', sa: { deva: 'आचार रसायन', iast: 'ācāra rasāyana' }, say: 'aa-CHAA-ruh ruh-SAA-yuh-nuh',
    meaning: { en: 'Rejuvenation through conduct: a truthful, calm, kind and moderate life, which Charaka says rejuvenates.' },
    literal: { en: 'rejuvenation by conduct' },
    detail: { en: 'The list of conduct is in the Charaka Samhita, Chikitsasthana ch. 1, at the end of the chapter on rejuvenating medicines; the name is how it is known today.' },
    category: 'practices', introducedIn: '13.4', seeAlso: ['rasayana', 'sattvavajaya'],
  },
  {
    id: 'sattvavajaya', sa: { deva: 'सत्त्वावजय', iast: 'sattvāvajaya' }, say: 'sut-TVAA-vuh-juh-yuh',
    meaning: { en: 'Mastering the mind: holding it back from harmful objects. The third of Charaka’s three kinds of therapy.' },
    literal: { en: 'conquest of the mind' },
    detail: { en: 'Charaka Samhita, Sutrasthana ch. 11. The other two kinds are spiritual therapy, such as prayer and good deeds, and reasoned therapy with diet and medicine.' },
    category: 'practices', introducedIn: '13.4', seeAlso: ['achara-rasayana', 'manas'],
  },
];

export const TERMS: Record<string, GlossaryTerm> = Object.fromEntries(GLOSSARY.map((t) => [t.id, t]));
