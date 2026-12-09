import type { Lesson } from '../../schema';

/** Charaka, Sutrasthana ch. 26: haritaki, astringent yet laxative and heating, among the herbs that act against their taste. */
const CH_SU_26 = { text: 'charaka', sthana: 'sutra', chapter: 26 } as const;
/** Sharngadhara Samhita: where a recipe gives no proportions, the parts are equal. */
const SHARNGADHARA = { text: 'sharngadhara' } as const;

export const lesson: Lesson = {
  id: '17.4',
  module: 'm17',
  title: { en: 'Key Herbs II: Cleansers and Supporters' },
  sa: { deva: 'त्रिफला', iast: 'triphalā' },
  minutes: 11,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Describe haritaki, bibhitaki, neem, manjishtha and arjuna, and how triphala combines three fruits' },
    { en: 'Go deeper on turmeric and ginger: what the research shows and where the risks lie' },
    { en: 'Compare two herbs side by side and choose the safer use for a given person' },
  ],
  hook: {
    setting: 'global',
    art: 'three-fruits',
    text: { en: 'In Accra, Ama runs a busy pharmacy. This morning Kwame unwraps three hard, wrinkled dried fruits that a colleague from Hyderabad gave him for constipation, and asks whether he can take them with his blood pressure tablets. Behind him, a young mother wants a bottle of neem oil to give her toddler for worms. Ama knows her medicines well, but not these plants. What should she tell them?' },
  },
  core: [
    { type: 'heading', text: { en: 'Cleansing, the gentle way' } },
    {
      type: 'p',
      text: { en: 'Many of Ayurveda’s cleansing herbs are bitter and astringent: light, dry and mostly cool, they clear what is heavy and damp. Others gently move the bowels. Cleansing here means helping the body clear what it has not digested, [[ama|ama]] (Lesson 5.3), not starving it or flushing it out; the stronger cleansing therapies of Module 18 belong in a clinic. This lesson’s herbs are the milder helpers, together with two spices that deserve a closer look.' },
    },
    { type: 'heading', text: { en: 'Triphala: three fruits' } },
    {
      type: 'p',
      text: { en: '[[triphala|Triphala]], three fruits, is Ayurveda’s best-known formula: the dried fruits of [[haritaki|haritaki]], [[bibhitaki|bibhitaki]] and [[amalaki|amalaki]], ground and mixed. Most recipes take equal parts, and where a classical recipe gives no amounts, the rule of the medieval physician Sharngadhara is that the parts are equal.' },
      cite: [SHARNGADHARA],
    },
    {
      type: 'diagram',
      id: 'triphala-fruits',
      alt: { en: 'The three fruits of triphala, haritaki, bibhitaki and amalaki, flowing into one bowl in equal parts, one to one to one.' },
      longDesc: { en: 'Three fruits are drawn side by side, joined by plus signs. Haritaki ({sa|harītakī}): mainly astringent, heating and gently laxative; said to favour Vata. Bibhitaki ({sa|bibhītakī}): astringent, heating and drying; said to favour Kapha. Amalaki ({sa|āmalakī}): mainly sour, and cooling; said to favour Pitta. Lines lead from each fruit down into a bowl marked 1 : 1 : 1. Beneath it the text reads: together, one part of each, balanced for all three doshas. A note says that which fruit favours which dosha is modern teaching.' },
      caption: { en: 'Three fruits, one part each. Which fruit favours which dosha is modern teaching.' },
    },
    {
      type: 'p',
      text: { en: 'Haritaki is the most praised of the three. Charaka names it as an exception: astringent things usually bind and cool, yet haritaki loosens the bowels and heats. Bibhitaki is astringent, heating and drying, a remedy for coughs and a hoarse voice. Amalaki cools. Together they are taken as a gentle bowel tonic at night, and as a rasayana for all three doshas. Small trials support triphala as a mild laxative; most other claims for it rest on animal and laboratory work.[^peterson-2017]' },
      cite: [CH_SU_26],
    },
    {
      type: 'p',
      text: { en: 'For Kwame, the answer is a careful yes, if his doctor agrees. Triphala is a laxative, so it is not for diarrhoea, nor for long stretches without advice. In laboratory studies it blocks two liver enzymes that clear many medicines, so it may raise their levels.[^mskcc-triphala] Ama tells him to ask his doctor first, to start low, with half a teaspoon in warm water at bedtime, and to take his tablets at least two hours apart from it. Haritaki and bibhitaki are best avoided in pregnancy.' },
    },
    { type: 'heading', text: { en: 'Neem' } },
    {
      type: 'p',
      text: { en: '[[nimba|Neem]] (Azadirachta indica) is one of the bitterest plants there is. Cooling and drying, it calms Pitta and Kapha but raises Vata. Its leaves go into bathwater and pastes for the skin, its twigs have long been chewed as toothbrushes, and its flowers go into the six-taste pachadi eaten at Ugadi, the new year in the Deccan (Lesson 12.3).' },
    },
    {
      type: 'p',
      text: { en: 'Neem oil is another matter. Swallowed, it has caused seizures, coma and a severe, Reye-like illness in infants and young children.[^livertox-neem][^dhongade-2008] Never give it to a child, and never swallow it yourself. Avoid neem in pregnancy and when trying to conceive. So Ama sends the young mother to a doctor, who can confirm the worms and prescribe a safe treatment.' },
    },
    { type: 'heading', text: { en: 'Manjishtha and arjuna' } },
    {
      type: 'p',
      text: { en: '[[manjishtha|Manjishtha]] (Rubia cordifolia) has red roots that have dyed cloth for centuries. The tradition uses it for the skin and complexion and says it cleanses the blood, [[rakta|rakta]] (Lesson 6.1). There are no good human trials of it, and little is known about its safety: avoid it in pregnancy and while breastfeeding, and buy only tested products.' },
    },
    {
      type: 'p',
      text: { en: '[[arjuna|Arjuna]] (Terminalia arjuna) is a tree whose bark is the tradition’s heart herb, simmered in milk and water until only the milk is left. It is astringent and cooling, and modern textbooks put its action on the heart down to its special action, [[prabhava|prabhava]]. Charaka does not list it among his herbs for the heart; later writers, from the commentator Chakrapani to Bhavamishra, praised it for the heart. A review of trials in stable angina found them too few and too poor to say whether it helps.[^kaur-2014] Heart disease needs a cardiologist: never swap a prescribed heart medicine for arjuna, and tell your doctor if you take it, as it may add to the effect of heart, blood pressure and blood-thinning medicines.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'A closer look at turmeric' } },
    {
      type: 'p',
      text: { en: 'Turmeric (Lesson 17.2) is bitter and pungent, heating, and kind to all three doshas in food. It is also the most studied herb in this module. In eight small trials, turmeric extracts or curcumin, about 1,000 mg of curcumin a day, eased arthritis pain more than placebo; larger, more careful trials are needed, and one of the authors worked for a maker of turmeric products.[^daily-2016] Curcumin is poorly absorbed on its own, which is why many capsules add piperine from black pepper.[^shoba-1998]' },
    },
    {
      type: 'p',
      text: { en: 'Capsules are not the same as a spoonful in dal. Turmeric and curcumin supplements have injured the liver in a small number of people, usually one to four months after they started; in one series of ten people, one died, and seven carried the same gene variant.[^halegoua-demarzio-2023] Many of those products also held black pepper extract. In food, turmeric is safe for nearly everyone; with a supplement, stop and see a doctor if your eyes or skin turn yellow or your urine darkens.' },
    },
    {
      type: 'compare',
      left: {
        title: { en: 'Turmeric in the kitchen' },
        items: [
          { en: 'A quarter to half a teaspoon in a dish' },
          { en: 'Cooked in a little fat, often with black pepper' },
          { en: 'Safe for nearly everyone' },
        ],
      },
      right: {
        title: { en: 'Turmeric as a supplement' },
        items: [
          { en: 'About 1,000 mg of curcumin a day in the arthritis trials' },
          { en: 'Often with pepper extract, to raise absorption' },
          { en: 'Rare liver injury; may add to blood thinners' },
        ],
      },
    },
    { type: 'heading', text: { en: 'A closer look at ginger' } },
    {
      type: 'p',
      text: { en: 'Ginger is the tradition’s great kindler of digestion. In twelve trials with 1,278 pregnant women, it eased nausea more than placebo, though it did not reduce vomiting, and the evidence is of low quality.[^viljoen-2014] Large amounts can cause heartburn. If you take a blood thinner, tell your doctor before taking ginger supplements: studies disagree on whether they interact. In pregnancy, ask your midwife or doctor before using ginger as a remedy rather than a spice.' },
    },
  ],
  interactives: [
    { id: 'herb-cards', props: { set: 'cleansers' }, prompt: { en: 'Turn the cards for the cleansers and supporters. Then use Compare two to set any two herbs side by side, such as turmeric and dry ginger, or haritaki and bibhitaki.' } },
  ],
  forYou: {
    vata: { en: 'Haritaki, the fruit said to favour Vata, makes triphala a good bedtime habit for you, taken with warm water and a little ghee. Neem is very bitter and drying and raises Vata, and bibhitaki dries too: go easy with both.' },
    pitta: { en: 'Neem, arjuna and amla are the cool ones here. Take care with dry ginger, which raises Pitta, and keep turmeric to food rather than capsules.' },
    kapha: { en: 'Bibhitaki, dry ginger and turmeric suit you most: drying and warming, they clear a heavy chest and a slow digestion.' },
    unassessed: { en: 'Triphala is said to balance all three doshas, which makes it a common first herb. Start low, at bedtime, and stop if your stools turn loose.' },
  },
  tryToday: {
    text: { en: 'Open Compare two and set turmeric beside dry ginger. Which would suit you better this week, and why? Then cook with it: half a teaspoon of turmeric, or a little grated ginger, in tonight’s meal.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Triphala for constipation' },
        tradition: {
          text: { en: 'A gentle bowel tonic, and a rasayana for all three doshas.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'Small trials support its use as a mild laxative; most other claims rest on animal and laboratory work.' },
          evidence: 'limited',
          refs: ['peterson-2017'],
        },
      },
      {
        topic: { en: 'Arjuna for the heart' },
        tradition: {
          text: { en: 'The heart herb of later texts and of modern practice, its action put down to its prabhava.' },
          tags: ['classical', 'modern'],
        },
        research: {
          text: { en: 'Trials in stable angina are too few and too poor to say whether it helps.' },
          evidence: 'limited',
          refs: ['kaur-2014'],
        },
      },
      {
        topic: { en: 'Turmeric for joint pain' },
        tradition: {
          text: { en: 'Taken in warm milk for aches and pains, and applied as a paste.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In eight small trials, about 1,000 mg of curcumin a day eased arthritis pain more than placebo. Supplements have caused rare liver injury.' },
          evidence: 'limited',
          refs: ['daily-2016', 'halegoua-demarzio-2023'],
        },
      },
      {
        topic: { en: 'Neem taken by mouth' },
        tradition: {
          text: { en: 'A bitter that cools and cleanses, used above all for the skin.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'No good trials of neem taken by mouth. Swallowed neem oil has poisoned infants and young children.' },
          evidence: 'none',
          refs: ['livertox-neem', 'dhongade-2008'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Triphala is equal parts of haritaki, bibhitaki and amalaki: a gentle bowel tonic, and a rasayana for all three doshas.' },
    { en: 'Haritaki is astringent yet laxative and heating, an exception Charaka names.' },
    { en: 'Neem is for the skin and teeth: never swallow neem oil or give it to a child.' },
    { en: 'Arjuna and manjishtha have little good research; heart disease needs a cardiologist.' },
    { en: 'Turmeric and ginger are safe as spices; as supplements, weigh small benefits against rare harms.' },
  ],
  quiz: [
    {
      id: '17.4-q1', kind: 'match',
      prompt: { en: 'Match each fruit of triphala to the dosha it is said to favour.' },
      pairs: [
        { left: { en: 'Haritaki' }, right: { en: 'Vata' }, why: { en: 'Heating and gently laxative, it eases dry Vata constipation.' } },
        { left: { en: 'Bibhitaki' }, right: { en: 'Kapha' }, why: { en: 'Astringent, heating and drying, it clears mucus.' } },
        { left: { en: 'Amalaki' }, right: { en: 'Pitta' }, why: { en: 'Sour, yet cooling.' } },
      ],
    },
    {
      id: '17.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'What should Ama tell the mother who wants neem oil for her toddler’s worms?' },
      options: [
        { text: { en: 'Never give neem oil to a child: see a doctor about the worms' }, correct: true, why: { en: 'Right: swallowed neem oil has poisoned infants and young children.' } },
        { text: { en: 'A teaspoon a day for a week' }, correct: false, why: { en: 'Swallowed neem oil has caused seizures and coma in young children. There is no safe dose to give a child.' } },
        { text: { en: 'Mix it with honey to hide the taste' }, correct: false, why: { en: 'Honey does not make it safe, and honey should not be given to babies under one either.' } },
        { text: { en: 'Rub it on her belly instead' }, correct: false, why: { en: 'Neem oil on the skin does nothing for worms; a doctor can confirm them and prescribe a safe treatment.' } },
      ],
    },
    {
      id: '17.4-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'Turmeric supplements are as safe as turmeric in food.' },
      answer: false,
      whyTrue: { en: 'No: supplements have injured the liver in a small number of people, often with black pepper extract added. In food, turmeric is safe for nearly everyone.' },
      whyFalse: { en: 'Right: supplements have injured the liver in a small number of people, often with black pepper extract added. In food, turmeric is safe for nearly everyone.' },
    },
    {
      id: '17.4-q4', kind: 'single',
      prompt: { en: 'Haritaki is astringent, yet it loosens the bowels and heats. How does Ayurveda explain this?' },
      options: [
        { text: { en: 'Taste is only the first clue: its other steps outweigh it' }, correct: true, why: { en: 'Right: Charaka lists it among the herbs that act against their taste.' } },
        { text: { en: 'It is not really astringent' }, correct: false, why: { en: 'Astringent is its leading taste.' } },
        { text: { en: 'All astringent herbs loosen the bowels' }, correct: false, why: { en: 'Astringent things usually bind; that is why haritaki is an exception.' } },
        { text: { en: 'It works only when mixed into triphala' }, correct: false, why: { en: 'It is also taken alone, at bedtime, for constipation.' } },
      ],
    },
    {
      id: '17.4-q5', kind: 'multi',
      prompt: { en: 'Kwame takes blood pressure tablets and wants to try triphala. Which steps are sensible? Choose all that apply.' },
      options: [
        { text: { en: 'Ask his doctor or pharmacist first' }, correct: true, why: { en: 'Yes: triphala may change how the liver clears some medicines.' } },
        { text: { en: 'Start low, at bedtime' }, correct: true, why: { en: 'Yes: half a teaspoon in warm water is enough to see how he responds.' } },
        { text: { en: 'Take his tablets two hours apart from it' }, correct: true, why: { en: 'Yes: a laxative can hurry a medicine through.' } },
        { text: { en: 'Stop his tablets while he tries it' }, correct: false, why: { en: 'Never stop a prescribed medicine to try a herb.' } },
        { text: { en: 'Take it every day for years without a review' }, correct: false, why: { en: 'It is a laxative: long use needs advice.' } },
      ],
    },
  ],
  safety: ['herbs-and-medicines'],
  introduces: ['haritaki', 'bibhitaki', 'nimba', 'manjishtha', 'arjuna', 'triphala'],
};
