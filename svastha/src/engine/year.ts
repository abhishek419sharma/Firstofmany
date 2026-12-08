/**
 * The year in Module 12: season starts where the learner lives, the doshas' yearly tides, the junctions between
 * seasons and the seasons of a life. Kept apart from engine/seasons.ts, which the Today screen loads at start-up,
 * because only the Module 12 tools and diagrams need it.
 */
import type { Dosha, Season, SeasonModel } from '@/content/schema';
import { dayNumber, isoFromYMD, ymdFromDayNumber, type YMD } from './dates';
import { boundariesFor, DOSHA_CYCLE, SIX, SIX_STARTS, THREE, THREE_STARTS, type RegionSettings } from './seasons';

/** When each of the six seasons starts where the learner lives: their own dates, or the classical ones, six months later in the south. */
export function seasonStarts(region: Pick<RegionSettings, 'hemisphere' | 'custom'> & { seasonModel?: SeasonModel }): Record<Season, { month: number; day: number }> {
  if (region.seasonModel === 'custom' && region.custom) return region.custom;
  const shift = region.hemisphere === 'south' ? 6 : 0;
  return Object.fromEntries(SIX.map((s) => [s, { month: ((SIX_STARTS[s].month - 1 + shift) % 12) + 1, day: SIX_STARTS[s].day }])) as Record<Season, { month: number; day: number }>;
}

/** When each temperate season starts where the learner lives (six months later in the south). */
export function threeStarts(hemisphere: 'north' | 'south'): Record<Dosha, { month: number; day: number }> {
  const shift = hemisphere === 'south' ? 6 : 0;
  return Object.fromEntries(THREE.map((d) => [d, { month: ((THREE_STARTS[d].month - 1 + shift) % 12) + 1, day: THREE_STARTS[d].day }])) as Record<Dosha, { month: number; day: number }>;
}

/** The six seasons, each four half-months long: positions 0–23 run from the start of śiśira. */
export const HALF_MONTHS = 24;
export type TidePhase = 'builds' | 'flares' | 'settles' | 'rest';

/** Half-months since the start of a dosha's building season (0–23). */
const sinceBuild = (dosha: Dosha, pos: number) => (((pos - SIX.indexOf(DOSHA_CYCLE[dosha].builds) * 4) % HALF_MONTHS) + HALF_MONTHS) % HALF_MONTHS;

/** Where a dosha is in its yearly tide at a position (half-months from the start of śiśira). */
export function tidePhase(dosha: Dosha, pos: number): TidePhase {
  const r = sinceBuild(dosha, Math.floor(pos));
  return r < 4 ? 'builds' : r < 8 ? 'flares' : r < 12 ? 'settles' : 'rest';
}

/** The tide drawn as a curve, in seasons since the build began: low at rest, rising, peaking early in the flare, falling back. */
const TIDE: [number, number][] = [[0, 0.2], [1, 0.55], [1.5, 1], [2, 0.75], [3, 0.2], [6, 0.2]];

/** Slopes at the points for a smooth curve that never overshoots them (Fritsch–Carlson). */
const TIDE_SLOPES = (() => {
  const d = TIDE.slice(1).map(([x1, y1], i) => (y1 - TIDE[i]![1]) / (x1 - TIDE[i]![0]));
  const m = TIDE.map((_, i) => {
    if (i === 0 || i === TIDE.length - 1) return 0;
    const a = d[i - 1]!, b = d[i]!;
    return a * b <= 0 ? 0 : (a + b) / 2;
  });
  d.forEach((dk, k) => {
    if (dk === 0) { m[k] = 0; m[k + 1] = 0; return; }
    const a = m[k]! / dk, b = m[k + 1]! / dk, h = a * a + b * b;
    if (h > 9) { const t = 3 / Math.sqrt(h); m[k] = t * a * dk; m[k + 1] = t * b * dk; }
  });
  return m;
})();

/**
 * How high a dosha's tide stands at a position (0.2 at rest, 1 at the height of its flare). A picture of the
 * classical teaching, not a measurement: the curve is smooth between the points above.
 */
export function tideLevel(dosha: Dosha, pos: number): number {
  const x = sinceBuild(dosha, pos) / 4;
  for (let i = 1; i < TIDE.length; i++) {
    const [x1, y1] = TIDE[i]!, [x0, y0] = TIDE[i - 1]!;
    if (x <= x1) {
      const h = x1 - x0, t = (x - x0) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * TIDE_SLOPES[i - 1]! + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * h * TIDE_SLOPES[i]!;
    }
  }
  return TIDE[TIDE.length - 1]![1];
}

/**
 * The day a position falls on where the learner lives: the start of śiśira, then every half-month after it (with
 * the classical dates, the 15th and the 1st of each month).
 */
export function tideDate(pos: number, starts: Record<Season, { month: number; day: number }>, year: number): string {
  const s = starts.shishira;
  const half = pos % 2 === 1;
  let m = s.month + Math.floor(pos / 2) + (half && s.day >= 14 ? 1 : 0), y = year;
  while (m > 12) { m -= 12; y += 1; }
  const d = half ? (s.day >= 14 ? 1 : s.day + 15) : Math.min(s.day, 28);
  return isoFromYMD({ y, m, d });
}

export type Boundary<K extends string = string> = { from: K; to: K; day: number; date: string };

/**
 * The changes of season around a date, in the learner's model, with the index of the junction that is under way
 * or comes next. A junction is the last seven days of a season and the first seven of the next.
 */
export function boundariesAround(today: YMD, region: RegionSettings): { model: SeasonModel; list: Boundary[]; current: number } {
  const three = region.seasonModel === 'temperate-three';
  const custom = region.seasonModel === 'custom' && region.custom ? region.custom : null;
  const raw = three
    ? boundariesFor(THREE, THREE_STARTS, region.hemisphere === 'south' ? 6 : 0, today.y)
    : boundariesFor(SIX, custom ?? SIX_STARTS, custom ? 0 : region.hemisphere === 'south' ? 6 : 0, today.y);
  const list: Boundary[] = raw.slice(1).map((b, i) => ({ from: raw[i]!.key, to: b.key, day: b.day, date: isoFromYMD(ymdFromDayNumber(b.day)) }));
  const t = dayNumber(today);
  const current = list.findIndex((b) => b.day + 6 >= t);
  return { model: three ? 'temperate-three' : custom ? 'custom' : 'indian-six', list, current };
}

/** Days from the change of season to each of the four quarter steps: a pause of three or four days between them. */
export const QUARTER_STEPS = [-7, -4, 0, 4] as const;

// ── The seasons of a life (Sushruta, Sutrasthana ch. 35; Charaka, Vimanasthana ch. 8) ──
export type SushrutaStage = 'child' | 'middle' | 'old';
export type CharakaStage = 'young' | 'middle' | 'old';
export const LIFE_BOUNDS = { sushruta: [16, 70], charaka: [30, 60] } as const;
const STAGE_DOSHA = { child: 'kapha', young: 'kapha', middle: 'pitta', old: 'vata' } as const satisfies Record<SushrutaStage | CharakaStage, Dosha>;

/** The stage of life at an age by each classic, and the dosha each gives it. */
export function lifeStage(age: number) {
  const [s1, s2] = LIFE_BOUNDS.sushruta, [c1, c2] = LIFE_BOUNDS.charaka;
  const sushruta: SushrutaStage = age < s1 ? 'child' : age < s2 ? 'middle' : 'old';
  const charaka: CharakaStage = age < c1 ? 'young' : age < c2 ? 'middle' : 'old';
  return { sushruta, charaka, doshas: { sushruta: STAGE_DOSHA[sushruta] as Dosha, charaka: STAGE_DOSHA[charaka] as Dosha } };
}

/**
 * Daily energy use for body size, as a share of the adult level, simplified from Pontzer and colleagues (2021):
 * about adult level at birth, about half as much again by the first birthday, back to adult level by about 20,
 * steady to 60, then falling to about a quarter below by the mid-90s. Null beyond 95, the study's oldest age.
 */
const ENERGY: [number, number][] = [[0, 1], [1, 1.5], [20, 1], [60, 1], [95, 0.76]];
export function energyRatio(age: number): number | null {
  if (age < 0 || age > 95) return null;
  for (let i = 1; i < ENERGY.length; i++) {
    const [x1, y1] = ENERGY[i]!, [x0, y0] = ENERGY[i - 1]!;
    if (age <= x1) return y0 + ((y1 - y0) * (age - x0)) / (x1 - x0);
  }
  return null;
}
