/**
 * 1.4 Three Pillars Tripod: rate food, sleep and the wise use of energy for the last two weeks.
 * Each leg grows or shrinks; the seat rests on the two outer legs and tips toward the shorter one, and a short
 * middle leg leaves a gap under the seat. The shortest leg is where to start.
 */
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PILLARS, PILLARS_TEXT, TRIPOD, type Pillar } from '@/content/visuals/m01';
import { useL, useSanskrit } from '@/app/hooks';
import { Sanskrit } from '@/ui/Rich';
import { announce } from '@/app/notify';

type Ratings = Record<Pillar['id'], number>;
const FLOOR = 214;
const XS = [70, 170, 270];
const legLength = (r: number) => 46 + r * 14;

export default function PillarsTripod() {
  const { t } = useTranslation();
  const l = useL();
  const { sa } = useSanskrit();
  const [r, setR] = useState<Ratings>({ food: 3, sleep: 3, energy: 3 });
  const [touched, setTouched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const tops = PILLARS.map((p) => FLOOR - legLength(r[p.id]));
  // The seat rests on the outer legs; the middle leg supports it only if it reaches.
  const seatAt = (x: number) => tops[0]! + ((tops[2]! - tops[0]!) * (x - XS[0]!)) / (XS[2]! - XS[0]!);
  const midGap = tops[1]! - seatAt(XS[1]!);
  const angle = (Math.atan2(tops[2]! - tops[0]!, XS[2]! - XS[0]!) * 180) / Math.PI;

  const min = Math.min(...PILLARS.map((p) => r[p.id]));
  const max = Math.max(...PILLARS.map((p) => r[p.id]));
  const shortest = PILLARS.filter((p) => r[p.id] === min);
  const steady = min >= 4 && max - min <= 1;

  const summary = steady
    ? l(PILLARS_TEXT.steady)
    : shortest.length > 1
      ? l(PILLARS_TEXT.tie)
      : l(PILLARS_TEXT.start).replace('{{pillar}}', l(shortest[0]!.title).toLowerCase());

  useEffect(() => {
    if (!touched) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => announce(summary), 700);
    return () => clearTimeout(timer.current);
  }, [summary, touched]);

  return (
    <div className="tripod-ix">
      <svg viewBox="0 0 340 236" className="tripod-svg" role="img" aria-label={t('ix.pillars.alt', { food: r.food, sleep: r.sleep, energy: r.energy })}>
        <path d={`M20 ${FLOOR}H320`} stroke="var(--line-strong)" strokeWidth="1.5" />
        {PILLARS.map((p, i) => {
          const top = i === 1 ? Math.max(tops[1]!, seatAt(XS[1]!)) : tops[i]!;
          const short = r[p.id] === min && !steady;
          return (
            <g key={p.id}>
              <rect x={XS[i]! - 6} y={top} width="12" height={FLOOR - top} rx="2" fill={short ? 'var(--kumkum-tint)' : 'var(--sandal)'} stroke="var(--ink)" strokeWidth="1.5" className="tripod-leg" />
              <text x={XS[i]} y={FLOOR + 16} textAnchor="middle" style={{ font: '600 12.5px var(--f-body)', fill: 'var(--ink)' }}>{l(p.short)}</text>
            </g>
          );
        })}
        {midGap > 1 && (
          <path d={`M${XS[1]} ${seatAt(XS[1]!) + 8}V${tops[1]}`} stroke="var(--kumkum)" strokeWidth="1.5" strokeDasharray="3 3" />
        )}
        <g transform={`rotate(${angle.toFixed(2)} ${XS[0]} ${tops[0]})`} className="tripod-seat">
          <rect x={XS[0]! - 30} y={tops[0]! - 12} width={Math.hypot(XS[2]! - XS[0]!, tops[2]! - tops[0]!) + 60} height="12" rx="5" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x={XS[0]! + Math.hypot(XS[2]! - XS[0]!, tops[2]! - tops[0]!) / 2} y={tops[0]! - 20} textAnchor="middle" style={{ font: '600 13px var(--f-body)', fill: 'var(--ink)' }}>{l(TRIPOD.seat)}</text>
        </g>
      </svg>

      <div className="tripod-controls">
        {PILLARS.map((p) => (
          <div key={p.id} className="field">
            <label htmlFor={`pillar-${p.id}`}>
              {l(p.title)}{sa(p.sa, l(p.title)) && <> <span className="muted">(<Sanskrit x={p.sa} />)</span></>}
            </label>
            <small id={`pillar-${p.id}-q`}>{l(p.question)}</small>
            <input
              id={`pillar-${p.id}`}
              type="range" min={1} max={5} step={1}
              value={r[p.id]}
              aria-describedby={`pillar-${p.id}-q`}
              aria-valuetext={l(p.levels[r[p.id] - 1]!)}
              onChange={(e) => {
                setTouched(true);
                setR({ ...r, [p.id]: Number(e.target.value) });
              }}
            />
            <output htmlFor={`pillar-${p.id}`} className="range-value">{l(p.levels[r[p.id] - 1]!)}</output>
          </div>
        ))}
      </div>

      <div className="ix-result">
        <p><strong>{summary}</strong></p>
        {!steady && (
          <ul>
            {shortest.map((p) => <li key={p.id}>{l(p.low)}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
