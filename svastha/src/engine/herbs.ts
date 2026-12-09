/**
 * Blend energetics for the Formula Builder (Lesson 17.5). A teaching model, not pharmacology: each ingredient counts by
 * its parts, its tastes by their rank, and the vehicle it is taken in nudges each dosha half a step its own way. The
 * classical texts give the effects of whole formulas, not a rule for mixing; the builder shows the traditional effect
 * of each classic recipe beside the model's. Pure functions over the herb database's types.
 */
import type { Dosha } from '@/content/schema';
import type { Effects, Taste, Virya } from '@/content/foods/types';
import { TASTE_ORDER } from './food';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
/** The strongest taste counts 3, the second 2, any others 1. */
const RANK_WEIGHT = [3, 2, 1];
/** How far the vehicle moves each dosha: half its own effect. */
export const VEHICLE_SHARE = 0.5;

export type Ingredient = { tastes: readonly Taste[]; virya: Virya; strong?: boolean; effects: Effects };
export type BlendPart = { item: Ingredient; parts: number };
export type Step = -2 | -1 | 0 | 1 | 2;

const clamp = (x: number) => Math.max(-2, Math.min(2, x));
/** Rounds half away from zero, so the scale is the same on both sides, and never gives −0. */
export function toStep(x: number): Step {
  const r = Math.sign(x) * Math.round(Math.abs(clamp(x)));
  return (r === 0 ? 0 : r) as Step;
}

const used = (parts: readonly BlendPart[]) => parts.filter((p) => p.parts > 0);
const totalParts = (parts: readonly BlendPart[]) => used(parts).reduce((s, p) => s + p.parts, 0);

/** Each taste's share of the blend, from 0 to 1, largest first; tastes with no share are left out. */
export function blendTastes(parts: readonly BlendPart[]): { taste: Taste; share: number }[] {
  const total = totalParts(parts);
  if (!total) return [];
  const sum = Object.fromEntries(TASTE_ORDER.map((t) => [t, 0])) as Record<Taste, number>;
  for (const { item, parts: n } of used(parts)) {
    const weights = item.tastes.map((_, i) => RANK_WEIGHT[Math.min(i, RANK_WEIGHT.length - 1)]!);
    const w = weights.reduce((s, x) => s + x, 0);
    item.tastes.forEach((t, i) => {
      sum[t] += (n * weights[i]!) / w;
    });
  }
  return TASTE_ORDER.filter((t) => sum[t] > 0)
    .map((t) => ({ taste: t, share: sum[t] / total }))
    .sort((a, b) => b.share - a.share || TASTE_ORDER.indexOf(a.taste) - TASTE_ORDER.indexOf(b.taste));
}

/** Shares as whole percentages that add up to 100 (largest remainders get the leftover points). */
export function percentages(shares: readonly number[]): number[] {
  const raw = shares.map((s) => s * 100);
  const out = raw.map(Math.floor);
  let left = 100 - out.reduce((s, x) => s + x, 0);
  const order = raw.map((x, i) => ({ i, r: x - Math.floor(x) })).sort((a, b) => b.r - a.r || a.i - b.i);
  for (const { i } of order) {
    if (left <= 0) break;
    out[i]! += 1;
    left -= 1;
  }
  return shares.length ? out : [];
}

/** Potency from −2 (strongly cooling) to +2 (strongly heating): the average of the ingredients, by parts. */
export function blendPotency(parts: readonly BlendPart[]): number {
  const total = totalParts(parts);
  if (!total) return 0;
  const score = (i: Ingredient) => (i.virya === 'heating' ? 1 : -1) * (i.strong ? 2 : 1);
  return used(parts).reduce((s, p) => s + score(p.item) * p.parts, 0) / total;
}

/**
 * The effect on each dosha, from −2 to +2: the average of the ingredients by parts, plus half the vehicle's own
 * effect, kept within the scale.
 */
export function blendEffects(parts: readonly BlendPart[], vehicle?: Pick<Ingredient, 'effects'>): Record<Dosha, number> {
  const total = totalParts(parts);
  const out: Record<Dosha, number> = { vata: 0, pitta: 0, kapha: 0 };
  for (const d of DOSHAS) {
    const avg = total ? used(parts).reduce((s, p) => s + p.item.effects[d] * p.parts, 0) / total : 0;
    out[d] = clamp(avg + (vehicle ? VEHICLE_SHARE * vehicle.effects[d] : 0));
  }
  return out;
}

/** The effect on each dosha on the course's five-step scale. */
export function blendSteps(parts: readonly BlendPart[], vehicle?: Pick<Ingredient, 'effects'>): Record<Dosha, Step> {
  const e = blendEffects(parts, vehicle);
  return { vata: toStep(e.vata), pitta: toStep(e.pitta), kapha: toStep(e.kapha) };
}

/** "1 : 1 : 1", leaving out ingredients set to nothing. */
export const ratioText = (parts: readonly number[]) => parts.filter((n) => n > 0).join(' : ');

/** Whether two lists of parts give the same ratio: 2 : 2 : 2 is the same as 1 : 1 : 1. */
export function sameRatio(a: readonly number[], b: readonly number[]): boolean {
  if (a.length !== b.length) return false;
  const ta = a.reduce((s, x) => s + x, 0);
  const tb = b.reduce((s, x) => s + x, 0);
  if (!ta || !tb) return ta === tb;
  return a.every((x, i) => Math.abs(x / ta - b[i]! / tb) < 1e-9);
}
