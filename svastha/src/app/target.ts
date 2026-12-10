/**
 * Where this build runs. `preview` is the claude.ai artifact: a sandboxed frame whose address bar is not the app's,
 * where printing and downloads are refused. That build routes in memory and hides the buttons the frame blocks.
 * Build it with `npm run build:preview`.
 */
export const PREVIEW = import.meta.env.VITE_TARGET === 'preview';

/**
 * The Android app (Capacitor): the same site packed into the APK, served from the device. Files are already on the
 * device, so there is no service worker or install section; saving a file opens Android's share sheet, and printing
 * goes through Android's print service (see `src/app/native.ts`). Build it with `npm run build:android`.
 */
export const NATIVE = import.meta.env.VITE_TARGET === 'android';
