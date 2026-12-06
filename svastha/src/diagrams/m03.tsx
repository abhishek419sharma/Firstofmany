/**
 * Module 3 diagrams: each dosha's seats on a neutral figure, the fifteen sub-doshas as three rings of five, and
 * the flow from everyday causes to qualities to the dosha they raise. Every label comes from content (visuals/m03.ts).
 */
import { useTranslation } from 'react-i18next';
import { useL } from '@/app/hooks';
import type { Dosha } from '@/content/schema';
import { CAUSE_FLOW, DOSHA_SEATS, SEATS, SEATS_DIAGRAM, SUBDOSHA_RINGS, SUBDOSHAS, type SeatId } from '@/content/visuals/m03';
import { BodyFigure, SEAT_POINTS, SEAT_SIDE_LEFT } from '@/art/body';
import { DoshaMark } from '@/art/symbols';
import { deg, ringSegment } from '@/ui/geometry';
import { Icon } from '@/ui/Icon';
import type { DiagramProps } from './registry';
import { INK, label, note, wrap } from './kit';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

// ── 3.1–3.3 The seats of a dosha ──────────────────────────────────────
const OX = 80, OY = 2, LX = 96, RX = 264, LH = 14;

function SeatDiagram({ dosha, alt }: { dosha: Dosha; alt: string }) {
  const { t } = useTranslation();
  const l = useL();
  const info = DOSHA_SEATS[dosha];
  const at = (s: SeatId) => ({ x: OX + SEAT_POINTS[s].x, y: OY + SEAT_POINTS[s].y });

  // Labels run down each side of the figure; each is pushed down so that none overlap.
  const layout = (left: boolean) => {
    let last = -Infinity;
    return info.seats
      .filter((s) => SEAT_SIDE_LEFT.has(s) === left)
      .sort((a, b) => SEAT_POINTS[a].y - SEAT_POINTS[b].y)
      .map((s) => {
        const lines = wrap(l(SEATS[s]), 14);
        const main = s === info.main;
        const y = Math.max(at(s).y + 4, last + 18);
        last = y + (lines.length - 1 + (main ? 1 : 0)) * LH;
        return { s, lines, main, y, left };
      });
  };
  const labels = [...layout(true), ...layout(false)];

  return (
    <svg viewBox="0 0 360 420" role="img" aria-label={alt} style={{ maxWidth: 440, margin: '0 auto' }}>
      <g transform={`translate(${OX} ${OY})`}><BodyFigure /></g>
      <DoshaMark dosha={dosha} cx={336} cy={24} r={17} />
      <text x="312" y="29" textAnchor="end" style={{ ...label, fontSize: 14 }}>{t(`dosha.${dosha}`)}</text>
      {labels.map(({ s, y, left }) => {
        const p = at(s);
        return (
          <path
            key={`line-${s}`}
            d={left ? `M${p.x - 7} ${p.y}L${LX + 4} ${y - 4}` : `M${p.x + 7} ${p.y}L${RX - 4} ${y - 4}`}
            stroke="var(--ink-muted)" strokeWidth="1"
          />
        );
      })}
      {info.seats.map((s) => {
        const p = at(s);
        return (
          <g key={s}>
            {s === info.main && <circle cx={p.x} cy={p.y} r="11" fill="none" stroke={`var(--${dosha})`} strokeWidth="2.2" />}
            <circle cx={p.x} cy={p.y} r="5" fill={`var(--${dosha})`} stroke="var(--surface)" strokeWidth="1.5" />
          </g>
        );
      })}
      {labels.map(({ s, lines, main, y, left }) => (
        <text key={s} x={left ? LX : RX} y={y} textAnchor={left ? 'end' : 'start'} style={{ ...label, fontSize: 12.5 }}>
          {lines.map((ln, j) => <tspan key={j} x={left ? LX : RX} dy={j === 0 ? 0 : LH}>{ln}</tspan>)}
          {main && <tspan x={left ? LX : RX} dy={LH} style={{ ...note, fontWeight: 400, fill: `var(--${dosha}-text)` }}>{l(SEATS_DIAGRAM.main)}</tspan>}
        </text>
      ))}
      {info.also && <text x="180" y="414" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(info.also)}</text>}
    </svg>
  );
}

export const VataSeats = ({ alt }: DiagramProps) => <SeatDiagram dosha="vata" alt={alt} />;
export const PittaSeats = ({ alt }: DiagramProps) => <SeatDiagram dosha="pitta" alt={alt} />;
export const KaphaSeats = ({ alt }: DiagramProps) => <SeatDiagram dosha="kapha" alt={alt} />;

// ── 3.4 The fifteen sub-doshas as three rings ─────────────────────────
const RINGS: { dosha: Dosha; r0: number; r1: number; size: number }[] = [
  { dosha: 'vata', r0: 128, r1: 168, size: 12 },
  { dosha: 'pitta', r0: 86, r1: 126, size: 12 },
  { dosha: 'kapha', r0: 44, r1: 84, size: 11 },
];

/**
 * An arc to set a label on, across one segment. In the lower half it runs right to left the other way round, so
 * the text stays upright; there the top of the letters faces the centre.
 */
function labelArc(cx: number, cy: number, r: number, mid: number, half: number) {
  const lower = Math.sin(deg(mid)) > 0.01;
  const [a, b] = lower ? [mid + half, mid - half] : [mid - half, mid + half];
  const p = (t: number) => `${(cx + r * Math.cos(deg(t))).toFixed(2)} ${(cy + r * Math.sin(deg(t))).toFixed(2)}`;
  return { d: `M${p(a)}A${r} ${r} 0 0 ${lower ? 0 : 1} ${p(b)}`, lower };
}

export function SubdoshaRings({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const cx = 170, cy = 170;
  const centre = wrap(l(SUBDOSHA_RINGS.centre), 13);
  // A seat's short name: "Navel", not "Navel (small intestine)", to fit the inner ring.
  const seat = (id: SeatId) => l(SEATS[id]).replace(/\s*\(.*\)$/, '');
  return (
    <div className="rings">
      <svg viewBox="0 0 340 340" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
        {RINGS.map(({ dosha, r0, r1 }) =>
          SUBDOSHAS.filter((s) => s.dosha === dosha).map((s, i) => {
            const mid = -90 + i * 72;
            return <path key={s.id} d={ringSegment(cx, cy, r0, r1, deg(mid - 36), deg(mid + 36))} fill={`var(--${dosha}-tint)`} stroke={INK} strokeWidth="1.3" />;
          }),
        )}
        {RINGS.map(({ dosha, r0, r1, size }) =>
          SUBDOSHAS.filter((s) => s.dosha === dosha).map((s, i) => {
            const mid = -90 + i * 72, rm = (r0 + r1) / 2;
            // The name sits on the outer side of the band in the upper half and on the inner side in the lower half,
            // so that it always reads above the seat.
            const top = labelArc(cx, cy, rm, mid, 34);
            const name = labelArc(cx, cy, top.lower ? rm - 1 : rm + 1, mid, 34);
            const under = labelArc(cx, cy, top.lower ? rm + 11 : rm - 11, mid, 34);
            return (
              <g key={`t-${s.id}`}>
                <path id={`sdr-n-${s.id}`} d={name.d} fill="none" />
                <path id={`sdr-s-${s.id}`} d={under.d} fill="none" />
                <text style={{ ...label, fontSize: size }}><textPath href={`#sdr-n-${s.id}`} startOffset="50%" textAnchor="middle">{l(s.name)}</textPath></text>
                <text style={{ ...note, fontSize: size - 2 }}><textPath href={`#sdr-s-${s.id}`} startOffset="50%" textAnchor="middle">{seat(s.seat)}</textPath></text>
              </g>
            );
          }),
        )}
        <circle cx={cx} cy={cy} r="42" fill="var(--paper)" stroke={INK} strokeWidth="1.3" />
        <text x={cx} y={cy + 4 - ((centre.length - 1) * 13) / 2} textAnchor="middle" style={{ ...label, fontSize: 11 }}>
          {centre.map((ln, j) => <tspan key={j} x={cx} dy={j === 0 ? 0 : 13}>{ln}</tspan>)}
        </text>
      </svg>
      <ul className="rings-legend">
        {RINGS.map(({ dosha }) => (
          <li key={dosha}>
            <span className="swatch" style={{ background: `var(--${dosha}-tint)`, borderColor: `var(--${dosha})` }} aria-hidden="true" />
            {t(`dosha.${dosha}`)} <span className="muted">· {l(SUBDOSHA_RINGS.rings[dosha])}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── 3.5 Cause → quality → dosha ───────────────────────────────────────
export function CauseQualityDosha({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  return (
    <ol className="flow" aria-label={alt}>
      {DOSHAS.map((d) => (
        <li key={d} className={`flow-row d-${d}`}>
          <div className="flow-cell flow-cause">
            <span className="label">{l(CAUSE_FLOW.causes)}</span>
            <span>{l(CAUSE_FLOW.rows[d].causes)}</span>
          </div>
          <Icon name="right" className="flow-arrow flow-arrow-1" />
          <div className="flow-cell flow-qual">
            <span className="label">{l(CAUSE_FLOW.qualities)}</span>
            <span>{l(CAUSE_FLOW.rows[d].qualities)}</span>
          </div>
          <Icon name="right" className="flow-arrow flow-arrow-2" />
          <div className="flow-cell flow-dosha">
            <span className="label">{l(CAUSE_FLOW.dosha)}</span>
            <span className="flow-dosha-name"><Icon name={d} /> {t(`dosha.${d}`)}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
