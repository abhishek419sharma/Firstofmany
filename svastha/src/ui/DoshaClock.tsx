/**
 * The dosha clock: the day as a ring of six periods, with a hand at the time now (docs/04-architecture.md § 7.6).
 * Used small on the Today screen and large as a Practice tool. Labels come from the interface strings.
 */
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { blockAt, clockBlocks, minutesLeft, type ClockBlock, type ClockMode } from '@/engine/clock';
import { parseHM, ymdFromISO } from '@/engine/dates';
import { localSun } from '@/engine/sun';
import { useNow } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { deg, ringSegment } from './geometry';

export type SunInfo = { sunrise: number; sunset: number; source: 'calculated' | 'fixed' | 'default' | 'polar' };

/** Today's sunrise and sunset for the learner: a fixed sunrise if they chose one, else worked out from their place. */
export function useSun(today: string): SunInfo {
  const location = useProfile((s) => s.location);
  const sunrise = useProfile((s) => s.sunrise);
  return useMemo(() => {
    const sun = localSun(ymdFromISO(today), location ? { lat: location.lat, lon: location.lon, tz: location.tz } : null);
    const fixed = sunrise.mode === 'fixed' ? parseHM(sunrise.fixed) : null;
    if (fixed !== null) {
      const sunset = sun.source === 'calculated' ? sun.sunset : (fixed + 720) % 1440;
      return { sunrise: fixed, sunset, source: 'fixed' };
    }
    return { sunrise: sun.sunrise, sunset: sun.sunset, source: sun.source };
  }, [today, location, sunrise.mode, sunrise.fixed]);
}

/** The six periods of today and the one we are in now. Refreshes every minute. */
export function useClock(mode: ClockMode) {
  const { today, minute } = useNow();
  const sun = useSun(today);
  const blocks = useMemo(() => clockBlocks(mode, sun.sunrise, sun.sunset), [mode, sun.sunrise, sun.sunset]);
  const current = blockAt(blocks, minute);
  return { today, minute, sun, blocks, current, left: minutesLeft(current, minute) };
}

/** Midnight at the bottom, noon at the top, time running clockwise. */
const angle = (min: number) => deg(90 + (min / 1440) * 360);
const span = (b: { start: number; end: number }) => ((b.end - b.start + 1440) % 1440) || 1440;
const pt = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;

export function ClockDial({ blocks, current, minute, sun, large = false }: { blocks: ClockBlock[]; current: ClockBlock; minute: number; sun: SunInfo; large?: boolean }) {
  const { t } = useTranslation();
  const c = 100;
  const r1 = 94, r0 = large ? 60 : 56, rDisc = r0 - 5;
  const dayLen = ((sun.sunset - sun.sunrise + 1440) % 1440) || 720;
  const [dx0, dy0] = pt(c, c, rDisc, angle(sun.sunrise));
  const [dx1, dy1] = pt(c, c, rDisc, angle(sun.sunrise + dayLen));
  const [hx, hy] = pt(c, c, r1 - 4, angle(minute));
  // On the large dial the hour numbers sit further in, so the sunrise mark never covers one.
  const [sx, sy] = pt(c, c, large ? rDisc - 5 : rDisc - 9, angle(sun.sunrise));
  return (
    <svg
      viewBox="0 0 200 200"
      className={`dosha-clock${large ? ' large' : ''}`}
      role="img"
      aria-label={t('today.clockDesc', { dosha: t(`dosha.${current.dosha}`) })}
    >
      <circle cx={c} cy={c} r={rDisc} className="clock-night" />
      <path d={`M${c} ${c}L${dx0.toFixed(2)} ${dy0.toFixed(2)}A${rDisc} ${rDisc} 0 ${dayLen > 720 ? 1 : 0} 1 ${dx1.toFixed(2)} ${dy1.toFixed(2)}Z`} className="clock-day" />
      {blocks.map((b) => (
        <path
          key={b.index}
          d={ringSegment(c, c, r0, r1, angle(b.start), angle(b.start + span(b)))}
          className={`clock-seg d-${b.dosha}${b.index === current.index ? ' now' : ''}`}
        />
      ))}
      {large &&
        blocks.map((b) => {
          const [lx, ly] = pt(c, c, (r0 + r1) / 2, angle(b.start + span(b) / 2));
          return (
            <text key={`l${b.index}`} x={lx} y={ly} className={`clock-label${b.index === current.index ? ' now' : ''}`} textAnchor="middle" dominantBaseline="central" aria-hidden="true">
              {t(`dosha.${b.dosha}`)}
            </text>
          );
        })}
      {large &&
        [0, 6, 12, 18].map((h) => {
          const [tx, ty] = pt(c, c, rDisc - 19, angle(h * 60));
          return (
            <text key={h} x={tx} y={ty} className="clock-hour" textAnchor="middle" dominantBaseline="central" aria-hidden="true">
              {h}
            </text>
          );
        })}
      <circle cx={sx} cy={sy} r={large ? 4.5 : 5} className="clock-sun" />
      <line x1={c} y1={c} x2={hx} y2={hy} className="clock-hand" />
      <circle cx={hx} cy={hy} r={large ? 4 : 5} className="clock-hand-tip" />
      <circle cx={c} cy={c} r={large ? 4 : 5} className="clock-hub" />
    </svg>
  );
}
