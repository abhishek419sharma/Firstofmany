import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '7.4',
  module: 'm7',
  title: { en: 'Pulse and Tongue: Illustrations, Not Self-Diagnosis' },
  sa: { deva: 'नाडी परीक्षा', iast: 'nāḍī parīkṣā' },
  minutes: 10,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Describe how later texts teach pulse reading: three fingers, three doshas, three gaits' },
    { en: 'Explain what a modern tongue map shows, and why it is labelled modern' },
    { en: 'Say what research shows about the reliability of pulse and tongue reading, and why they are not for diagnosing yourself' },
  ],
  hook: {
    setting: 'india',
    art: 'wrist-fingers',
    text: { en: 'At a wellness fair in Pune, Aditi joins a queue for “pulse diagnosis in two minutes”. The man at the stall presses three fingers to her wrist, frowns, and tells her that her liver is “full of Pitta” and that she needs a three-month course of his tablets. She has no symptoms at all. Pulse reading is a real part of the Ayurvedic tradition, practised with care by trained doctors. But how much can three fingers tell, and what should Aditi make of a two-minute verdict?' },
  },
  core: [
    { type: 'heading', text: { en: 'Three fingers, three doshas' } },
    {
      type: 'p',
      text: { en: 'Pulse reading, [[nadi-pariksha|nadi pariksha]], is not described as a method of diagnosis by Charaka or Sushruta. It appears in later works, and the Sharngadhara Samhita, from around the thirteenth or fourteenth century, is among the earliest to set it out. Today it is the best known of the eight examinations.' },
      cite: [{ text: 'sharngadhara' }],
    },
    {
      type: 'p',
      text: { en: 'The practitioner rests three fingertips in a row on the pulse at the thumb side of the wrist, just below the base of the thumb. Each finger is linked with a dosha, and each dosha is said to move in its own way, like an animal.' },
    },
    {
      type: 'diagram',
      id: 'pulse-wrist',
      alt: { en: 'An inner wrist with three fingertips on the pulse below the thumb: the index finger for Vata, the middle finger for Pitta and the ring finger for Kapha.' },
      longDesc: { en: 'An inner wrist and the base of the palm, with the thumb side marked. Three fingertips rest in a row on the pulse, the index finger nearest the hand, just above the wrist crease. Labels: index finger, Vata, moves like a snake; middle finger, Pitta, moves like a frog; ring finger, Kapha, moves like a swan.' },
      caption: { en: 'Finger positions and gaits as later texts describe them, from the Sharngadhara Samhita onward.' },
    },
    {
      type: 'table',
      caption: { en: 'The three gaits' },
      columns: [{ en: 'Finger' }, { en: 'Moves like' }, { en: 'Described as' }],
      rows: [
        [{ en: 'Index: **Vata**' }, { en: 'A snake, {sa|sarpa}' }, { en: 'Quick, thin and irregular, in waves' }],
        [{ en: 'Middle: **Pitta**' }, { en: 'A frog, {sa|maṇḍūka}' }, { en: 'Strong and jumping' }],
        [{ en: 'Ring: **Kapha**' }, { en: 'A swan, {sa|haṃsa}' }, { en: 'Slow, steady and full, gliding' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Texts and teachers add other animals for each gait, and much finer detail: the pulse’s speed, depth and strength, and how it changes with the time of day and after meals. Practitioners spend years learning to feel these differences, under supervision.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The tongue as a map' } },
    {
      type: 'p',
      text: { en: 'The tongue is one of the eight examinations too. Later texts read its colour and coating by dosha: dry, rough and cracked for Vata, reddish for Pitta, pale, moist and coated for Kapha. A thick coating is read as a sign of ama.' },
    },
    {
      type: 'p',
      text: { en: 'Many modern teachers go further, with a map that divides the tongue into zones, each linked with part of the body. One common version mirrors the trunk from front to back: the front of the tongue for the chest, Kapha’s home; the middle for the stomach and small intestine, Pitta’s; the back for the colon, Vata’s. Such maps are a modern synthesis, drawn in different ways by different teachers, and there is little research to show whether they reflect the organs they name.' },
    },
    {
      type: 'diagram',
      id: 'tongue-zones',
      alt: { en: 'A tongue divided into three zones, front, middle and back, linked with the chest, the stomach and small intestine, and the colon. The map is labelled modern.' },
      longDesc: { en: 'A tongue seen from above, its tip at the bottom. The front third is shaded for Kapha and labelled the chest: heart and lungs. The middle third is shaded for Pitta and labelled the stomach and small intestine. The back third is shaded for Vata and labelled the colon and lower belly. A tag reads “Modern map”.' },
      caption: { en: 'One modern tongue map. Teachers draw it in different ways, and it has not been tested.' },
    },
    { type: 'heading', text: { en: 'What the research says' } },
    {
      type: 'p',
      text: { en: 'Only a few studies have tested pulse reading, and they are small. In one, a single expert read the pulses of seventeen healthy people twice, without seeing them, and gave the same reading moderately often.[^kurande-2012] In another, fifteen Ayurvedic doctors examined the same volunteers. Their agreement with one another was barely better than chance for the pulse, and only a little better for the tongue.[^kurande-interrater-2013]' },
    },
    {
      type: 'p',
      text: { en: 'Tongue reading has been studied more in Chinese medicine. When practitioners rated the same tongue photographs, they agreed moderately on the coating and only fairly on the colour.[^wang-2020] Agreement is the first test any method has to pass: before asking whether a reading is right, you need readers who see the same thing.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Why this lesson is not a how-to' },
      text: { en: 'Even trained practitioners often disagree, and a two-minute reading at a fair is not a diagnosis. Use what you learn here to understand what happens in a consultation, not to read your own pulse or tongue for illness. If something feels wrong, see a doctor.' },
    },
  ],
  interactives: [
    { id: 'pulse-demo', prompt: { en: 'Choose a dosha to see where its pulse is felt and how later texts describe its movement. Then count your own pulse the modern way.' } },
    { id: 'tongue-map', prompt: { en: 'Tap the zones of a modern tongue map, then switch to coatings to see how teachers read them, and what a dentist or doctor would want to check.' } },
  ],
  forYou: {
    vata: { en: 'If your Vata runs high, a practitioner may describe your pulse as quick and irregular, and your tongue as dry or cracked. Treat that as the start of a conversation, not a verdict.' },
    pitta: { en: 'If your Pitta runs high, a practitioner may describe your pulse as strong and jumping, and your tongue as reddish or yellow-coated. Ask what they notice, and how it fits with your symptoms.' },
    kapha: { en: 'If your Kapha runs high, a practitioner may describe your pulse as slow and full, and your tongue as pale with a white coat. Ask what they notice, and how it fits with your symptoms.' },
    dual: {
      VP: { en: 'A practitioner may feel features of both Vata and Pitta in your pulse. Ask what they notice and why.' },
      PK: { en: 'A practitioner may feel features of both Pitta and Kapha in your pulse. Ask what they notice and why.' },
      VK: { en: 'A practitioner may feel features of both Vata and Kapha in your pulse. Ask what they notice and why.' },
    },
    tridoshic: { en: 'A practitioner reads your pulse for whatever is out of balance now. Ask them to explain what they feel, and how sure they are.' },
    unassessed: { en: 'Whatever your type, the safest use of this lesson is as a guide to what a practitioner is doing, and a reminder to count your own resting pulse now and then.' },
  },
  tryToday: {
    text: { en: 'After five minutes of rest, find the pulse on the thumb side of your wrist, count it for 30 seconds and double it. Do the same tomorrow at the same time. You are not reading doshas, just learning your normal resting rate, which is worth knowing for life.' },
    minutes: 3,
    habit: { id: 'resting-pulse', label: { en: 'Count my resting pulse' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Can the pulse show the doshas?' },
        tradition: {
          text: { en: 'Each dosha moves in its own way under its own finger: Vata like a snake, Pitta like a frog, Kapha like a swan.' },
          tags: ['classical'],
          cite: [{ text: 'sharngadhara' }],
        },
        research: {
          text: { en: 'Only small studies. One expert gave the same reading moderately often when examining the same people twice,[^kurande-2012] but fifteen doctors examining the same volunteers agreed with one another barely more than chance would predict.[^kurande-interrater-2013]' },
          evidence: 'limited',
          refs: ['kurande-2012', 'kurande-interrater-2013'],
        },
      },
      {
        topic: { en: 'Can the tongue map the organs?' },
        tradition: {
          text: { en: 'The tongue’s colour and coating show the doshas and ama; modern maps link its zones to parts of the body.' },
          tags: ['classical', 'modern'],
        },
        research: {
          text: { en: 'We found no studies that test Ayurvedic tongue maps. In Chinese medicine, practitioners rating the same tongue photographs agreed moderately on the coating and only fairly on the colour of the tongue.[^wang-2020]' },
          evidence: 'limited',
          refs: ['wang-2020'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Charaka and Sushruta do not describe pulse reading as a method; it appears in later works, from the Sharngadhara Samhita onward.' },
    { en: 'Index finger for Vata, like a snake; middle finger for Pitta, like a frog; ring finger for Kapha, like a swan.' },
    { en: 'Tongue maps that link zones to organs are a modern synthesis, drawn differently by different teachers.' },
    { en: 'In the few studies so far, practitioners often disagreed about the same pulse or tongue.' },
    { en: 'Use pulse and tongue to understand a consultation, not to diagnose yourself.' },
  ],
  quiz: [
    {
      id: '7.4-q1', kind: 'match', examEligible: true,
      prompt: { en: 'Match each finger to the dosha and gait that later texts give it.' },
      pairs: [
        { left: { en: 'Index finger' }, right: { en: 'Vata, like a snake' }, why: { en: 'The finger nearest the hand reads Vata, quick and irregular.' } },
        { left: { en: 'Middle finger' }, right: { en: 'Pitta, like a frog' }, why: { en: 'The middle finger reads Pitta, strong and jumping.' } },
        { left: { en: 'Ring finger' }, right: { en: 'Kapha, like a swan' }, why: { en: 'The ring finger reads Kapha, slow and steady.' } },
      ],
    },
    {
      id: '7.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Where is pulse reading first set out as a method of diagnosis?' },
      options: [
        { text: { en: 'In later works, such as the Sharngadhara Samhita' }, correct: true, why: { en: 'Right. It appears long after the great classical texts.' } },
        { text: { en: 'In the Charaka Samhita' }, correct: false, why: { en: 'Charaka does not describe pulse reading as a method of diagnosis.' } },
        { text: { en: 'In the Sushruta Samhita' }, correct: false, why: { en: 'Sushruta does not describe it as a method either.' } },
        { text: { en: 'In a twentieth-century textbook' }, correct: false, why: { en: 'It is centuries older than that.' } },
      ],
    },
    {
      id: '7.4-q3', kind: 'true-false',
      prompt: { en: 'The tongue map that links zones of the tongue to the organs comes from Charaka.' },
      answer: false,
      whyTrue: { en: 'No. Zone maps are a modern synthesis, drawn differently by different teachers.' },
      whyFalse: { en: 'Right. Later texts read the tongue’s colour and coating, but zone maps are modern.' },
    },
    {
      id: '7.4-q4', kind: 'single',
      prompt: { en: 'When fifteen Ayurvedic doctors examined the same volunteers, what did the study find about pulse reading?' },
      options: [
        { text: { en: 'Their agreement with one another was barely better than chance' }, correct: true, why: { en: 'Right. Agreement on the pulse was the lowest of the methods tested.' } },
        { text: { en: 'They agreed almost every time' }, correct: false, why: { en: 'No. Agreement on the pulse was the lowest of the methods tested.' } },
        { text: { en: 'The pulse predicted who would fall ill' }, correct: false, why: { en: 'The study tested agreement between doctors, not prediction.' } },
        { text: { en: 'Pulse reading beat blood tests' }, correct: false, why: { en: 'The study made no comparison with blood tests.' } },
      ],
    },
    {
      id: '7.4-q5', kind: 'multi',
      prompt: { en: 'A stall at a fair offers “pulse diagnosis in two minutes” and says your liver needs a three-month course of tablets. Which responses are sensible? Choose all that apply.' },
      options: [
        { text: { en: 'Decline the tablets, and see a doctor if you have any symptoms' }, correct: true, why: { en: 'Yes. A two-minute reading is not a diagnosis.' } },
        { text: { en: 'Ask what training and registration the reader has' }, correct: true, why: { en: 'Yes. In India, Ayurvedic doctors hold a BAMS degree and are registered.' } },
        { text: { en: 'Remember that even trained practitioners often disagree about the same pulse' }, correct: true, why: { en: 'Yes. That is what the research so far shows.' } },
        { text: { en: 'Start the tablets straight away, to be safe' }, correct: false, why: { en: 'Unknown products can contain heavy metals or interact with medicines, and nothing has been diagnosed.' } },
        { text: { en: 'Stop your usual medicines, since the tablets will replace them' }, correct: false, why: { en: 'Never stop a prescribed medicine without your doctor’s advice.' } },
      ],
    },
  ],
  introduces: ['nadi-pariksha'],
  safety: ['illustration-only'],
};
