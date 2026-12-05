/**
 * Personal focus: "live by your prakriti, correct your vikriti" (docs/04-architecture.md § 7.5).
 * A Vikriti dosha at least 10 points above its Prakriti share becomes the focus; otherwise the Prakriti
 * result, then the quick quiz. With no result there is no focus and the course shows general guidance.
 */
import type { ConstitutionType, Dosha, DoshaVector, ForYou, LRich } from '@/content/schema';
import type { AssessmentResult } from './scoring';

export type Results = { quick?: AssessmentResult; prakriti?: AssessmentResult; vikriti?: AssessmentResult };
export type Focus = {
  focus: Dosha | null;
  type: ConstitutionType | null;
  order: Dosha[];
  basis: 'vikriti' | 'prakriti' | 'quick' | null;
  weights: Partial<Record<Dosha, number>>;
  provisional: boolean;
};

export const VIKRITI_EXCESS = 10;

export function personalFocus(results: Results, flaring: Dosha | null): Focus {
  const base = results.prakriti ?? results.quick;
  const v = results.vikriti;
  if (v && !v.steady) {
    if (base) {
      const excess = v.order
        .map((d) => ({ d, x: v.percent[d] - base.percent[d] }))
        .filter((e) => e.x >= VIKRITI_EXCESS)
        .sort((a, b) => b.x - a.x)[0];
      if (excess) return { focus: excess.d, type: base.type, order: base.order, basis: 'vikriti', weights: { [excess.d]: 1 }, provisional: false };
    }
  }
  if (!base) return { focus: null, type: null, order: [], basis: null, weights: {}, provisional: false };
  return { ...weightsFor(base.type, base.order, base.percent, flaring), type: base.type, order: base.order, basis: results.prakriti ? 'prakriti' : 'quick', provisional: !results.prakriti };
}

function weightsFor(type: ConstitutionType, order: Dosha[], percent: DoshaVector, flaring: Dosha | null): Pick<Focus, 'focus' | 'weights'> {
  if (type === 'VPK') {
    const f = flaring ?? order[0]!;
    return { focus: f, weights: { [f]: 1 } };
  }
  if (type.length === 2) {
    const [a, b] = order as [Dosha, Dosha];
    const sum = percent[a] + percent[b];
    return { focus: a, weights: { [a]: percent[a] / sum, [b]: percent[b] / sum } };
  }
  return { focus: order[0]!, weights: { [order[0]!]: 1 } };
}

/** Which "For you" texts to show, in order, with the reason. */
export function pickForYou(fy: ForYou, f: Focus): { texts: { dosha?: Dosha; text: LRich }[]; mode: 'unassessed' | 'single' | 'dual' | 'tridoshic' | 'vikriti' } {
  if (!f.focus || !f.type) {
    if (fy.unassessed) return { texts: [{ text: fy.unassessed }], mode: 'unassessed' };
    return { texts: (['vata', 'pitta', 'kapha'] as Dosha[]).map((d) => ({ dosha: d, text: fy[d] })), mode: 'unassessed' };
  }
  if (f.basis === 'vikriti') return { texts: [{ dosha: f.focus, text: fy[f.focus] }], mode: 'vikriti' };
  if (f.type === 'VPK') {
    if (fy.tridoshic) return { texts: [{ text: fy.tridoshic }, { dosha: f.focus, text: fy[f.focus] }], mode: 'tridoshic' };
    return { texts: [{ dosha: f.focus, text: fy[f.focus] }], mode: 'tridoshic' };
  }
  if (f.type.length === 2) {
    const dual = fy.dual?.[f.type as 'VP' | 'PK' | 'VK'];
    if (dual) return { texts: [{ text: dual }], mode: 'dual' };
    return { texts: f.order.slice(0, 2).map((d) => ({ dosha: d, text: fy[d] })), mode: 'dual' };
  }
  return { texts: [{ dosha: f.focus, text: fy[f.focus] }], mode: 'single' };
}
