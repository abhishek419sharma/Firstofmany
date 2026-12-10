/**
 * Assessment scoring (docs/04-architecture.md § 7.4).
 * Each answer adds its option's dosha scores × the domain weight. Percentages are shares of the total,
 * rounded (largest remainder) so they add up to exactly 100. Type: three-dosha if the highest and lowest are
 * within 10 points; otherwise dual if the top two are within 10 points; otherwise single.
 * A result within 3 points of a boundary that would change the type is flagged as a close call.
 */
import type { AssessmentQuestion, ConstitutionType, Dosha, DoshaVector } from '@/content/schema';
import { DOSHAS } from '@/content/vocab';

export type Domain = AssessmentQuestion['domain'];
export const DOMAIN_WEIGHT: Record<Domain, number> = {
  frame: 1.5,
  'skin-hair': 1, 'appetite-digestion': 1, elimination: 1, sleep: 1, temperature: 1, 'energy-activity': 1,
  mind: 0.75, emotions: 0.75, 'speech-memory': 0.75,
};
export const TYPE_GAP = 10;
export const CLOSE_MARGIN = 3;
export const STEADY_MIN_SIGNS = 6;

export type AssessmentSet = AssessmentQuestion['set'];
export type AssessmentResult = {
  set: AssessmentSet;
  version: number;
  takenAt: string;
  answers: Record<string, string>;
  percent: DoshaVector;
  type: ConstitutionType;
  order: Dosha[];
  closeCall: boolean;
  steady?: boolean;
};

export function rawScores(questions: AssessmentQuestion[], answers: Record<string, string>, weighted: boolean) {
  const raw: DoshaVector = { vata: 0, pitta: 0, kapha: 0 };
  let signs = 0;
  for (const q of questions) {
    const opt = q.options.find((o) => o.id === answers[q.id]);
    if (!opt) continue;
    const w = weighted ? DOMAIN_WEIGHT[q.domain] : 1;
    let scored = false;
    for (const d of DOSHAS) {
      const v = opt.score[d] ?? 0;
      if (v) { raw[d] += v * w; scored = true; }
    }
    if (scored) signs++;
  }
  return { raw, signs };
}

/** Shares of the total as whole percentages that add up to exactly 100 (largest-remainder method). */
export function toPercent(raw: DoshaVector): DoshaVector {
  const total = raw.vata + raw.pitta + raw.kapha;
  if (total <= 0) return { vata: 34, pitta: 33, kapha: 33 };
  const exact = DOSHAS.map((d) => ({ d, x: (raw[d] / total) * 100 }));
  const base = exact.map((e) => ({ ...e, n: Math.floor(e.x), r: e.x - Math.floor(e.x) }));
  let left = 100 - base.reduce((s, e) => s + e.n, 0);
  for (const e of [...base].sort((a, b) => b.r - a.r || DOSHAS.indexOf(a.d) - DOSHAS.indexOf(b.d))) {
    if (left <= 0) break;
    e.n += 1;
    left -= 1;
  }
  const out = { vata: 0, pitta: 0, kapha: 0 } as DoshaVector;
  for (const e of base) out[e.d] = e.n;
  return out;
}

const LETTER: Record<Dosha, 'V' | 'P' | 'K'> = { vata: 'V', pitta: 'P', kapha: 'K' };
/** Canonical spelling of a dual type: VP, PK or VK. */
function dualType(a: Dosha, b: Dosha): ConstitutionType {
  const set = new Set([a, b]);
  if (set.has('vata') && set.has('pitta')) return 'VP';
  if (set.has('pitta') && set.has('kapha')) return 'PK';
  return 'VK';
}

export function classify(percent: DoshaVector): { type: ConstitutionType; order: Dosha[]; closeCall: boolean } {
  const order = [...DOSHAS].sort((a, b) => percent[b] - percent[a] || DOSHAS.indexOf(a) - DOSHAS.indexOf(b));
  const [a, b, c] = order as [Dosha, Dosha, Dosha];
  const spread = percent[a] - percent[c];
  const gap = percent[a] - percent[b];
  if (spread <= TYPE_GAP) return { type: 'VPK', order, closeCall: TYPE_GAP - spread < CLOSE_MARGIN };
  if (gap <= TYPE_GAP) {
    const close = spread - TYPE_GAP <= CLOSE_MARGIN || TYPE_GAP - gap < CLOSE_MARGIN;
    return { type: dualType(a, b), order, closeCall: close };
  }
  return { type: LETTER[a], order, closeCall: gap - TYPE_GAP <= CLOSE_MARGIN };
}

export function assess(
  set: AssessmentSet,
  questions: AssessmentQuestion[],
  answers: Record<string, string>,
  opts: { version: number; now?: Date },
): AssessmentResult {
  const weighted = set !== 'quick';
  const { raw, signs } = rawScores(questions, answers, weighted);
  const percent = toPercent(raw);
  const { type, order, closeCall } = classify(percent);
  const result: AssessmentResult = { set, version: opts.version, takenAt: (opts.now ?? new Date()).toISOString(), answers: { ...answers }, percent, type, order, closeCall };
  if (set === 'vikriti') result.steady = signs < STEADY_MIN_SIGNS;
  return result;
}

/** "Pitta-Kapha", "Vata", "Tridoshic (Vata-Pitta-Kapha)". */
export function typeName(
  type: ConstitutionType,
  order: Dosha[],
  names: Record<Dosha, string> & { three?: string } = { vata: 'Vata', pitta: 'Pitta', kapha: 'Kapha' },
): string {
  if (type === 'VPK') return `${names.three ?? 'Three-dosha'} (${order.map((d) => names[d]).join('-')})`;
  const n = type.length;
  return order.slice(0, n).map((d) => names[d]).join('-');
}
