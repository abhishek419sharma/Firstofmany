/**
 * 3.4 Layered body map: the seats of the three doshas, or of the fifteen sub-doshas, on one figure. Explore a place
 * to see what works there, or play Find it: each sub-dosha in turn, find where it works. Every place on the figure
 * is also a button in the list beside it, the way to use the map from a keyboard or a screen reader.
 */
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { BODY_MAP_TEXT, DOSHA_SEATS, SEATS, SUBDOSHAS, type SeatId } from '@/content/visuals/m03';
import { BodyFigure, FIGURE, SEAT_POINTS } from '@/art/body';
import { useL } from '@/app/hooks';
import { announce } from '@/app/notify';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';
import { Sanskrit } from '@/ui/Rich';
import { doshasAt, FIND_ORDER, LAYER_SEATS, type Layer } from './bodymap';

type Mode = 'explore' | 'find';
const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

/** A dot split into one slice for each dosha that works in a place. */
function PieDot({ x, y, r, doshas }: { x: number; y: number; r: number; doshas: Dosha[] }) {
  if (doshas.length <= 1) return <circle cx={x} cy={y} r={r} fill={doshas[0] ? `var(--${doshas[0]})` : 'var(--surface)'} stroke="var(--ink)" strokeWidth="1.2" />;
  const step = (2 * Math.PI) / doshas.length;
  return (
    <g>
      {doshas.map((d, i) => {
        const a0 = -Math.PI / 2 + i * step, a1 = a0 + step;
        const p = (a: number) => `${(x + r * Math.cos(a)).toFixed(2)} ${(y + r * Math.sin(a)).toFixed(2)}`;
        return <path key={d} d={`M${x} ${y}L${p(a0)}A${r} ${r} 0 ${step > Math.PI ? 1 : 0} 1 ${p(a1)}Z`} fill={`var(--${d})`} />;
      })}
      <circle cx={x} cy={y} r={r} fill="none" stroke="var(--ink)" strokeWidth="1.2" />
    </g>
  );
}

export default function BodyMap() {
  const { t } = useTranslation();
  const l = useL();
  const [mode, setMode] = useState<Mode>('explore');
  const [layer, setLayer] = useState<Layer>('doshas');
  const [selected, setSelected] = useState<SeatId | null>(null);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<SeatId | null>(null);
  const [firstTime, setFirstTime] = useState(0);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);

  const shownLayer: Layer = mode === 'find' ? 'subdoshas' : layer;
  const seats = LAYER_SEATS[shownLayer];
  const target = FIND_ORDER[round];
  const finished = mode === 'find' && round >= FIND_ORDER.length;
  const seatName = (s: SeatId) => l(SEATS[s]);
  const inSentence = (s: SeatId) => {
    const name = seatName(s);
    return name.charAt(0).toLocaleLowerCase() + name.slice(1);
  };
  const fillName = (text: string, name: string, seat?: SeatId) => text.replace('{{name}}', name).replace('{{seat}}', seat ? inSentence(seat) : '');

  useEffect(() => {
    if (moved.current && picked) nextBtn.current?.focus();
  }, [picked]);

  const choose = (s: SeatId) => {
    if (mode === 'explore') {
      setSelected(s === selected ? null : s);
      return;
    }
    if (!target || picked) return;
    moved.current = true;
    setPicked(s);
    const right = s === target.seat;
    if (right) setFirstTime(firstTime + 1);
    if (round === FIND_ORDER.length - 1) {
      announce(`${l(BODY_MAP_TEXT.done)} ${l(BODY_MAP_TEXT.score).replace('{{n}}', String(firstTime + (right ? 1 : 0))).replace('{{total}}', String(FIND_ORDER.length))}`);
    }
  };
  const next = () => {
    setRound(round + 1);
    setPicked(null);
  };
  const restart = () => {
    setRound(0);
    setPicked(null);
    setFirstTime(0);
  };
  const changeMode = (m: Mode) => {
    setMode(m);
    setSelected(null);
    restart();
  };

  // In Find it, the figure marks the right place once you have chosen, and your choice if it was wrong.
  const ringFor = (s: SeatId): string | null => {
    if (mode === 'explore') return s === selected ? 'var(--ink)' : null;
    if (!picked || !target) return null;
    if (s === target.seat) return 'var(--neem)';
    if (s === picked) return 'var(--kumkum)';
    return null;
  };

  const explorePanel = () => {
    if (!selected) return <p className="muted">{l(BODY_MAP_TEXT.start)}</p>;
    const here = doshasAt(shownLayer, selected);
    return (
      <>
        <h2 className="ix-panel-title">{seatName(selected)}</h2>
        {shownLayer === 'doshas' ? (
          here.length ? (
            <p>
              <span className="label">{l(BODY_MAP_TEXT.seatOf)}</span>{' '}
              {here.map((d, i) => (
                <span key={d}>
                  {i > 0 && ', '}
                  <span className={`d-${d} dosha-word`}>{t(`dosha.${d}`)}</span>
                  {DOSHA_SEATS[d].main === selected && <span className="muted"> ({l(BODY_MAP_TEXT.mainSeat)})</span>}
                </span>
              ))}
            </p>
          ) : null
        ) : (
          (() => {
            const subs = SUBDOSHAS.filter((s) => s.seat === selected);
            return subs.length ? (
              <ul className="bm-subs">
                {subs.map((s) => (
                  <li key={s.id} className={`d-${s.dosha}`}>
                    <p className="bm-sub-name">
                      <strong>{l(s.name)}</strong>{' '}
                      <Sanskrit x={s.sa} beside={l(s.name)} />{' '}
                      <span className="dosha-word">{t(`dosha.${s.dosha}`)}</span>
                    </p>
                    <p className="bm-sub-where">{l(s.where)}</p>
                    <p>{l(s.job)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">{l(BODY_MAP_TEXT.nothing)}</p>
            );
          })()
        )}
      </>
    );
  };

  const findPanel = () => {
    if (finished) {
      return (
        <>
          <p className="ix-done"><Icon name="check" className="icon-md" /> <span><strong>{l(BODY_MAP_TEXT.done)}</strong> {l(BODY_MAP_TEXT.score).replace('{{n}}', String(firstTime)).replace('{{total}}', String(FIND_ORDER.length))}</span></p>
          <div className="btn-row"><button type="button" className="btn btn-secondary" onClick={restart}><Icon name="undo" /> {l(BODY_MAP_TEXT.again)}</button></div>
        </>
      );
    }
    if (!target) return null;
    const name = l(target.name);
    return (
      <>
        <p className="label">{l(BODY_MAP_TEXT.score).replace('{{n}}', String(firstTime)).replace('{{total}}', String(FIND_ORDER.length))}</p>
        <h2 className="ix-panel-title bm-question">
          <span>{fillName(l(BODY_MAP_TEXT.where), name)}</span>
          <span className={`chip chip-found d-${target.dosha}`}>{t(`dosha.${target.dosha}`)}</span>
        </h2>
        {picked && (
          <>
            <p className={`quiz-feedback ${picked === target.seat ? 'good' : 'bad'}`}>
              <Icon name={picked === target.seat ? 'check' : 'cross'} className="icon-sm" />
              <span>{fillName(l(picked === target.seat ? BODY_MAP_TEXT.right : BODY_MAP_TEXT.wrong), name, target.seat)}</span>
            </p>
            <p>{l(target.job)}</p>
            <div className="btn-row">
              <button ref={nextBtn} type="button" className="btn btn-primary" onClick={next}>{l(BODY_MAP_TEXT.next)} <Icon name="right" /></button>
            </div>
          </>
        )}
      </>
    );
  };

  return (
    <div className="bodymap-ix">
      <div className="bodymap-controls">
        <div className="bm-control">
          <span className="label" aria-hidden="true">{l(BODY_MAP_TEXT.mode)}</span>
          <Segmented<Mode> label={l(BODY_MAP_TEXT.mode)} value={mode} onChange={changeMode} options={[{ value: 'explore', label: l(BODY_MAP_TEXT.explore) }, { value: 'find', label: l(BODY_MAP_TEXT.find) }]} />
        </div>
        {mode === 'explore' && (
          <div className="bm-control">
            <span className="label" aria-hidden="true">{l(BODY_MAP_TEXT.layer)}</span>
            <Segmented<Layer> label={l(BODY_MAP_TEXT.layer)} value={layer} onChange={setLayer} options={[{ value: 'doshas', label: l(BODY_MAP_TEXT.doshas) }, { value: 'subdoshas', label: l(BODY_MAP_TEXT.subdoshas) }]} />
          </div>
        )}
      </div>

      <div className="bodymap-stage">
        <svg className="bodymap-svg" viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} aria-hidden="true" focusable="false">
          <BodyFigure />
          {seats.map((s) => {
            const p = SEAT_POINTS[s];
            const ring = ringFor(s);
            return (
              <g key={s} className="bm-spot" onClick={() => choose(s)}>
                <circle cx={p.x} cy={p.y} r="11" fill="transparent" />
                {ring && <circle cx={p.x} cy={p.y} r="10.5" fill="none" stroke={ring} strokeWidth="2.4" />}
                <PieDot x={p.x} y={p.y} r={6.5} doshas={mode === 'find' ? [] : doshasAt(shownLayer, s)} />
              </g>
            );
          })}
        </svg>

        <div className="bodymap-side">
          <h2 className="label">{l(BODY_MAP_TEXT.places)}</h2>
          <ul className="place-list">
            {seats.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  className={`chip chip-btn place-btn${mode === 'find' && picked ? (s === target?.seat ? ' is-right' : s === picked ? ' is-wrong' : '') : ''}`}
                  aria-pressed={mode === 'explore' ? s === selected : undefined}
                  aria-controls="bodymap-panel"
                  onClick={() => choose(s)}
                  disabled={mode === 'find' && (!!picked || finished)}
                >
                  {mode === 'explore' && (
                    <span className="place-dots" aria-hidden="true">
                      {doshasAt(shownLayer, s).map((d) => <span key={d} className={`place-dot d-${d}`} />)}
                    </span>
                  )}
                  {seatName(s)}
                </button>
              </li>
            ))}
          </ul>
          <div id="bodymap-panel" className="ix-panel bodymap-panel" aria-live="polite">
            {mode === 'explore' ? explorePanel() : findPanel()}
          </div>
          {mode === 'explore' && (
            <ul className="bm-legend" aria-hidden="true">
              {DOSHAS.map((d) => <li key={d}><span className={`place-dot d-${d}`} /> {t(`dosha.${d}`)}</li>)}
            </ul>
          )}
        </div>
      </div>
      <p className="hint">{l(BODY_MAP_TEXT.later)}</p>
    </div>
  );
}
