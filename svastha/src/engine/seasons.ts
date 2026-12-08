/**
 * Seasons (docs/04-architecture.md § 7.7).
 * Indian six-season model: Shishira from 15 January, Vasanta 15 March, Grishma 15 May, Varsha 15 July,
 * Sharad 15 September, Hemanta 15 November. Temperate three-season model (Modern interpretation):
 * Vata season about October–January, Kapha about February–May, Pitta about June–September.
 * The southern hemisphere shifts both by six months. Ritu sandhi: the last 7 days of a season and the first 7 of the next.
 */
import type { Dosha, Season, SeasonModel } from '@/content/schema';
import { type YMD, dayNumber, isoFromYMD, ymdFromDayNumber } from './dates';

export const SIX: Season[] = ['shishira', 'vasanta', 'grishma', 'varsha', 'sharad', 'hemanta'];
export const SIX_STARTS: Record<Season, { month: number; day: number }> = {
  shishira: { month: 1, day: 15 },
  vasanta: { month: 3, day: 15 },
  grishma: { month: 5, day: 15 },
  varsha: { month: 7, day: 15 },
  sharad: { month: 9, day: 15 },
  hemanta: { month: 11, day: 15 },
};
export const THREE: Dosha[] = ['kapha', 'pitta', 'vata'];
export const THREE_STARTS: Record<Dosha, { month: number; day: number }> = {
  kapha: { month: 2, day: 1 },
  pitta: { month: 6, day: 1 },
  vata: { month: 10, day: 1 },
};

/** Build, flare and settle for each dosha, exactly as the accuracy anchors give them. */
export const DOSHA_CYCLE: Record<Dosha, { builds: Season; flares: Season; settles: Season }> = {
  vata: { builds: 'grishma', flares: 'varsha', settles: 'sharad' },
  pitta: { builds: 'varsha', flares: 'sharad', settles: 'hemanta' },
  kapha: { builds: 'shishira', flares: 'vasanta', settles: 'grishma' },
};

export function cycleIn(season: Season): Partial<Record<Dosha, 'builds' | 'flares' | 'settles'>> {
  const out: Partial<Record<Dosha, 'builds' | 'flares' | 'settles'>> = {};
  for (const d of Object.keys(DOSHA_CYCLE) as Dosha[]) {
    const c = DOSHA_CYCLE[d];
    if (c.builds === season) out[d] = 'builds';
    if (c.flares === season) out[d] = 'flares';
    if (c.settles === season) out[d] = 'settles';
  }
  return out;
}

/** The dosha that flares in a season, if any (used for three-dosha types). */
export function flaringIn(season: Season): Dosha | null {
  const c = cycleIn(season);
  return (Object.keys(c) as Dosha[]).find((d) => c[d] === 'flares') ?? null;
}

export type RegionSettings = {
  seasonModel: SeasonModel;
  hemisphere: 'north' | 'south';
  custom?: Record<Season, { month: number; day: number }>;
};

export type Junction = { day: number; of: 14; from: string; to: string; boundary: string };
export type SeasonNow<K extends string = string> = {
  model: SeasonModel;
  key: K;
  next: K;
  prev: K;
  start: string; // first day, ISO
  end: string; // first day of the next season, ISO
  dayOfSeason: number; // 1-based
  lengthDays: number;
  junction: Junction | null;
};

/** Every season start from two years back to next year, in date order. */
export function boundariesFor<K extends string>(keys: K[], starts: Record<K, { month: number; day: number }>, shift: number, year: number) {
  const list: { key: K; day: number }[] = [];
  for (const y of [year - 2, year - 1, year, year + 1]) {
    for (const k of keys) {
      const s = starts[k];
      let m = s.month + shift;
      let yy = y;
      if (m > 12) { m -= 12; yy += 1; }
      list.push({ key: k, day: dayNumber({ y: yy, m, d: s.day }) });
    }
  }
  return list.sort((a, b) => a.day - b.day);
}

function locate<K extends string>(model: SeasonModel, keys: K[], starts: Record<K, { month: number; day: number }>, shift: number, today: YMD): SeasonNow<K> {
  const t = dayNumber(today);
  const list = boundariesFor(keys, starts, shift, today.y);
  let i = list.length - 1;
  while (i > 0 && list[i]!.day > t) i--;
  const cur = list[i]!, nxt = list[i + 1]!, prv = list[i - 1] ?? list[i]!;
  const iso = (n: number) => isoFromYMD(ymdFromDayNumber(n));
  let junction: Junction | null = null;
  if (nxt.day - t <= 7) junction = { day: 7 - (nxt.day - t) + 1, of: 14, from: cur.key, to: nxt.key, boundary: iso(nxt.day) };
  else if (t - cur.day < 7) junction = { day: 8 + (t - cur.day), of: 14, from: prv.key, to: cur.key, boundary: iso(cur.day) };
  return {
    model, key: cur.key, next: nxt.key, prev: prv.key, start: iso(cur.day), end: iso(nxt.day),
    dayOfSeason: t - cur.day + 1, lengthDays: nxt.day - cur.day, junction,
  };
}

export function sixSeasonNow(today: YMD, region: Pick<RegionSettings, 'hemisphere' | 'custom'> & { seasonModel?: SeasonModel }): SeasonNow<Season> {
  const custom = region.seasonModel === 'custom' && region.custom ? region.custom : null;
  return locate(custom ? 'custom' : 'indian-six', SIX, custom ?? SIX_STARTS, custom ? 0 : region.hemisphere === 'south' ? 6 : 0, today);
}

export function threeSeasonNow(today: YMD, hemisphere: 'north' | 'south'): SeasonNow<Dosha> {
  return locate('temperate-three', THREE, THREE_STARTS, hemisphere === 'south' ? 6 : 0, today);
}

/**
 * Today's season in the learner's chosen model. The six-season result is always returned too, because the
 * classical build–flare–settle cycle (and the simulator) are expressed in the six seasons.
 */
export function seasonToday(today: YMD, region: RegionSettings) {
  const six = sixSeasonNow(today, region);
  const three = region.seasonModel === 'temperate-three' ? threeSeasonNow(today, region.hemisphere) : null;
  return { six, three };
}

