/** Pieces shared by the Module 12 tools: season names for running text, dates where the learner lives, and the season to act in. */
import type { Dosha, Season } from '@/content/schema';
import { SEASON_BY_ID, TEMPERATE_SEASONS } from '@/content/time/seasons';
import { addDays, formatDate, isoFromYMD } from '@/engine/dates';
import { DOSHA_CYCLE, SIX } from '@/engine/seasons';
import { useL } from '@/app/hooks';
import { localeTag } from '@/i18n/hindi';

/** "15 January". */
export const dayMonth = (iso: string) => formatDate(iso, localeTag(), { day: 'numeric', month: 'long' });

/** A season's name for running text: "late winter", "the rains"; a temperate season's name as it is ("Vata season"). */
export function useSeasonName() {
  const l = useL();
  return (key: string) => (key in TEMPERATE_SEASONS ? l(TEMPERATE_SEASONS[key as Dosha].name) : l(SEASON_BY_ID[key as Season].english).toLocaleLowerCase('en'));
}

/** The first and last day of one of the six seasons where the learner lives, in the year it starts. */
export function seasonRange(starts: Record<Season, { month: number; day: number }>, s: Season, year: number) {
  const a = starts[s], b = starts[SIX[(SIX.indexOf(s) + 1) % 6]!];
  const start = isoFromYMD({ y: year, m: a.month, d: a.day });
  const wraps = b.month < a.month || (b.month === a.month && b.day <= a.day);
  return { start, end: addDays(isoFromYMD({ y: wraps ? year + 1 : year, m: b.month, d: b.day }), -1) };
}

/** A dosha's season to act in (while it builds) and to watch (while it flares). */
export const actAndWatch = (d: Dosha) => ({ act: DOSHA_CYCLE[d].builds, watch: DOSHA_CYCLE[d].flares });
