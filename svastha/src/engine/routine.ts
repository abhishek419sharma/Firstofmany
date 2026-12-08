/**
 * Module 11: the daily routine. Times are minutes from midnight; anything after midnight but before waking counts as
 * the same night (so a sleep time of 00:30 is 1470). The routine follows the classical order of the morning (Ashtanga
 * Hridayam, Sutrasthana ch. 2): each morning practice starts when the one before it ends, and breakfast waits for the
 * last of them. Meal times come from the meal planner (engine/meals.ts).
 */
import type { Dosha } from '@/content/schema';
import { mealPlan } from './meals';

export type PracticeId =
  | 'wake' | 'water' | 'elimination' | 'teeth' | 'nasya' | 'oil-pulling' | 'abhyanga' | 'exercise' | 'bath' | 'quiet'
  | 'breakfast' | 'lunch' | 'walk-lunch' | 'dinner' | 'walk-dinner' | 'wind-down' | 'foot-massage' | 'sleep';

export type DayPart = 'morning' | 'day' | 'evening';

/** Every practice in its classical order, with how long it usually takes, in minutes. */
export const PRACTICES: { id: PracticeId; part: DayPart; minutes: number; fixed?: boolean }[] = [
  { id: 'wake', part: 'morning', minutes: 5, fixed: true },
  { id: 'water', part: 'morning', minutes: 5 },
  { id: 'elimination', part: 'morning', minutes: 10 },
  { id: 'teeth', part: 'morning', minutes: 5 },
  { id: 'nasya', part: 'morning', minutes: 5 },
  { id: 'oil-pulling', part: 'morning', minutes: 10 },
  { id: 'abhyanga', part: 'morning', minutes: 15 },
  { id: 'exercise', part: 'morning', minutes: 30 },
  { id: 'bath', part: 'morning', minutes: 15 },
  { id: 'quiet', part: 'morning', minutes: 10 },
  { id: 'breakfast', part: 'day', minutes: 20 },
  { id: 'lunch', part: 'day', minutes: 30 },
  { id: 'walk-lunch', part: 'day', minutes: 15 },
  { id: 'dinner', part: 'evening', minutes: 30 },
  { id: 'walk-dinner', part: 'evening', minutes: 15 },
  { id: 'wind-down', part: 'evening', minutes: 60 },
  { id: 'foot-massage', part: 'evening', minutes: 10 },
  { id: 'sleep', part: 'evening', minutes: 0, fixed: true },
];
export const PRACTICE_IDS = PRACTICES.map((p) => p.id);
const BY_ID = Object.fromEntries(PRACTICES.map((p) => [p.id, p])) as Record<PracticeId, (typeof PRACTICES)[number]>;
const ORDER = Object.fromEntries(PRACTICE_IDS.map((id, i) => [id, i])) as Record<PracticeId, number>;

const round5 = (m: number) => Math.round(m / 5) * 5;

/** The default time of each chosen practice for this wake and sleep time, dosha and sun. */
export function practiceTimes(ids: readonly PracticeId[], wakeAt: number, sleepAt: number, dosha: Dosha | null, sunrise = 360, sunset = 1080): Partial<Record<PracticeId, number>> {
  const plan = mealPlan(wakeAt, sleepAt, dosha, sunrise, sunset);
  const chosen = new Set<PracticeId>([...ids, 'wake', 'sleep']);
  const out: Partial<Record<PracticeId, number>> = {};
  // The morning: one practice after another, in the classical order.
  let t = plan.wake;
  for (const p of PRACTICES) {
    if (p.part !== 'morning' || !chosen.has(p.id)) continue;
    out[p.id] = t;
    t += p.minutes;
  }
  // Breakfast waits for the morning to finish, rounded up to the next quarter hour.
  const breakfast = Math.max(plan.breakfast, Math.ceil((t + 5) / 15) * 15);
  if (chosen.has('breakfast')) out.breakfast = breakfast;
  const lunch = Math.max(plan.lunch, breakfast + 180);
  if (chosen.has('lunch')) out.lunch = lunch;
  if (chosen.has('walk-lunch')) out['walk-lunch'] = lunch + 30;
  if (chosen.has('dinner')) out.dinner = plan.dinner;
  if (chosen.has('walk-dinner')) out['walk-dinner'] = plan.dinner + 30;
  if (chosen.has('wind-down')) out['wind-down'] = plan.sleep - 60;
  if (chosen.has('foot-massage')) out['foot-massage'] = plan.sleep - 20;
  out.sleep = plan.sleep;
  for (const k of Object.keys(out) as PracticeId[]) out[k] = round5(out[k]!);
  return out;
}

/** The practices suggested to start from, by dosha (modern teaching built on the classical routine). */
export const SUGGESTED: Record<Dosha | 'general', PracticeId[]> = {
  general: ['wake', 'elimination', 'teeth', 'exercise', 'bath', 'breakfast', 'lunch', 'walk-lunch', 'dinner', 'wind-down', 'sleep'],
  vata: ['wake', 'water', 'elimination', 'teeth', 'abhyanga', 'bath', 'breakfast', 'lunch', 'walk-lunch', 'dinner', 'wind-down', 'foot-massage', 'sleep'],
  pitta: ['wake', 'elimination', 'teeth', 'exercise', 'bath', 'breakfast', 'lunch', 'walk-lunch', 'dinner', 'walk-dinner', 'wind-down', 'sleep'],
  kapha: ['wake', 'water', 'elimination', 'teeth', 'exercise', 'bath', 'breakfast', 'lunch', 'walk-lunch', 'dinner', 'walk-dinner', 'wind-down', 'sleep'],
};

/** Three practices to begin with, by dosha. */
export const SUGGESTED_FOCUS: Record<Dosha | 'general', PracticeId[]> = {
  general: ['wake', 'lunch', 'wind-down'],
  vata: ['wake', 'abhyanga', 'wind-down'],
  pitta: ['lunch', 'walk-dinner', 'wind-down'],
  kapha: ['wake', 'exercise', 'dinner'],
};

export const MAX_FOCUS = 3;

export type RoutineEntry = { id: PracticeId; at: number };

/** A suggested routine for this wake and sleep time and dosha, in time order. */
export function suggestRoutine(wakeAt: number, sleepAt: number, dosha: Dosha | null, sunrise = 360, sunset = 1080): { items: RoutineEntry[]; focus: PracticeId[] } {
  const key = dosha ?? 'general';
  const times = practiceTimes(SUGGESTED[key], wakeAt, sleepAt, dosha, sunrise, sunset);
  return { items: sortRoutine(SUGGESTED[key].map((id) => ({ id, at: times[id]! }))), focus: [...SUGGESTED_FOCUS[key]] };
}

/**
 * Entries in the order of the day: by time from waking, then by the classical order for practices at the same minute.
 * Times before waking count as the following night.
 */
export function sortRoutine(items: readonly RoutineEntry[]): RoutineEntry[] {
  const wake = items.find((x) => x.id === 'wake')?.at ?? 0;
  const key = (m: number) => (m < wake ? m + 1440 : m);
  return [...items].sort((a, b) => key(a.at) - key(b.at) || ORDER[a.id] - ORDER[b.id]);
}

export const practicePart = (id: PracticeId) => BY_ID[id].part;
export const practiceMinutes = (id: PracticeId) => BY_ID[id].minutes;
export const isFixed = (id: PracticeId) => !!BY_ID[id].fixed;
export const isPracticeId = (x: string): x is PracticeId => x in BY_ID;

// ── 11.1 Your day against the dosha clock ─────────────────────────────
export type DayCheckId = 'wake' | 'exercise' | 'main-meal' | 'dinner' | 'screens' | 'sleep';
export type Verdict = 'with' | 'close' | 'against';
export type DayInput = { wake: number; exercise: number | null; mainMeal: number; dinner: number; screensOff: number; sleep: number };
export type DayCheck = { id: DayCheckId; at: number | null; verdict: Verdict };

/**
 * Where a day flows with the dosha clock, and where against it. The rules are the classical routine and the modern
 * teaching built on the clock: up before sunrise; exercise in the morning; the main meal around midday; dinner three
 * hours before bed; screens away an hour before bed; asleep by about 10:30.
 */
export function judgeDay(d: DayInput, sunrise = 360, sunset = 1080): DayCheck[] {
  const wake = d.wake;
  /** Evening and night times after midnight count as the same night. */
  const late = (m: number) => (m < wake ? m + 1440 : m);
  const sleep = late(d.sleep);
  const noon = Math.round((sunrise + sunset) / 2);
  const out: DayCheck[] = [];
  out.push({ id: 'wake', at: wake, verdict: wake <= sunrise ? 'with' : wake <= sunrise + 60 ? 'close' : 'against' });
  out.push({ id: 'exercise', at: d.exercise, verdict: d.exercise === null ? 'against' : late(d.exercise) < noon ? 'with' : 'close' });
  const meal = late(d.mainMeal);
  out.push({ id: 'main-meal', at: d.mainMeal, verdict: Math.abs(meal - noon) <= 120 ? 'with' : meal < sunset ? 'close' : 'against' });
  const gap = sleep - late(d.dinner);
  out.push({ id: 'dinner', at: d.dinner, verdict: gap >= 180 ? 'with' : gap >= 120 ? 'close' : 'against' });
  const screens = sleep - late(d.screensOff);
  out.push({ id: 'screens', at: d.screensOff, verdict: screens >= 60 ? 'with' : screens >= 30 ? 'close' : 'against' });
  out.push({ id: 'sleep', at: d.sleep, verdict: sleep <= 1350 ? 'with' : sleep <= 1380 ? 'close' : 'against' });
  return out;
}

// ── 11.3 The evening wind-down ────────────────────────────────────────
export type WindDownFlag = 'short' | 'long' | 'no-screens-off' | 'screens-late' | 'late-sleep';

/**
 * A wind-down that ends at sleep: when each step starts, and what to look at. About an hour is the aim; screens should
 * go first, at least an hour before sleep, and sleep itself by about 11.
 */
export function windDown(steps: readonly { id: string; minutes: number }[], sleepAt: number, wakeAt = 390) {
  const sleep = sleepAt < wakeAt ? sleepAt + 1440 : sleepAt;
  const total = steps.reduce((n, s) => n + s.minutes, 0);
  let t = sleep - total;
  const starts = steps.map((s) => {
    const at = t;
    t += s.minutes;
    return { id: s.id, at };
  });
  const flags: WindDownFlag[] = [];
  if (steps.length && total < 45) flags.push('short');
  if (total > 90) flags.push('long');
  const screens = starts.find((s) => s.id === 'screens-off');
  if (steps.length && !screens) flags.push('no-screens-off');
  else if (screens && sleep - screens.at < 60) flags.push('screens-late');
  if (sleep > 1380) flags.push('late-sleep');
  return { start: sleep - total, sleep, total, starts, flags };
}
