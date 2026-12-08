/**
 * Who a food guide is for: the doshas from the learner's focus (foodTarget), and the dosha the season stirs.
 * Used by the Module 9 food tools only, so it loads with them rather than at start-up.
 */
import { useMemo } from 'react';
import type { Dosha, LText } from '@/content/schema';
import { SIX_SEASONS, TEMPERATE_SEASONS } from '@/content/time/seasons';
import { foodTarget, seasonFocus } from '@/engine/food';
import type { Focus } from '@/engine/focus';
import { useFocus, useNow, useSeason } from './hooks';

export type FoodTarget = {
  /** The doshas the guide is built for: one, two or all three. Empty before any assessment. */
  target: Dosha[];
  /** The dosha the season stirs, passed to the verdicts once the learner is assessed; null before. */
  season: Dosha | null;
  /** The season's dosha, whether or not the verdicts use it. */
  seasonDosha: Dosha;
  seasonName: LText;
  focus: Focus;
};

export function useFoodTarget(): FoodTarget {
  const focus = useFocus();
  const { today } = useNow();
  const s = useSeason(today);
  return useMemo(() => {
    const target = foodTarget(focus);
    const seasonDosha = seasonFocus(s.six.key, s.three?.key ?? null);
    const seasonName = s.three ? TEMPERATE_SEASONS[s.three.key].name : (SIX_SEASONS.find((x) => x.id === s.six.key)?.english ?? { en: s.six.key });
    return { target, season: target.length ? seasonDosha : null, seasonDosha, seasonName, focus };
  }, [focus, s]);
}
