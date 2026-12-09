/**
 * The glossary and reference list live in their own chunk (content/library.ts). The app fetches it when the
 * browser is idle after start-up; a page that needs it before then waits for it, once.
 */
import { use } from 'react';
import { needHindi } from '@/i18n/hindi';

export type Library = typeof import('@/content/library');

/** A promise that React's use() can read without suspending once it has settled: status and value are set on it. */
type Tracked<T> = Promise<T> & { status?: 'pending' | 'fulfilled' | 'rejected'; value?: T };

let library: Library | null = null;
let pending: Tracked<Library> | null = null;

export function loadLibrary(): Promise<Library> {
  if (!pending) {
    // In Hindi, the glossary's Hindi comes with it (needHindi never rejects).
    const p: Tracked<Library> = Promise.all([import('@/content/library'), needHindi('glossary')]).then(
      ([m]) => {
        library = m;
        p.status = 'fulfilled';
        p.value = m;
        return m;
      },
      (e: unknown) => {
        pending = null; // a later attempt can try again, for example once the reader is back online
        throw e;
      },
    );
    pending = p;
  }
  return pending;
}

/** The library if it has loaded, else undefined. */
export const getLibrary = (): Library | undefined => library ?? undefined;

/**
 * The library. Until it has loaded, the component suspends: the page waits under its Suspense boundary, or the
 * navigation that opened it waits, which is what React Router does for a navigation in a transition.
 *
 * use() is called every time, even once the library is here, and always with the same promise. If it were called
 * only while loading, a component that suspended on it and was replayed after the library arrived would call its
 * other hooks in a different order on the replay, which React reports as an error (#467) before recovering.
 */
export function useLibrary(): Library {
  return use(loadLibrary());
}

/** Fetch the library when the browser has nothing better to do, so the first lesson opens without waiting. */
export function prefetchLibrary() {
  const go = () => void loadLibrary().catch(() => {});
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(go, { timeout: 4000 });
  else window.setTimeout(go, 1500);
}
