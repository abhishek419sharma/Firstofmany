/**
 * Module 13: scoring for the Guna Mirror, the self-reflection in Lesson 13.2. Twelve statements, four for each
 * quality, rated rarely (0), sometimes (1) or often (2). A picture to reflect on, not a measurement or a diagnosis.
 */
import { GUNAS, MIRROR_STATEMENTS, RATING_POINTS, type Guna, type GunaMix, type Rating } from '@/content/visuals/m13';

export type MirrorAnswers = Partial<Record<string, Rating>>;

/** Tamas at or above this many points (of 8) brings up the advice to see a doctor. */
export const TAMAS_CARE = 6;

export const mirrorComplete = (answers: MirrorAnswers) => MIRROR_STATEMENTS.every((s) => answers[s.id] !== undefined);

/** Points for each quality, 0 to 8, from its four statements. Unanswered statements count as 0. */
export function mirrorScores(answers: MirrorAnswers): Record<Guna, number> {
  const scores: Record<Guna, number> = { sattva: 0, rajas: 0, tamas: 0 };
  for (const s of MIRROR_STATEMENTS) {
    const r = answers[s.id];
    if (r) scores[s.guna] += RATING_POINTS[r];
  }
  return scores;
}

/**
 * The scores as whole percentages that add up to 100, for the dot in the triangle. Each quality gets one point
 * more than it scored, so that every answer of 'rarely' puts the dot in the middle rather than nowhere.
 */
export function mirrorMix(scores: Record<Guna, number>): GunaMix {
  const w = GUNAS.map((g) => scores[g] + 1);
  const sum = w.reduce((a, b) => a + b, 0);
  const raw = w.map((x) => (x * 100) / sum);
  const out = raw.map(Math.floor);
  // Hand the leftover points to the largest remainders, so the three add up to exactly 100.
  const order = raw.map((x, i) => ({ i, r: x - Math.floor(x) })).sort((a, b) => b.r - a.r || a.i - b.i);
  const left = 100 - out.reduce((a, b) => a + b, 0);
  for (let k = 0; k < left; k++) out[order[k]!.i]! += 1;
  return { sattva: out[0]!, rajas: out[1]!, tamas: out[2]! };
}

/** The quality that scored most, or null when the top two are level. */
export function mirrorLead(scores: Record<Guna, number>): Guna | null {
  const [a, b] = [...GUNAS].sort((x, y) => scores[y] - scores[x]);
  return scores[a!] === scores[b!] ? null : a!;
}

/** Whether to show the advice to see a doctor: loss of interest rated 'often', or tamas at TAMAS_CARE or more. */
export function mirrorNeedsCare(answers: MirrorAnswers, scores: Record<Guna, number>): boolean {
  const interest = MIRROR_STATEMENTS.find((s) => s.interest);
  return (!!interest && answers[interest.id] === 'often') || scores.tamas >= TAMAS_CARE;
}
