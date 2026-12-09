import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '15.4',
  module: 'm15',
  title: { en: 'Chakras, Elements, Doshas and Vayus' },
  sa: { deva: 'कुण्डलिनी', iast: 'kuṇḍalinī' },
  minutes: 10,
  tags: ['modern'],
  objectives: [
    { en: 'Link each chakra with its element, and each element with its sense' },
    { en: 'Follow the modern maps from the chakras to the doshas and the vayus, and see where they disagree' },
    { en: 'Explain why forceful kundalini practices need a qualified teacher' },
  ],
  hook: {
    setting: 'global',
    art: 'two-charts',
    text: { en: 'In São Paulo, Lucas, an Ayurveda student, has pinned two charts above his desk. One, from a yoga book, says the root chakra belongs to kapha, because its element is earth. The other, from his Ayurveda notes, says the pelvis is vata’s home, so the root must belong to vata. Both look confident. Can they both be right?' },
  },
  core: [
    { type: 'heading', text: { en: 'Starting from the elements' } },
    {
      type: 'p',
      text: { en: 'The firmest link between the chakras and Ayurveda is the five elements. The tantric texts give the five lower centres their elements: earth at the root, then water, fire, air, and space at the throat. Ayurveda builds the doshas from the same five elements (Lesson 2.4), and pairs each element with a sense: earth with smell, water with taste, fire with sight, air with touch and space with hearing (Lesson 2.1).' },
    },
    { type: 'heading', text: { en: 'Two maps to the doshas' } },
    {
      type: 'p',
      text: { en: 'From there, modern teachers draw maps to the doshas. By element, earth and water are kapha’s, so the first two centres become kapha’s; fire makes the navel pitta’s; air and space make the heart and throat vata’s. But you can draw a second map from where the doshas live. The Ashtanga Hridayam says that, though all three pervade the body, vata sits mainly below the navel, pitta between the navel and the heart, and kapha above the heart. By that map, the root is vata’s and the heart is kapha’s.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'chakra-correspondences',
      alt: { en: 'A table of the seven chakras with their element, sense, dosha by element and vayu by seat; the dosha and vayu columns are marked as modern maps.' },
      longDesc: { en: 'Seven rows, with the crown at the top and the root at the bottom. Root: earth, smell, kapha, apana. Second centre: water, taste, kapha, apana. Navel: fire, sight, pitta, samana. Heart: air, touch, vata, vyana and udana. Throat: space, hearing, vata, udana. Brow: the mind, with no sense or dosha, and prana. Crown: beyond the elements, with none. A note says the element and sense columns come from the texts, while the dosha and vayu columns are modern maps.' },
      caption: { en: 'Element and sense from the texts; doshas and vayus by modern interpretation.' },
    },
    {
      type: 'p',
      text: { en: 'The two dosha maps agree only at the navel. That does not make either wrong: each follows its own logic. It shows that these links are interpretations built by modern teachers, useful to think with, not facts found in the old texts.' },
    },
    { type: 'heading', text: { en: 'A map to the vayus' } },
    {
      type: 'p',
      text: { en: 'The same goes for the five vayus of Lesson 14.1. Placed by their seats, apana sits low in the pelvis with the first two centres, samana at the navel, vyana in the heart, udana in the chest and throat, and prana in the head with the brow centre. Some yoga teachers use a similar map, and it can guide breath work, but it is a modern overlay too.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The rising of Kundalini' } },
    {
      type: 'p',
      text: { en: 'In tantra, the chakras are stations on a journey. The {sa|ṣaṭ-cakra-nirūpaṇa} describes Kundalini waking at the root, entering the central channel and piercing each centre in turn until she reaches the thousand-petalled lotus and unites with Shiva. Avalon called this the piercing of the six centres. Traditionally it is the work of long, advanced practice under a teacher.' },
      cite: [{ text: 'shat-chakra-nirupana' }],
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Not a do-it-yourself project' },
      text: { en: 'Forceful breathing, long breath holds and practices meant to raise Kundalini can unsettle body and mind. The Hatha Yoga Pradipika itself warns that the breath must be tamed slowly, the way a lion or an elephant is tamed, and that wrong practice brings illness. Learn such practices only from a qualified teacher, and check with your doctor first if you are pregnant, have a heart condition, high blood pressure or epilepsy, or have had psychosis or severe anxiety.' },
    },
    {
      type: 'p',
      text: { en: 'Research backs the caution. In a review of 83 studies of meditation, about 8 in 100 people reported an unwanted effect, most often anxiety or low mood.[^farias-2020] Interviews with Western Buddhist meditators described challenging experiences, such as fear or a changed sense of self, that for some people lasted and were distressing.[^lindahl-2017] Gentle practice is safe for most people; forceful practice deserves respect.' },
    },
  ],
  interactives: [
    { id: 'energy-rising', prompt: { en: 'Watch the tantric picture of Kundalini rising from the root to the crown, one stage at a time. Pause it, or step through at your own pace.' } },
    { id: 'correspondences-matrix', prompt: { en: 'Choose a chakra to light it up on the figure with its vayu and dosha. Switch the dosha map between element and body zone to see where the two maps disagree.' } },
  ],
  forYou: {
    vata: { en: 'By element, vata’s air and space sit at the heart and throat; by body zone, vata lives below the navel. Either way, slow breathing with a long breath out is a good friend to vata.' },
    pitta: { en: 'Both maps agree that the navel, the centre of fire, is pitta’s. If you run hot, let your attention rest there gently, never with strain.' },
    kapha: { en: 'By element, kapha’s earth and water sit at the first two centres; by body zone, kapha lives in the chest. Whichever map you use, movement and an active start to the day suit kapha.' },
    tridoshic: { en: 'Use the maps as tools for thinking, not as diagnoses: notice which centres feel steady and which restless when you sit, without reading too much into it.' },
    unassessed: { en: 'Use the maps as tools for thinking, not as diagnoses: notice which centres feel steady and which restless when you sit, without reading too much into it.' },
  },
  tryToday: {
    text: { en: 'Pick one chakra and trace it across the maps: its element, its sense, its dosha by element and by body zone, and its vayu. Note one place where the maps disagree.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do the chakras correspond to the doshas?' },
        tradition: {
          text: { en: 'Modern Ayurveda and yoga teachers link each chakra with a dosha, usually through its element.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'No classical source gives these links and no research has tested them. Built two ways, from the elements and from the body zones of the Ashtanga Hridayam, the maps agree only at the navel.' },
          evidence: 'none',
          refs: [],
        },
      },
      {
        topic: { en: 'Can intense meditation cause harm?' },
        tradition: {
          text: { en: 'Yoga texts warn that breath and energy practices must be learned slowly and under guidance.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'In a review of 83 studies with 6,703 people, about 8% reported an unwanted effect during or after meditation, most often anxiety or depression.[^farias-2020] Interviews with Western Buddhist meditators describe challenging experiences that, for some, were lasting.[^lindahl-2017]' },
          evidence: 'moderate',
          refs: ['farias-2020', 'lindahl-2017'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The tantric texts give the five lower chakras the five elements; Ayurveda pairs each element with a sense.' },
    { en: 'Links to the doshas and vayus are modern interpretations: by element and by body zone, the dosha maps agree only at the navel.' },
    { en: 'In tantra, Kundalini rises through the centres to unite with Shiva at the crown: advanced practice, traditionally under a teacher.' },
    { en: 'Forceful breath and kundalini practices can unsettle body and mind: learn them only from a qualified teacher.' },
  ],
  quiz: [
    {
      id: '15.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'By element, which dosha do modern teachers link with the navel centre, Manipura?' },
      options: [
        { text: { en: 'Pitta' }, correct: true, why: { en: 'Right: its element is fire, and fire is pitta’s.' } },
        { text: { en: 'Vata' }, correct: false, why: { en: 'Vata is air and space, the elements of the heart and throat centres.' } },
        { text: { en: 'Kapha' }, correct: false, why: { en: 'Kapha is earth and water, the elements of the first two centres.' } },
        { text: { en: 'None' }, correct: false, why: { en: 'Fire gives the navel centre a clear link to pitta, by element and by body zone alike.' } },
      ],
    },
    {
      id: '15.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Through its element, space, which sense goes with the throat centre?' },
      options: [
        { text: { en: 'Hearing' }, correct: true, why: { en: 'Right: space carries sound, and hearing is its sense (Lesson 2.1).' } },
        { text: { en: 'Touch' }, correct: false, why: { en: 'Touch goes with air, the heart centre’s element.' } },
        { text: { en: 'Sight' }, correct: false, why: { en: 'Sight goes with fire, the navel centre’s element.' } },
        { text: { en: 'Smell' }, correct: false, why: { en: 'Smell goes with earth, the root centre’s element.' } },
      ],
    },
    {
      id: '15.4-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'The links between the chakras and the doshas come from the classical Ayurvedic texts.' },
      answer: false,
      whyTrue: { en: 'They do not: they are modern interpretations, built from the chakras’ elements or from body zones, and the two maps disagree.' },
      whyFalse: { en: 'Right: they are modern interpretations, and two reasonable maps disagree everywhere except at the navel.' },
    },
    {
      id: '15.4-q4', kind: 'multi',
      prompt: { en: 'Why does this lesson say forceful kundalini practices need a qualified teacher? Choose all that apply.' },
      options: [
        { text: { en: 'Intense practice can unsettle body and mind' }, correct: true, why: { en: 'Yes: unwanted effects such as anxiety are reported.' } },
        { text: { en: 'The Hatha Yoga Pradipika warns that wrong breath practice brings illness' }, correct: true, why: { en: 'Yes: it says the breath must be tamed slowly.' } },
        { text: { en: 'In research studies, about 8 in 100 meditators reported an unwanted effect' }, correct: true, why: { en: 'Yes: in a review of 83 studies.' } },
        { text: { en: 'Ayurveda forbids kundalini practice' }, correct: false, why: { en: 'No: the point is safety, not a ban.' } },
        { text: { en: 'Gentle meditation is dangerous for most people' }, correct: false, why: { en: 'No: gentle practice is safe for most people; forceful practice is the concern.' } },
      ],
    },
    {
      id: '15.4-q5', kind: 'match',
      prompt: { en: 'Match each chakra with its vayu, placed by the vayus’ seats.' },
      pairs: [
        { left: { en: '{sa|mūlādhāra}, the root' }, right: { en: 'Apana' }, why: { en: 'Apana sits low, in the large intestine and the pelvis.' } },
        { left: { en: '{sa|maṇipūra}, the navel' }, right: { en: 'Samana' }, why: { en: 'Samana works beside the digestive fire.' } },
        { left: { en: '{sa|ājñā}, the brow' }, right: { en: 'Prana' }, why: { en: 'Prana’s seat is the head.' } },
      ],
    },
  ],
  safety: ['meditation-care'],
  introduces: [],
};
