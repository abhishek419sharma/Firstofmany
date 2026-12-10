/**
 * 6.1 Nourishment cascade: the seven tissues as seven bowls, fed from digested food. Switch between the three
 * commentators' pictures and watch the flow change: milk into curd fills each bowl wholly before the next; the
 * irrigation channel fills the fields in turn as the water passes; the pigeons fly to every nest at once, but the
 * near nests fill sooner. Each bowl is a button that shows the tissue's work, secondary tissues and waste.
 */
import { useState, type KeyboardEvent } from 'react';
import { ANALOGIES, CASCADE_TEXT, TISSUES, type AnalogyId, type TissueId } from '@/content/visuals/m06';
import { TISSUE_WASH } from '@/diagrams/m06';
import { useL, useSanskrit, useLoopTime, useReducedMotion } from '@/app/hooks';
import { Segmented } from '@/ui/kit';

const PERIOD = 9;
const PICTURES: AnalogyId[] = ['curd', 'irrigation', 'pigeons'];
const bowlX = (i: number) => 40 + i * 46;
const RIM = 146;
const W = 16;
const SOURCE = { x: 40, y: 44 };
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');

/** How full each bowl is at time t (seconds into the loop), for each picture. */
function levels(picture: AnalogyId, t: number): number[] {
  const n = TISSUES.length;
  if (picture === 'curd') {
    // One tissue at a time, each wholly made before the next begins.
    const p = (t / PERIOD) * (n + 1.5);
    return TISSUES.map((_, i) => clamp(p - i));
  }
  if (picture === 'irrigation') {
    // The water front moves along the channel; each field fills over three steps once the water reaches it.
    const front = (t / PERIOD) * (n + 3);
    return TISSUES.map((_, i) => clamp((front - i) / 3));
  }
  // Pigeons: every nest at once, but each trip to a far nest takes longer.
  return TISSUES.map((_, i) => clamp(Math.floor(t / tripTime(i)) * 0.15));
}
const tripTime = (i: number) => 0.7 + 0.45 * i;

/** A point on the quadratic curve from the grain to nest i, a fraction f of the way. */
function flight(i: number, f: number) {
  const x0 = SOURCE.x, y0 = SOURCE.y + 8, x2 = bowlX(i), y2 = RIM - 8;
  const cx = (x0 + x2) / 2 + 10, cy = 4 + i * 3;
  const u = 1 - f;
  return { x: u * u * x0 + 2 * u * f * cx + f * f * x2, y: u * u * y0 + 2 * u * f * cy + f * f * y2 };
}

export default function NourishmentCascade() {
  const l = useL();
  const { hi, sa, lang, className: saClass } = useSanskrit();
  const reduced = useReducedMotion();
  const [picture, setPicture] = useState<AnalogyId>('curd');
  const [selected, setSelected] = useState<TissueId>('rasa');
  const [paused, setPaused] = useState(false);
  const running = !reduced && !paused;
  const [time, setTime] = useLoopTime(PERIOD, running);
  // At rest (less motion asked for), show each picture at its most telling moment.
  const t = reduced ? (picture === 'pigeons' ? PERIOD * 0.6 : PERIOD * 0.98) : time;
  const lv = levels(picture, t);
  const tissue = TISSUES.find((x) => x.id === selected)!;
  const analogy = ANALOGIES[picture];
  const choose = (p: AnalogyId) => {
    setPicture(p);
    setTime(0);
  };
  const key = (id: TissueId) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelected(id);
    }
  };

  // The curd picture lights the step that is being made; the irrigation picture shows how far the water has run.
  const making = picture === 'curd' ? lv.findIndex((v) => v < 1) : -1;
  const front = Math.min(bowlX(TISSUES.length - 1), SOURCE.x + Math.max(0, (t / PERIOD) * (TISSUES.length + 3)) * 46);

  return (
    <div className="cascade-ix">
      <Segmented label={l(CASCADE_TEXT.pictures)} value={picture} options={PICTURES.map((p) => ({ value: p, label: l(ANALOGIES[p].name) }))} onChange={choose} />
      <svg className="cascade-svg" viewBox="0 0 360 214" role="group" aria-label={fill(l(CASCADE_TEXT.flowAlt), { picture: l(analogy.name) })}>
        {/* The source: a bowl of digested food, or the threshing floor's heap of grain */}
        {picture === 'pigeons' ? (
          <g>
            <path d={`M${SOURCE.x - 22} ${SOURCE.y + 12}q22-26 44 0Z`} fill="var(--turmeric-tint)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
            {[-10, -3, 4, 11, -6, 1, 8].map((dx, j) => <circle key={j} cx={SOURCE.x + dx} cy={SOURCE.y + (j < 4 ? 8 : 3)} r="1.4" fill="var(--sandal-strong)" />)}
          </g>
        ) : (
          <g>
            <path d={`M${SOURCE.x - 17} ${SOURCE.y - 8}q0 17 17 17q17 0 17-17Z`} fill="var(--sandal)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
            <ellipse cx={SOURCE.x} cy={SOURCE.y - 8} rx="17" ry="4" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.2" />
          </g>
        )}
        <text x={SOURCE.x + 28} y={SOURCE.y + 2} className="cascade-source">{l(CASCADE_TEXT.food)}</text>

        {picture === 'curd' && (
          <g fill="none" strokeLinecap="round">
            <path d={`M${SOURCE.x} ${SOURCE.y + 14}V${RIM - 10}`} stroke={making === 0 ? 'var(--turmeric-strong)' : 'var(--line-strong)'} strokeWidth={making === 0 ? 2.4 : 1.3} />
            {TISSUES.slice(1).map((_, j) => {
              const i = j + 1;
              const x1 = bowlX(i - 1) + 10, x2 = bowlX(i) - 10, on = making === i;
              return (
                <g key={i} stroke={on ? 'var(--turmeric-strong)' : 'var(--line-strong)'} strokeWidth={on ? 2.4 : 1.3}>
                  <path d={`M${x1} ${RIM - 8}Q${(x1 + x2) / 2} ${RIM - 30} ${x2} ${RIM - 8}`} />
                  <path d={`M${x2 - 6} ${RIM - 12}L${x2} ${RIM - 8}L${x2 - 2} ${RIM - 15}`} />
                </g>
              );
            })}
          </g>
        )}

        {picture === 'irrigation' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${SOURCE.x} ${SOURCE.y + 10}V96H${bowlX(TISSUES.length - 1)}`} stroke="var(--line-strong)" strokeWidth="9" />
            <path d={`M${SOURCE.x} ${SOURCE.y + 10}V96H${bowlX(TISSUES.length - 1)}`} stroke="var(--paper-sunk)" strokeWidth="6" />
            {TISSUES.map((_, i) => <path key={i} d={`M${bowlX(i)} 96V${RIM - 4}`} stroke="var(--line-strong)" strokeWidth="5" />)}
            <path d={`M${SOURCE.x} ${SOURCE.y + 10}V96H${front.toFixed(1)}`} stroke="var(--kapha)" strokeWidth="4" />
            {TISSUES.map((_, i) => (front >= bowlX(i) ? <path key={i} d={`M${bowlX(i)} 96V${RIM - 4}`} stroke="var(--kapha)" strokeWidth="2.5" /> : null))}
          </g>
        )}

        {picture === 'pigeons' && (
          <g>
            {TISSUES.map((_, i) => {
              const path = Array.from({ length: 13 }, (_, k) => flight(i, k / 12));
              return <path key={i} d={path.map((p, k) => `${k ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('')} fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 4" />;
            })}
            {TISSUES.map((_, i) => {
              const phase = (t % tripTime(i)) / tripTime(i);
              const out = phase < 0.5;
              const p = flight(i, out ? phase * 2 : 2 - phase * 2);
              return (
                <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
                  <path d="M-6-2Q-3-6 0 0Q3-6 6-2" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  {out && <circle cx="0" cy="2.5" r="1.6" fill="var(--turmeric-strong)" />}
                </g>
              );
            })}
          </g>
        )}

        {TISSUES.map((tx, i) => {
          const x = bowlX(i);
          const on = tx.id === selected;
          const level = lv[i]!;
          const bottom = RIM + W;
          return (
            <g
              key={tx.id}
              className="cascade-bowl"
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={[l(tx.name), sa(tx.sa, l(tx.name))].filter(Boolean).join(', ')}
              onClick={() => setSelected(tx.id)}
              onKeyDown={key(tx.id)}
            >
              <rect x={x - 22} y={RIM - 14} width="44" height="64" fill="transparent" />
              {on && <ellipse cx={x} cy={RIM + 6} rx="22" ry="18" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeDasharray="4 3" />}
              <path d={`M${x - W} ${RIM}q0 ${W} ${W} ${W}q${W} 0 ${W}-${W}Z`} fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
              {level > 0 && (
                <path
                  d={`M${x - W} ${RIM}q0 ${W} ${W} ${W}q${W} 0 ${W}-${W}Z`}
                  fill={TISSUE_WASH[tx.id]}
                  transform={`translate(0 ${(bottom * (1 - level)).toFixed(2)}) scale(1 ${level.toFixed(3)})`}
                />
              )}
              <ellipse cx={x} cy={RIM} rx={W} ry="4" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
              <text x={x} y={i % 2 ? 196 : 181} textAnchor="middle" className="cascade-name">{l(tx.short)}</text>
            </g>
          );
        })}
      </svg>

      <div className="cascade-controls">
        {!reduced && (
          <button type="button" className="btn btn-secondary" onClick={() => setPaused((p) => !p)}>
            {l(paused ? CASCADE_TEXT.play : CASCADE_TEXT.pause)}
          </button>
        )}
        <p className="hint">{l(CASCADE_TEXT.choose)}</p>
      </div>

      <section className="fire-panel" aria-live="polite">
        <h3 className="fire-title">
          {l(tissue.name)} {hi ? <span className="deva" lang="sa">{sa(tissue.sa, l(tissue.name))}</span> : <><i className="iast" lang="sa-Latn">{tissue.sa.iast}</i> <span className="deva" lang="sa">{tissue.sa.deva}</span></>}
        </h3>
        <dl className="fire-facts">
          <dt>{l(CASCADE_TEXT.work)}</dt>
          <dd>{l(tissue.work)} <i className={saClass} lang={lang}>({sa(tissue.workSa)})</i></dd>
          <dt>{l(CASCADE_TEXT.byproducts)}</dt>
          <dd>{tissue.byproducts ? l(tissue.byproducts) : l(CASCADE_TEXT.noByproducts)}</dd>
          <dt>{l(CASCADE_TEXT.waste)}</dt>
          <dd>{l(tissue.waste)}</dd>
        </dl>
      </section>

      <section className="cascade-picture" aria-live="polite">
        <h3 className="cascade-picture-name">
          {l(analogy.name)} <i className={saClass} lang={lang}>{sa(analogy.sa, l(analogy.name))}</i>
        </h3>
        <p><strong>{l(CASCADE_TEXT.picture)}:</strong> {l(analogy.picture)}</p>
        <p><strong>{l(CASCADE_TEXT.idea)}:</strong> {l(analogy.idea)}</p>
      </section>
      <p className="hint">{l(CASCADE_TEXT.note)} {l(CASCADE_TEXT.source)}</p>
    </div>
  );
}
