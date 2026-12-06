/** The rules behind the Dosha Balance Simulator, kept apart so they can be unit-tested. */
import type { Dosha, LText, Season } from '@/content/schema';
import { SIM_INPUTS, SIM_SEASON_EFFECT, SIM_SEASON_WHY, type SimInput } from '@/content/visuals/m03';
import { SIX_SEASONS } from '@/content/time/seasons';
import { cycleIn } from '@/engine/seasons';

export const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

export type Push = { input: SimInput['id']; label: LText; amount: number; why: LText };
export type DoshaState = { total: number; pushes: Push[] };
export type Choices = Partial<Record<SimInput['id'], string>>;

/** The first option of every input: the neutral day the simulator starts from. */
export const defaultChoices = (): Choices => Object.fromEntries(SIM_INPUTS.map((i) => [i.id, i.options[0]!.id]));

/**
 * Adds up every push on each dosha. A season pushes the dosha that flares in it by 2, the one that builds by 1 and
 * the one that settles by −1 (the cycle in engine/seasons.ts); each other choice adds the effect its option names.
 */
export function simulate(season: Season | null, choices: Choices): Record<Dosha, DoshaState> {
  const out = Object.fromEntries(DOSHAS.map((d) => [d, { total: 0, pushes: [] as Push[] }])) as Record<Dosha, DoshaState>;
  if (season) {
    const info = SIX_SEASONS.find((s) => s.id === season)!;
    for (const [d, stage] of Object.entries(cycleIn(season)) as [Dosha, keyof typeof SIM_SEASON_EFFECT][]) {
      const amount = SIM_SEASON_EFFECT[stage];
      out[d].total += amount;
      out[d].pushes.push({ input: 'season', label: info.english, amount, why: SIM_SEASON_WHY[season] });
    }
  }
  for (const input of SIM_INPUTS) {
    const option = input.options.find((o) => o.id === choices[input.id]) ?? input.options[0]!;
    for (const d of DOSHAS) {
      const amount = option.effect[d];
      if (!amount) continue;
      out[d].total += amount;
      out[d].pushes.push({ input: input.id, label: option.label, amount, why: option.why });
    }
  }
  return out;
}

/** 0 settled, 1 steady, 2 rising, 3 high: indexes into SIM_TEXT.levels. */
export const levelOf = (total: number) => (total <= -1 ? 0 : total === 0 ? 1 : total <= 2 ? 2 : 3);

/** How full a meter is drawn, from 4 % to 100 %, over a range of −2 to 10. */
export const meterFill = (total: number) => Math.min(1, Math.max(0.04, (total + 2) / 12));
