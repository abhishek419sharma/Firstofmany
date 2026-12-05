/** The flashcard pool (cards from completed lessons) and today's review queue. */
import { useEffect, useMemo, useState } from 'react';
import type { ModuleContent } from '@/content/schema';
import { BUILT_MODULES, getLoadedModule, loadAllBuilt } from '@/content/course';
import { cardPool, type Flashcard } from '@/content/flashcards';
import { buildQueue } from '@/engine/srs';
import { useCards } from '@/store/cards';
import { useProgress } from '@/store/progress';

function loadedModules(): ModuleContent[] | null {
  const mods = BUILT_MODULES.map(getLoadedModule);
  return mods.every(Boolean) ? (mods as ModuleContent[]) : null;
}

export function useCardPool(): { ready: boolean; pool: Flashcard[] } {
  const lessons = useProgress((s) => s.lessons);
  const anyDone = useMemo(() => Object.values(lessons).some((p) => p.status === 'completed'), [lessons]);
  const [mods, setMods] = useState<ModuleContent[] | null>(loadedModules);
  useEffect(() => {
    if (!anyDone || mods) return;
    let live = true;
    loadAllBuilt().then((m) => live && setMods(m), () => live && setMods([]));
    return () => {
      live = false;
    };
  }, [anyDone, mods]);
  const pool = useMemo(() => (mods ? cardPool(mods, (id) => lessons[id]?.status === 'completed') : []), [mods, lessons]);
  return { ready: !anyDone || mods !== null, pool };
}

/** Cards due today and new cards still allowed today. */
export function useCardQueue(today: string) {
  const { ready, pool } = useCardPool();
  const states = useCards((s) => s.states);
  const newSeen = useCards((s) => s.newSeen);
  const seenToday = newSeen.day === today ? newSeen.count : 0;
  const queue = useMemo(() => buildQueue(pool.map((c) => c.id), states, today, seenToday), [pool, states, today, seenToday]);
  return { ready, pool, ...queue };
}
