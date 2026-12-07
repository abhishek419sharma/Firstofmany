import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '7.1',
  module: 'm7',
  title: { en: 'The Six Stages' },
  sa: { deva: 'षट्क्रियाकाल', iast: 'ṣaṭ kriyākāla' },
  minutes: 12,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Name Sushruta’s six stages in order, and say what happens in each' },
    { en: 'Explain why the first three stages are the window for self-care' },
    { en: 'Recognise early warning signs as the point to hand over to a practitioner and a doctor' },
  ],
  hook: {
    setting: 'global',
    art: 'damp-ceiling',
    text: { en: 'The first rains of the season reach Accra, and Kwame notices a faint brown ring on his bedroom ceiling. He means to look at the roof, but the ring is small and he is busy. By the end of the rains it has spread, the plaster bulges, and one night it drips onto his pillow. The roofer finds a single cracked tile, which would have cost little to fix in the dry season, and a beam that has rotted and must now be replaced. Sushruta described illness growing in much the same way, stage by stage, and taught that the earlier you act, the less there is to undo.' },
  },
  core: [
    { type: 'heading', text: { en: 'An illness has a history' } },
    {
      type: 'p',
      text: { en: 'Most illnesses do not arrive out of nowhere. Ayurveda describes a slow build-up first: a dosha increases, overflows and wanders before it settles anywhere and causes trouble. Sushruta divides this process into six stages, the six [[kriyakala|times for action]], so called because each stage is a chance to act.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 21 }],
    },
    {
      type: 'diagram',
      id: 'six-stage-timeline',
      alt: { en: 'A timeline of Sushruta’s six stages, from accumulation to differentiation. The first three stages are shaded as the self-care window, the last three as the zone for professional care.' },
      longDesc: { en: 'Six numbered rows run down the page, each with a small picture of a pot. 1, accumulation: the dosha builds up in its seat, and the pot is a third full. 2, aggravation: the dosha is stirred up, and the pot is full and bubbling. 3, spread: the dosha overflows and travels, and drops spill from the pot. 4, localisation: it settles in a weak spot, and the drops gather on a mark. 5, manifestation: the illness shows itself, and the mark flares. 6, differentiation: the illness takes its own form, and the mark becomes a fixed shape. The first three rows sit on a green band labelled “Self-care window: daily choices work best here”. The last three sit on a red band labelled “Professional care: see a qualified practitioner and your doctor”.' },
      caption: { en: 'Sushruta’s six stages (Sushruta Samhita, Sutrasthana ch. 21). The first three are the window for self-care.' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Accumulation' }, text: { en: 'In [[sanchaya|accumulation]], {sa|sañcaya}, the dosha builds up quietly in its own seat: Vata in the colon, Pitta around the navel, Kapha in the chest and stomach. The signs are mild: a stiff, full feeling in the belly for Vata, a yellowish tinge for Pitta, heaviness and lethargy for Kapha. The person starts to go off whatever is causing the build-up.' } },
        { title: { en: 'Aggravation' }, text: { en: 'In [[prakopa|aggravation]], {sa|prakopa}, the built-up dosha is stirred up and pushes at its seat. Vata brings pricking pain and wind moving about in the belly; Pitta, sour belching, thirst and burning; Kapha, no interest in food and a heavy, queasy feeling in the chest.' } },
        { title: { en: 'Spread' }, text: { en: 'In [[prasara|spread]], {sa|prasara}, the dosha overflows its seat and travels through the channels you met in Lesson 6.3. Vata moves the wrong way, with bloating and gurgling; Pitta brings burning and spreading heat; Kapha brings loss of taste, poor digestion, tired limbs and sometimes vomiting.' } },
        { title: { en: 'Localisation' }, text: { en: 'In [[sthana-samshraya|localisation]], {sa|sthānasaṃśraya}, the travelling dosha settles in a weak spot and mixes with the tissue there. Now the [[purvarupa|early warning signs]] of a particular illness appear: hints of what is coming, before its full form.' } },
        { title: { en: 'Manifestation' }, text: { en: 'In [[vyakti|manifestation]], {sa|vyakti}, the illness shows itself in full, with its own clear signs.' } },
        { title: { en: 'Differentiation' }, text: { en: 'In [[bheda|differentiation]], {sa|bheda}, the illness takes its particular form. It can now be told apart from others by its type, and it may become long-lasting or bring complications.' } },
      ],
    },
    {
      type: 'p',
      text: { en: 'The names of the stages, and the signs of the first three, are Sushruta’s. In the same chapter he says that whoever understands these six stages is fit to be a physician.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 21 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The window for self-care' } },
    {
      type: 'p',
      text: { en: 'The first three stages happen before any illness has a name. The signs are vague, they come and go, and they respond to everyday choices: food, sleep, routine and the season. This is where the rest of this course does its work.' },
    },
    {
      type: 'p',
      text: { en: 'Sushruta gives the reason to act early. A dosha dealt with while it is still accumulating, he teaches, goes no further; at each later stage it grows stronger and harder to shift.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 21 }],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Listen to what you go off' },
      text: { en: 'One of the first signs Sushruta lists is that a person starts to dislike whatever is building the dosha up. Going off hot, spicy food in a heatwave, or shrinking from cold drinks on a windy day, is a quiet early signal worth heeding.' },
    },
    { type: 'heading', text: { en: 'How the stages tie the course together' } },
    {
      type: 'p',
      text: { en: 'The stages draw on everything so far. Like increases like (Module 2), so the wrong food, weather or habits build up a dosha in its seat (Module 3). Weak digestion leaves ama (Module 5), a sticky residue that Ayurveda says clogs the channels (Module 6), so a travelling dosha is all the more likely to get stuck where the body is already weak. That is why so many disorders are traced back to ama, and why each lesson so far has been about catching the process early.' },
    },
    { type: 'heading', text: { en: 'When to hand over' } },
    {
      type: 'p',
      text: { en: 'From the fourth stage on, a particular illness is taking shape. That is the point to see a qualified practitioner and your own doctor. Daily habits still matter, but now they support treatment rather than replace it.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'A modern parallel' }, tags: ['research'],
      text: { en: 'Modern medicine has its own version of this idea. Many illnesses have a long, quiet beginning, and some can be turned back if they are caught early. In a large US trial, adults whose blood sugar was raised, but not yet in the diabetic range, cut their chance of developing type 2 diabetes by more than half by changing their diet and exercise.[^dpp-2002] The six stages are not a map of any modern disease, but the lesson is the same: notice early, and act while change is easy.' },
    },
  ],
  interactives: [
    { id: 'six-stage-scrubber', prompt: { en: 'Drag through the six stages for Vata, Pitta or Kapha. Watch the dosha fill its seat, overflow, travel and settle in a weak spot, with the signs and what helps at each stage.' } },
  ],
  forYou: {
    vata: { en: 'Vata’s early stages often show in the belly and the nerves: wind, dry stools, light sleep, a restless mind. Cold, dry, windy weather and irregular days build it up. Catch it there with warm, regular meals and an early night.' },
    pitta: { en: 'Pitta’s early stages show as heat: thirst, sour belching, irritability when a meal is late, a flushed face. Hot weather, deadlines and spicy, sour food build it up. Cool it early with regular meals, fewer chillies and time outdoors in the cool of the evening.' },
    kapha: { en: 'Kapha’s early stages are slow and quiet: heaviness after meals, a dull appetite, a stuffy nose, wanting more sleep. Late winter and spring, heavy food and sitting still build it up. Lighten it early with movement and warm, light meals.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, watch for wind and heat together: an irregular, overworked week can stir up both at once. Regular meals are your first defence.' },
      PK: { en: 'As a Pitta-Kapha type, watch for heat in summer and heaviness in spring. Keep meals moderate and keep moving.' },
      VK: { en: 'As a Vata-Kapha type, the cold half of the year builds you up most. Warmth, in food, drink and routine, helps both.' },
    },
    tridoshic: { en: 'With your three doshas close together, any of them can build up. Notice which one the season or your week is pushing, and answer that.' },
    unassessed: { en: 'Whatever your type, the first stages are where you have the most say. The assessment in Module 4 shows which dosha to watch most closely.' },
  },
  tryToday: {
    text: { en: 'Pick the dosha you suspect is building up in you this season. For the next three evenings, note one early sign of it (wind, heat or heaviness, say) and one choice that day that pushed it up or down. You are practising catching the first stage.' },
    minutes: 3,
    habit: { id: 'evening-signs', label: { en: 'Note one early sign each evening' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does acting early help?' },
        tradition: {
          text: { en: 'A dosha dealt with while it is accumulating goes no further; at each later stage it grows stronger and harder to shift.' },
          tags: ['classical'],
          cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 21 }],
        },
        research: {
          text: { en: 'No study has tested the six stages themselves. Modern medicine does show the value of acting early in some conditions: in a large US trial, adults with raised blood sugar who changed their diet and exercise were 58% less likely than those given a placebo to develop type 2 diabetes over about three years.[^dpp-2002] That supports the general idea, not Sushruta’s model of how illness grows.' },
          evidence: 'limited',
          refs: ['dpp-2002'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Sushruta describes six stages from imbalance to illness: accumulation, aggravation, spread, localisation, manifestation and differentiation (Sushruta Samhita, Sutrasthana ch. 21).' },
    { en: 'In the first three stages a dosha builds up, is stirred up and overflows. The signs are mild and respond to food, sleep and routine.' },
    { en: 'In the fourth stage the dosha settles in a weak spot, and the early warning signs of a particular illness appear.' },
    { en: 'From the fourth stage on, see a qualified practitioner and your doctor. Self-care supports treatment but does not replace it.' },
    { en: 'The earlier you act, the less there is to undo.' },
  ],
  quiz: [
    {
      id: '7.1-q1', kind: 'order', examEligible: true,
      prompt: { en: 'Put Sushruta’s six stages in order, from first to last.' },
      items: [
        { text: { en: 'Accumulation' }, why: { en: 'First, the dosha builds up quietly in its own seat.' } },
        { text: { en: 'Aggravation' }, why: { en: 'Next, the built-up dosha is stirred up and pushes at its seat.' } },
        { text: { en: 'Spread' }, why: { en: 'Then it overflows its seat and travels through the channels.' } },
        { text: { en: 'Localisation' }, why: { en: 'It settles in a weak spot, and early warning signs appear.' } },
        { text: { en: 'Manifestation' }, why: { en: 'The illness shows itself in full.' } },
        { text: { en: 'Differentiation' }, why: { en: 'Finally the illness takes its particular, sometimes long-lasting, form.' } },
      ],
    },
    {
      id: '7.1-q2', kind: 'single', examEligible: true,
      prompt: { en: 'In which stage does a travelling dosha settle in a weak spot, so that early warning signs appear?' },
      options: [
        { text: { en: 'Localisation' }, correct: true, why: { en: 'Right. In the fourth stage the dosha settles where the body is weak, and the first hints of a particular illness appear.' } },
        { text: { en: 'Spread' }, correct: false, why: { en: 'In spread the dosha is still travelling. It settles in the next stage.' } },
        { text: { en: 'Accumulation' }, correct: false, why: { en: 'In accumulation the dosha is still building up in its own seat.' } },
        { text: { en: 'Manifestation' }, correct: false, why: { en: 'By manifestation the illness already shows itself in full; the early warning signs came before.' } },
      ],
    },
    {
      id: '7.1-q3', kind: 'multi',
      prompt: { en: 'Which stages make up the window where everyday choices work best? Choose all that apply.' },
      options: [
        { text: { en: 'Accumulation' }, correct: true, why: { en: 'Yes. This is the easiest stage to turn back, by removing the cause.' } },
        { text: { en: 'Aggravation' }, correct: true, why: { en: 'Yes. The dosha is stirred up but still close to its seat.' } },
        { text: { en: 'Spread' }, correct: true, why: { en: 'Yes, though it is the last chance: act now, and see a practitioner if the signs persist.' } },
        { text: { en: 'Localisation' }, correct: false, why: { en: 'No. From here on a particular illness is taking shape, and it is time for professional care.' } },
        { text: { en: 'Manifestation' }, correct: false, why: { en: 'No. Once an illness shows itself in full, it needs treatment from a practitioner and a doctor.' } },
      ],
    },
    {
      id: '7.1-q4', kind: 'true-false',
      prompt: { en: 'Sushruta teaches that a dosha dealt with while it is accumulating goes no further.' },
      answer: true,
      whyTrue: { en: 'Right. Dealt with early, it never reaches the later stages, where it grows stronger and harder to shift.' },
      whyFalse: { en: 'It is true. Sushruta teaches that a dosha dealt with while accumulating goes no further, and grows stronger at each later stage.' },
    },
    {
      id: '7.1-q5', kind: 'match',
      prompt: { en: 'Match each dosha to one of the signs Sushruta lists for its aggravation stage.' },
      pairs: [
        { left: { en: 'Vata' }, right: { en: 'Pricking pain and wind moving in the belly' }, why: { en: 'Vata is movement, so aggravated Vata moves about, with pricking pain.' } },
        { left: { en: 'Pitta' }, right: { en: 'Sour belching, thirst and burning' }, why: { en: 'Pitta is hot and sharp, so aggravated Pitta brings heat and sourness.' } },
        { left: { en: 'Kapha' }, right: { en: 'No interest in food and a queasy chest' }, why: { en: 'Kapha is heavy and slow, so aggravated Kapha dulls the appetite and weighs on the chest.' } },
      ],
    },
  ],
  introduces: ['kriyakala', 'sanchaya', 'prakopa', 'prasara', 'sthana-samshraya', 'vyakti', 'bheda', 'purvarupa'],
};
