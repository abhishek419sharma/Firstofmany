/**
 * Sunrise, sunset and solar noon from the NOAA solar equations (the method of the NOAA Solar Calculator
 * spreadsheet), with the standard zenith of 90.833° for refraction and the sun's radius.
 * Times are minutes from 00:00 UTC on the given calendar date (may fall outside 0–1440).
 */
import { type YMD, zonedParts } from './dates';

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;
const ZENITH = 90.833;

export type SunTimesUTC = { sunrise: number | null; sunset: number | null; noon: number; polar?: 'day' | 'night' };

function solar(jd: number) {
  const T = (jd - 2451545) / 36525;
  const L0 = (((280.46646 + T * (36000.76983 + T * 0.0003032)) % 360) + 360) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const Mr = rad(M);
  const C = Math.sin(Mr) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * Mr) * (0.019993 - 0.000101 * T) + Math.sin(3 * Mr) * 0.000289;
  const omega = 125.04 - 1934.136 * T;
  const lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(rad(omega));
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(rad(omega));
  const decl = deg(Math.asin(Math.sin(rad(eps)) * Math.sin(rad(lambda))));
  const y = Math.tan(rad(eps / 2)) ** 2;
  const L0r = rad(L0);
  const eqTime =
    4 * deg(y * Math.sin(2 * L0r) - 2 * e * Math.sin(Mr) + 4 * e * y * Math.sin(Mr) * Math.cos(2 * L0r) - 0.5 * y * y * Math.sin(4 * L0r) - 1.25 * e * e * Math.sin(2 * Mr));
  return { decl, eqTime };
}

function hourAngle(lat: number, decl: number): number | 'day' | 'night' {
  const cosH = Math.cos(rad(ZENITH)) / (Math.cos(rad(lat)) * Math.cos(rad(decl))) - Math.tan(rad(lat)) * Math.tan(rad(decl));
  if (cosH > 1) return 'night';
  if (cosH < -1) return 'day';
  return deg(Math.acos(cosH));
}

/** lon is east-positive. */
export function sunTimesUTC(date: YMD, lat: number, lon: number): SunTimesUTC {
  const jd0 = Date.UTC(date.y, date.m - 1, date.d) / 86_400_000 + 2440587.5; // 00:00 UTC of the date
  const noonGuess = jd0 + 0.5 - lon / 360;
  const n0 = solar(noonGuess);
  const noon = 720 - 4 * lon - n0.eqTime;
  const n1 = solar(jd0 + noon / 1440);
  const solarNoon = 720 - 4 * lon - n1.eqTime;

  const event = (sign: 1 | -1): number | 'day' | 'night' => {
    // First estimate at noon, then refine once at the estimated time of the event.
    let H = hourAngle(lat, n1.decl);
    if (typeof H !== 'number') return H;
    let t = 720 - 4 * (lon + sign * H) - n1.eqTime;
    const s = solar(jd0 + t / 1440);
    H = hourAngle(lat, s.decl);
    if (typeof H !== 'number') return H;
    t = 720 - 4 * (lon + sign * H) - s.eqTime;
    return t;
  };
  const rise = event(1);
  const set = event(-1);
  if (typeof rise !== 'number' || typeof set !== 'number') {
    const polar = typeof rise === 'string' ? rise : (set as 'day' | 'night');
    return { sunrise: null, sunset: null, noon: solarNoon, polar };
  }
  return { sunrise: rise, sunset: set, noon: solarNoon };
}

export type LocalSun = {
  sunrise: number; // minutes from local midnight
  sunset: number;
  noon: number;
  source: 'calculated' | 'fixed' | 'default' | 'polar';
};

/** Converts minutes-from-UTC-midnight on `date` into minutes from local midnight in `tz`. */
function toLocal(date: YMD, utcMin: number, tz: string): number {
  return zonedParts(new Date(Date.UTC(date.y, date.m - 1, date.d) + Math.round(utcMin * 60_000)), tz).minutes;
}

export const DEFAULT_SUNRISE = 360; // 06:00, used when there is no location
export const DEFAULT_SUNSET = 1080; // 18:00

/** Local sunrise, sunset and solar noon for a place, or 6:00 and 18:00 when it cannot be worked out. */
export function localSun(date: YMD, place: { lat: number; lon: number; tz: string } | null): LocalSun {
  if (!place) return { sunrise: DEFAULT_SUNRISE, sunset: DEFAULT_SUNSET, noon: 720, source: 'default' };
  const t = sunTimesUTC(date, place.lat, place.lon);
  if (t.sunrise === null || t.sunset === null) return { sunrise: DEFAULT_SUNRISE, sunset: DEFAULT_SUNSET, noon: 720, source: 'polar' };
  return { sunrise: toLocal(date, t.sunrise, place.tz), sunset: toLocal(date, t.sunset, place.tz), noon: toLocal(date, t.noon, place.tz), source: 'calculated' };
}
