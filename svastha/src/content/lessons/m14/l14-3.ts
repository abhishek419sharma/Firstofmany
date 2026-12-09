import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '14.3',
  module: 'm14',
  title: { en: 'Marma, the 107 Vital Points' },
  sa: { deva: 'मर्म', iast: 'marma' },
  minutes: 11,
  tags: ['classical'],
  objectives: [
    { en: 'Say what a marma is, and why Sushruta mapped 107 of them' },
    { en: 'Sort the points three ways: by region, by structure and by the effect of an injury' },
    { en: 'Read a point’s size in finger-widths, and see why the map is for protection, not pressure' },
  ],
  hook: {
    setting: 'india',
    art: 'marma-chart',
    text: { en: 'In an anatomy hall in Varanasi, Priya, a first-year student of Ayurveda, runs her finger down a chart of the body dotted with small red circles. Her teacher taps the one at the temple. “Sushruta counted this among the points where an injury can kill at once,” he says. “Doctors today still treat a hard blow to the temple as an emergency. He was not mapping energy. He was mapping danger.”' },
  },
  core: [
    { type: 'heading', text: { en: 'Where an injury matters most' } },
    {
      type: 'p',
      text: { en: 'A [[marma|marma]] is a vital point: a place where an injury is especially dangerous. The word comes from a root meaning to die. Sushruta, the surgeon of the classical texts, describes the marmas as places where muscle, vessels, ligaments, bones and joints meet, so that a wound there can kill or disable. He counts 107 of them.' },
      cite: [{ text: 'sushruta', sthana: 'sharira', chapter: 6 }],
    },
    { type: 'term', term: 'marma' },
    {
      type: 'p',
      text: { en: 'His reason was practical. Sushruta wrote for surgeons, and for the doctors who treated wounds and drew out arrows. A surgeon who knows where the marmas lie knows where not to cut, and how serious a wound is before treating it.' },
    },
    {
      type: 'diagram',
      id: 'marma-counts',
      alt: { en: 'Two bar charts of the 107 marma points. By region: 44 in the arms and legs, 26 in the chest, belly and back, 37 in the head and neck. By structure: 11 muscle, 41 vessel, 27 ligament, 8 bone and 20 joint.' },
      longDesc: { en: 'Two charts sit side by side under the heading “107 points”. The first, by region, has three bars: the arms and legs, 44 points, eleven in each limb; the chest, belly and back, 26 points, twelve in front and fourteen behind; and the head and neck, 37 points. The second, by structure, has five bars: muscle ({sa|māṃsa}) 11, vessel ({sa|sirā}) 41, ligament and tendon ({sa|snāyu}) 27, bone ({sa|asthi}) 8 and joint ({sa|sandhi}) 20.' },
      caption: { en: 'The 107 marmas, after Sushruta Samhita, Sharirasthana ch. 6.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Three ways to count' } },
    {
      type: 'p',
      text: { en: 'Sushruta counts the points region by region: eleven in each arm and each leg, 44 in the four limbs; twelve in the chest and belly and fourteen in the back, 26 in the trunk; and 37 in the neck and head.' },
      cite: [{ text: 'sushruta', sthana: 'sharira', chapter: 6 }],
    },
    {
      type: 'p',
      text: { en: 'He also sorts them by what each is mainly made of: eleven of muscle, [[mamsa|māṃsa]]; 41 of vessels, [[sira|sirā]]; 27 of ligaments and tendons, [[snayu|snāyu]]; eight of bone, [[asthi|asthi]]; and twenty of joints, [[sandhi|sandhi]]. The heart and the navel count as vessel points, the knee and the wrist as joints, the temples as bone.' },
    },
    {
      type: 'table',
      caption: { en: 'Five kinds of marma, by what an injury there causes' },
      columns: [{ en: 'An injury here is' }, { en: 'Points' }, { en: 'Examples' }],
      rows: [
        [{ en: '**Fatal soon** ({sa|sadyaḥ prāṇahara})' }, { en: '19' }, { en: 'The heart, the navel, the bladder, the great vessels of the neck, the temples' }],
        [{ en: '**Fatal in time** ({sa|kālāntara prāṇahara})' }, { en: '33' }, { en: 'The points around the breasts, the centre of each palm and sole, the seams of the skull' }],
        [{ en: '**Fatal when an embedded weapon is pulled out** ({sa|viśalyaghna})' }, { en: '3' }, { en: 'Between the eyebrows, and above each temple' }],
        [{ en: '**Disabling** ({sa|vaikalyakara})' }, { en: '44' }, { en: 'The knees, the elbows, the shoulder blades' }],
        [{ en: '**Painful** ({sa|rujākara})' }, { en: '8' }, { en: 'The wrists, the ankles' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The third class is a surgeon’s detail. Sushruta says a person wounded at one of these three points may live while the weapon stays in, and die once it is drawn out. It is a warning about when not to pull.' },
    },
    { type: 'heading', text: { en: 'Measured with your own fingers' } },
    {
      type: 'p',
      text: { en: 'Each point has a size, measured in finger-widths, [[angula|aṅgula]], taken from the person’s own fingers. Most are half a finger wide; the knees and the elbows three; the heart, the navel, the bladder and the vessels of the neck the width of the whole palm. Measuring with the person’s own hand makes the map fit any body, large or small.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'A few sizes are disputed' },
      text: { en: 'For the five seams of the skull and the four meeting points deep in the head, translators read the sizes differently, so the tool below marks them as disputed.' },
      tags: ['classical'],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'From the battlefield to gentle hands' } },
    {
      type: 'p',
      text: { en: 'Sushruta’s marmas were places to protect. In South India, marma knowledge also passed into martial traditions such as kalarippayattu, whose teachers use the points for healing as well as for defence, and many Ayurvedic massage therapists today work with them. That healing use is younger than Sushruta, and gentler: Lesson 14.4 shows three points you can touch lightly on yourself.' },
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Not for pressing hard' },
      text: { en: 'This is a map of where injury is dangerous. Never strike, or press hard on, any marma, above all the neck, the temples, the heart and the belly. Gentle self-care uses only a few safe points, with a light touch (Lesson 14.4).' },
    },
  ],
  interactives: [
    { id: 'marma-layer', prompt: { en: 'Choose a region to see its marma points numbered on the drawing, filter them by structure, and open any point for its name, place, size and class. Then count all 107 by region, structure or effect.' } },
  ],
  forYou: {
    vata: { en: 'Vata moves through the joints, and twenty marmas are joints. Warm oil massage of the joints, as in Lesson 11.2, is a gentle way to care for these places.' },
    pitta: { en: 'A Pitta mind often enjoys a system: 107 points, five classes, exact sizes. Use the counts chart to learn the patterns rather than memorising every name.' },
    kapha: { en: 'Your joints are usually well cushioned. Marma care for you is about movement: keeping the knees, hips and shoulders moving every day.' },
    unassessed: { en: 'Whatever your constitution, the marma map shows where any body is most vulnerable. Knowing it is a reason for gentleness, with yourself and with others.' },
  },
  tryToday: {
    text: { en: 'Find three marmas on yourself without pressing: the web between your thumb and index finger ({sa|kṣipra}), the centre of your palm ({sa|talahṛdaya}) and your wrist ({sa|maṇibandha}). Rest a fingertip on each for a moment and notice what lies beneath: tendons, a pulse, the small bones of the wrist.' },
    minutes: 2,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do marma points sit over vital structures?' },
        tradition: {
          text: { en: 'Marmas are meeting places of muscle, vessels, ligaments, bones and joints, where an injury can kill or disable.' },
          tags: ['classical'],
          cite: [{ text: 'sushruta', sthana: 'sharira', chapter: 6 }],
        },
        research: {
          text: { en: 'Researchers have begun comparing single points with modern anatomy. One study dissected the elbow, the marma {sa|kūrpara}, and reviewed the records of 80 patients injured there, to compare Sushruta’s account of a disabling marma with what lies beneath it and what follows an injury.[^muley-2011] Several of the points Sushruta calls fatal, such as the heart, the great vessels of the neck and the temples, are places where any surgeon would fear a deep wound. Most points have not been studied one by one.' },
          evidence: 'limited',
          refs: ['muley-2011'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'A marma is a vital point where muscle, vessels, ligaments, bones and joints meet; Sushruta counts 107 (Sushruta Samhita, Sharirasthana ch. 6).' },
    { en: 'By region: 44 in the limbs, 26 in the trunk, 37 in the neck and head.' },
    { en: 'By structure: muscle 11, vessel 41, ligament 27, bone 8, joint 20; by injury, five classes, from fatal soon to painful.' },
    { en: 'Sizes are measured in the person’s own finger-widths. The map was made for protection, not for pressing.' },
  ],
  quiz: [
    {
      id: '14.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'How many marma points does Sushruta count?' },
      options: [
        { text: { en: '107' }, correct: true, why: { en: 'Right: 44 in the limbs, 26 in the trunk and 37 in the neck and head.' } },
        { text: { en: '108' }, correct: false, why: { en: 'A popular number in India, but Sushruta’s count is 107.' } },
        { text: { en: '72,000' }, correct: false, why: { en: 'That is the Hatha Yoga Pradipika’s count of nadis.' } },
        { text: { en: '7' }, correct: false, why: { en: 'Seven is the usual count of chakras, the subject of Module 15.' } },
      ],
    },
    {
      id: '14.3-q2', kind: 'match',
      prompt: { en: 'Match each marma to the structure Sushruta says it is mainly made of.' },
      pairs: [
        { left: { en: 'The knee' }, right: { en: 'Joint' }, why: { en: 'The knee, {sa|jānu}, is one of the twenty joint marmas.' } },
        { left: { en: 'The centre of the palm' }, right: { en: 'Muscle' }, why: { en: 'The palm point, {sa|talahṛdaya}, is one of eleven muscle marmas.' } },
        { left: { en: 'The temples' }, right: { en: 'Bone' }, why: { en: 'The temples, {sa|śaṅkha}, are among the eight bone marmas.' } },
        { left: { en: 'The heart' }, right: { en: 'Vessel' }, why: { en: 'The heart, {sa|hṛdaya}, is one of 41 vessel marmas.' } },
        { left: { en: 'The web of the thumb' }, right: { en: 'Ligament' }, why: { en: 'The web, {sa|kṣipra}, is one of 27 ligament marmas.' } },
      ],
    },
    {
      id: '14.3-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'Sushruta mapped the marmas mainly so that surgeons would know where an injury, or a cut, is dangerous.' },
      answer: true,
      whyTrue: { en: 'Right. The map was for protection in surgery and in treating wounds; healing touch on the points came later.' },
      whyFalse: { en: 'It was: Sushruta wrote for surgeons and doctors of wounds. Healing touch on the points came later.' },
    },
    {
      id: '14.3-q4', kind: 'single',
      prompt: { en: 'Which class of marma has only three points?' },
      options: [
        { text: { en: 'Fatal when an embedded weapon is pulled out' }, correct: true, why: { en: 'Right: the point between the eyebrows and the two above the temples.' } },
        { text: { en: 'Painful' }, correct: false, why: { en: 'There are eight painful points, at the wrists and ankles and just below them.' } },
        { text: { en: 'Fatal soon after injury' }, correct: false, why: { en: 'There are nineteen of these, including the heart and the navel.' } },
        { text: { en: 'Disabling' }, correct: false, why: { en: 'This is the largest class, with 44 points.' } },
      ],
    },
    {
      id: '14.3-q5', kind: 'multi',
      prompt: { en: 'Which are true of how Sushruta gives the size of a marma? Choose all that apply.' },
      options: [
        { text: { en: 'In finger-widths' }, correct: true, why: { en: 'Yes: the unit is the [[angula|aṅgula]], the width of a finger.' } },
        { text: { en: 'Using the person’s own fingers' }, correct: true, why: { en: 'Yes: so the map fits any body.' } },
        { text: { en: 'Most points are half a finger wide' }, correct: true, why: { en: 'Yes: 56 of the 107.' } },
        { text: { en: 'All points are the same size' }, correct: false, why: { en: 'No: sizes run from half a finger to the width of the palm.' } },
        { text: { en: 'In centimetres' }, correct: false, why: { en: 'No: a fixed unit would not fit bodies of different sizes.' } },
      ],
    },
  ],
  introduces: ['marma', 'angula', 'sira', 'snayu', 'sandhi'],
};
