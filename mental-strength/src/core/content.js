// Loads the JSON content files. Helplines fall back to a built-in copy if they can't load;
// the other files are needed for the app to run.
import { usableHelplines } from './helplines.js';

export const CONTENT_FILES = ['ui', 'assessment', 'helplines', 'safety'];

export function defaultContentUrl() {
  return new URL('../../content/en/', import.meta.url).href;
}

const VALIDATORS = {
  ui: (d) => d && typeof d === 'object' && d.app && d.help,
  assessment: (d) =>
    d && Array.isArray(d.items) && d.items.length > 0 && Array.isArray(d.scale) && Array.isArray(d.pillarOrder) && d.wellbeing,
  helplines: (d) => d && Array.isArray(d.regions),
  safety: (d) => d && d.supportRules && d.messages,
};

async function fetchJson(url, fetchImpl) {
  const res = await fetchImpl(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

/** Returns { content, missing }: missing lists files that failed to load (other than helplines). */
export async function loadContent({ baseUrl, fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
  const base = baseUrl || defaultContentUrl();
  const results = await Promise.all(
    CONTENT_FILES.map(async (name) => {
      try {
        const data = await fetchJson(new URL(`${name}.json`, base).href, fetchImpl);
        return [name, VALIDATORS[name](data) ? data : null];
      } catch (e) {
        console.warn(`[mental-strength] Couldn't load ${name}.json:`, e?.message || e);
        return [name, null];
      }
    }),
  );
  const content = Object.fromEntries(results);
  const missing = results.filter(([name, data]) => data == null && name !== 'helplines').map(([name]) => name);
  content.helplines = usableHelplines(content.helplines);
  return { content, missing };
}
