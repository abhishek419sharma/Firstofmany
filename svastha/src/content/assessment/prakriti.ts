/**
 * The full Prakriti assessment (lesson 4.3): 36 questions about how you have been for most of your life.
 * Each question has one option per dosha. The traits follow the classical portraits of the three constitutions
 * (Charaka Samhita, Vimana Sthana ch. 8), put into everyday language. Traits that would make one type sound
 * better than another are left out on purpose, and every option is written to be as easy to choose as the
 * others. Scored with the domain weights in engine/scoring.ts (docs/04-architecture.md § 7.4).
 */
import type { AssessmentQuestion } from '../schema';

export const PRAKRITI_VERSION = 1;

export const PRAKRITI_QUESTIONS: AssessmentQuestion[] = [
  // ── Frame (5) ──────────────────────────────────────────────────────
  {
    id: 'pk-frame-01', set: 'prakriti', domain: 'frame',
    prompt: { en: 'For most of your adult life, your build has been…' },
    options: [
      { id: 'a', text: { en: 'Slim and light, with a narrow frame.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Medium and evenly built, with moderate muscle.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Broad and sturdy, with a solid frame.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-frame-02', set: 'prakriti', domain: 'frame',
    prompt: { en: 'When your weight changes, it usually…' },
    options: [
      { id: 'a', text: { en: 'Drops when I am busy or stressed, and is slow to come back.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Goes up or down fairly easily, and I can usually steer it.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Goes up easily and comes off slowly, even with effort.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-frame-03', set: 'prakriti', domain: 'frame',
    prompt: { en: 'Your joints are…' },
    options: [
      { id: 'a', text: { en: 'Thin and prominent, and they often click or crack.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Medium-sized, loose and flexible.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Large, well padded and firm.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-frame-04', set: 'prakriti', domain: 'frame',
    prompt: { en: 'Your eyes are…' },
    options: [
      { id: 'a', text: { en: 'Small or narrow, often dry, and always on the move.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Keen and bright, and they redden easily in sun or after a long read.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Large and calm, with thick lashes.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-frame-05', set: 'prakriti', domain: 'frame',
    prompt: { en: 'Your hands and feet are…' },
    options: [
      { id: 'a', text: { en: 'Slender, with veins and tendons that are easy to see.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Medium-sized, soft and pinkish.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Broad, smooth and well cushioned.' }, score: { kapha: 1 } },
    ],
  },
  // ── Skin and hair (5) ──────────────────────────────────────────────
  {
    id: 'pk-skin-hair-01', set: 'prakriti', domain: 'skin-hair',
    prompt: { en: 'Left to itself, your skin is…' },
    options: [
      { id: 'a', text: { en: 'Dry, thin and rough, especially in cold weather.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Warm and soft, with freckles or moles, and it flushes easily.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Thick, smooth, cool and slightly oily.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-skin-hair-02', set: 'prakriti', domain: 'skin-hair',
    prompt: { en: 'Your skin reacts most to…' },
    options: [
      { id: 'a', text: { en: 'Wind and cold: it cracks and chaps.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sun and heat: it burns, reddens or breaks out in rashes.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Not much at all, though it can get oily or congested.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-skin-hair-03', set: 'prakriti', domain: 'skin-hair',
    prompt: { en: 'Your hair is…' },
    options: [
      { id: 'a', text: { en: 'Dry, rough or frizzy, with split ends.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Fine and soft, and it greyed or thinned early, or seems likely to.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Thick, wavy or glossy, and slightly oily.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-skin-hair-04', set: 'prakriti', domain: 'skin-hair',
    prompt: { en: 'When you exert yourself, you sweat…' },
    options: [
      { id: 'a', text: { en: 'Little, and patchily: some days hardly at all.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Quickly and heavily, with a noticeable smell.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slowly, after real effort, then steadily, with little smell.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-skin-hair-05', set: 'prakriti', domain: 'skin-hair',
    prompt: { en: 'Your nails are…' },
    options: [
      { id: 'a', text: { en: 'Thin and brittle, or ridged.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Soft, pink and flexible.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Thick, smooth and strong.' }, score: { kapha: 1 } },
    ],
  },
  // ── Appetite and digestion (4) ─────────────────────────────────────
  {
    id: 'pk-appetite-digestion-01', set: 'prakriti', domain: 'appetite-digestion',
    prompt: { en: 'Your hunger is usually…' },
    options: [
      { id: 'a', text: { en: 'Unpredictable: big one day, small the next.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Strong and punctual. Missing a meal makes me irritable or shaky.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Mild and steady. I can skip a meal without much trouble.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-appetite-digestion-02', set: 'prakriti', domain: 'appetite-digestion',
    prompt: { en: 'After a big meal, you tend to feel…' },
    options: [
      { id: 'a', text: { en: 'Bloated or gassy, and unsure when I will be hungry again.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Fine, and hungry again in three hours or so, sometimes with heartburn.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Heavy and sleepy for a long while.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-appetite-digestion-03', set: 'prakriti', domain: 'appetite-digestion',
    prompt: { en: 'Your thirst is…' },
    options: [
      { id: 'a', text: { en: 'Changeable. I often forget to drink.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Strong. I drink a lot, and like my drinks cold.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Low. I rarely feel thirsty.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-appetite-digestion-04', set: 'prakriti', domain: 'appetite-digestion',
    prompt: { en: 'Given a free choice, you prefer…' },
    options: [
      { id: 'a', text: { en: 'Warm, moist, comforting food and hot drinks.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Cool or room-temperature food and drinks, even in winter.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Warm, light, well-spiced food. Rich food weighs me down.' }, score: { kapha: 1 } },
    ],
  },
  // ── Elimination (3) ────────────────────────────────────────────────
  {
    id: 'pk-elimination-01', set: 'prakriti', domain: 'elimination',
    prompt: { en: 'Your bowel movements are usually…' },
    options: [
      { id: 'a', text: { en: 'Irregular, with a tendency to constipation.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Regular and easy, often more than once a day.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Regular and unhurried, about once a day.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-elimination-02', set: 'prakriti', domain: 'elimination',
    prompt: { en: 'Your stools tend to be…' },
    options: [
      { id: 'a', text: { en: 'Dry, hard or small.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Soft or loose.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Thick and well formed, sometimes with mucus.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-elimination-03', set: 'prakriti', domain: 'elimination',
    prompt: { en: 'When you travel or are under pressure, your bowels…' },
    options: [
      { id: 'a', text: { en: 'Stop, or become irregular.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Speed up, with loose stools or urgency.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slow down a little, but mostly carry on as usual.' }, score: { kapha: 1 } },
    ],
  },
  // ── Sleep (3) ──────────────────────────────────────────────────────
  {
    id: 'pk-sleep-01', set: 'prakriti', domain: 'sleep',
    prompt: { en: 'Your sleep is usually…' },
    options: [
      { id: 'a', text: { en: 'Light and easily broken. I often wake in the night.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sound but fairly short. Heat or a busy mind can wake me.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Deep and long. I am hard to wake.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-sleep-02', set: 'prakriti', domain: 'sleep',
    prompt: { en: 'Left to yourself, you would sleep…' },
    options: [
      { id: 'a', text: { en: 'Less than most people, and still feel tired some days.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'A moderate amount, and wake fairly alert.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'A lot. I love a lie-in, and mornings start slowly.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-sleep-03', set: 'prakriti', domain: 'sleep',
    prompt: { en: 'The dreams you remember are mostly…' },
    options: [
      { id: 'a', text: { en: 'Busy and restless: running, flying or falling.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Vivid and intense: struggles, contests or fire.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Calm and few: water, gardens or quiet places.' }, score: { kapha: 1 } },
    ],
  },
  // ── Temperature (3) ────────────────────────────────────────────────
  {
    id: 'pk-temperature-01', set: 'prakriti', domain: 'temperature',
    prompt: { en: 'The weather you find hardest is…' },
    options: [
      { id: 'a', text: { en: 'Cold, dry and windy.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Hot and sunny.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Cold and damp.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-temperature-02', set: 'prakriti', domain: 'temperature',
    prompt: { en: 'Your hands and feet usually feel…' },
    options: [
      { id: 'a', text: { en: 'Cold and dry.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Warm, sometimes hot.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Cool and slightly damp.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-temperature-03', set: 'prakriti', domain: 'temperature',
    prompt: { en: 'In a room where everyone else is comfortable, you are most likely to be…' },
    options: [
      { id: 'a', text: { en: 'Reaching for a jumper or a shawl.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Opening a window.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Comfortable too, unless the air is damp or stuffy.' }, score: { kapha: 1 } },
    ],
  },
  // ── Energy and activity (4) ────────────────────────────────────────
  {
    id: 'pk-energy-activity-01', set: 'prakriti', domain: 'energy-activity',
    prompt: { en: 'Your energy comes…' },
    options: [
      { id: 'a', text: { en: 'In bursts. I start fast and tire quickly.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Strong and focused. I push myself hard.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Steady and lasting. I am slow to start but hard to tire.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-energy-activity-02', set: 'prakriti', domain: 'energy-activity',
    prompt: { en: 'You move…' },
    options: [
      { id: 'a', text: { en: 'Quickly and lightly. I fidget when I sit still.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Purposefully, at a determined pace.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slowly and steadily, without hurry.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-energy-activity-03', set: 'prakriti', domain: 'energy-activity',
    prompt: { en: 'The exercise that suits you best is…' },
    options: [
      { id: 'a', text: { en: 'Light and varied. Long, hard sessions wear me out.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Anything with a goal or a challenge. I like to compete.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Long and steady. Getting started is the hard part.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-energy-activity-04', set: 'prakriti', domain: 'energy-activity',
    prompt: { en: 'With a new project, you…' },
    options: [
      { id: 'a', text: { en: 'Start eagerly, then often move on to the next idea.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Plan it, start it and drive it through.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Take time to begin, then keep going steadily to the end.' }, score: { kapha: 1 } },
    ],
  },
  // ── Mind (3) ───────────────────────────────────────────────────────
  {
    id: 'pk-mind-01', set: 'prakriti', domain: 'mind',
    prompt: { en: 'You make decisions…' },
    options: [
      { id: 'a', text: { en: 'Quickly, and I often change my mind.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Decisively, after weighing things up, and I like to be right.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slowly and carefully, and then I stick to them.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-mind-02', set: 'prakriti', domain: 'mind',
    prompt: { en: 'Your mind is naturally…' },
    options: [
      { id: 'a', text: { en: 'Imaginative and restless, full of new ideas.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sharp and analytical, aimed at a goal.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Calm and methodical, patient with detail.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-mind-03', set: 'prakriti', domain: 'mind',
    prompt: { en: 'When plans change at the last minute, you…' },
    options: [
      { id: 'a', text: { en: 'Adapt quickly, though it can unsettle me.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Get frustrated, then make a new plan.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Would rather keep the old plan. Change takes me time.' }, score: { kapha: 1 } },
    ],
  },
  // ── Emotions (3) ───────────────────────────────────────────────────
  {
    id: 'pk-emotions-01', set: 'prakriti', domain: 'emotions',
    prompt: { en: 'Under stress, you tend to become…' },
    options: [
      { id: 'a', text: { en: 'Anxious, worried or overwhelmed.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Irritable, impatient or angry.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Quiet and withdrawn. I dig in.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-emotions-02', set: 'prakriti', domain: 'emotions',
    prompt: { en: 'Your moods…' },
    options: [
      { id: 'a', text: { en: 'Change quickly, like the weather.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Run hot and show on my face, then pass.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Stay even. I am slow to be upset, and slow to get over it.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-emotions-03', set: 'prakriti', domain: 'emotions',
    prompt: { en: 'When someone upsets you, you usually…' },
    options: [
      { id: 'a', text: { en: 'Replay it and worry about what it meant.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Say so straight away.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Keep the peace, and may hold on to it for a long time.' }, score: { kapha: 1 } },
    ],
  },
  // ── Speech and memory (3) ──────────────────────────────────────────
  {
    id: 'pk-speech-memory-01', set: 'prakriti', domain: 'speech-memory',
    prompt: { en: 'You speak…' },
    options: [
      { id: 'a', text: { en: 'Quickly and a lot, jumping between topics.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Clearly and precisely, and I enjoy arguing a point.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slowly and calmly, choosing my words.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-speech-memory-02', set: 'prakriti', domain: 'speech-memory',
    prompt: { en: 'You learn and remember…' },
    options: [
      { id: 'a', text: { en: 'Quickly, and forget quickly too.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sharply, especially what interests me.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slowly, but once I know something, I keep it.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'pk-speech-memory-03', set: 'prakriti', domain: 'speech-memory',
    prompt: { en: 'Your voice is…' },
    options: [
      { id: 'a', text: { en: 'Thin or dry, and it goes hoarse when I am tired.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sharp and clear, and it carries.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Deep, soft and resonant.' }, score: { kapha: 1 } },
    ],
  },
];
