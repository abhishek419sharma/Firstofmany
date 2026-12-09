import type { Lesson } from '../../schema';

/** Charaka, Chikitsasthana ch. 1, on rasayana: its first part is named after haritaki and amalaki, and its third names the four medhya rasayanas. */
const CH_CHI_1 = { text: 'charaka', sthana: 'chikitsa', chapter: 1 } as const;
/** Charaka, Sutrasthana ch. 26: the herbs that act against their taste, guduchi among them. */
const CH_SU_26 = { text: 'charaka', sthana: 'sutra', chapter: 26 } as const;

export const lesson: Lesson = {
  id: '17.3',
  module: 'm17',
  title: { en: 'Key Herbs I: Rejuvenators and Calmers' },
  sa: { deva: 'मेध्य रसायन', iast: 'medhya rasāyana' },
  minutes: 12,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Recognise seven key herbs by their names, energetics and traditional uses: ashwagandha, shatavari, brahmi, tulsi, guduchi, amalaki and licorice' },
    { en: 'Weigh the research on each, from small trials to none' },
    { en: 'Know the main caution and the medicines each may affect, from liver injury to licorice and blood pressure' },
  ],
  hook: {
    setting: 'global',
    art: 'ashwagandha-gummies',
    text: { en: 'In São Paulo, Lucas has an underactive thyroid and takes a tablet for it every morning. Work has been hard, he sleeps badly, and his phone keeps showing him the same advert: ashwagandha gummies, “the ancient herb for stress”. They look like sweets and cost less than a lunch. He puts a jar in his basket and, at home, sets it down beside his weekly pill box. Is there anything he should know first?' },
  },
  core: [
    { type: 'heading', text: { en: 'Herbs that rebuild' } },
    {
      type: 'p',
      text: { en: 'Some herbs are taken not to fix a problem but to build strength, slow decline and sharpen the mind. These are the [[rasayana|rasayanas]] (Lesson 1.2), the subject of one of Ayurveda’s eight branches. Charaka gives them the first chapter of his book on treatment, whose first part is named after haritaki and amalaki, and it is there that chyawanprash appears (Lesson 17.5).' },
      cite: [CH_CHI_1],
    },
    {
      type: 'p',
      text: { en: 'A rasayana for the mind is called [[medhya|medhya]]. In the same chapter Charaka names four: the juice of mandukaparni, the plant now called gotu kola; licorice powder taken with milk; the juice of guduchi; and a paste of shankhapushpi. Each, he says, promotes the intellect. This lesson covers seven herbs that rebuild or calm, two of them from his list.' },
      cite: [CH_CHI_1],
    },
    {
      type: 'diagram',
      id: 'herb-drawings',
      alt: { en: 'Fine-line drawings of seven herbs, each with its name, Latin name and the part used.' },
      longDesc: { en: 'A botanical plate of seven fine-line drawings, four in the first row and three in the second, each in its own frame with its name, its Latin name and the part of the plant that is used. Ashwagandha, Withania somnifera: root. Shatavari, Asparagus racemosus: root. Brahmi, Bacopa monnieri: whole plant. Tulsi or holy basil, Ocimum tenuiflorum: leaf. Guduchi or giloy, Tinospora cordifolia: stem. Amalaki or amla, Phyllanthus emblica: fruit. Yashtimadhu or licorice, Glycyrrhiza glabra: root.' },
      caption: { en: 'Drawings to learn the plants by. Each herb card below keeps a space for a photo, to help you identify the real thing.' },
    },
    { type: 'heading', text: { en: 'Ashwagandha' } },
    {
      type: 'p',
      text: { en: '[[ashwagandha|Ashwagandha]] (Withania somnifera) is a bitter, astringent root, heating, and sweet after digestion. Its name means “smell of a horse”, from the smell of the fresh root. It is taken as a powder in warm milk at night, above all by people who are thin, dry, run down or sleeping badly: it calms Vata strongly and Kapha a little, and can raise Pitta. In twelve trials with about 1,000 people, its extracts lowered anxiety and stress scores more than placebo, but the trials were small and varied, and the certainty is low.[^akhgarjand-2022]' },
    },
    {
      type: 'p',
      text: { en: 'Its supplements have injured the liver in a few people, two to twelve weeks after they started.[^bjornsson-2020] It may change thyroid hormone levels, and may interact with thyroid medicines, sedatives and drugs that damp down the immune system,[^ods-ashwagandha] and it should be avoided in pregnancy and while breastfeeding.[^nccih-ashwagandha] For Lucas, with his thyroid tablet, that means a talk with his doctor before the first gummy.' },
    },
    { type: 'heading', text: { en: 'Shatavari' } },
    {
      type: 'p',
      text: { en: '[[shatavari|Shatavari]] (Asparagus racemosus) is a sweet, bitter, cooling root, heavy and moist: the opposite of hot Pitta and of dry Vata, though it can weigh Kapha down. The tradition gives it to women at every stage of life, and to new mothers to help their milk. Trials of that use have mixed results, and its safety in pregnancy and breastfeeding has not been studied rigorously, though small studies found no harm to mothers or babies.[^lactmed-shatavari]' },
    },
    { type: 'heading', text: { en: 'Brahmi' } },
    {
      type: 'p',
      text: { en: '[[brahmi|Brahmi]] is the best-known medhya herb today, but the name covers two plants. Most products, and all the memory trials below, use Bacopa monnieri, a creeping plant of wet places; in parts of India, brahmi means gotu kola (Centella asiatica), Charaka’s mandukaparni. Check the Latin name on the label. Bacopa improved free recall in some memory tests in six trials of twelve weeks,[^pase-2012] and attention and reaction times in pooled trials with 437 people.[^kongkeaw-2014] It can upset the stomach, and may raise thyroid hormone levels.[^msd-bacopa]' },
    },
    { type: 'heading', text: { en: 'Tulsi' } },
    {
      type: 'p',
      text: { en: '[[tulsi|Tulsi]], holy basil (Ocimum tenuiflorum), is pungent, bitter and heating. A few leaves in tea, or boiled into a {hi-Latn|kadha} with ginger and black pepper, are a household remedy for coughs and colds, and the plant itself is tended and worshipped in many Hindu homes. A review of 24 human studies found favourable effects on blood sugar, stress and immunity and no serious side effects, but only eight had a placebo group.[^jamshidi-cohen-2017] In animals, large doses made pregnancy less likely to start and to last, so tulsi supplements are best avoided by anyone pregnant or trying to conceive.[^msd-holy-basil]' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Guduchi' } },
    {
      type: 'p',
      text: { en: '[[guduchi|Guduchi]], or giloy (Tinospora cordifolia), is a climbing vine whose stem is bitter, yet heating: one of the exceptions Charaka names. Its other name, {sa|amṛtā}, means undying. During the COVID-19 pandemic it was sold in India as an “immunity booster”, and liver injury followed: six people in one case series, and 43 across India in a nationwide study, in some of whom it unmasked an autoimmune hepatitis.[^nagral-2021][^kulkarni-2022] No good trials show that it prevents infection. Avoid it in pregnancy, and ask your doctor first if you have an autoimmune disease.' },
      cite: [CH_SU_26],
    },
    { type: 'heading', text: { en: 'Amalaki' } },
    {
      type: 'p',
      text: { en: '[[amalaki|Amalaki]], amla (Phyllanthus emblica), you met in Lesson 8.2: sour, yet cooling, and kind to all three doshas. Charaka lists it among the foods fit for daily use; it is the base of chyawanprash and one of the three fruits of triphala (Lesson 17.4). In one trial with 98 people with high blood fats, an amla extract lowered cholesterol and triglycerides more than placebo.[^upadya-2019] As a food it is safe for nearly everyone; its extracts may slow blood clotting a little.[^mskcc-amla]' },
    },
    { type: 'heading', text: { en: 'Licorice' } },
    {
      type: 'p',
      text: { en: '[[yashtimadhu|Yashtimadhu]], licorice root (Glycyrrhiza glabra), is the “sweet stick”: sweet, cooling and heavy, sucked for a sore throat or a hoarse voice and taken for acidity. Its sweet compound, glycyrrhizin, makes the body hold salt and lose potassium, which raises blood pressure. Expert bodies judge about 100 mg of glycyrrhizin a day unlikely to harm most adults, but some people react to less,[^jecfa-glycyrrhizin] and large amounts or long use can upset the heart rhythm.[^nccih-licorice] Avoid it with high blood pressure, heart or kidney disease, and in pregnancy; a piece of root for a sore throat now and then is another matter.' },
    },
    {
      type: 'table',
      caption: { en: 'The seven at a glance' },
      columns: [{ en: 'Herb' }, { en: 'Traditional use' }, { en: 'Research' }, { en: 'Main caution' }],
      rows: [
        [{ en: 'Ashwagandha' }, { en: 'Strength, calm and sleep' }, { en: 'Limited: stress and anxiety' }, { en: 'Rare liver injury; thyroid; not in pregnancy' }],
        [{ en: 'Shatavari' }, { en: 'A nourishing tonic for women; milk supply' }, { en: 'Limited: milk supply, mixed results' }, { en: 'Heavy for Kapha; ask first in pregnancy' }],
        [{ en: 'Brahmi (Bacopa)' }, { en: 'Memory and a calm mind' }, { en: 'Limited: memory and attention' }, { en: 'Stomach upsets; thyroid' }],
        [{ en: 'Tulsi' }, { en: 'Coughs, colds and a heavy chest' }, { en: 'Limited: small, varied studies' }, { en: 'No supplements in pregnancy; blood sugar' }],
        [{ en: 'Guduchi' }, { en: 'Fevers; a rasayana' }, { en: 'None for preventing infection' }, { en: 'Liver injury; autoimmune disease' }],
        [{ en: 'Amalaki' }, { en: 'A daily rasayana; cooling' }, { en: 'Limited: one trial on blood fats' }, { en: 'Extracts with blood thinners' }],
        [{ en: 'Licorice' }, { en: 'Throat, voice and stomach' }, { en: 'Not reviewed here' }, { en: 'Raises blood pressure; lowers potassium' }],
      ],
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Before you start a herb' },
      text: { en: 'Start one herb at a time, from a tested product, at the dose on its label, and tell your doctor and pharmacist, above all if you take medicines for the thyroid, blood sugar, blood pressure or the immune system. **Stop and see a doctor** if your eyes or skin turn yellow, your urine turns dark, or you feel unusually tired or itchy.' },
    },
  ],
  interactives: [
    { id: 'herb-cards', props: { set: 'calmers' }, prompt: { en: 'Turn each card to see its energetics, uses, research, cautions and the medicines it may affect. Filter by the dosha a herb calms, or by how well it has been studied.' } },
  ],
  forYou: {
    vata: { en: 'Ashwagandha or shatavari in warm milk are the classic rebuilders for dry, tired Vata: one at a time, from a tested maker, and with your doctor’s knowledge.' },
    pitta: { en: 'Shatavari and amla cool you, and brahmi calms a driven mind. Go easy on ashwagandha and tulsi, which heat, and keep licorice to the odd sore throat.' },
    kapha: { en: 'Tulsi tea is your everyday herb, and brahmi and amla suit you too. Shatavari and licorice are heavy and moist: they add to Kapha.' },
    unassessed: { en: 'Amla, as a fresh fruit or a spoonful of powder, is the gentlest place to start: a food, and kind to all three doshas.' },
  },
  tryToday: {
    text: { en: 'Make a cup of tulsi tea, from four or five fresh leaves or a tea bag, steeped for five minutes. Sip it slowly and notice its warmth. If you already take a herb, open its card and check the medicines it may affect.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Ashwagandha for stress' },
        tradition: {
          text: { en: 'A rasayana that builds strength, steadies the mind and helps sleep.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'In twelve trials with about 1,000 people, extracts lowered anxiety and stress scores more than placebo, but the certainty of the evidence is low. Rare cases of liver injury have been reported.' },
          evidence: 'limited',
          refs: ['akhgarjand-2022', 'bjornsson-2020'],
        },
      },
      {
        topic: { en: 'Brahmi for memory' },
        tradition: {
          text: { en: 'Herbs called brahmi are given for memory and learning, and Charaka counts mandukaparni, which some call brahmi, among his four medhya rasayanas.' },
          tags: ['classical'],
          cite: [CH_CHI_1],
        },
        research: {
          text: { en: 'In trials of Bacopa monnieri, twelve weeks of use improved free recall in some memory tests, and attention and reaction times in pooled data from 437 people.' },
          evidence: 'limited',
          refs: ['pase-2012', 'kongkeaw-2014'],
        },
      },
      {
        topic: { en: 'Guduchi as an “immunity booster”' },
        tradition: {
          text: { en: 'A rasayana; its juice is one of Charaka’s four medhya rasayanas.' },
          tags: ['classical'],
          cite: [CH_CHI_1],
        },
        research: {
          text: { en: 'No good trials show that it prevents infection. Its heavy use during the COVID-19 pandemic was followed by reports of liver injury in dozens of people.' },
          evidence: 'none',
          refs: ['nagral-2021', 'kulkarni-2022'],
        },
      },
      {
        topic: { en: 'Licorice and blood pressure' },
        tradition: {
          text: { en: 'A sweet, cooling root for the throat, the voice and the stomach.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'Glycyrrhizin makes the body hold salt and lose potassium, raising blood pressure. About 100 mg a day is judged unlikely to harm most adults, but some people react to less.' },
          evidence: 'strong',
          refs: ['jecfa-glycyrrhizin', 'nccih-licorice'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Rasayanas build strength and resilience; medhya rasayanas are for the mind. Charaka names four, licorice with milk and guduchi juice among them.' },
    { en: 'Ashwagandha, shatavari and licorice nourish; brahmi steadies the mind, tulsi clears the chest, and amla is the gentlest daily rasayana.' },
    { en: 'The research is limited for most: small trials for ashwagandha, brahmi and tulsi, and none for guduchi as an “immunity booster”.' },
    { en: 'Know the cautions: rare liver injury with ashwagandha and guduchi, thyroid effects with ashwagandha and brahmi, and raised blood pressure with daily licorice.' },
  ],
  quiz: [
    {
      id: '17.3-q1', kind: 'match',
      prompt: { en: 'Match each herb to its main caution.' },
      pairs: [
        { left: { en: 'Ashwagandha' }, right: { en: 'May change thyroid hormone levels; rare liver injury' }, why: { en: 'Ask your doctor first with a thyroid condition, and stop if your eyes or skin turn yellow.' } },
        { left: { en: 'Licorice' }, right: { en: 'Daily use raises blood pressure' }, why: { en: 'Glycyrrhizin makes the body hold salt and lose potassium.' } },
        { left: { en: 'Guduchi' }, right: { en: 'Liver injury after heavy use in the pandemic' }, why: { en: 'Dozens of cases were reported in India, some like an autoimmune hepatitis.' } },
        { left: { en: 'Tulsi' }, right: { en: 'No supplements in pregnancy or when trying to conceive' }, why: { en: 'In animals, large doses made pregnancy less likely to start and to last.' } },
      ],
    },
    {
      id: '17.3-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Lucas takes a tablet for an underactive thyroid. What should he do before trying ashwagandha gummies?' },
      options: [
        { text: { en: 'Talk to his doctor first: ashwagandha may change thyroid hormone levels' }, correct: true, why: { en: 'Right: it may interact with his thyroid medicine.' } },
        { text: { en: 'Nothing: gummies are just sweets' }, correct: false, why: { en: 'Gummies can hold a real dose of the herb.' } },
        { text: { en: 'Stop his thyroid tablet while he tries them' }, correct: false, why: { en: 'Never stop a prescribed medicine to try a herb.' } },
        { text: { en: 'Take twice the dose to feel it sooner' }, correct: false, why: { en: 'More is not better: liver injury has been reported with ashwagandha supplements.' } },
      ],
    },
    {
      id: '17.3-q3', kind: 'true-false',
      prompt: { en: 'Brahmi always means the same plant.' },
      answer: false,
      whyTrue: { en: 'No: the name covers Bacopa monnieri and, in parts of India, gotu kola (Centella asiatica). Check the Latin name on the label.' },
      whyFalse: { en: 'Right: the name covers Bacopa monnieri and, in parts of India, gotu kola (Centella asiatica). Check the Latin name on the label.' },
    },
    {
      id: '17.3-q4', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these is one of Charaka’s four medhya rasayanas?' },
      options: [
        { text: { en: 'Licorice powder taken with milk' }, correct: true, why: { en: 'Right. The other three are the juice of mandukaparni, the juice of guduchi and a paste of shankhapushpi.' } },
        { text: { en: 'Ashwagandha in ghee' }, correct: false, why: { en: 'Ashwagandha is a well-known rasayana, but not one of the four for the mind.' } },
        { text: { en: 'Tulsi tea' }, correct: false, why: { en: 'Tulsi is a household remedy for the chest, not one of the four.' } },
        { text: { en: 'Black pepper with honey' }, correct: false, why: { en: 'A remedy for mucus, not one of the four for the mind.' } },
      ],
    },
    {
      id: '17.3-q5', kind: 'multi',
      prompt: { en: 'Which of these herbs are cooling? Choose all that apply.' },
      options: [
        { text: { en: 'Shatavari' }, correct: true, why: { en: 'Yes: sweet, cooling and nourishing.' } },
        { text: { en: 'Licorice' }, correct: true, why: { en: 'Yes: sweet and cooling.' } },
        { text: { en: 'Amalaki' }, correct: true, why: { en: 'Yes: sour, yet cooling.' } },
        { text: { en: 'Brahmi' }, correct: true, why: { en: 'Yes: it cools and calms.' } },
        { text: { en: 'Ashwagandha' }, correct: false, why: { en: 'No: ashwagandha is heating.' } },
        { text: { en: 'Tulsi' }, correct: false, why: { en: 'No: tulsi is heating.' } },
      ],
    },
  ],
  safety: ['herbs-and-medicines', 'herbal-products'],
  introduces: ['ashwagandha', 'shatavari', 'brahmi', 'tulsi', 'guduchi', 'yashtimadhu', 'medhya'],
};
