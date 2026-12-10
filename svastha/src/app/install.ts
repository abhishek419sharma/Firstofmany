/**
 * Installing Svastha as an app: the offline service worker and the browser's install prompt.
 *
 * The service worker (dist/sw.js, written by scripts/service-worker.mjs at build time) keeps every lesson on the
 * device after the first visit. It is registered only in a production build that is hosted as its own website: not
 * in development, and not in the claude.ai preview, whose frame cannot keep one.
 */
import { create } from 'zustand';
import { NATIVE, PREVIEW } from './target';

/** The event Chrome, Edge and Samsung Internet fire when the page could be installed. Not in the DOM typings. */
interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface InstallState {
  /** The saved prompt, while the browser offers one. */
  prompt: InstallPromptEvent | null;
  /** Running as an installed app, or installed during this visit. */
  installed: boolean;
}

const standalone = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true);

export const useInstall = create<InstallState>(() => ({ prompt: null, installed: standalone() }));

/** iPhone and iPad (also iPadOS, which reports itself as a Mac with a touch screen). Safari offers no prompt there. */
export const isIos = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/** Show the browser's own install dialog. Resolves true if the reader accepted. */
export async function install(): Promise<boolean> {
  const p = useInstall.getState().prompt;
  if (!p) return false;
  useInstall.setState({ prompt: null }); // a prompt can be shown once only
  await p.prompt();
  const { outcome } = await p.userChoice;
  if (outcome === 'accepted') useInstall.setState({ installed: true });
  return outcome === 'accepted';
}

/** Called once at start-up. */
export function setupInstall() {
  if (PREVIEW || NATIVE || typeof window === 'undefined') return;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // keep it for the button on the Me page rather than the browser's own bar
    useInstall.setState({ prompt: e as InstallPromptEvent });
  });
  window.addEventListener('appinstalled', () => useInstall.setState({ prompt: null, installed: true }));
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    const register = () => navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
  }
}
