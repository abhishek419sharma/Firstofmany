/**
 * 14.2 Nadi animation and nostril check: dots of light flow up Ida and Pingala as they spiral around Sushumna, with a
 * pause button (still when motion is reduced). Below, a guided check of which nostril is more open right now, with
 * the yoga reading, the physiology of the nasal cycle and a log of this visit's checks, which is not saved.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NADI_TEXT, NOSTRIL_SIDES, type NadiId, type NostrilSide } from '@/content/visuals/m14';
import { NADI_VIEW, NadiSpiralArt } from '@/diagrams/m14';
import { useL, useLoopTime, useReducedMotion, useTimeZone } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { Safety } from '@/ui/kit';
import { fill } from '../m08/shared';

/** Seconds for a dot to travel the length of Ida or Pingala. */
const PERIOD = 8;
const CHANNEL: Record<NostrilSide, NadiId> = { left: 'ida', right: 'pingala', same: 'sushumna' };

export default function NadiAnimation() {
  const l = useL();
  const { i18n } = useTranslation();
  const tz = useTimeZone();
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [time] = useLoopTime(PERIOD * 2, !reduced && !paused);
  const t = (reduced ? PERIOD * 0.3 : time) / PERIOD;
  const flow = {
    ida: [0, 1, 2, 3].map((k) => (t + k / 4) % 1),
    pingala: [0, 1, 2, 3].map((k) => (t + k / 4 + 0.125) % 1),
    sushumna: [(t / 2) % 1],
  };
  const [side, setSide] = useState<NostrilSide | null>(null);
  const [log, setLog] = useState<{ at: string; side: NostrilSide }[]>([]);

  const record = (s: NostrilSide) => {
    setSide(s);
    const at = new Date().toLocaleTimeString(i18n.language, { hour: 'numeric', minute: '2-digit', timeZone: tz });
    setLog((x) => [...x, { at, side: s }]);
  };

  return (
    <div className="nadi-ix">
      <div className="nadi-stage">
        <svg viewBox={`0 0 ${NADI_VIEW.w} 368`} className="nadi-svg" role="img" aria-label={l(NADI_TEXT.figure)}>
          <NadiSpiralArt flow={flow} lit={side ? CHANNEL[side] : null} />
        </svg>
        {!reduced && (
          <div className="btn-row">
            <button type="button" className="btn btn-secondary" onClick={() => setPaused((p) => !p)}>
              <Icon name="clock" /> {l(paused ? NADI_TEXT.play : NADI_TEXT.pause)}
            </button>
          </div>
        )}
      </div>
      <section className="nadi-check">
        <h3>{l(NADI_TEXT.checkTitle)}</h3>
        <ol className="nadi-steps">
          {NADI_TEXT.steps.map((s, i) => <li key={i}>{l(s)}</li>)}
        </ol>
        {side === null ? (
          <fieldset className="nadi-sides">
            <legend className="label">{l(NADI_TEXT.question)}</legend>
            <div className="btn-row">
              {NOSTRIL_SIDES.map((s) => (
                <button key={s} type="button" className="btn btn-secondary" onClick={() => record(s)}>{l(NADI_TEXT.sides[s])}</button>
              ))}
            </div>
          </fieldset>
        ) : (
          <div className="ix-panel nadi-result" aria-live="polite">
            <p><b>{l(NADI_TEXT.results[side])}</b></p>
            <p>{l(NADI_TEXT.science)}</p>
            <p className="muted">{l(NADI_TEXT.later)}</p>
            <div className="btn-row">
              <button type="button" className="btn btn-secondary" onClick={() => setSide(null)}><Icon name="undo" /> {l(NADI_TEXT.again)}</button>
            </div>
          </div>
        )}
        {log.length > 0 && (
          <div className="nadi-log">
            <h4 className="label">{l(NADI_TEXT.log)}</h4>
            <ul>
              {log.map((e, i) => <li key={i}>{fill(l(NADI_TEXT.logItem), { time: e.at, side: l(NADI_TEXT.sides[e.side]) })}</li>)}
            </ul>
          </div>
        )}
      </section>
      <Safety text={NADI_TEXT.caution} />
    </div>
  );
}
