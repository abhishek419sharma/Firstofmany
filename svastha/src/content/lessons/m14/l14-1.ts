import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '14.1',
  module: 'm14',
  title: { en: 'The Five Prana Vayus' },
  sa: { deva: 'पञ्च वायु', iast: 'pañca vāyu' },
  minutes: 11,
  tags: ['classical', 'yoga-tantra'],
  objectives: [
    { en: 'Name the five vayus with the seat, path and work the Ashtanga Hridayam gives each' },
    { en: 'Tell the classical description apart from the directions that modern yoga teaching adds' },
    { en: 'Use a short breathing focus for each vayu, and know what it can and cannot do' },
  ],
  hook: {
    setting: 'india',
    art: 'singer-breath',
    text: { en: 'In a music room in Pune, Meera, a young singer of Hindustani classical music, is trying to hold one note for twenty seconds. Her teacher stops her. “You are pushing from the throat. Let the breath come up from below, steady, like water rising in a well.” Meera breathes in slowly and feels her belly widen, then lets the note rise on a long, even breath out. This time it holds. Without naming them, her teacher has just taught her two of the five vayus: the breath drawn in, and the breath that rises into sound.' },
  },
  core: [
    { type: 'heading', text: { en: 'One breath, five movements' } },
    {
      type: 'p',
      text: { en: 'In Lesson 3.4 you met the five forms of Vata. They are also called the five vayus, or winds, the [[pancha-vayu|pañca vāyu]]: one breath of life, [[prana|prāṇa]], working in five ways. Vagbhata gives each a seat, a path it moves along and its work.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
    },
    { type: 'term', term: 'pancha-vayu' },
    {
      type: 'p',
      text: { en: 'The first of the five shares its name with the whole: prana is both the breath of life and the vayu that draws it in. Charaka lists the places where prana works as the head, chest, throat, tongue, mouth and nose, the whole route by which breath and food come in.' },
      cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 28 }],
    },
    {
      type: 'diagram',
      id: 'five-vayus',
      alt: { en: 'A seated figure with five coloured arrows: prana flowing in at the head, udana rising from the chest, vyana spreading from the heart to the limbs, samana circling in to the navel and apana flowing down through the pelvis.' },
      longDesc: { en: 'A figure sits cross-legged, seen from the front. Five arrows mark the five vayus, each beside its seat. At the head, {sa|prāṇa} flows inward through the nose. From the chest, {sa|udāna} rises up through the throat. From the heart, {sa|vyāna} spreads outward along the arms and legs. Around the navel, {sa|samāna} circles in towards the centre. In the pelvis, {sa|apāna} flows downward. A note says that the seats come from the Ashtanga Hridayam and the arrows show the directions of modern yoga teaching.' },
      caption: { en: 'Seats from the Ashtanga Hridayam, Sutrasthana ch. 12; directions from modern yoga teaching.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Seat, path and work' } },
    {
      type: 'table',
      caption: { en: 'The five vayus in the Ashtanga Hridayam' },
      columns: [{ en: 'Vayu' }, { en: 'Seat' }, { en: 'Moves through' }, { en: 'Its work' }],
      rows: [
        [{ en: '[[prana-vayu|Prana]]' }, { en: 'The head' }, { en: 'The chest and throat' }, { en: 'Breathing in, swallowing, spitting, sneezing and belching; it sustains the mind, the senses, the intellect and the heart' }],
        [{ en: '[[udana-vayu|Udana]]' }, { en: 'The chest' }, { en: 'The nose, navel and throat' }, { en: 'Speech, effort, enthusiasm, strength, complexion and memory' }],
        [{ en: '[[vyana-vayu|Vyana]]' }, { en: 'The heart' }, { en: 'The whole body' }, { en: 'Almost every movement: walking, bending and stretching, opening and closing the eyes' }],
        [{ en: '[[samana-vayu|Samana]]' }, { en: 'Beside the digestive fire' }, { en: 'The belly' }, { en: 'Takes in food, digests it, separates nourishment from waste and moves the waste on' }],
        [{ en: '[[apana-vayu|Apana]]' }, { en: 'The large intestine' }, { en: 'The hips, bladder, genitals and thighs' }, { en: 'Expels stool, urine, semen and menstrual blood, and the baby at birth' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'One way to read the table is as the journey of a breath and a meal. Prana draws breath and food in. Udana carries the breath up into speech. Samana, beside the digestive fire, digests the meal and sorts nourishment from waste. Vyana, from the heart, carries what has been taken in out to every limb. Apana lets the waste go, down and out.' },
    },
    { type: 'heading', text: { en: 'Five directions' } },
    {
      type: 'p',
      text: { en: 'Yoga teachers today give each vayu a direction, read partly from the prefixes in the names: {sa|pra-}, forth or in; {sa|ud-}, up; {sa|vi-}, apart; {sa|sam-}, together; {sa|apa-}, away and down. So prana moves inward, udana upward, vyana outward from the centre to the limbs, samana towards the centre, and apana downward.' },
    },
    {
      type: 'p',
      text: { en: 'The classical texts give seats and paths, not arrows. The directions are a modern teaching aid, and a useful one: they turn five Sanskrit names into five movements you can feel in your own breath.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Udana: chest or throat?' },
      text: { en: 'Vagbhata seats udana in the chest, moving through the nose, navel and throat. Many yoga books place it in the throat, the path it is best known for. Both point to the same work: breath rising into voice.' },
      tags: ['classical', 'yoga-tantra'],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'When a vayu is unsettled' } },
    {
      type: 'p',
      text: { en: 'Because the vayus are forms of Vata, they are unsettled by whatever unsettles Vata: irregular meals and sleep, cold and dry weather, rushed days and holding back natural urges (Module 6).' },
    },
    {
      type: 'p',
      text: { en: 'Modern teachers link each vayu with its own signs: shallow, catching breath and a scattered mind for prana; a weak voice and little enthusiasm for udana; cold hands and feet and stiffness for vyana; bloating and an erratic appetite for samana; constipation, wind and an aching low back for apana. Use these as pointers for reflection, not as a diagnosis: the same signs can have many medical causes.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'The breath is the handle' },
      text: { en: 'Of the five, prana is the one you can steer directly: you can slow your breathing at will, and the others follow its lead. That is why yoga’s breathing practices, the subject of Lesson 16.4, start with the breath.' },
    },
  ],
  interactives: [
    { id: 'vayu-directions', prompt: { en: 'Choose each vayu on the seated figure to see its seat, path, work and direction, then follow four slow breaths with it.' } },
  ],
  forYou: {
    vata: { en: 'All five vayus are forms of your leading dosha, so they are the first to feel a rushed, irregular week. Apana is the one to watch: regular meals, warm food and never holding back urges keep it moving down and out.' },
    pitta: { en: 'Samana sits beside your strong digestive fire. Regular meals keep it working smoothly. When Pitta flares, a long, slow breath out before you reply helps you cool down.' },
    kapha: { en: 'Udana and vyana, the upward and outward movements, are the ones that lift heaviness. A brisk walk, singing or reading aloud gets both going on a slow morning.' },
    dual: {
      VP: { en: 'Vata unsettles the vayus and Pitta drives samana hard. Regular, unhurried meals and a few slow breaths before each one look after both.' },
      PK: { en: 'Pitta keeps samana strong and Kapha can make udana and vyana sluggish. Pair steady meals with movement and your voice: walk, sing, read aloud.' },
      VK: { en: 'Vata can scatter prana and Kapha can slow vyana. Warm, regular routines steady the first, and daily movement keeps the second flowing.' },
    },
    tridoshic: { en: 'Any of the five can be the first to tell you something is off. Notice which signs show up for you in a busy week, and start with the breath.' },
    unassessed: { en: 'All five vayus work in everyone. Notice them through a day: breathing in, speaking, moving, digesting and letting go.' },
  },
  tryToday: {
    text: { en: 'Before each meal today, rest a hand on your belly and take three slow breaths, breathing out a little longer than you breathe in. It is a small way to give samana, the vayu of digestion, a calm start.' },
    minutes: 2,
    habit: { id: 'breath-before-meals', label: { en: 'Three breaths before meals' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Five movements and the nervous system' },
        tradition: {
          text: { en: 'Vata, working through its five forms, runs every movement in the body: breathing, speech, circulation, digestion and elimination.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
        },
        research: {
          text: { en: 'The jobs on the list are real and well studied, but physiology gives them to the nervous system and the muscles: centres in the brainstem time breathing and swallowing, the nerves of the gut set the pace of digestion, and reflexes empty the bladder and bowel.[^purves-2018] Grouping these jobs into five movements is a way of teaching them; no test measures a vayu.' },
          evidence: 'none',
          refs: ['purves-2018'],
        },
      },
      {
        topic: { en: 'Humming and the rising breath' },
        tradition: {
          text: { en: 'Udana carries the breath up into speech. Yoga teachers use humming on a long breath out to work with it.' },
          tags: ['classical', 'modern'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
        },
        research: {
          text: { en: 'Humming does change something measurable. In ten healthy people, nitric oxide in the nose rose about fifteen-fold during humming compared with quiet breathing out, probably because the vibration airs the sinuses.[^weitzberg-2002] Nitric oxide is one of the nose’s own defences, but no trial has shown that humming prevents illness.' },
          evidence: 'limited',
          refs: ['weitzberg-2002'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The five vayus are one breath of life, prana, working in five ways; they are also the five forms of Vata.' },
    { en: 'Seats: prana the head, udana the chest, vyana the heart, samana beside the digestive fire, apana the large intestine (Ashtanga Hridayam, Sutrasthana ch. 12).' },
    { en: 'Inward, upward, outward, towards the centre and downward: the directions are modern yoga teaching, read from the names.' },
    { en: 'Prana is the vayu you can steer directly, through the breath.' },
  ],
  quiz: [
    {
      id: '14.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Where does the Ashtanga Hridayam place the seat of apana?' },
      options: [
        { text: { en: 'The large intestine' }, correct: true, why: { en: 'Right. From there apana moves through the hips, bladder, genitals and thighs, and lets things go down and out.' } },
        { text: { en: 'The head' }, correct: false, why: { en: 'The head is the seat of prana, the vayu that draws breath in.' } },
        { text: { en: 'The heart' }, correct: false, why: { en: 'The heart is the seat of vyana, which moves through the whole body.' } },
        { text: { en: 'The throat' }, correct: false, why: { en: 'Udana passes through the throat, but its seat is the chest. Apana’s seat is far lower.' } },
      ],
    },
    {
      id: '14.1-q2', kind: 'match',
      prompt: { en: 'Match each vayu to its work.' },
      pairs: [
        { left: { en: 'Prana' }, right: { en: 'Breathing in and swallowing' }, why: { en: 'Prana draws breath and food in.' } },
        { left: { en: 'Udana' }, right: { en: 'Speech and effort' }, why: { en: 'Udana carries the breath up into the voice.' } },
        { left: { en: 'Vyana' }, right: { en: 'Moving the limbs' }, why: { en: 'Vyana, from the heart, runs almost every movement.' } },
        { left: { en: 'Samana' }, right: { en: 'Digesting food' }, why: { en: 'Samana sits beside the digestive fire.' } },
        { left: { en: 'Apana' }, right: { en: 'Letting waste go' }, why: { en: 'Apana moves stool and urine down and out.' } },
      ],
    },
    {
      id: '14.1-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'The directions of the vayus, such as “udana moves upward”, come straight from the Ashtanga Hridayam.' },
      answer: false,
      whyTrue: { en: 'Not quite. Vagbhata gives each vayu a seat and a path. The arrows are a modern yoga teaching aid, read partly from the names.' },
      whyFalse: { en: 'Right. Vagbhata gives seats and paths; the directions are a modern teaching aid, read partly from the names.' },
    },
    {
      id: '14.1-q4', kind: 'single',
      prompt: { en: 'A friend has been rushing, eating at odd hours and putting off going to the toilet, and now feels bloated and constipated. Which vayus does Ayurveda link with these signs?' },
      options: [
        { text: { en: 'Samana and apana' }, correct: true, why: { en: 'Right: samana for digestion and bloating, apana for letting go. Constipation that lasts, or comes with pain or blood, needs a doctor.' } },
        { text: { en: 'Udana and prana' }, correct: false, why: { en: 'They work higher up, in breathing and speech.' } },
        { text: { en: 'Vyana alone' }, correct: false, why: { en: 'Vyana runs movement of the limbs; digestion and elimination belong to samana and apana.' } },
        { text: { en: 'None: the vayus have nothing to do with digestion' }, correct: false, why: { en: 'Samana works beside the digestive fire, and apana moves the waste on.' } },
      ],
    },
    {
      id: '14.1-q5', kind: 'multi',
      prompt: { en: 'Which of these belong to prana’s work in the Ashtanga Hridayam? Choose all that apply.' },
      options: [
        { text: { en: 'Breathing in' }, correct: true, why: { en: 'Yes: prana draws the breath in.' } },
        { text: { en: 'Swallowing' }, correct: true, why: { en: 'Yes: food comes in by the same route as breath.' } },
        { text: { en: 'Sneezing' }, correct: true, why: { en: 'Yes: sneezing, spitting and belching are on prana’s list.' } },
        { text: { en: 'Expelling urine' }, correct: false, why: { en: 'That is apana’s work.' } },
        { text: { en: 'Walking' }, correct: false, why: { en: 'Movement of the limbs belongs to vyana.' } },
      ],
    },
  ],
  introduces: ['pancha-vayu'],
};
