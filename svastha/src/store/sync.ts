/** When another tab changes a slice, reload it here so the two never overwrite each other. */
import { useCards } from './cards';
import { useHabits } from './habits';
import { useProfile } from './profile';
import { useProgress } from './progress';
import { useSettings } from './settings';
import { KEYS } from './storage';

const byKey: Record<string, { persist: { rehydrate: () => Promise<void> | void } }> = {
  [KEYS.settings]: useSettings,
  [KEYS.profile]: useProfile,
  [KEYS.progress]: useProgress,
  [KEYS.cards]: useCards,
  [KEYS.habits]: useHabits,
};

export function startTabSync(): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key && byKey[e.key]) void byKey[e.key]!.persist.rehydrate();
  };
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}
