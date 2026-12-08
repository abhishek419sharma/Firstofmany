/**
 * The Meal-Timing Planner (Lesson 10.2): a day's meal times from a wake time, a bedtime and the sun. Modern teaching
 * built on classical principles: breakfast once the body has woken, the main meal at the middle of the daylight, in
 * the Pitta part of the day, when digestion is strongest, and a light dinner early, well before sleep. Each dosha
 * adjusts the gaps a little. Times are minutes from midnight; a bedtime after midnight counts as the same night.
 */
import type { Dosha } from '@/content/schema';
import { norm1440 } from './dates';

export type MealFlag =
  /** Asleep after 11 pm. */
  | 'late-sleep'
  /** Less than seven hours in bed. */
  | 'short-night'
  /** Up more than two hours after sunrise. */
  | 'late-wake'
  /** Dinner after 8 pm even with the planner's timings. */
  | 'late-dinner';

export type MealPlan = {
  wake: number;
  /** Bedtime, counted past midnight when it falls after it: 1:00 is 1500. */
  sleep: number;
  breakfast: number;
  lunch: number;
  /** A small warm drink or snack in the afternoon, for Vata only. */
  snack: number | null;
  dinner: number;
  /** Hours from dinner to the next day's breakfast. */
  overnight: number;
  flags: MealFlag[];
};

/** Minutes after waking before breakfast, and before sleep for dinner. */
const AFTER_WAKE: Record<Dosha | 'general', number> = { vata: 45, pitta: 60, kapha: 90, general: 60 };
const BEFORE_SLEEP: Record<Dosha | 'general', number> = { vata: 180, pitta: 180, kapha: 210, general: 180 };
/** Breakfast to lunch, and lunch to dinner, at the least. */
const MIN_MORNING = 210;
const MIN_AFTERNOON = 300;

const round15 = (m: number) => Math.round(m / 15) * 15;

/**
 * A day's meal times. `sunrise` and `sunset` set the middle of the day, where lunch goes, unless breakfast is so
 * late that lunch has to wait for it.
 */
export function mealPlan(wake: number, sleepAt: number, dosha: Dosha | null, sunrise = 360, sunset = 1080): MealPlan {
  const key = dosha ?? 'general';
  const sleep = sleepAt <= wake ? sleepAt + 1440 : sleepAt;
  const dayLen = (((sunset - sunrise) % 1440) + 1440) % 1440 || 720;
  const noon = sunrise + dayLen / 2;
  const breakfast = round15(wake + AFTER_WAKE[key]);
  const lunch = round15(Math.max(noon, breakfast + MIN_MORNING));
  const dinner = round15(Math.max(lunch + MIN_AFTERNOON, sleep - BEFORE_SLEEP[key]));
  const snack = dosha === 'vata' ? round15(lunch + 180) : null;
  const flags: MealFlag[] = [];
  if (sleep > 1380) flags.push('late-sleep');
  if (1440 - (sleep - wake) < 420) flags.push('short-night');
  if (wake > sunrise + 120) flags.push('late-wake');
  if (dinner > 1200) flags.push('late-dinner');
  return { wake, sleep, breakfast, lunch, snack: snack !== null && snack < dinner - 60 ? snack : null, dinner, overnight: (breakfast + 1440 - dinner) / 60, flags };
}

/** A plan's times on the 24-hour clock, for display. */
export const clockTime = (m: number) => norm1440(m);
