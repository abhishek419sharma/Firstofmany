// Loads the JSON content files. Helplines fall back to a built-in copy if they can't load;
// the other files are needed for the app to run.
import { usableHelplines } from './helplines.js';

export const PHASE_COUNT = 6;
const PHASE_FILES = Array.from({ length: PHASE_COUNT }, (_, i) => `phases/phase-${i + 1}`);
// The tools' content (sos, asks, distortions, values, prompts, plans) arrived in Phase 3.
const TOOL_FILES = ['sos', 'asks', 'distortions', 'values', 'prompts', 'plans'];
export const CONTENT_FILES = ['ui', 'assessment', 'helplines', 'safety', 'frameworks', 'sources', 'emotions', ...TOOL_FILES, ...PHASE_FILES];

export function defaultContentUrl() {
  return new URL('../../content/en/', import.meta.url).href;
}

const isPhase = (n) => (d) => d && d.phase === n && Array.isArray(d.days) && d.days.length > 0;

const VALIDATORS = {
  ui: (d) => d && typeof d === 'object' && d.app && d.help,
  assessment: (d) =>
    d && Array.isArray(d.items) && d.items.length > 0 && Array.isArray(d.scale) && Array.isArray(d.pillarOrder) && d.wellbeing,
  helplines: (d) => d && Array.isArray(d.regions),
  safety: (d) => d && d.supportRules && d.messages,
  frameworks: (d) => d && Array.isArray(d.frameworks),
  sources: (d) => d && Array.isArray(d.sources),
  emotions: (d) => d && Array.isArray(d.families),
  sos: (d) => d && Array.isArray(d.breathe?.patterns) && Array.isArray(d.ground?.steps) && Array.isArray(d.unhook?.steps),
  asks: (d) => d && Array.isArray(d.ideas) && Array.isArray(d.areas),
  distortions: (d) => d && Array.isArray(d.traps),
  values: (d) => d && Array.isArray(d.values),
  prompts: (d) => d && Array.isArray(d.prompts),
  plans: (d) => d && d.kinds && typeof d.kinds === 'object' && Array.isArray(d.order),
  ...Object.fromEntries(PHASE_FILES.map((name, i) => [name, isPhase(i + 1)])),
};

async function fetchJson(url, fetchImpl) {
  const res = await fetchImpl(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

/**
 * Returns { content, missing }: missing lists files that failed to load (other than helplines).
 * content.phases is the six phases in order.
 */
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
  const byName = Object.fromEntries(results);
  const missing = results.filter(([name, data]) => data == null && name !== 'helplines').map(([name]) => name);
  const content = {
    ui: byName.ui,
    assessment: byName.assessment,
    helplines: usableHelplines(byName.helplines),
    safety: byName.safety,
    frameworks: byName.frameworks,
    sources: byName.sources,
    emotions: byName.emotions,
    ...Object.fromEntries(TOOL_FILES.map((name) => [name, byName[name]])),
    phases: PHASE_FILES.map((name) => byName[name]),
  };
  return { content, missing };
}
