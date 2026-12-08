/**
 * The learner's daily routine as the Module 11 tools, the cheat sheet and My Ayurveda show it: the routine saved from
 * the Routine Builder, or, until there is one, the routine suggested for their dosha from the wake and sleep times in
 * their profile and today's sun. Also the saved evening wind-down.
 */
import { useMemo } from 'react';
import { WIND_DOWN_CARDS } from '@/content/visuals/m11';
import { parseHM, toHM } from '@/engine/dates';
import { isPracticeId, MAX_FOCUS, sortRoutine, suggestRoutine, windDown, type PracticeId, type RoutineEntry } from '@/engine/routine';
import { useFocus, useNow } from '@/app/hooks';
import { useProfile, type SavedRoutine } from '@/store/profile';
import { useSun } from '@/ui/DoshaClock';

export const CARD_BY_ID = Object.fromEntries(WIND_DOWN_CARDS.map((c) => [c.id, c])) as Record<string, (typeof WIND_DOWN_CARDS)[number]>;

/** A saved routine read back, keeping only entries this version knows; null if it has no wake or sleep time. */
export function fromSaved(r: SavedRoutine | undefined): { items: RoutineEntry[]; focus: PracticeId[] } | null {
  if (!r) return null;
  const items = r.items.flatMap((x) => {
    const at = parseHM(x.at);
    return isPracticeId(x.id) && at !== null ? [{ id: x.id, at }] : [];
  });
  if (!items.some((x) => x.id === 'wake') || !items.some((x) => x.id === 'sleep')) return null;
  const focus = r.focus.filter(isPracticeId).filter((f) => items.some((x) => x.id === f)).slice(0, MAX_FOCUS);
  return { items: sortRoutine(items), focus };
}

export const toSaved = (items: readonly RoutineEntry[], focus: readonly PracticeId[], savedAt: string): SavedRoutine => ({
  items: sortRoutine(items).map((x) => ({ id: x.id, at: toHM(x.at) })),
  focus: [...focus],
  savedAt,
});

/** The routine to show: the saved one, or the suggestion for this learner until they save their own. */
export function useRoutine() {
  const routine = useProfile((s) => s.routine);
  const wake = useProfile((s) => s.wake);
  const sleep = useProfile((s) => s.sleep);
  const { focus: dosha } = useFocus();
  const { today } = useNow();
  const sun = useSun(today);
  return useMemo(() => {
    const saved = fromSaved(routine);
    if (saved) return { ...saved, saved: true, savedAt: routine?.savedAt, dosha };
    const s = suggestRoutine(parseHM(wake) ?? 390, parseHM(sleep) ?? 1350, dosha, sun.sunrise, sun.sunset);
    return { ...s, saved: false, savedAt: undefined, dosha };
  }, [routine, wake, sleep, dosha, sun.sunrise, sun.sunset]);
}

/** The saved wind-down, timed back from the profile's sleep time; null if none is saved. */
export function useSavedWindDown() {
  const ids = useProfile((s) => s.windDown);
  const wake = useProfile((s) => s.wake);
  const sleep = useProfile((s) => s.sleep);
  return useMemo(() => {
    const cards = (ids ?? []).flatMap((id) => (CARD_BY_ID[id] ? [CARD_BY_ID[id]] : []));
    if (!cards.length) return null;
    return { cards, plan: windDown(cards, parseHM(sleep) ?? 1350, parseHM(wake) ?? 390) };
  }, [ids, wake, sleep]);
}
