/**
 * The logic behind the dosha profile (4.4) and the assessment results (4.3): which three priorities to show and
 * why, and how far the current state sits from the constitution. "Live by your prakriti, correct your vikriti"
 * (docs/04-architecture.md § 7.5): a dosha running high in the Vikriti comes first.
 */
import type { Dosha, LText } from '@/content/schema';
import { CALM_PRIORITIES, PRIORITIES } from '@/content/visuals/m04';
import type { Focus, Results } from '@/engine/focus';
import { VIKRITI_EXCESS } from '@/engine/focus';

export type Priorities = { items: LText[]; basis: 'vikriti' | 'prakriti' | 'quick'; dosha?: Dosha };

export function prioritiesFor(f: Focus): Priorities | null {
  if (!f.basis || !f.type || !f.focus) return null;
  if (f.basis === 'vikriti') return { items: CALM_PRIORITIES[f.focus], basis: 'vikriti', dosha: f.focus };
  return { items: PRIORITIES[f.type], basis: f.basis };
}

/** The dosha furthest above its Prakriti share, if it is at least VIKRITI_EXCESS points above. */
export function vikritiExcess(results: Results): { dosha: Dosha; points: number } | null {
  const v = results.vikriti;
  const base = results.prakriti;
  if (!v || !base || v.steady) return null;
  const top = (['vata', 'pitta', 'kapha'] as Dosha[])
    .map((d) => ({ dosha: d, points: v.percent[d] - base.percent[d] }))
    .sort((a, b) => b.points - a.points)[0]!;
  return top.points >= VIKRITI_EXCESS ? top : null;
}

/** Fill {{name}} slots in a text. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{\{(\w+)\}\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
}
