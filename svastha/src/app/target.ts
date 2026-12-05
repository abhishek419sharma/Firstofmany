/**
 * Where this build runs. `preview` is the claude.ai artifact: a sandboxed frame whose address bar is not the app's,
 * where printing and downloads are refused. That build routes in memory and hides the buttons the frame blocks.
 * Build it with `npm run build:preview`.
 */
export const PREVIEW = import.meta.env.VITE_TARGET === 'preview';
