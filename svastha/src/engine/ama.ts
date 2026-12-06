/**
 * Ama Through the Day (lesson 5.3): a teaching model of one day, from 7 am to 7 am, in quarter-hour steps.
 * It is not physiology. It shows the classical ideas in motion: the fire is strongest at midday and weakest at
 * night; food eaten before the last meal is digested, an overloaded stomach, going to bed full and eating while
 * rushed or upset all leave ama behind; and ama clears slowly once the stomach is empty, above all overnight.
 */
export type MealSize = 'skip' | 'light' | 'regular' | 'heavy';
export type DayMood = 'calm' | 'rushed' | 'upset';
export type DayPlan = { breakfast: MealSize; lunch: MealSize; snack: MealSize; dinner: MealSize; dinnerAt: number; mood: DayMood };
export type Slot = 'breakfast' | 'lunch' | 'snack' | 'dinner';
export const SLOTS: Slot[] = ['breakfast', 'lunch', 'snack', 'dinner'];

export const DAY_START = 7;
export const BEDTIME = 23;
export const SUPPER_TIMES = [18, 19, 20, 21, 22, 23];
const STEP = 0.25;
const LOAD: Record<MealSize, number> = { skip: 0, light: 2, regular: 4, heavy: 7 };
/** Above this much food in the stomach, the meal is more than the fire can handle. */
export const CAPACITY = 6;
/** Eating again with more than this still undigested counts as eating before the last meal is digested. */
export const UNDIGESTED = 1.5;
const MOOD: Record<DayMood, { rate: number; ama: number }> = { calm: { rate: 1, ama: 0 }, rushed: { rate: 0.85, ama: 0.15 }, upset: { rate: 0.7, ama: 0.3 } };

export const STEADY_DAY: DayPlan = { breakfast: 'regular', lunch: 'regular', snack: 'light', dinner: 'regular', dinnerAt: 19, mood: 'calm' };
export const RUSHED_DAY: DayPlan = { breakfast: 'skip', lunch: 'light', snack: 'heavy', dinner: 'heavy', dinnerAt: 22, mood: 'rushed' };

/** The fire's strength by the clock: strongest at midday, Pitta's time, and lowest in the small hours. */
export function fireAt(hour: number): number {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 10 && h < 14) return 1.5;
  if (h >= 14 && h < 18) return 1.1;
  if (h >= 6 && h < 10) return 0.9;
  if (h >= 18 && h < 22) return 0.8;
  if (h >= 22 || h < 2) return 0.7;
  return 0.5;
}

export const mealHour = (slot: Slot, plan: DayPlan) => (slot === 'breakfast' ? 8 : slot === 'lunch' ? 13 : slot === 'snack' ? 16 : plan.dinnerAt);

export type DayPoint = { t: number; load: number; ama: number; asleep: boolean };
export type DayResult = {
  points: DayPoint[];
  /** Meals eaten while the last one was still being digested. */
  onTop: Slot[];
  /** Hours spent asleep with food still in the stomach. */
  fullHours: number;
  /** Ama and undigested food at 7 the next morning. */
  morning: { ama: number; load: number; level: 'clear' | 'some' | 'heavy' };
};

const r2 = (x: number) => Math.round(x * 100) / 100;

export function simulateDay(plan: DayPlan): DayResult {
  let load = 0;
  let ama = 0;
  let fullHours = 0;
  const onTop: Slot[] = [];
  const mood = MOOD[plan.mood];
  const points: DayPoint[] = [];
  for (let i = 0; i <= 24 / STEP; i++) {
    const t = i * STEP;
    const clock = DAY_START + t;
    const asleep = clock >= BEDTIME && clock < DAY_START + 24;
    points.push({ t, load: r2(load), ama: r2(ama), asleep });
    if (i === 24 / STEP) break;
    for (const slot of SLOTS) {
      const size = plan[slot];
      if (size === 'skip' || mealHour(slot, plan) !== clock) continue;
      if (load > UNDIGESTED) {
        onTop.push(slot);
        ama += 0.4 * load;
      }
      ama += mood.ama;
      load += LOAD[size];
    }
    const rate = fireAt(clock) * mood.rate * (asleep ? 0.8 : 1);
    load = Math.max(0, load - rate * STEP);
    if (load > CAPACITY) ama += 0.2 * (load - CAPACITY) * STEP;
    if (asleep && load > 1) {
      ama += 0.06 * load * STEP;
      fullHours += STEP;
    }
    if (load < 0.5) ama = Math.max(0, ama - (asleep ? 0.25 : 0.05) * STEP);
  }
  const end = points[points.length - 1]!;
  const level = end.ama < 0.5 ? 'clear' : end.ama <= 2 ? 'some' : 'heavy';
  return { points, onTop, fullHours: r2(fullHours), morning: { ama: end.ama, load: end.load, level } };
}
