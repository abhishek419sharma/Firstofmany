/**
 * 7.1 Six-stage scrubber: follow one dosha through Sushruta's six stages (Sutrasthana ch. 21) with a slider. The
 * figure shows the dosha building up in its seat, spreading, then settling in a weak spot; the ladder beside it
 * shows where the self-care window ends; the panel gives Sushruta's signs for the first three stages and a made-up
 * example. Motion stops when less motion is asked for, or with the pause button.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { SCRUBBER_TEXT, STAGE_STORIES, STAGES, type StageZone } from '@/content/visuals/m07';
import { BodyFigure, SEAT_POINTS } from '@/art/body';
import { useL, useSanskrit, useLoopTime, useReducedMotion } from '@/app/hooks';
import { Segmented } from '@/ui/kit';

type P = { x: number; y: number };

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const PERIOD = 3;
/** The figure, scaled into the left of the 360 × 400 picture. */
const S = 0.86, OX = 8, OY = 18;
/** Each dosha's seat, the weak spot in its story, and a bend for the path between them (figure coordinates). */
const SEAT: Record<Dosha, P> = { vata: SEAT_POINTS.colon, pitta: SEAT_POINTS.navel, kapha: SEAT_POINTS.chest };
const WEAK: Record<Dosha, P> = { vata: SEAT_POINTS.joints, pitta: SEAT_POINTS.skin, kapha: SEAT_POINTS.nose };
const BEND: Record<Dosha, P> = { vata: { x: 134, y: 256 }, pitta: { x: 72, y: 146 }, kapha: { x: 132, y: 84 } };
/** The ladder of stages on the right, in two zones of three. */
const BAND: Record<StageZone, number> = { self: 6, care: 186 };
const RUNG = { x: 196, w: 156, h: 42 };
const rungY = (i: number) => BAND[i < 3 ? 'self' : 'care'] + 30 + (i % 3) * 48;

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');
const along = (a: P, c: P, b: P, u: number): P => ({
  x: (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * c.x + u * u * b.x,
  y: (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * c.y + u * u * b.y,
});
const hexagon = (p: P, r: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    return `${(p.x + r * Math.cos(a)).toFixed(1)},${(p.y + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

/** What the dosha is doing on the figure at stage n (1 to 6), at time t. */
function Marks({ dosha, n, t }: { dosha: Dosha; n: number; t: number }) {
  const c = `var(--${dosha})`;
  const tint = `var(--${dosha}-tint)`;
  const seat = SEAT[dosha], weak = WEAK[dosha], bend = BEND[dosha];
  const path = `M${seat.x} ${seat.y}Q${bend.x} ${bend.y} ${weak.x} ${weak.y}`;
  const settled = n >= 4;
  const phase = (t % 1.5) / 1.5;
  return (
    <g>
      {/* The path the dosha travels, once it overflows */}
      {n >= 3 && <path d={path} fill="none" stroke={c} strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" opacity={n === 3 ? 0.55 : 0.3} />}
      {/* The seat */}
      {n === 2 && <circle cx={seat.x} cy={seat.y} r={13 + 12 * phase} fill="none" stroke={c} strokeWidth="2" opacity={(0.9 * (1 - phase)).toFixed(2)} />}
      <circle cx={seat.x} cy={seat.y} r={n === 1 ? 11 : 15} fill={tint} opacity={settled ? 0.5 : 1} />
      <circle cx={seat.x} cy={seat.y} r={n === 1 ? 6 : n === 2 ? 11 : n === 3 ? 9 : 6} fill={c} opacity={settled ? 0.45 : 0.9} />
      {/* Travelling */}
      {n === 3 &&
        Array.from({ length: 5 }, (_, k) => {
          const u = (t / PERIOD + k / 5) % 1;
          const p = along(seat, bend, weak, u);
          const o = u > 0.85 ? (1 - u) / 0.15 : u < 0.08 ? u / 0.08 : 1;
          return <circle key={k} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="4.4" fill={c} opacity={o.toFixed(2)} />;
        })}
      {/* The weak spot */}
      {!settled && <circle cx={weak.x} cy={weak.y} r="11" fill="var(--surface)" fillOpacity=".6" stroke="var(--ink-muted)" strokeWidth="1.4" strokeDasharray="2.5 3" />}
      {n === 4 && (
        <g>
          <circle cx={weak.x} cy={weak.y} r="16" fill={tint} stroke={c} strokeWidth="2.2" strokeDasharray="4 3" />
          {[[0, 0], [-6, -5], [6, -4], [-5, 6], [5, 6]].map(([dx, dy], k) => <circle key={k} cx={weak.x + dx!} cy={weak.y + dy!} r="3.4" fill={c} />)}
        </g>
      )}
      {n === 5 && (
        <g>
          {Array.from({ length: 8 }, (_, k) => {
            const a = (Math.PI / 4) * k;
            return <path key={k} d={`M${(weak.x + 12 * Math.cos(a)).toFixed(1)} ${(weak.y + 12 * Math.sin(a)).toFixed(1)}L${(weak.x + 21 * Math.cos(a)).toFixed(1)} ${(weak.y + 21 * Math.sin(a)).toFixed(1)}`} stroke={c} strokeWidth="2.6" strokeLinecap="round" />;
          })}
          <circle cx={weak.x} cy={weak.y} r="10" fill={c} stroke="var(--ink)" strokeWidth="1.2" />
        </g>
      )}
      {n === 6 && (
        <g>
          <polygon points={hexagon(weak, 17)} fill={tint} stroke={c} strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points={hexagon(weak, 8)} fill={c} />
        </g>
      )}
    </g>
  );
}

export default function SixStageScrubber() {
  const { t } = useTranslation();
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const reduced = useReducedMotion();
  const [dosha, setDosha] = useState<Dosha>('vata');
  const [n, setN] = useState(1);
  const [paused, setPaused] = useState(false);
  const animated = n === 2 || n === 3;
  const [time] = useLoopTime(PERIOD, animated && !reduced && !paused);
  const tt = reduced ? 0.55 : time;
  const stage = STAGES[n - 1]!;
  const story = STAGE_STORIES[dosha];
  const c = `var(--${dosha})`;
  const stageOf = (k: number) => fill(l(SCRUBBER_TEXT.stageOf), { n: String(k), name: l(STAGES[k - 1]!.name) });

  return (
    <div className="scrub-ix">
      <Segmented label={l(SCRUBBER_TEXT.dosha)} value={dosha} options={DOSHAS.map((d) => ({ value: d, label: t(`dosha.${d}`) }))} onChange={setDosha} />
      <svg
        className={`scrub-svg d-${dosha}`}
        viewBox="0 0 360 400"
        role="img"
        aria-label={fill(l(SCRUBBER_TEXT.pictureAlt), { dosha: t(`dosha.${dosha}`), n: String(n), name: l(stage.name), example: l(story.steps[n - 1]) })}
      >
        <g transform={`translate(${OX} ${OY}) scale(${S})`}>
          <BodyFigure />
          <Marks dosha={dosha} n={n} t={tt} />
        </g>
        {/* Legend */}
        <circle cx="22" cy="386" r="6" fill={c} />
        <text x="33" y="390.5" className="scrub-key">{l(SCRUBBER_TEXT.seat)}</text>
        <circle cx="96" cy="386" r="7" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeDasharray="2.5 3" />
        <text x="108" y="390.5" className="scrub-key">{l(SCRUBBER_TEXT.weak)}</text>
        {/* Ladder */}
        {(['self', 'care'] as StageZone[]).map((z) => (
          <g key={z}>
            <rect x="188" y={BAND[z]} width="170" height="172" rx="12" fill={`var(--${z === 'self' ? 'neem' : 'kumkum'}-tint)`} />
            <text x="198" y={BAND[z] + 19} className={`scrub-band scrub-band-${z}`}>{l(SCRUBBER_TEXT.zone[z])}</text>
          </g>
        ))}
        <path d={`M216 ${rungY(0) + 21}V${rungY(5) + 21}`} stroke="var(--line-strong)" strokeWidth="2" />
        {STAGES.map((s, i) => {
          const k = i + 1;
          const y = rungY(i);
          const now = k === n;
          const past = k < n;
          return (
            <g key={s.id}>
              <rect x={RUNG.x} y={y} width={RUNG.w} height={RUNG.h} rx="9" fill={now ? `var(--${dosha}-tint)` : 'var(--surface)'} stroke={now ? c : 'var(--line)'} strokeWidth={now ? 2.4 : 1} />
              <circle cx="216" cy={y + 21} r="12" fill={past ? `var(--${dosha}-tint)` : 'var(--surface)'} stroke={now || past ? c : 'var(--line-strong)'} strokeWidth={now ? 2.6 : 1.4} />
              <text x="216" y={y + 25.5} textAnchor="middle" className={`scrub-num${now || past ? ' on' : ''}`}>{k}</text>
              <text x="236" y={y + 25.5} className={`scrub-name${now ? ' now' : ''}`}>{l(s.name)}</text>
            </g>
          );
        })}
      </svg>
      {animated && !reduced && (
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={() => setPaused((p) => !p)}>{l(paused ? SCRUBBER_TEXT.play : SCRUBBER_TEXT.pause)}</button>
        </div>
      )}
      <div className="field">
        <label htmlFor="scrub-stage">{l(SCRUBBER_TEXT.slider)}</label>
        <input id="scrub-stage" type="range" min={1} max={6} step={1} value={n} aria-valuetext={stageOf(n)} onChange={(e) => setN(Number(e.target.value))} />
        <div className="range-ends small muted" aria-hidden="true">
          <span>1 {l(STAGES[0]!.name)}</span>
          <span>6 {l(STAGES[5]!.name)}</span>
        </div>
      </div>
      <dl className="scrub-where">
        <div><dt>{l(SCRUBBER_TEXT.seat)}</dt><dd>{l(story.seat)}</dd></div>
        <div><dt>{l(SCRUBBER_TEXT.weak)}</dt><dd>{l(story.weak)}</dd></div>
      </dl>
      <section className={`fire-panel scrub-panel scrub-${stage.zone}`}>
        <p className={`zone-badge zone-${stage.zone}`}>{l(SCRUBBER_TEXT.zone[stage.zone])}</p>
        <h3 className="fire-title">
          {stageOf(n)} <i className={saClass} lang={lang}>{sa(stage.sa, stageOf(n))}</i>
        </h3>
        <p className="flow-what">{l(stage.what)}</p>
        <dl className="fire-facts">
          {stage.signs && (
            <>
              <dt>{l(SCRUBBER_TEXT.signs)}</dt>
              <dd>{l(stage.signs[dosha])}</dd>
            </>
          )}
          <dt>{l(SCRUBBER_TEXT.example)}</dt>
          <dd>{l(story.steps[n - 1])}</dd>
          <dt>{l(SCRUBBER_TEXT.helps)}</dt>
          <dd>{l(stage.helps)}</dd>
        </dl>
      </section>
      <p className="hint">{l(SCRUBBER_TEXT.note)}</p>
    </div>
  );
}
