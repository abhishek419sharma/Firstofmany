/**
 * Ojas Meter (lesson 6.4). A teaching picture, not a measurement: nobody can measure ojas. The meter starts at
 * half full. Each habit chosen moves it by its effect (positive builds, negative drains) times a fixed step, and
 * the result is kept between empty and full. The three bands name the level in words.
 */
export const OJAS_START = 50;
export const OJAS_STEP = 8;
export type OjasBand = 'low' | 'steady' | 'full';

/** The meter's level, 0–100, for the effects of the habits chosen. */
export function ojasLevel(effects: readonly number[]): number {
  const raw = OJAS_START + effects.reduce((sum, e) => sum + e, 0) * OJAS_STEP;
  return Math.max(0, Math.min(100, raw));
}

/** Below 30 is running low, above 70 is well stocked, and anything between is steady. */
export function ojasBand(level: number): OjasBand {
  if (level < 30) return 'low';
  if (level > 70) return 'full';
  return 'steady';
}

/**
 * Rasayana Wheel (lesson 18.4): a week of small rejuvenating habits fills the same jar. It starts empty, because it
 * pictures a week's practice rather than a day, and four habits kept every day of the week fill it.
 */
export const RASAYANA_FULL = 28;

/** The jar's level, 0–100, for the number of habit-days ticked this week. */
export function rasayanaLevel(ticks: number): number {
  return Math.max(0, Math.min(100, Math.round((ticks * 100) / RASAYANA_FULL)));
}
