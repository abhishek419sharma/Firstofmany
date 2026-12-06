/**
 * Storage that never throws. localStorage is used when it works; otherwise (private browsing, a full disk,
 * blocked storage) the app keeps working in memory and a quiet banner suggests an export.
 */
import { createJSONStorage, type StateStorage } from 'zustand/middleware';

const memory = new Map<string, string>();
let failed = false;
const listeners = new Set<() => void>();

function markFailed() {
  if (failed) return;
  failed = true;
  listeners.forEach((fn) => fn());
}

const safe: StateStorage = {
  getItem(key) {
    try {
      const v = window.localStorage.getItem(key);
      return v ?? memory.get(key) ?? null;
    } catch {
      markFailed();
      return memory.get(key) ?? null;
    }
  },
  setItem(key, value) {
    memory.set(key, value);
    try {
      window.localStorage.setItem(key, value);
    } catch {
      markFailed();
    }
  },
  removeItem(key) {
    memory.delete(key);
    try {
      window.localStorage.removeItem(key);
    } catch {
      markFailed();
    }
  },
};

export const jsonStorage = createJSONStorage(() => safe);
export const rawStorage = safe;

export const storageHealth = {
  get failed() {
    return failed;
  },
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

/**
 * New data for a store, replacing the old wholesale. Zustand's `set` merges, so an optional field the new data
 * lacks (a name, a location) would otherwise survive an erase or an import. Actions are kept.
 */
export function wholesale<T extends object>(current: object, next: T): T {
  const out = { ...next } as Record<string, unknown>;
  for (const [k, v] of Object.entries(current)) if (typeof v !== 'function' && !(k in out)) out[k] = undefined;
  return out as T;
}

export const KEYS = {
  settings: 'svastha:settings',
  profile: 'svastha:profile',
  progress: 'svastha:progress',
  cards: 'svastha:cards',
  habits: 'svastha:habits',
  /** Unfinished assessment answers (store/draft.ts). Not part of a backup. */
  draft: 'svastha:draft',
} as const;
