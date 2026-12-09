import type { Lesson } from '../../schema';

/** Charaka, Sutrasthana ch. 1: a poison used rightly can become a fine medicine, and a medicine used wrongly acts as a poison. */
const CH_SU_1 = { text: 'charaka', sthana: 'sutra', chapter: 1 } as const;
/** Charaka, Sutrasthana ch. 26: no substance is without some use as a medicine; taste, potency, post-digestive effect and special action, with their exceptions. */
const CH_SU_26 = { text: 'charaka', sthana: 'sutra', chapter: 26 } as const;

export const lesson: Lesson = {
  id: '17.1',
  module: 'm17',
  title: { en: 'How Ayurveda Thinks About Herbs, Safely' },
  sa: { deva: 'द्रव्यगुण', iast: 'dravyaguṇa' },
  minutes: 11,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Read a herb in the five steps of dravyaguna: taste, qualities, potency, post-digestive effect and special action' },
    { en: 'Explain why natural does not mean safe, from side effects and interactions to heavy metals in some products' },
    { en: 'Judge a product label with a checklist, and know what to tell your doctor' },
  ],
  hook: {
    setting: 'global',
    art: 'label-check',
    text: { en: 'In Birmingham, Imran’s mother has diabetes and sore knees. Late one night he sees an advert for Golden Prana Supreme, “an ancient royal formula”, and orders a jar. When it arrives, the label promises to reverse diabetes and arthritis in 30 days, says it is 100% natural with no side effects, and lists a “gold ash” he has never heard of. There is no dose and no company name. His mother is ready to stop her tablets and try it. What should he look for before she takes a single capsule?' },
  },
  core: [
    { type: 'heading', text: { en: 'A science of substances' } },
    {
      type: 'p',
      text: { en: 'Ayurveda’s study of medicines is called [[dravyaguna|dravyaguna]], the qualities of substances. Its reach is wide: Charaka holds that there is no substance in the world that cannot be used as a medicine, in the right way and for the right purpose. Plants are at its heart, but the same rules apply to foods, minerals and animal products.' },
      cite: [CH_SU_26],
    },
    {
      type: 'p',
      text: { en: 'You already know its method from Module 8, where it was used on foods. A herb is read in five steps. Its taste, [[rasa|rasa]], is the first clue. Its qualities, [[guna|guna]], say how it feels and acts: heavy or light, oily or dry, sharp or dull. Its potency, [[virya|virya]], is heating or cooling. Its post-digestive effect, [[vipaka|vipaka]], is the taste it turns into after digestion, which shapes its lasting effect on the tissues and the bowels. And its special action, [[prabhava|prabhava]], covers what the other four cannot explain.' },
    },
    {
      type: 'diagram',
      id: 'plant-to-effect',
      alt: { en: 'Five steps from plant to effect, taste, qualities, potency, post-digestive effect and special action, with dry ginger and arjuna read across them.' },
      longDesc: { en: 'Five numbered steps run down the left side, joined by a line. 1, Taste ({sa|rasa}), on the tongue. 2, Qualities ({sa|guṇa}), in how it feels. 3, Potency ({sa|vīrya}), as warmth or coolness. 4, Post-digestive effect ({sa|vipāka}), after digestion. 5, Special action ({sa|prabhāva}), beyond the rules. Under the words Read across, two herbs are drawn at the top and read through the five steps. Dry ginger: pungent; light and oily; heating; sweet; and for special action, none needed, since the four explain it. Arjuna: astringent; light and dry; cooling; pungent; and for special action, good for the heart. A note at the foot says that taste is the first clue, not the last word: when a herb acts against its taste, the other steps explain it. Amla is sour, yet cooling.' },
      caption: { en: 'Five steps from plant to effect. Most herbs are explained by the first four; a few need the fifth.' },
    },
    { type: 'heading', text: { en: 'When a herb breaks the rules' } },
    {
      type: 'p',
      text: { en: 'Taste is the first clue, not the last word, and Charaka lists herbs that act against their taste. [[amalaki|Amla]] is sour, yet cooling, so it does not raise Pitta as sour things usually do. Guduchi is bitter, yet heating. Haritaki is astringent, which usually binds, yet it loosens the bowels. And two plants can match in taste, potency and post-digestive effect and still act differently: his example is danti, which purges, and chitraka, which does not. That difference is special action.' },
      cite: [CH_SU_26],
    },
    {
      type: 'p',
      text: { en: 'The energetics in this module follow modern Ayurvedic textbooks, which draw on the classical texts and on later works such as the Bhavaprakasha. They mostly agree on a herb’s potency and post-digestive effect; their lists of tastes and qualities vary. Read them as a guide to how a herb behaves, not as a prescription.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Natural does not mean safe' } },
    {
      type: 'p',
      text: { en: 'Charaka put it plainly: even a strong poison can become an excellent medicine if it is used rightly, and a medicine used wrongly acts as a poison. Anything strong enough to help is strong enough to harm. A herb can cause side effects, can interact with medicines, and can be wrong for a particular person at a particular time, as in pregnancy.' },
      cite: [CH_SU_1],
    },
    {
      type: 'p',
      text: { en: 'Modern reports bear this out. Supplements of ashwagandha, guduchi and turmeric have each injured the liver in a small number of people,[^bjornsson-2020][^kulkarni-2022][^halegoua-demarzio-2023] and licorice taken every day raises blood pressure.[^jecfa-glycyrrhizin] Such harms are rare, and Lessons 17.3 and 17.4 give the details, but they are real.' },
    },
    { type: 'heading', text: { en: 'Metals in the jar' } },
    {
      type: 'p',
      text: { en: 'In 2004, researchers in Boston bought 70 Ayurvedic products made in South Asia from local shops. Fourteen of them, one in five, contained lead, mercury or arsenic, and taken as directed, each of those could exceed safety limits.[^saper-2004] Four years later the same team bought 193 products online, made in India and in the United States, and again found metals in about one in five.[^saper-2008]' },
    },
    {
      type: 'p',
      text: { en: 'Some of these metals arrive by accident, from soil, water or careless processing. Others are added on purpose. Ayurveda has an alchemical branch, {sa|rasaśāstra}, that processes mercury, gold, lead and other metals and minerals into fine ashes called [[bhasma|bhasmas]]. Its practitioners hold that the processing makes them safe. In the 2008 study, products of this kind held metals far more often than others: 41% against 17%.[^saper-2008] Lead and mercury build up in the body and harm the brain, nerves and kidneys, above all in children and in pregnancy. This course’s advice is simple: avoid any product that lists a bhasma or another metal or mineral preparation, unless a qualified doctor prescribes it and checks your blood.' },
    },
    { type: 'heading', text: { en: 'Choosing a product' } },
    {
      type: 'p',
      text: { en: 'In many countries, herbal products sold as food supplements reach the shelves without the testing that medicines need, so the label is your first line of defence. A trustworthy one shows:' },
    },
    {
      type: 'list',
      items: [
        { en: '**Who made it**: the maker’s name and address, a batch number and an expiry date.' },
        { en: '**What is in it**: every ingredient by its Latin name, with the part of the plant and the amount, and no “proprietary blend” hiding the amounts.' },
        { en: '**How to take it**: how much, how often and for how long.' },
        { en: '**Proof of testing**: a named independent laboratory, or a certificate you can check, that covers heavy metals.' },
        { en: '**Who should not take it**: in pregnancy, for children, and with which medicines.' },
        { en: '**No promise** that it treats, reverses or prevents a disease.' },
      ],
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Tell your doctor' },
      text: { en: 'Tell your doctor and your pharmacist about every herb and supplement you take, with the dose: take the jar along. It matters most if you take blood thinners or medicines for diabetes, the thyroid or blood pressure, if you are pregnant or breastfeeding, and before an operation. **Never stop a prescribed medicine to try a herb instead.**' },
    },
  ],
  interactives: [
    { id: 'read-the-label', prompt: { en: 'Tap each part of this made-up label that you think is a red flag, and see why. Then compare it with the checklist of what a trustworthy label shows.' } },
  ],
  forYou: {
    vata: { en: 'Vata loves something new, and the shelves are full of new remedies. Try one product at a time, check it against the checklist first, and give it a fair trial before adding another.' },
    pitta: { en: 'Pitta wants proof. Use the five steps to see why a herb might suit you, and the research rows in these lessons to see how well it has been tested. Be wary of strongly heating herbs and high-dose supplements.' },
    kapha: { en: 'Kapha can stay loyal to a product for years. Every few months, look again at what you take: does it still suit you, and does your doctor know about it?' },
    unassessed: { en: 'Whatever your dosha, the checklist is the same: who made it, what is in it, how much to take, proof of testing, who should not take it, and no promise to treat a disease.' },
  },
  tryToday: {
    text: { en: 'Take one herbal product or supplement from your cupboard, or look one up online, and check its label against the six points of the checklist. Note anything missing, and add the product to a list of what you take to show your doctor.' },
    minutes: 10,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Are Ayurvedic products free of heavy metals?' },
        tradition: {
          text: { en: 'Rasa shastra, a later branch of Ayurveda, holds that metals and minerals, properly processed into bhasmas, are safe and powerful medicines.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'In two US studies, about one in five Ayurvedic products held lead, mercury or arsenic: 14 of 70 bought in shops, and about one in five of 193 bought online. Products with metals and minerals added on purpose held them more often.' },
          evidence: 'moderate',
          refs: ['saper-2004', 'saper-2008'],
        },
      },
      {
        topic: { en: 'Can a herb do harm?' },
        tradition: {
          text: { en: 'A medicine used wrongly acts as a poison, and even a poison, used rightly, can heal.' },
          tags: ['classical'],
          cite: [CH_SU_1],
        },
        research: {
          text: { en: 'Case series link supplements of ashwagandha, guduchi and turmeric to liver injury in a small number of people, and daily licorice raises blood pressure. Serious harm is rare, but real.' },
          evidence: 'limited',
          refs: ['bjornsson-2020', 'kulkarni-2022', 'halegoua-demarzio-2023', 'jecfa-glycyrrhizin'],
        },
      },
      {
        topic: { en: 'Do the five steps predict what a herb does?' },
        tradition: {
          text: { en: 'Taste, qualities, potency, post-digestive effect and special action together explain how a substance acts.' },
          tags: ['classical'],
          cite: [CH_SU_26],
        },
        research: {
          text: { en: 'The framework has not been tested as a way to predict effects in people. Research tests single herbs and extracts, one claim at a time.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Dravyaguna reads every herb in five steps: taste, qualities, potency, post-digestive effect and special action.' },
    { en: 'Taste is the first clue, not the last word: amla is sour yet cooling, and special action covers what the rest cannot explain.' },
    { en: 'Natural does not mean safe: herbs can have side effects and interact with medicines, and in two US studies about one in five products held lead, mercury or arsenic.' },
    { en: 'Choose products with a named maker, Latin names and amounts, a clear dose, proof of testing and honest warnings, and tell your doctor everything you take.' },
  ],
  quiz: [
    {
      id: '17.1-q1', kind: 'order',
      prompt: { en: 'Put the five steps of reading a herb in order, from the first clue to the last.' },
      items: [
        { text: { en: 'Taste' }, why: { en: 'The first clue, on the tongue.' } },
        { text: { en: 'Qualities' }, why: { en: 'Heavy or light, oily or dry: how it feels and acts.' } },
        { text: { en: 'Potency' }, why: { en: 'Heating or cooling.' } },
        { text: { en: 'Post-digestive effect' }, why: { en: 'The taste it turns into after digestion.' } },
        { text: { en: 'Special action' }, why: { en: 'Last: what the other four cannot explain.' } },
      ],
    },
    {
      id: '17.1-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Amla is sour, yet it cools and does not raise Pitta. What does this show?' },
      options: [
        { text: { en: 'Taste is a first clue, and the other steps can override it' }, correct: true, why: { en: 'Right: amla’s cooling potency outweighs its sour taste, one of the exceptions Charaka lists.' } },
        { text: { en: 'Amla is not really sour' }, correct: false, why: { en: 'It is very sour; that is what makes it an exception.' } },
        { text: { en: 'Sour things always cool' }, correct: false, why: { en: 'Sour things usually heat and raise Pitta. Amla is the exception.' } },
        { text: { en: 'The five steps do not apply to fruits' }, correct: false, why: { en: 'They apply to every substance, fruits included.' } },
      ],
    },
    {
      id: '17.1-q3', kind: 'multi',
      prompt: { en: 'Which of these on a label are red flags? Choose all that apply.' },
      options: [
        { text: { en: '“Reverses arthritis in 30 days”' }, correct: true, why: { en: 'Yes: no supplement can promise to reverse a disease.' } },
        { text: { en: 'A “proprietary blend” with no amounts' }, correct: true, why: { en: 'Yes: it hides how much of each ingredient is in it.' } },
        { text: { en: 'No maker’s name or batch number' }, correct: true, why: { en: 'Yes: there is no one to contact, and no way to trace a recall.' } },
        { text: { en: 'Latin names, with the part used and the amount' }, correct: false, why: { en: 'No: that is what a good label gives.' } },
        { text: { en: 'A warning not to use it in pregnancy' }, correct: false, why: { en: 'No: an honest warning is a good sign.' } },
      ],
    },
    {
      id: '17.1-q4', kind: 'true-false', examEligible: true,
      prompt: { en: 'In two US studies, about one in five of the Ayurvedic products tested contained lead, mercury or arsenic.' },
      answer: true,
      whyTrue: { en: 'Right: 14 of 70 bought in Boston shops in 2004, and about one in five of 193 bought online in 2008.' },
      whyFalse: { en: 'It is true: 14 of 70 bought in Boston shops in 2004, and about one in five of 193 bought online in 2008.' },
    },
    {
      id: '17.1-q5', kind: 'single', examEligible: true,
      prompt: { en: 'Imran’s mother wants to stop her diabetes tablets and try Golden Prana Supreme instead. What is the best advice?' },
      options: [
        { text: { en: 'Keep taking her tablets, and talk to her doctor before trying any product' }, correct: true, why: { en: 'Right: never stop a prescribed medicine for a herb, and this label fails almost every check.' } },
        { text: { en: 'Stop the tablets: natural products have no side effects' }, correct: false, why: { en: 'Natural does not mean safe, and stopping diabetes medicine can be dangerous.' } },
        { text: { en: 'Take it alongside her tablets without mentioning it' }, correct: false, why: { en: 'Her doctor needs to know: herbs can interact with medicines, and this product may hold metals.' } },
        { text: { en: 'Try it for a month and see' }, correct: false, why: { en: 'A product with no dose, no maker and a “gold ash” should not be tried at all.' } },
      ],
    },
  ],
  safety: ['herbal-products', 'herbs-and-medicines'],
  introduces: ['dravyaguna', 'bhasma'],
};
