// Pure helpers for the tools: breathing timing, Rejection Challenge numbers, plan cards and the
// Discomfort Ladder. No storage or UI here, so they can be tested on their own.

export const ASK_OUTCOMES = ['yes', 'no', 'partly', 'no-reply', 'pending'];
const clampInt = (v, min, max) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
};
export const score0to10 = (v) => (v === '' || v == null ? null : clampInt(v, 0, 10));
export const score0to100 = (v) => (v === '' || v == null ? null : clampInt(v, 0, 100));
export const cleanLine = (s, max = 300) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
export const cleanBlock = (s, max = 2000) => String(s ?? '').trim().slice(0, max);

// ---------- breathing ----------

/** Seconds in one cycle of a pattern, e.g. 9 for cyclic sighing (2.5 + 1 + 5.5). */
export function cycleSeconds(pattern) {
  return (pattern?.steps || []).reduce((sum, s) => sum + Number(s.seconds || 0), 0);
}

/** Whole cycles that fill about `seconds`: never fewer than 1. */
export function cyclesFor(pattern, seconds) {
  const c = cycleSeconds(pattern);
  return c > 0 ? Math.max(1, Math.round(seconds / c)) : 0;
}

/**
 * Where the exercise is after `elapsed` seconds: the step, its index, the cycle (from 1),
 * how far into the step, and whether it's finished.
 */
export function breathAt(pattern, cycles, elapsed) {
  const per = cycleSeconds(pattern);
  const total = per * cycles;
  if (!per || elapsed >= total) return { done: true, total, cycle: cycles, index: -1, step: null, into: 0, left: 0 };
  const t = Math.max(0, elapsed);
  const cycle = Math.floor(t / per) + 1;
  let into = t - (cycle - 1) * per;
  let index = 0;
  for (; index < pattern.steps.length; index += 1) {
    const s = Number(pattern.steps[index].seconds);
    if (into < s) break;
    into -= s;
  }
  index = Math.min(index, pattern.steps.length - 1);
  return { done: false, total, cycle, index, step: pattern.steps[index], into, left: total - t };
}

// ---------- Rejection Challenge ----------

const mean = (xs) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);

/** Totals for the Rejection Challenge, including fear before against how it felt after. */
export function askStats(asks = []) {
  const count = (o) => asks.filter((a) => a.outcome === o).length;
  const rated = asks.filter((a) => Number.isFinite(a.fearBefore) && Number.isFinite(a.feltAfter));
  return {
    total: asks.length,
    yes: count('yes'),
    no: count('no'),
    partly: count('partly'),
    noReply: count('no-reply'),
    pending: count('pending'),
    // Only asks with both numbers, so the two averages compare like with like.
    rated: rated.length,
    fearBefore: mean(rated.map((a) => a.fearBefore)),
    feltAfter: mean(rated.map((a) => a.feltAfter)),
  };
}

// ---------- plan cards ----------

/** Cleans one field's value for saving, by its type. Unknown types are dropped. */
export function cleanField(field, value, { patternIds = [], valueIds = [] } = {}) {
  const max = field.max || (field.type === 'textarea' ? 2000 : 300);
  switch (field.type) {
    case 'text':
      return cleanLine(value, max);
    case 'textarea':
      return cleanBlock(value, max);
    case 'list':
      return (Array.isArray(value) ? value : [])
        .map((v) => cleanLine(v))
        .filter(Boolean)
        .slice(0, field.max || 10);
    case 'pairs':
      return (Array.isArray(value) ? value : [])
        .map((p) => ({ a: cleanLine(p?.a), b: cleanLine(p?.b) }))
        .filter((p) => p.a || p.b)
        .slice(0, field.max || 10);
    case 'pattern':
      return patternIds.includes(value) ? value : '';
    case 'values': {
      const seen = new Set();
      return (Array.isArray(value) ? value : [])
        .filter((v) => valueIds.includes(v?.id) && !seen.has(v.id) && seen.add(v.id))
        .slice(0, field.max || 3)
        .map((v) => {
          const out = { id: v.id, why: cleanLine(v.why) };
          const lived = clampInt(v.lived, 1, 10);
          if (lived) out.lived = lived;
          return out;
        });
    }
    case 'tracker':
      // Dates (YYYY-MM-DD) ticked as kept.
      return [...new Set((Array.isArray(value) ? value : []).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort();
    default:
      return undefined;
  }
}

/** A plan's data cleaned against its kind's fields. */
export function cleanPlanData(kind, raw = {}, opts = {}) {
  const out = {};
  for (const f of kind?.fields || []) {
    const v = cleanField(f, raw[f.id], opts);
    if (v !== undefined) out[f.id] = v;
  }
  return out;
}

/** Has the person written or chosen anything? Ticked days alone don't count. */
export function planHasContent(kind, data = {}) {
  return (kind?.fields || []).some((f) => {
    const v = data[f.id];
    if (f.type === 'tracker') return false;
    if (Array.isArray(v)) return v.length > 0;
    return typeof v === 'string' && v.trim() !== '';
  });
}

/** Every piece of free text in a plan, for the on-device check. */
export function planTexts(kind, data = {}) {
  const out = [];
  for (const f of kind?.fields || []) {
    const v = data[f.id];
    if (typeof v === 'string' && f.type !== 'pattern') out.push(v);
    else if (f.type === 'list') out.push(...(v || []));
    else if (f.type === 'pairs') for (const p of v || []) out.push(`${p.a} ${p.b}`);
    else if (f.type === 'values') for (const x of v || []) out.push(x.why);
  }
  return out.filter(Boolean);
}

/** The card's title: its title field, or the kind's name. */
export function planTitle(kind, plan) {
  const v = kind?.titleField ? plan?.data?.[kind.titleField] : '';
  return (typeof v === 'string' && v.trim()) || kind?.name || '';
}

// ---------- Discomfort Ladder ----------

/** Rungs from the least to the most uncomfortable, in the order they were added when equal. */
export function sortedRungs(ladder) {
  return [...(ladder?.data?.rungs || [])].sort((a, b) => a.expected - b.expected || String(a.addedAt).localeCompare(String(b.addedAt)));
}

/** The lowest rung not yet climbed, or null. */
export function nextRung(ladder) {
  return sortedRungs(ladder).find((r) => !(r.climbs || []).length) || null;
}
