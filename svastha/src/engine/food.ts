/**
 * Food energetics: personal verdicts, taste and heat balance, dosha totals, incompatible pairings and swaps.
 * Pure functions over the food database's types; the data itself loads only with the food interactives.
 */
import type { DietPref, Dosha, Season } from '@/content/schema';
import type { Effects, FoodRef, Pairing, Taste, Verdict, Vipaka, Virya } from '@/content/foods/types';
import type { Focus } from './focus';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
export const TASTE_ORDER: Taste[] = ['sweet', 'sour', 'salty', 'pungent', 'bitter', 'astringent'];

/** What each taste does to each dosha (Ashtanga Hridayam, Sutrasthana ch. 1; Charaka, Vimanasthana ch. 1). */
export const TASTE_EFFECT: Record<Taste, Effects> = {
  sweet: { vata: -1, pitta: -1, kapha: 1 },
  sour: { vata: -1, pitta: 1, kapha: 1 },
  salty: { vata: -1, pitta: 1, kapha: 1 },
  pungent: { vata: 1, pitta: 1, kapha: -1 },
  bitter: { vata: 1, pitta: -1, kapha: -1 },
  astringent: { vata: 1, pitta: -1, kapha: -1 },
};

/** The rule of thumb from taste alone: pungent, sour and salty heat, as the tastes made with fire; the rest cool. */
export function viryaByTaste(t: Taste): Virya {
  return t === 'pungent' || t === 'sour' || t === 'salty' ? 'heating' : 'cooling';
}

/** Charaka's after-effects by taste: sweet and salty end sweet, sour ends sour, the rest end pungent (Sutrasthana ch. 26). */
export function vipakaByTaste(t: Taste): Vipaka {
  return t === 'sweet' || t === 'salty' ? 'sweet' : t === 'sour' ? 'sour' : 'pungent';
}

/**
 * The dosha each season asks you to watch, a modern simplification of the classical cycle: Kapha in late winter
 * and spring, Pitta in summer and autumn, Vata in the rains and early winter. In the temperate three-season model
 * the season is already named by its dosha.
 */
export const SEASON_FOCUS: Record<Season, Dosha> = {
  shishira: 'kapha', vasanta: 'kapha', grishma: 'pitta', varsha: 'vata', sharad: 'pitta', hemanta: 'vata',
};

export function seasonFocus(six: Season, three?: Dosha | null): Dosha {
  return three ?? SEASON_FOCUS[six];
}

/** The doshas a learner's food guide is built for: one, two, or all three. Empty when unassessed. */
export function foodTarget(f: Pick<Focus, 'focus' | 'type' | 'order' | 'basis'>): Dosha[] {
  if (!f.focus || !f.type) return [];
  if (f.basis === 'vikriti') return [f.focus];
  if (f.type === 'VPK') return [...DOSHAS];
  if (f.type.length === 2) return f.order.slice(0, 2);
  return [f.focus];
}

const single = (x: number): Verdict => (x <= -1 ? 'favour' : x >= 1 ? 'reduce' : 'moderate');

/**
 * Favour, moderate or reduce. One dosha: calms it, neutral, raises it. Two doshas: favour only what calms one and
 * raises neither, reduce only what raises one and calms neither; in a season that flares one of the two, that one
 * counts double. All three: favour what calms on balance and raises none; reduce what raises on balance or raises
 * any strongly; the season's dosha leads when a season is given. Outside the target, a food that strongly raises
 * the season's dosha drops from favour to moderate.
 */
export function verdict(e: Effects, target: readonly Dosha[], season: Dosha | null = null): Verdict {
  const t = target.length ? target : DOSHAS;
  let v: Verdict;
  if (t.length === 1) {
    v = single(e[t[0]!]);
  } else if (t.length === 2) {
    const [a, b] = t as [Dosha, Dosha];
    if (season === a || season === b) {
      const other = season === a ? b : a;
      const score = 2 * e[season] + e[other];
      return score <= -2 ? 'favour' : score >= 2 ? 'reduce' : 'moderate';
    }
    const x = e[a];
    const y = e[b];
    v = x <= 0 && y <= 0 && x + y < 0 ? 'favour' : x >= 0 && y >= 0 && x + y > 0 ? 'reduce' : 'moderate';
  } else {
    if (season) {
      v = single(e[season]);
      const strongest = Math.max(...DOSHAS.filter((d) => d !== season).map((d) => e[d]));
      return v === 'favour' && strongest >= 2 ? 'moderate' : v;
    }
    const vals = DOSHAS.map((d) => e[d]);
    const sum = vals.reduce<number>((s, x) => s + x, 0);
    const max = Math.max(...vals);
    v = sum <= -1 && max <= 0 ? 'favour' : sum >= 2 || max >= 2 ? 'reduce' : 'moderate';
  }
  if (season && !t.includes(season) && v === 'favour' && e[season] >= 2) v = 'moderate';
  return v;
}

type Energetic = { tastes: readonly Taste[]; virya: Virya; strong?: boolean; effects: Effects };

/** How many items carry each taste. */
export function tasteCounts(items: readonly Pick<Energetic, 'tastes'>[]): Record<Taste, number> {
  const out = Object.fromEntries(TASTE_ORDER.map((t) => [t, 0])) as Record<Taste, number>;
  for (const it of items) for (const t of new Set(it.tastes)) out[t] += 1;
  return out;
}

export function missingTastes(items: readonly Pick<Energetic, 'tastes'>[]): Taste[] {
  const c = tasteCounts(items);
  return TASTE_ORDER.filter((t) => c[t] === 0);
}

/** Heating against cooling: +1 per heating item (+2 if strongly), −1 per cooling item (−2 if strongly). */
export function heatScore(items: readonly Pick<Energetic, 'virya' | 'strong'>[]): { heating: number; cooling: number; score: number } {
  let heating = 0;
  let cooling = 0;
  for (const it of items) {
    const w = it.strong ? 2 : 1;
    if (it.virya === 'heating') heating += w;
    else cooling += w;
  }
  return { heating, cooling, score: heating - cooling };
}

export function doshaTotals(items: readonly Pick<Energetic, 'effects'>[]): Record<Dosha, number> {
  const out: Record<Dosha, number> = { vata: 0, pitta: 0, kapha: 0 };
  for (const it of items) for (const d of DOSHAS) out[d] += it.effects[d];
  return out;
}

/** Sum of taste effects, for the Taste Balancer. */
export function tasteTotals(tastes: readonly Taste[]): Record<Dosha, number> {
  return doshaTotals(tastes.map((t) => ({ effects: TASTE_EFFECT[t] })));
}

export type PairingContext = { meal?: 'breakfast' | 'lunch' | 'dinner' | 'snack'; heated?: readonly string[] };
export type PairingHit = { pairing: Pairing; foods: string[] };

/**
 * Which pairings a set of foods trips. Two-item rules need both present (as different foods). One-item rules need
 * their circumstance: at night (kala) needs dinner, heated (samskara) needs the food listed as heated, and a
 * combination rule (samyoga) needs another food alongside.
 */
export function checkPairings(foodIds: readonly string[], pairings: readonly Pairing[], groups: Record<string, { foods: string[] }>, ctx: PairingContext = {}): PairingHit[] {
  const ids = [...new Set(foodIds)];
  const match = (ref: FoodRef, id: string) =>
    'food' in ref ? ref.food === id : 'group' in ref ? (groups[ref.group]?.foods.includes(id) ?? false) : false;
  const hits: PairingHit[] = [];
  for (const p of pairings) {
    if (p.items.length === 2) {
      const [a, b] = p.items;
      const pair = ids.flatMap((x) => (match(a, x) ? ids.filter((y) => y !== x && match(b, y)).map((y) => [x, y]) : []))[0];
      if (pair) hits.push({ pairing: p, foods: pair });
      continue;
    }
    const found = ids.filter((x) => match(p.items[0], x));
    if (!found.length) continue;
    const ok =
      p.kind === 'kala' ? ctx.meal === 'dinner'
        : p.kind === 'samskara' ? found.some((x) => ctx.heated?.includes(x))
          : ids.some((x) => !found.includes(x));
    if (ok) hits.push({ pairing: p, foods: found });
  }
  return hits;
}

type Swappable = Energetic & { id: string; category: string; qualities: readonly string[]; diets: readonly DietPref[] };

/**
 * Gentle swaps for a food: favoured foods from the same group that suit the diet, closest in taste, potency and
 * qualities first.
 */
export function swapsFor<F extends Swappable>(food: F, pool: readonly F[], target: readonly Dosha[], season: Dosha | null, diet: DietPref | null, n = 3): F[] {
  const score = (c: F) =>
    2 * c.tastes.filter((t) => food.tastes.includes(t)).length + (c.virya === food.virya ? 1 : 0) + c.qualities.filter((q) => food.qualities.includes(q)).length * 0.5;
  return pool
    .filter((c) => c.id !== food.id && c.category === food.category && (diet === null || c.diets.includes(diet)) && verdict(c.effects, target, season) === 'favour')
    .map((c) => ({ c, s: score(c) }))
    .sort((x, y) => y.s - x.s || x.c.id.localeCompare(y.c.id))
    .slice(0, n)
    .map((x) => x.c);
}
