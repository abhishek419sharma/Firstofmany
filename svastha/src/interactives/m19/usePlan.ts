/**
 * The learner's personal plan (Lesson 19.2), as the Plan Generator and the Module 19 cheat sheet show it. It is built
 * from the profile and the choices made in earlier lessons: the routine from Lesson 11.4 (or the one suggested for
 * the learner's wake and sleep times), a seven-day menu for their diet, dosha and season, practices from Module 16,
 * this season's advice from Module 12 and the habits they keep. What the learner changes in the Plan Generator
 * (kitchen, menu, swaps, hidden sections, intention) is saved in the profile, so backup and reset include it.
 */
import { useCallback, useMemo } from 'react';
import type { Dosha, LText } from '@/content/schema';
import { DISHES } from '@/content/foods/dishes';
import { SEASON_BY_ID, TEMPERATE_SEASONS } from '@/content/time/seasons';
import {
  BREATH_BY_DOSHA, MEDITATION_STYLES, SEQUENCES, STYLE_ORDER, SURYA_PACE_ORDER, SURYA_PACES, type BreathId, type MeditationStyleId, type SuryaPaceId,
} from '@/content/visuals/m16';
import { addDays, weekOf, ymdFromISO } from '@/engine/dates';
import { weekMenu, type PlanInput } from '@/engine/plan';
import { boundariesAround } from '@/engine/year';
import { useFoodTarget } from '@/app/food-target';
import { useNow, useSeason } from '@/app/hooks';
import { useHabits } from '@/store/habits';
import { MAX_INTENTION, useProfile, type PlanSectionId, type SavedPlan } from '@/store/profile';
import { useRoutine } from '../m11/useRoutine';

export const DEFAULT_PLAN: SavedPlan = { cuisine: 'indian', seed: 1, edits: {}, hidden: [], intention: '', savedAt: '' };

export type PlanPractices = {
  /** The dosha the practices are chosen for; null gives the ones that suit everyone. */
  dosha: Dosha | null;
  breath: BreathId[];
  /** The Module 16 sequence for the dosha, and how long it takes; null for general guidance. */
  sequence: { title: LText; minutes: number } | null;
  pace: SuryaPaceId;
  meditation: MeditationStyleId;
};

/**
 * Practices for a dosha: its first two breathing practices (leaving out skull-shining breath, which has its own
 * safety questions in the Breath Pacer), its posture sequence and the first meditation style that suits it well.
 */
export function practicesFor(d: Dosha | null): PlanPractices {
  if (!d) return { dosha: null, breath: ['even', 'slow'], sequence: null, pace: 'moderate', meditation: 'soham' };
  const seq = SEQUENCES[d];
  return {
    dosha: d,
    breath: BREATH_BY_DOSHA[d].filter((id) => id !== 'kapalabhati').slice(0, 2),
    sequence: { title: seq.title, minutes: Math.round(seq.steps.reduce((n, s) => n + s.seconds, 0) / 60) },
    pace: SURYA_PACE_ORDER.find((p) => SURYA_PACES[p].dosha === d) ?? 'moderate',
    meditation: STYLE_ORDER.find((id) => MEDITATION_STYLES[id].fit[d] === 'good') ?? 'soham',
  };
}

/** A saved plan read back with anything this version does not know dropped. */
export function readPlan(p: SavedPlan | undefined): SavedPlan {
  if (!p) return DEFAULT_PLAN;
  return {
    cuisine: p.cuisine === 'global' ? 'global' : 'indian',
    seed: Number.isInteger(p.seed) ? p.seed : 1,
    edits: p.edits ?? {},
    hidden: (p.hidden ?? []).filter((h): h is PlanSectionId => ['routine', 'meals', 'practices', 'season', 'habits'].includes(h)),
    intention: (p.intention ?? '').slice(0, MAX_INTENTION),
    savedAt: p.savedAt ?? '',
  };
}

export function usePlan() {
  const stored = useProfile((s) => s.plan);
  const diet = useProfile((s) => s.diet);
  const region = useProfile((s) => s.region);
  const food = useFoodTarget();
  const routine = useRoutine();
  const { today } = useNow();
  const s = useSeason(today);
  const list = useHabits((x) => x.list);
  const plan = useMemo(() => readPlan(stored), [stored]);

  const input: PlanInput = useMemo(
    () => ({ dishes: DISHES, cuisine: plan.cuisine, diet, target: food.target, season: food.season, seed: plan.seed, edits: plan.edits }),
    [plan.cuisine, plan.seed, plan.edits, diet, food.target, food.season],
  );
  const week = useMemo(() => weekMenu(input), [input]);
  const days = useMemo(() => weekOf(today), [today]);

  const season = useMemo(() => {
    const now = s.three ?? s.six;
    const info = s.three ? TEMPERATE_SEASONS[s.three.key] : SEASON_BY_ID[s.six.key];
    const b = boundariesAround(ymdFromISO(today), region);
    const next = b.list[b.current];
    const junction = now.junction
      ? ({ kind: 'now', day: now.junction.day, from: now.junction.from, to: now.junction.to } as const)
      : next
        ? ({ kind: 'next', from: next.from, to: next.to, start: addDays(next.date, -7), end: addDays(next.date, 6) } as const)
        : null;
    return { key: now.key, favour: info.favour, reduce: info.reduce, routine: info.routine, junction };
  }, [s, today, region]);

  const practices = useMemo(() => practicesFor(food.focus.focus), [food.focus.focus]);
  const habits = useMemo(() => list.filter((h) => !h.archived), [list]);

  const save = useCallback((patch: Partial<SavedPlan>) => {
    const current = readPlan(useProfile.getState().plan);
    useProfile.getState().update({ plan: { ...current, ...patch, savedAt: new Date().toISOString() } });
  }, []);

  return { plan, saved: !!stored, save, input, week, days, diet, food, routine, season, practices, habits };
}
