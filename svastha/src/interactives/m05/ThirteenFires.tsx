/**
 * 5.1 The thirteen fires: the digestive fire at the centre, the five elemental fires around it and the seven tissue
 * fires around them. Choose a fire to read what it does; let the digestive fire falter to see every other fire
 * dim, because all twelve depend on it. Each fire on the picture is a button.
 */
import { useState, type KeyboardEvent } from 'react';
import { FIRE_GROUPS, FIRES, FIRES_TEXT, type Fire } from '@/content/visuals/m05';
import { Flame } from '@/art/flame';
import { useL, useSanskrit } from '@/app/hooks';
import { withStop } from '@/i18n/hindi';

const CX = 180, CY = 156;
/** The flame is drawn 38 units tall at scale 1 (art/flame.tsx). */
const FLAME_H = 38;
const RING = { elemental: 74, tissue: 128 } as const;

function place(f: Fire): { x: number; y: number } {
  if (f.group === 'digestive') return { x: CX, y: CY };
  const members = FIRES.filter((g) => g.group === f.group);
  const i = members.indexOf(f);
  // The five elemental fires sit between the tissue fires' spokes, so no label lands on the centre flame.
  const start = f.group === 'elemental' ? -54 : -90;
  const a = ((start + (i * 360) / members.length) * Math.PI) / 180;
  return { x: CX + RING[f.group] * Math.cos(a), y: CY + RING[f.group] * Math.sin(a) };
}

export default function ThirteenFires() {
  const l = useL();
  const { hi, sa } = useSanskrit();
  const [selected, setSelected] = useState<string>('jatharagni');
  const [falter, setFalter] = useState(false);
  const fire = FIRES.find((f) => f.id === selected)!;
  const group = FIRE_GROUPS[fire.group];

  const key = (id: string) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelected(id);
    }
  };

  return (
    <div className="fires-ix">
      <label className="switch fires-switch">
        <span>{l(FIRES_TEXT.falter)}</span>
        <input type="checkbox" checked={falter} onChange={(e) => setFalter(e.target.checked)} />
      </label>
      <svg className={`fires-svg${falter ? ' is-faltering' : ''}`} viewBox="0 0 360 306" role="group" aria-label={l(FIRES_TEXT.list)}>
        <circle cx={CX} cy={CY} r={RING.elemental} fill="none" stroke="var(--line)" strokeWidth="1" />
        <circle cx={CX} cy={CY} r={RING.tissue} fill="none" stroke="var(--line)" strokeWidth="1" />
        {FIRES.filter((f) => f.group !== 'digestive').map((f) => {
          const p = place(f);
          return <path key={`spoke-${f.id}`} d={`M${CX} ${CY}L${p.x.toFixed(1)} ${p.y.toFixed(1)}`} stroke="var(--line-strong)" strokeWidth="1" strokeDasharray={falter ? '2 4' : undefined} opacity=".55" />;
        })}
        {FIRES.map((f) => {
          const p = place(f);
          const centre = f.group === 'digestive';
          const on = f.id === selected;
          const dim = falter && !centre;
          const scale = centre ? (falter ? 0.7 : 1.25) : f.group === 'elemental' ? 0.55 : 0.5;
          const outer = centre ? (falter ? 'var(--sandal)' : 'var(--turmeric)') : f.group === 'elemental' ? 'var(--sandal)' : 'var(--kumkum-tint)';
          // Centre each flame on its point, ring it, and set its name just below the ring.
          const half = (FLAME_H * scale) / 2;
          const ring = Math.max(15, half + 6);
          return (
            <g
              key={f.id}
              className="fire-btn"
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${l(f.name)}, ${sa(f.sa)}`}
              onClick={() => setSelected(f.id)}
              onKeyDown={key(f.id)}
            >
              <circle cx={p.x} cy={p.y} r={ring + 2} fill="transparent" />
              {on && <circle cx={p.x} cy={p.y} r={ring} fill="none" stroke="var(--indigo)" strokeWidth="2" strokeDasharray="4 3" />}
              <Flame x={p.x} y={p.y + half} height={scale} width={scale} outer={outer} inner={dim ? 'var(--paper-sunk)' : 'var(--turmeric-tint)'} opacity={dim ? 0.38 : 1} className={falter ? undefined : centre ? 'flicker' : 'flicker flicker-small'} />
              <text x={p.x} y={p.y + ring + 11} textAnchor="middle" className="fire-name" opacity={dim ? 0.6 : 1}>{l(f.short)}</text>
            </g>
          );
        })}
        {falter && <path d={`M${CX - 6} ${CY - 16}c-6-6 6-10 0-16M${CX + 8} ${CY - 14}c-6-6 6-10 0-16`} fill="none" stroke="var(--ink-subtle)" strokeWidth="1.3" strokeLinecap="round" />}
      </svg>

      <section className="fire-panel" aria-live="polite">
        <p className="label">{l(group.name)}</p>
        <h3 className="fire-title">
          {l(fire.name)}{' '}
          {hi ? (
            <span className="deva" lang="sa">{sa(fire.sa, l(fire.name))}</span>
          ) : (
            <>
              <i className="iast" lang="sa-Latn">{fire.sa.iast}</i> <span className="deva" lang="sa">{fire.sa.deva}</span>
            </>
          )}
        </h3>
        <dl className="fire-facts">
          <dt>{l(FIRES_TEXT.where)}</dt>
          <dd>{l(group.where)}</dd>
          <dt>{l(FIRES_TEXT.does)}</dt>
          <dd>{l(fire.does)}</dd>
          {falter && (
            <>
              <dt>{l(FIRES_TEXT.whenFalters)}</dt>
              <dd>{l(fire.falters)}</dd>
            </>
          )}
        </dl>
      </section>
      <p className="hint">{l(falter ? FIRES_TEXT.falterNote : FIRES_TEXT.steadyNote)} {withStop(l(FIRES_TEXT.source))}</p>
      <p className="hint">{l(FIRES_TEXT.choose)} {withStop(l(FIRES_TEXT.count))}</p>
    </div>
  );
}
