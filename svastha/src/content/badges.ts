/**
 * Badges available so far. Module badges are added as each module is built (names from docs/01-curriculum.md),
 * so every badge listed can actually be earned.
 */
import type { Badge } from './schema';

export const BADGES: Badge[] = [
  {
    id: 'first-leaf', emblem: 'leaf', rule: { kind: 'module-complete', module: 'm1' },
    title: { en: 'First Leaf' },
    description: { en: 'Completed Module 1, What Ayurveda Is.' },
  },
  {
    id: 'five-elements', emblem: 'star', rule: { kind: 'module-complete', module: 'm2' },
    title: { en: 'Five Elements' },
    description: { en: 'Completed Module 2, Five Elements & Twenty Qualities.' },
  },
  {
    id: 'tridosha', emblem: 'wheel', rule: { kind: 'module-complete', module: 'm3' },
    title: { en: 'Tridosha' },
    description: { en: 'Completed Module 3, The Three Doshas.' },
  },
  {
    id: 'self-knowledge', emblem: 'seal', rule: { kind: 'module-complete', module: 'm4' },
    title: { en: 'Self-Knowledge' },
    description: { en: 'Completed Module 4, Your Constitution.' },
  },
  {
    id: 'fire-keeper', emblem: 'flame', rule: { kind: 'module-complete', module: 'm5' },
    title: { en: 'Fire Keeper' },
    description: { en: 'Completed Module 5, Agni & Ama.' },
  },
  {
    id: 'seven-tissues', emblem: 'drop', rule: { kind: 'module-complete', module: 'm6' },
    title: { en: 'Seven Tissues' },
    description: { en: 'Completed Module 6, Tissues, Wastes, Channels & Ojas.' },
  },
  {
    id: 'early-watcher', emblem: 'sun', rule: { kind: 'module-complete', module: 'm7' },
    title: { en: 'Early Watcher' },
    description: { en: 'Completed Module 7, How Imbalance Becomes Disease.' },
  },
  {
    id: 'six-tastes', emblem: 'leaf', rule: { kind: 'module-complete', module: 'm8' },
    title: { en: 'Six Tastes' },
    description: { en: 'Completed Module 8, Six Tastes & Food Energetics.' },
  },
  {
    id: 'wholesome-plate', emblem: 'wheel', rule: { kind: 'module-complete', module: 'm9' },
    title: { en: 'Wholesome Plate' },
    description: { en: 'Completed Module 9, What to Eat for Your Body Type.' },
  },
  {
    id: 'right-time', emblem: 'wheel', rule: { kind: 'module-complete', module: 'm10' },
    title: { en: 'Right Time' },
    description: { en: 'Completed Module 10, When & How to Eat.' },
  },
  {
    id: 'sunrise', emblem: 'sun', rule: { kind: 'module-complete', module: 'm11' },
    title: { en: 'Sunrise' },
    description: { en: 'Completed Module 11, Dinacharya, the Ideal Day.' },
  },
  {
    id: 'turn-of-seasons', emblem: 'wheel', rule: { kind: 'module-complete', module: 'm12' },
    title: { en: 'Turn of the Seasons' },
    description: { en: 'Completed Module 12, Ritucharya, Living with the Seasons.' },
  },
  {
    id: 'clear-mind', emblem: 'moon', rule: { kind: 'module-complete', module: 'm13' },
    title: { en: 'Clear Mind' },
    description: { en: 'Completed Module 13, Mind & the Three Gunas.' },
  },
  {
    id: 'life-breath', emblem: 'knot', rule: { kind: 'module-complete', module: 'm14' },
    title: { en: 'Life-Breath' },
    description: { en: 'Completed Module 14, Prana, Nadis & Marma.' },
  },
  {
    id: 'seven-wheels', emblem: 'wheel', rule: { kind: 'module-complete', module: 'm15' },
    title: { en: 'Seven Wheels' },
    description: { en: 'Completed Module 15, The Seven Chakras.' },
  },
  {
    id: 'steady-practice', emblem: 'mandala', rule: { kind: 'module-complete', module: 'm16' },
    title: { en: 'Steady Practice' },
    description: { en: 'Completed Module 16, Yoga, Pranayama & Meditation by Dosha.' },
  },
  {
    id: 'kitchen-pharmacist', emblem: 'seal', rule: { kind: 'module-complete', module: 'm17' },
    title: { en: 'Kitchen Pharmacist' },
    description: { en: 'Completed Module 17, Herbs, Spices & the Kitchen Pharmacy.' },
  },
  {
    id: 'renewal', emblem: 'leaf', rule: { kind: 'module-complete', module: 'm18' },
    title: { en: 'Renewal' },
    description: { en: 'Completed Module 18, Cleansing & Rejuvenation.' },
  },
  {
    id: 'whole-picture', emblem: 'knot', rule: { kind: 'module-complete', module: 'm19' },
    title: { en: 'The Whole Picture' },
    description: { en: 'Completed Module 19, Your Personal Ayurveda Plan.' },
  },
  {
    id: 'svastha', emblem: 'star', rule: { kind: 'exam-passed' },
    title: { en: 'Svastha' },
    description: { en: 'Passed the final exam: the course is complete.' },
  },
  {
    id: 'first-look', emblem: 'mandala', rule: { kind: 'assessment-complete', set: 'quick' },
    title: { en: 'First Look' },
    description: { en: 'Took the Quick Dosha Quiz.' },
  },
  {
    id: 'true-measure', emblem: 'drop', rule: { kind: 'assessment-complete', set: 'full' },
    title: { en: 'True Measure' },
    description: { en: 'Took the full Prakriti assessment.' },
  },
  {
    id: 'three-dawns', emblem: 'sun', rule: { kind: 'streak', days: 3 },
    title: { en: 'Three Dawns' },
    description: { en: 'Learned or practised on three days in a row.' },
  },
  {
    id: 'one-week', emblem: 'moon', rule: { kind: 'streak', days: 7 },
    title: { en: 'A Quarter Moon' },
    description: { en: 'Learned or practised seven days in a row.' },
  },
  {
    id: 'twenty-five-cards', emblem: 'knot', rule: { kind: 'flashcards-reviewed', count: 25 },
    title: { en: 'Memory Knot' },
    description: { en: 'Reviewed 25 flashcards.' },
  },
  {
    id: 'four-mastered', emblem: 'flame', rule: { kind: 'lessons-mastered', count: 4 },
    title: { en: 'Steady Flame' },
    description: { en: 'Mastered four lessons (4 out of 5 or better on the quiz).' },
  },
];
