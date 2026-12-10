/**
 * 14.1 Vayu Directions: choose one of the five vayus, on the seated figure or from the buttons, to see its seat, its
 * path, its work, the direction modern yoga teaching gives it and the signs often linked to it. Then follow four
 * slow breaths with it, four seconds in and six out, with a ring that grows and shrinks. Seats, paths and work
 * follow the Ashtanga Hridayam (visuals/m14.ts).
 */
import { useEffect, useId, useRef, useState } from 'react';
import { VAYU_BREATH, VAYU_ORDER, VAYU_TEXT, VAYUS, type VayuId } from '@/content/visuals/m14';
import { VAYU_COLOUR, VAYU_VIEW, VayuFigureArt } from '@/diagrams/m14';
import { useL, useSanskrit } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';

const CYCLE = VAYU_BREATH.inhale + VAYU_BREATH.exhale;
const TOTAL = CYCLE * VAYU_BREATH.breaths;

export default function VayuDirections() {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const panelId = useId();
  const headId = useId();
  const [v, setV] = useState<VayuId>('prana');
  const info = VAYUS[v];
  const c = VAYU_COLOUR[v];
  const figure = fill(l(VAYU_TEXT.figure), { vayu: sa(info), gloss: l(info.gloss), seat: l(info.seat), direction: l(info.direction) });

  return (
    <div className="vayu-ix">
      <div className="vayu-stage">
        <svg viewBox={`0 0 ${VAYU_VIEW.w} ${VAYU_VIEW.h - 30}`} className="vayu-svg" role="img" aria-label={figure}>
          <VayuFigureArt active={v} onPick={setV} />
        </svg>
        <div className="vayu-side">
          <h3 className="label" id={headId}>{l(VAYU_TEXT.choose)}</h3>
          <ul className="place-list" aria-labelledby={headId}>
            {VAYU_ORDER.map((id) => (
              <li key={id}>
                <button type="button" className="chip chip-btn" aria-pressed={id === v} aria-controls={panelId} onClick={() => setV(id)}>
                  <span className="vayu-dot" style={{ background: VAYU_COLOUR[id].c }} aria-hidden="true" />
                  {l(VAYUS[id].name)}
                </button>
              </li>
            ))}
          </ul>
          <section id={panelId} className="ix-panel vayu-panel" style={{ borderTopColor: c.c }} aria-live="polite">
            <h3 className="ix-panel-title">
              {lang === 'sa-Latn' && <><span className="iast" lang="sa-Latn" style={{ color: c.text }}>{info.iast}</span> </>}<span lang="sa-Deva" style={lang === 'sa-Latn' ? undefined : { color: c.text }}>{info.deva}</span>
            </h3>
            <p className="vayu-gloss">{l(info.gloss)}</p>
            <dl className="fire-facts">
              <dt>{l(VAYU_TEXT.seat)}</dt>
              <dd>{l(info.seat)}</dd>
              <dt>{l(VAYU_TEXT.moves)}</dt>
              <dd>{l(info.moves)}</dd>
              <dt>{l(VAYU_TEXT.work)}</dt>
              <dd>{l(info.work)}</dd>
              <dt>{l(VAYU_TEXT.direction)}</dt>
              <dd>{l(info.direction)}</dd>
              <dt>{l(VAYU_TEXT.signs)}</dt>
              <dd>{l(info.signs)}</dd>
            </dl>
          </section>
        </div>
      </div>
      <BreathGuide key={v} vayu={v} />
      <p className="hint">{l(VAYU_TEXT.note)}</p>
    </div>
  );
}

/** Four guided breaths with the chosen vayu: a ring that grows as you breathe in and shrinks as you breathe out. */
function BreathGuide({ vayu }: { vayu: VayuId }) {
  const l = useL();
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const started = useRef(0);

  useEffect(() => {
    if (!running) return;
    started.current = performance.now();
    const id = setInterval(() => {
      const next = Math.min(TOTAL, (performance.now() - started.current) / 1000);
      setElapsed(next);
      if (next >= TOTAL) setRunning(false);
    }, 200);
    return () => clearInterval(id);
  }, [running]);

  const done = !running && elapsed >= TOTAL;
  const breath = Math.min(VAYU_BREATH.breaths, Math.floor(elapsed / CYCLE) + 1);
  const into = elapsed % CYCLE;
  const inhaling = running && into < VAYU_BREATH.inhale;
  const left = Math.max(1, Math.ceil(inhaling ? VAYU_BREATH.inhale - into : CYCLE - into));
  const c = VAYU_COLOUR[vayu];
  const start = () => { setElapsed(0); setRunning(true); };
  const stop = () => { setRunning(false); setElapsed(0); };

  return (
    <section className="vayu-breath" aria-label={l(VAYU_TEXT.breathe)}>
      <svg viewBox="0 0 120 120" className="vayu-ring" role="img" aria-label={l(VAYU_TEXT.breathFigure)}>
        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="3 4" />
        <circle
          cx="60" cy="60" r="50" fill={c.tint} stroke={c.c} strokeWidth="2.5" className="vayu-ring-fill"
          style={{ transform: `scale(${inhaling ? 1 : 0.5})`, transitionDuration: `${inhaling ? VAYU_BREATH.inhale : VAYU_BREATH.exhale}s` }}
        />
        {running && <text x="60" y="68" textAnchor="middle" className="vayu-count">{left}</text>}
      </svg>
      <div className="vayu-breath-text">
        <h3 className="label">{l(VAYU_TEXT.breathe)}</h3>
        <p>{l(VAYUS[vayu].breathe)}</p>
        <p className="vayu-phase" aria-live="polite">
          {running ? (
            <>
              <span className="muted">{fill(l(VAYU_TEXT.of), { n: breath, total: VAYU_BREATH.breaths })}</span>{' '}
              <b>{l(inhaling ? VAYU_TEXT.in : VAYU_TEXT.out)}</b>
            </>
          ) : done ? l(VAYU_TEXT.done) : ''}
        </p>
        <div className="btn-row">
          {running ? (
            <button type="button" className="btn btn-secondary" onClick={stop}><Icon name="cross" /> {l(VAYU_TEXT.stop)}</button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={start}>
              <Icon name={done ? 'undo' : 'air'} /> {l(done ? VAYU_TEXT.again : VAYU_TEXT.start)}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
