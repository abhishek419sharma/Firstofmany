/**
 * Practice tools: interactives that are also useful outside their lessons. A tool opens here once the module
 * that teaches it is built; until then the list says which module brings it.
 */
import type { LText } from './schema';

export type PracticeTool = {
  id: string;
  title: LText;
  text: LText;
  /** Taught in this module (number). */
  module: number;
  /** For tools that started life in a lesson. */
  lesson?: string;
  built: boolean;
};

export const PRACTICE_TOOLS: PracticeTool[] = [
  {
    id: 'dosha-clock', module: 10, lesson: '10.1', built: true,
    title: { en: 'Live Dosha Clock' },
    text: { en: 'The day as six periods of Kapha, Pitta and Vata, worked out from your own sunrise, with a note on what each period suits.' },
  },
  {
    id: 'quick-dosha-quiz', module: 1, lesson: '1.4', built: true,
    title: { en: 'Quick Dosha Quiz' },
    text: { en: 'Ten questions about your lifelong tendencies. Your provisional result shapes every “For you” box until the full assessment.' },
  },
  {
    id: 'assessment', module: 4, lesson: '4.3', built: true,
    title: { en: 'Prakriti & Vikriti Assessment' },
    text: { en: 'The full assessment: 36 questions on your lifelong nature and 24 on the last 30 days, giving percentages, a triangle chart and a portrait. Saved on this device.' },
  },
  {
    id: 'dosha-profile', module: 4, lesson: '4.4', built: true,
    title: { en: 'My Dosha Profile' },
    text: { en: 'Your constitution and current state on one card, with your top three balancing priorities and how the course adapts to you.' },
  },
  {
    id: 'dosha-simulator', module: 3, lesson: '3.5', built: true,
    title: { en: 'Dosha Balance Simulator' },
    text: { en: 'Change the season, weather, food, sleep, mood, exercise and travel, and watch how each dosha responds, with the reason for every change.' },
  },
  {
    id: 'agni-simulator', module: 5, lesson: '5.2', built: true,
    title: { en: 'Digestive Fire Simulator' },
    text: { en: 'Set up a meal, from its size and warmth to when you eat it and in what mood, and watch the digestive fire respond, with the reason for every push and what would help most.' },
  },
  {
    id: 'food-explorer', module: 9, lesson: '9.1', built: true,
    title: { en: 'Food Explorer' },
    text: { en: 'About 180 foods, each with its tastes, qualities and effect on each dosha.' },
  },
  {
    id: 'my-plate', module: 9, lesson: '9.5', built: true,
    title: { en: 'My Plate' },
    text: { en: 'Build a plate for your constitution and the season, filtered for the way you eat.' },
  },
  {
    id: 'combination-checker', module: 10, lesson: '10.4', built: true,
    title: { en: 'Food Combination Checker' },
    text: { en: 'Check two to four foods against the combinations the tradition warns about, classical and modern, with the reasons given and what research says.' },
  },
  {
    id: 'routine-builder', module: 11, lesson: '11.4', built: true,
    title: { en: 'Routine Builder' },
    text: { en: 'A daily routine timed from your wake and sleep times and suited to your dosha: choose the practices, move the times, and star three to start with.' },
  },
  {
    id: 'season-wheel', module: 12, lesson: '12.1', built: true,
    title: { en: 'Season Wheel' },
    text: { en: 'The six seasons as a wheel: what builds, flares and settles in each, and how to adjust food and routine.' },
  },
  {
    id: 'guna-mirror', module: 13, lesson: '13.2', built: true,
    title: { en: 'Guna Mirror' },
    text: { en: 'Twelve questions about the past two weeks, shown as a point in the triangle of sattva, rajas and tamas, with prompts for your journal. A reflection, not a test; nothing is saved.' },
  },
  {
    id: 'self-marma', module: 14, lesson: '14.4', built: true,
    title: { en: 'Self-Marma Routine' },
    text: { en: 'Six gentle minutes on the palms, the webs of the thumbs and big toes, the soles and between the eyebrows, with a timer and a drawing for each step. Safety questions first.' },
  },
  {
    id: 'breath-pacer', module: 16, lesson: '16.4', built: true,
    title: { en: 'Breath Pacer' },
    text: { en: 'Seven breathing practices with a circle that grows and shrinks at your pace, from slow even breaths to alternate-nostril breathing, with the ones that suit your dosha first. Safety questions before kapalabhati.' },
  },
  {
    id: 'meditation-timer', module: 16, lesson: '16.5', built: true,
    title: { en: 'Meditation Timer' },
    text: { en: 'A quiet timer with soft bells for five styles of meditation, with prompts as you sit and a seven-day streak kept on this device.' },
  },
  {
    id: 'pose-player', module: 16, lesson: '16.3', built: true,
    title: { en: 'Pose Sequence Player' },
    text: { en: 'Three fifteen-minute yoga sequences, grounding, cooling and energising, played pose by pose with breath counts, cues and an easier option for each.' },
  },
  {
    id: 'herb-cards', module: 17, lesson: '17.3', built: true,
    title: { en: 'Herb Flip Cards' },
    text: { en: 'Twenty-five herbs and spices on flip cards: energetics and effect on each dosha on the front; uses, research, cautions and medicines on the back. Filter by dosha or research, and compare two side by side.' },
  },
  {
    id: 'kitchari-builder', module: 18, lesson: '18.3', built: true,
    title: { en: 'Kitchari Builder' },
    text: { en: 'The recipe for a pot of kitchari for your dosha, with ghee, vegan or Jain, the method, and a plan for a gentle reset of one to three days.' },
  },
  {
    id: 'concept-map', module: 19, lesson: '19.1', built: true,
    title: { en: 'Concept Map' },
    text: { en: 'The whole course as a chain of twenty-one topics: what each is, how it connects, which lessons to revise and flashcards to flip through.' },
  },
  {
    id: 'plan-generator', module: 19, lesson: '19.2', built: true,
    title: { en: 'Plan Generator' },
    text: { en: 'Your personal plan: a daily routine, seven days of meals, practices, this season’s changes and your habits, made from your profile. Editable, saved on this device and printable.' },
  },
  {
    id: 'habit-tracker', module: 19, lesson: '19.3', built: true,
    title: { en: 'Habit Tracker' },
    text: { en: 'Your habits from across the course in a weekly grid, with streaks, a cue for each habit and gentle nudges.' },
  },
  {
    id: 'final-exam', module: 19, lesson: '19.4', built: true,
    title: { en: 'Final Exam' },
    text: { en: '40 questions from every level of the course; 70% passes. Retake it any time with a fresh draw, and read the explanation for every answer.' },
  },
];

export const TOOL_BY_ID: Record<string, PracticeTool> = Object.fromEntries(PRACTICE_TOOLS.map((x) => [x.id, x]));

/** Text for the Live Dosha Clock tool page. */
export const CLOCK_TOOL_TEXT: LText[] = [
  { en: 'Ayurveda describes the day as moving through the qualities of the three doshas. In the classical account, Kapha predominates in the first part of the day and of the night, Pitta in the middle and Vata at the end (Ashtanga Hridayam, Sutrasthana ch. 1).' },
  { en: 'The simple clock divides the day into six blocks of four hours counted from sunrise. It is a modern simplification: easy to remember, but not in the classical texts. The classical clock divides daylight and darkness each into thirds, so the periods grow and shrink with the seasons.' },
  { en: 'The clock uses your sunrise: from your city or device location if you gave one, from a fixed time you chose, or 6:00 if neither. Module 10 shows how to plan meals and sleep around it.' },
];
