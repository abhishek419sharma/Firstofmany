/** Calendar and clock helpers. Days are plain "YYYY-MM-DD" strings, minutes count from local midnight. */

export type YMD = { y: number; m: number; d: number };

const DAY_MS = 86_400_000;

export const pad2 = (n: number) => String(n).padStart(2, '0');
export const isoFromYMD = ({ y, m, d }: YMD) => `${y}-${pad2(m)}-${pad2(d)}`;
export function ymdFromISO(iso: string): YMD {
  const [y, m, d] = iso.split('-').map(Number);
  return { y: y!, m: m!, d: d! };
}

/** Days since 1970-01-01 for a calendar date (no time zone involved). */
export const dayNumber = ({ y, m, d }: YMD) => Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
export function ymdFromDayNumber(n: number): YMD {
  const dt = new Date(n * DAY_MS);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}
export const addDays = (iso: string, n: number) => isoFromYMD(ymdFromDayNumber(dayNumber(ymdFromISO(iso)) + n));
export const daysBetween = (a: string, b: string) => dayNumber(ymdFromISO(b)) - dayNumber(ymdFromISO(a));
/** The seven days, Monday first, of the week that holds `iso`. */
export function weekOf(iso: string): string[] {
  const back = (new Date(`${iso}T12:00:00Z`).getUTCDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => addDays(iso, i - back));
}

/** The device's own time zone, or UTC when it cannot be read. */
export function deviceTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function partsFormatter(tz: string): Intl.DateTimeFormat {
  let f = fmtCache.get(tz);
  if (!f) {
    try {
      f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    } catch {
      f = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    }
    fmtCache.set(tz, f);
  }
  return f;
}

/** The calendar date and minute of the day for an instant, as seen in a time zone. */
export function zonedParts(date: Date, tz: string): YMD & { minutes: number } {
  const parts = partsFormatter(tz).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return { y: get('year'), m: get('month'), d: get('day'), minutes: (get('hour') % 24) * 60 + get('minute') };
}

export const todayISO = (tz: string = deviceTimeZone(), now: Date = new Date()) => isoFromYMD(zonedParts(now, tz));

/** "06:30" → 390. Returns null for anything that is not a valid 24-hour time. */
export function parseHM(hm: string | undefined): number | null {
  const m = hm?.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]), min = Number(m[2]);
  return h < 24 && min < 60 ? h * 60 + min : null;
}

export const norm1440 = (min: number) => ((Math.round(min) % 1440) + 1440) % 1440;
/** 390 → "06:30" (always 24-hour; for storage and inputs). */
export const toHM = (min: number) => {
  const n = norm1440(min);
  return `${pad2(Math.floor(n / 60))}:${pad2(n % 60)}`;
};

/** A minute of the day shown in the learner's own clock style, e.g. "6:30 am" or "06:30". */
export function formatClock(min: number, locale = 'en-IN'): string {
  const n = norm1440(min);
  const d = new Date(Date.UTC(2000, 0, 1, Math.floor(n / 60), n % 60));
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(d);
}

export function formatDate(iso: string, locale = 'en-IN', opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }): string {
  const { y, m, d } = ymdFromISO(iso);
  return new Intl.DateTimeFormat(locale, { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Rounds to the nearest step of minutes (15 by default). */
export const roundTo = (min: number, step = 15) => Math.round(min / step) * step;
