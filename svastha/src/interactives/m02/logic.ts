/** Pure rules behind the Module 2 interactives, kept apart so they can be unit-tested. */
import { COMBINATIONS, GUNA_MATCHES, OPPOSITE, type Combination, type ElementId, type GunaId, type GunaMatch, type Scenario } from '@/content/visuals/m02';

export type Closest = { match: GunaMatch; shared: GunaId[] };

/**
 * The closest food, weather or feeling to a set of chosen qualities: each shared quality counts one point and each
 * opposite quality takes one away. A match needs at least half the chosen qualities (net); ties go to the match
 * with fewer qualities of its own that were not asked for.
 */
export function closestMatch(selected: readonly GunaId[], kind: GunaMatch['kind']): Closest | null {
  if (!selected.length) return null;
  const need = Math.max(1, Math.ceil(selected.length / 2));
  let best: (Closest & { score: number; extra: number }) | null = null;
  for (const m of GUNA_MATCHES) {
    if (m.kind !== kind) continue;
    const shared = selected.filter((q) => m.qualities.includes(q));
    const clash = selected.filter((q) => m.qualities.includes(OPPOSITE[q])).length;
    const score = shared.length - clash;
    if (score < need) continue;
    const extra = m.qualities.length - shared.length;
    if (!best || score > best.score || (score === best.score && extra < best.extra)) best = { match: m, shared, score, extra };
  }
  return best && { match: best.match, shared: best.shared };
}

export type Balance = {
  /** Scenario qualities answered by an opposite among the chosen remedies. */
  countered: GunaId[];
  /** Every quality the chosen remedies bring, once each. */
  added: GunaId[];
  /** How far the scale still tips: unanswered scenario qualities, plus one for every like quality a remedy adds. */
  tilt: number;
};

/** Weighs a scenario against the remedies chosen for it, by the rule that like increases like and opposites balance. */
export function weigh(scenario: Scenario, picked: ReadonlySet<string>): Balance {
  const brings = new Set(scenario.qualities);
  const chosen = scenario.remedies.filter((r) => picked.has(r.id));
  const added = [...new Set(chosen.flatMap((r) => r.qualities))];
  const countered = scenario.qualities.filter((q) => added.includes(OPPOSITE[q]));
  const likes = chosen.reduce((n, r) => n + r.qualities.filter((q) => brings.has(q)).length, 0);
  return { countered, added, tilt: scenario.qualities.length - countered.length + likes };
}

/** Whether a remedy adds weight (shares a quality with the scenario), balances it (brings an opposite), or neither. */
export function remedyEffect(scenario: Scenario, qualities: readonly GunaId[]): 'adds' | 'balances' | 'neutral' {
  const brings = new Set(scenario.qualities);
  if (qualities.some((q) => brings.has(q))) return 'adds';
  if (qualities.some((q) => brings.has(OPPOSITE[q]))) return 'balances';
  return 'neutral';
}

/** The combination two elements make, in either order. */
export function combine(a: ElementId, b: ElementId): Combination | undefined {
  return COMBINATIONS.find((c) => (c.pair[0] === a && c.pair[1] === b) || (c.pair[0] === b && c.pair[1] === a));
}
