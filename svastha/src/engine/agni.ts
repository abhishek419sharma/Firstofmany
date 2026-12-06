/**
 * Digestive Fire Simulator (lesson 5.2; docs/04-architecture.md § 7.3). A teaching model, not physiology.
 * Three tendencies, irregular (viṣama), sharp (tīkṣṇa) and slow (manda), start from the learner's Prakriti
 * shares (1.5 × each share; 0.5 each with no result), and an ama score starts at 0. Every rule whose condition is
 * met adds its effect. Agni is balanced (sama) when every tendency is below 2 and ama below 3; otherwise the
 * highest tendency names the state, and ties name both.
 */
import type { DoshaVector } from '@/content/schema';

export type AgniInputs = {
  size: 'small' | 'right' | 'large';
  heaviness: 'light' | 'medium' | 'heavy';
  temperature: 'iced' | 'room' | 'warm';
  timing: 'hungry' | 'undigested' | 'late' | 'skipped';
  mood: 'calm' | 'anxious' | 'angry' | 'low';
  ginger: boolean;
  warmWater: boolean;
  screens: boolean;
  walk: boolean;
};
export type Tendency = 'vishama' | 'tikshna' | 'manda';
export type AgniState = 'sama' | Tendency;
export type Effect = Partial<Record<Tendency | 'ama', number>>;
export const TENDENCIES: Tendency[] = ['vishama', 'tikshna', 'manda'];
/** Which dosha disturbs the fire in each way (Charaka Samhita, Vimana Sthana ch. 6). */
export const TENDENCY_DOSHA = { vishama: 'vata', tikshna: 'pitta', manda: 'kapha' } as const;

export const TENDENCY_LIMIT = 2;
export const AMA_LIMIT = 3;

export const DEFAULT_INPUTS: AgniInputs = {
  size: 'right', heaviness: 'medium', temperature: 'warm', timing: 'hungry', mood: 'calm',
  ginger: false, warmWater: false, screens: false, walk: false,
};

export type AgniRuleId =
  | 'adhyashana' | 'large' | 'heavy-large' | 'heavy' | 'iced' | 'warm' | 'late' | 'skipped' | 'hungry'
  | 'anxious' | 'angry' | 'low' | 'screens' | 'ginger' | 'warm-water' | 'walk';

export const AGNI_RULES: { id: AgniRuleId; when: (i: AgniInputs) => boolean; add: Effect }[] = [
  { id: 'adhyashana', when: (i) => i.timing === 'undigested', add: { vishama: 1.5, manda: 1.5, ama: 3 } },
  { id: 'large', when: (i) => i.size === 'large', add: { manda: 1, ama: 2 } },
  { id: 'heavy-large', when: (i) => i.size === 'large' && i.heaviness === 'heavy', add: { manda: 1, ama: 1 } },
  { id: 'heavy', when: (i) => i.size !== 'large' && i.heaviness === 'heavy', add: { manda: 0.5, ama: 0.5 } },
  { id: 'iced', when: (i) => i.temperature === 'iced', add: { tikshna: -0.5, manda: 1, ama: 1.5 } },
  { id: 'warm', when: (i) => i.temperature === 'warm', add: { ama: -0.5 } },
  { id: 'late', when: (i) => i.timing === 'late', add: { manda: 1, ama: 1.5 } },
  { id: 'skipped', when: (i) => i.timing === 'skipped', add: { vishama: 1.5, tikshna: 1, ama: 1.5 } },
  { id: 'hungry', when: (i) => i.timing === 'hungry', add: { ama: -0.5 } },
  { id: 'anxious', when: (i) => i.mood === 'anxious', add: { vishama: 2, ama: 1 } },
  { id: 'angry', when: (i) => i.mood === 'angry', add: { tikshna: 2, ama: 0.5 } },
  { id: 'low', when: (i) => i.mood === 'low', add: { manda: 1.5, ama: 1 } },
  { id: 'screens', when: (i) => i.screens, add: { vishama: 0.5, ama: 0.5 } },
  { id: 'ginger', when: (i) => i.ginger, add: { manda: -1, ama: -0.5 } },
  { id: 'warm-water', when: (i) => i.warmWater, add: { manda: -0.5, ama: -0.5 } },
  { id: 'walk', when: (i) => i.walk, add: { manda: -0.5, ama: -0.5 } },
];

export type AgniResult = {
  scores: Record<Tendency | 'ama', number>;
  /** The main state; with a tie, the first of `states`. */
  state: AgniState;
  states: AgniState[];
  fired: { id: AgniRuleId; add: Effect }[];
  /** Up to three rules that did most to push the fire off balance, worst first. */
  tips: AgniRuleId[];
};

/** Where the tendencies start: 1.5 × the Prakriti shares, or 0.5 each with no result. */
export function startingTendencies(prakriti?: DoshaVector): Record<Tendency, number> {
  if (!prakriti) return { vishama: 0.5, tikshna: 0.5, manda: 0.5 };
  return { vishama: (1.5 * prakriti.vata) / 100, tikshna: (1.5 * prakriti.pitta) / 100, manda: (1.5 * prakriti.kapha) / 100 };
}

const round = (x: number) => Math.round(x * 100) / 100;

export function simulateAgni(inputs: AgniInputs, prakriti?: DoshaVector): AgniResult {
  const start = startingTendencies(prakriti);
  const raw: Record<Tendency | 'ama', number> = { ...start, ama: 0 };
  const fired = AGNI_RULES.filter((r) => r.when(inputs)).map((r) => ({ id: r.id, add: r.add }));
  for (const f of fired) for (const [k, v] of Object.entries(f.add) as [Tendency | 'ama', number][]) raw[k] += v;
  const scores = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, round(Math.max(0, v))])) as AgniResult['scores'];

  const top = Math.max(...TENDENCIES.map((t) => scores[t]));
  const balanced = top < TENDENCY_LIMIT && scores.ama < AMA_LIMIT;
  const states: AgniState[] = balanced ? ['sama'] : TENDENCIES.filter((t) => top - scores[t] < 0.05);
  const state = states[0]!;

  const weight = (e: Effect) => (state === 'sama' ? 0 : (e[state] ?? 0)) + (e.ama ?? 0);
  const tips = fired
    .filter((f) => weight(f.add) > 0)
    .sort((a, b) => weight(b.add) - weight(a.add))
    .slice(0, 3)
    .map((f) => f.id);
  return { scores, state, states, fired, tips };
}
