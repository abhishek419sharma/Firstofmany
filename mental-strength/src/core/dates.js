// Calendar dates are local 'YYYY-MM-DD' strings, so a "day" follows the user's own clock.

let offsetMs = 0;

/** The current time. A test switch can move it forward (used from Phase 2). */
export function now() {
  return new Date(Date.now() + offsetMs);
}

export function setClockOffset(ms) {
  offsetMs = Number(ms) || 0;
}

export function nowIso() {
  return now().toISOString();
}

export function localDate(d = now()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseLocalDate(s) {
  const [y, m, d] = String(s).split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(s, n) {
  const d = parseLocalDate(s);
  d.setDate(d.getDate() + n);
  return localDate(d);
}

/** Whole calendar days from a to b (b later gives a positive number). */
export function daysBetween(a, b) {
  const [ay, am, ad] = String(a).split('-').map(Number);
  const [by, bm, bd] = String(b).split('-').map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
}

export function isDateString(s) {
  return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
}

export function isTimeString(s) {
  return typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
}

/** Formats a date string or an ISO timestamp in the user's locale. */
function formatWith(value, locale, options) {
  const d = isDateString(value) ? parseLocalDate(value) : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(locale, options).format(d);
  } catch {
    return localDate(d);
  }
}

/** "10 December 2026" in the user's locale. Accepts a date string or an ISO timestamp. */
export function formatDate(value, locale) {
  return formatWith(value, locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

/** "10 Dec" in the user's locale, for chart labels and lists grouped by month. */
export function formatShortDate(value, locale) {
  return formatWith(value, locale, { day: 'numeric', month: 'short' });
}

/** "December 2026" in the user's locale, for month headings. */
export function formatMonth(value, locale) {
  return formatWith(value, locale, { month: 'long', year: 'numeric' });
}

/** "8:00 am" or "08:00", following the user's locale. */
export function formatTime(hhmm, locale) {
  if (!isTimeString(hhmm)) return '';
  const [h, m] = hhmm.split(':').map(Number);
  try {
    return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(2000, 0, 1, h, m));
  } catch {
    return hhmm;
  }
}

export function currentTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}
