import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '2.2',
  module: 'm2',
  title: { en: 'The Twenty Qualities' },
  sa: { deva: 'गुर्वादि गुण', iast: 'gurvādi guṇa' },
  minutes: 10,
  tags: ['classical'],
  objectives: [
    { en: 'Name the ten pairs of opposite qualities' },
    { en: 'Recognise the qualities in food, weather and feelings' },
    { en: 'Describe anything by its qualities, the everyday language of Ayurveda' },
  ],
  hook: {
    setting: 'global',
    art: 'stone-and-cotton',
    text: { en: 'Close your eyes and hold out your hands. Someone places a smooth river stone in one and a tuft of cotton wool in the other. Without looking, you can describe them: one heavy, cold and hard, the other light, soft and warm to the touch. You have just spoken the oldest language in Ayurveda.' },
  },
  core: [
    { type: 'heading', text: { en: 'Qualities: the language of Ayurveda' } },
    {
      type: 'p',
      text: { en: 'Elements are hard to see directly, but their qualities are easy to feel. A [[guna]] is a quality or property: heavy or light, hot or cold, oily or dry. Ayurveda describes everything by its qualities: food, weather, feelings, the body and, as you will see in Module 3, the doshas themselves.' },
    },
    {
      type: 'verse',
      deva: 'गुरुमन्दहिमस्निग्धश्लक्ष्णसान्द्रमृदुस्थिराः ।\nगुणाः ससूक्ष्मविशदा विंशतिः सविपर्ययाः ॥',
      iast: 'gurumandahimasnigdhaślakṣṇasāndramṛdusthirāḥ |\nguṇāḥ sasūkṣmaviśadā viṃśatiḥ saviparyayāḥ ||',
      translation: { en: 'Heavy, slow, cold, oily, smooth, dense, soft and stable, together with subtle and clear: these qualities, with their opposites, make twenty.' },
      source: { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 },
      translator: 'Plain-English rendering for this course',
    },
    {
      type: 'p',
      text: { en: 'Vagbhata names ten qualities in a single verse and lets their opposites complete the set. Here are the ten pairs, with the Sanskrit for each:' },
    },
    {
      type: 'list',
      ordered: true,
      items: [
        { en: '**Heavy** ([[guru]]) and **light** ([[laghu]])' },
        { en: '**Slow** ([[manda]]) and **sharp** ([[tikshna]])' },
        { en: '**Cold** ([[shita]]) and **hot** ([[ushna]])' },
        { en: '**Oily** ([[snigdha]]) and **dry** ([[ruksha]])' },
        { en: '**Smooth** ([[shlakshna]]) and **rough** ([[khara]])' },
        { en: '**Dense** ([[sandra]]) and **liquid** ([[drava]])' },
        { en: '**Soft** ([[mridu]]) and **hard** ([[kathina]])' },
        { en: '**Stable** ([[sthira]]) and **mobile** ([[chala]])' },
        { en: '**Subtle** ([[sukshma]]) and **gross** ([[sthula]])' },
        { en: '**Clear** ([[vishada]]) and **sticky** ([[picchila]])' },
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Feel them for yourself' } },
    {
      type: 'p',
      text: { en: 'The qualities are meant to be felt, not memorised. Heaviness is the drowsiness after a big lunch; lightness is how you feel after a morning walk. Oily is a spoon of ghee; dry is a cracker, or your skin in a winter wind. Slow is a lazy afternoon; sharp is the bite of raw garlic. Stable is a mountain; mobile is the wind.' },
    },
    {
      type: 'diagram',
      id: 'guna-beams',
      alt: { en: 'Ten balance beams, one for each pair of opposite qualities, with an everyday example at each end.' },
      longDesc: { en: 'Ten small balance beams, one above the other. Heavy (cheese, a big meal) against light (puffed rice, popcorn). Slow (a sleepy afternoon) against sharp (garlic, a sharp knife). Cold (ice, a winter dawn) against hot (ginger, the midday sun). Oily (ghee, sesame oil) against dry (crackers, a desert wind). Smooth (butter, silk) against rough (raw carrot, sandpaper). Dense (fudge, thick yoghurt) against liquid (soup, juice). Soft (ripe banana, a pillow) against hard (almonds, bone). Stable (a mountain, a fixed routine) against mobile (wind, a long journey). Subtle (a fragrance, a thought) against gross (a lump of dough, a stone). Clear (clean water, a crisp apple) against sticky (okra, glue).' },
      caption: { en: 'The ten pairs, in the order of Ashtanga Hridayam, Sutrasthana ch. 1.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Two pairs that need a closer look' },
      text: { en: 'Subtle ([[sukshma]]) means fine and penetrating, able to reach the smallest channels of the body, as a fragrance fills a room; gross ([[sthula]]) means bulky and coarse. Clear ([[vishada]]) means clean and not slimy, so it clears things away; its opposite, [[picchila]], is the slippery stickiness of okra or mucus.' },
      tags: ['classical'],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Qualities in action' } },
    {
      type: 'p',
      text: { en: 'The qualities are not just labels: each one does something. Heavy things nourish and steady you but are slow to digest; light things are easy to digest and lift you. Hot things kindle digestion; cold things calm and slow. Oily things moisten and soften; dry things absorb and roughen. Once you know the qualities of something, you can predict what it will do to you.' },
    },
    {
      type: 'p',
      text: { en: 'This is how Ayurveda reads a day. A cold, dry, windy morning has the same qualities as a bowl of crackers; a hot, sharp argument has the same qualities as a chilli. Food, weather and feelings all speak the same language, which is why the course can compare them.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Three words for your next meal' },
      text: { en: 'Try describing the next thing you eat in three qualities. Porridge: heavy, soft, warm. Crisps: light, dry, rough. Cucumber: cold, light, liquid. It is the first step towards eating the Ayurvedic way.' },
    },
  ],
  interactives: [
    { id: 'guna-sliders', prompt: { en: 'Move a few sliders towards one quality or the other. The panel finds the closest food, weather and feeling. Start with heavy, cold, oily and smooth.' } },
  ],
  forYou: {
    vata: { en: 'Vata is dry, cold, light, subtle, mobile, clear and rough. You may feel those qualities as dry skin, cold hands or a busy mind. Their opposites, oily, warm, heavy, smooth and stable, are your allies.' },
    pitta: { en: 'Pitta is hot, sharp, slightly oily and liquid. You may feel those qualities as a strong appetite, or a short temper on a hot day. Cool, slow and gentle qualities keep you balanced.' },
    kapha: { en: 'Kapha is heavy, cold, soft, oily, slow, stable and sticky. You may feel those qualities as steadiness, and sometimes as sluggishness. Light, warm, sharp and mobile qualities wake you up.' },
    unassessed: { en: 'Notice which qualities you feel most today. Heavy or light? Warm or cold? Restless or steady? Naming them is the beginning of reading your own state.' },
  },
  tryToday: {
    text: { en: 'Before one meal today, describe it in three qualities. An hour later, notice whether you feel any of those qualities in yourself: heavy, light, warm, dry or settled.' },
    minutes: 3,
    habit: { id: 'three-qualities', label: { en: 'Name three qualities of one meal' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Why chilli feels hot and mint feels cool' },
        tradition: {
          text: { en: 'Substances carry qualities the body can feel, and hot and cold are among them.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'Nerve endings carry dedicated temperature sensors. One responds to heat and also to capsaicin, the compound that makes chilli burn;[^caterina-1997] another responds to cold and also to menthol, the cooling compound in mint.[^mckemy-2002] So the heat of chilli and the cool of mint are real sensations made by real sensors. This explains how a food can feel hot or cold; it does not test the wider Ayurvedic idea that foods heat or cool the whole body.' },
          evidence: 'strong',
          refs: ['caterina-1997', 'mckemy-2002'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The first five pairs of qualities: heavy and light, slow and sharp, cold and hot, oily and dry, smooth and rough.' },
    { en: 'The other five pairs: dense and liquid, soft and hard, stable and mobile, subtle and gross, clear and sticky.' },
    { en: 'The same qualities describe food, weather, feelings and the body.' },
    { en: 'Each quality does something: heavy steadies, light lifts, hot kindles, cold calms.' },
  ],
  quiz: [
    {
      id: '2.2-q1', kind: 'match', examEligible: true,
      prompt: { en: 'Match each quality to its opposite.' },
      pairs: [
        { left: { en: 'Heavy' }, right: { en: 'Light' }, why: { en: '{sa|Guru} and {sa|laghu}: the first pair in the list.' } },
        { left: { en: 'Oily' }, right: { en: 'Dry' }, why: { en: '{sa|Snigdha} and {sa|rūkṣa}: ghee against crackers.' } },
        { left: { en: 'Stable' }, right: { en: 'Mobile' }, why: { en: '{sa|Sthira} and {sa|cala}: a mountain against the wind.' } },
        { left: { en: 'Slow' }, right: { en: 'Sharp' }, why: { en: '{sa|Manda} and {sa|tīkṣṇa}: a sleepy afternoon against raw garlic.' } },
        { left: { en: 'Clear' }, right: { en: 'Sticky' }, why: { en: '{sa|Viśada} and {sa|picchila}: clean water against okra.' } },
      ],
    },
    {
      id: '2.2-q2', kind: 'single',
      prompt: { en: 'Which set of qualities best describes ice cream?' },
      options: [
        { text: { en: 'Heavy, cold, oily and smooth' }, correct: true, why: { en: 'Rich and filling (heavy), chilled (cold), creamy (oily) and smooth.' } },
        { text: { en: 'Light, hot, dry and rough' }, correct: false, why: { en: 'That is the exact opposite of ice cream, closer to a spicy cracker.' } },
        { text: { en: 'Light, cold, dry and mobile' }, correct: false, why: { en: 'That sounds more like a winter wind.' } },
        { text: { en: 'Heavy, hot, sharp and sticky' }, correct: false, why: { en: 'Ice cream is neither hot nor sharp.' } },
      ],
    },
    {
      id: '2.2-q3', kind: 'true-false',
      prompt: { en: 'In Ayurveda, the twenty qualities apply only to food.' },
      answer: false,
      whyTrue: { en: 'No. The qualities describe everything: food, weather, feelings, the body and the doshas.' },
      whyFalse: { en: 'Right. The same twenty qualities describe weather, feelings, the body and the doshas as well as food.' },
    },
    {
      id: '2.2-q4', kind: 'single',
      prompt: { en: 'What does the quality “subtle” ({sa|sūkṣma}) mean?' },
      options: [
        { text: { en: 'Fine and penetrating, able to reach the smallest channels' }, correct: true, why: { en: 'Like a fragrance that fills a whole room.' } },
        { text: { en: 'Quiet and shy' }, correct: false, why: { en: 'The qualities describe substances and states, not personalities.' } },
        { text: { en: 'Mild in flavour' }, correct: false, why: { en: 'Mildness is closer to slow ({sa|manda}).' } },
        { text: { en: 'Small in amount' }, correct: false, why: { en: 'A large amount of a subtle substance is still subtle: the quality is about how it penetrates.' } },
      ],
    },
    {
      id: '2.2-q5', kind: 'multi',
      prompt: { en: 'A cold, dry, windy winter day: which qualities does it have? Choose all that apply.' },
      options: [
        { text: { en: 'Cold' }, correct: true, why: { en: 'It is in the description.' } },
        { text: { en: 'Dry' }, correct: true, why: { en: 'Winter wind dries the skin and lips.' } },
        { text: { en: 'Mobile' }, correct: true, why: { en: 'Wind is movement.' } },
        { text: { en: 'Light' }, correct: true, why: { en: 'Wind is light and airy.' } },
        { text: { en: 'Heavy' }, correct: false, why: { en: 'Heaviness belongs to a damp, still, grey day.' } },
        { text: { en: 'Oily' }, correct: false, why: { en: 'Dry winter air is the opposite of oily.' } },
      ],
    },
  ],
  introduces: [
    'guna', 'guru', 'laghu', 'manda', 'tikshna', 'shita', 'ushna', 'snigdha', 'ruksha', 'shlakshna', 'khara',
    'sandra', 'drava', 'mridu', 'kathina', 'sthira', 'chala', 'sukshma', 'sthula', 'vishada', 'picchila',
  ],
};
