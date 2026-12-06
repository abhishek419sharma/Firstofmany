/**
 * The glossary and reference list live in their own chunk (content/library.ts). The app fetches it when the
 * browser is idle after start-up; a page that needs it before then waits for it, once.
 */
import { use } from 'react';

export type Library = typeof import('@/content/library');

let library: Library | null = null;
let pending: Promise<Library> | null = null;

export function loadLibrary(): Promise<Library> {
  if (library) return Promise.resolve(library);
  pending ??= import('@/content/library').then(
    (m) => (library = m),
    (e: unknown) => {
      pending = null; // a later attempt can try again, for example once the reader is back online
      throw e;
    },
  );
  return pending;
}

/** The library if it has loaded, else undefined. */
export const getLibrary = (): Library | undefined => library ?? undefined;

/**
 * The library. Until it has loaded, the component suspends: the page waits under its Suspense boundary, or the
 * navigation that opened it waits, which is what React Router does for a navigation in a transition.
 */
export function useLibrary(): Library {
  return library ?? use(loadLibrary());
}

/** Fetch the library when the browser has nothing better to do, so the first lesson opens without waiting. */
export function prefetchLibrary() {
  const go = () => void loadLibrary().catch(() => {});
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(go, { timeout: 4000 });
  else window.setTimeout(go, 1500);
}
