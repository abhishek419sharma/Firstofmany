/**
 * The seven-day menu of the personal plan. Each meal has parts (a breakfast dish; a grain or bread, a dal and a
 * vegetable for an Indian lunch; one main dish for a global lunch), and each part is filled from the dishes that suit
 * the learner's diet and cuisine, scored by the food advice for their dosha in this season, with a bonus for tastes
 * the day still lacks, and never the same dish twice in a day or in the same part on the two days before. Ties break
 * with a seeded random number for each part, so the same inputs and seed always give the same week; "new menu"
 * changes the seed. Swaps the learner makes are kept as edits, keyed by day, meal and part. The menu's own choices
 * do not depend on them, except that a dish swapped into a day is kept off that day's other parts, so a swap changes
 * only the part swapped.
 */
import type { DietPref, Dosha } from '@/content/schema';
import type { Course, Cuisine, Dish, Taste } from '@/content/foods/types';
import { verdict } from './food';
import { hashString, mulberry32 } from './random';

export type PlanMeal = 'breakfast' | 'lunch' | 'dinner';
export const PLAN_MEALS: PlanMeal[] = ['breakfast', 'lunch', 'dinner'];
export type PartId = 'breakfast' | 'staple' | 'dal' | 'vegetable' | 'main' | 'light';
type Part = { id: PartId; courses: Course[]; /** Left out when the meal's first dish is a one-pot meal. */ withMeal?: true };

export const MEAL_PARTS: Record<Cuisine, Record<PlanMeal, Part[]>> = {
  indian: {
    breakfast: [{ id: 'breakfast', courses: ['breakfast'] }],
    lunch: [{ id: 'staple', courses: ['grain', 'bread'] }, { id: 'dal', courses: ['dal'] }, { id: 'vegetable', courses: ['vegetable'] }],
    dinner: [{ id: 'light', courses: ['one-pot', 'dal'] }, { id: 'staple', courses: ['bread', 'grain'], withMeal: true }, { id: 'vegetable', courses: ['vegetable'] }],
  },
  global: {
    breakfast: [{ id: 'breakfast', courses: ['breakfast'] }],
    lunch: [{ id: 'main', courses: ['main'] }],
    dinner: [{ id: 'light', courses: ['soup', 'main'] }],
  },
};

export type PlanInput = {
  dishes: readonly Dish[];
  cuisine: Cuisine;
  diet: DietPref | null;
  /** The doshas the food advice is built for; empty when unassessed. */
  target: readonly Dosha[];
  /** The dosha the season stirs, which the advice weighs. */
  season: Dosha | null;
  seed: number;
  edits?: Readonly<Record<string, string>>;
};
/** One part of a meal: the dish shown, the one the menu chose (the same unless swapped) and whether it is a swap. */
export type PlanItem = { key: string; part: PartId; dish: string; base: string; edited: boolean };
export type PlanDay = Record<PlanMeal, PlanItem[]>;

export const partKey = (day: number, meal: PlanMeal, part: PartId) => `${day}:${meal}:${part}`;
const VERDICT_SCORE = { favour: 3, moderate: 1, reduce: -3 } as const;

/** Dishes that can fill a part of a meal for this learner. */
export function candidates(p: PlanInput, meal: PlanMeal, part: Part): Dish[] {
  return p.dishes.filter(
    (d) => d.cuisine === p.cuisine && part.courses.includes(d.course) && d.meals.includes(meal) && (p.diet === null || d.diets.includes(p.diet)),
  );
}

export function dishScore(d: Pick<Dish, 'effects'>, target: readonly Dosha[], season: Dosha | null): number {
  return VERDICT_SCORE[verdict(d.effects, target, season)];
}

/** The week: seven days of breakfast, lunch and dinner. */
export function weekMenu(p: PlanInput): PlanDay[] {
  const week: PlanDay[] = [];
  /** The menu's own choice by part key, to keep a part from repeating on the two days before. */
  const used = new Map<string, string>();
  for (let day = 0; day < 7; day++) {
    /** The dishes and tastes the menu has chosen so far today. */
    const chosen = new Set<string>();
    const tastes = new Set<Taste>();
    const swaps = Object.entries(p.edits ?? {}).filter(([k]) => k.startsWith(`${day}:`));
    const plan = {} as PlanDay;
    for (const meal of PLAN_MEALS) {
      const items: PlanItem[] = [];
      let first: Dish | undefined;
      let firstShown: Dish | undefined;
      MEAL_PARTS[p.cuisine][meal].forEach((part, i) => {
        const key = partKey(day, meal, part.id);
        const pool = candidates(p, meal, part);
        const edit = p.edits?.[key];
        const swapped = edit ? pool.find((d) => d.id === edit) : undefined;
        /** Dishes swapped into today's other parts, kept off this one unless it is a swap itself. */
        const taken = new Set(swapped ? [] : swaps.filter(([k]) => k !== key).map(([, v]) => v));
        const rnd = mulberry32(hashString(`${p.seed}:${key}`));
        const recent = new Set([1, 2].map((back) => used.get(partKey(day - back, meal, part.id))).filter(Boolean));
        const pick = pool
          .map((d) => ({
            d,
            s: dishScore(d, p.target, p.season) + d.tastes.filter((t) => !tastes.has(t)).length * 0.25 - (recent.has(d.id) ? 10 : 0) + rnd() * 0.5,
          }))
          .filter(({ d }) => !chosen.has(d.id) && !taken.has(d.id))
          .sort((a, b) => b.s - a.s)[0]?.d;
        // A bread or grain goes with a dinner dal, not with a one-pot meal.
        const leftOut = part.withMeal && first?.course === 'one-pot';
        if (pick && !leftOut) {
          chosen.add(pick.id);
          pick.tastes.forEach((t) => tastes.add(t));
          used.set(key, pick.id);
        }
        const shown = swapped ?? pick;
        if (i === 0) {
          first = pick;
          firstShown = shown;
        }
        if (!shown || (part.withMeal && firstShown?.course === 'one-pot')) return;
        items.push({ key, part: part.id, dish: shown.id, base: pick?.id ?? shown.id, edited: !!swapped && swapped.id !== pick?.id });
      });
      plan[meal] = items;
    }
    week.push(plan);
  }
  return week;
}

/**
 * The dishes a learner can swap into one part of a meal, best first: everything that suits their diet and cuisine
 * and is not already on that day's other parts.
 */
export function swapOptions(p: PlanInput, week: readonly PlanDay[], day: number, meal: PlanMeal, part: PartId): Dish[] {
  const spec = MEAL_PARTS[p.cuisine][meal].find((x) => x.id === part);
  if (!spec) return [];
  const others = new Set(PLAN_MEALS.flatMap((m) => week[day]?.[m] ?? []).filter((it) => it.key !== partKey(day, meal, part)).map((it) => it.dish));
  return candidates(p, meal, spec)
    .filter((d) => !others.has(d.id))
    .sort((a, b) => dishScore(b, p.target, p.season) - dishScore(a, p.target, p.season));
}

/** The next dish for a part after the one there now, wrapping round. */
export function nextSwap(options: readonly Dish[], current: string): string | null {
  if (!options.length) return null;
  const i = options.findIndex((d) => d.id === current);
  const next = options[(i + 1) % options.length]!;
  return next.id === current ? null : next.id;
}
