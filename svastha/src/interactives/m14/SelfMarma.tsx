/**
 * 14.4 Self-Marma Routine: a safety check first. Anyone pregnant, or with an injured or inflamed hand, foot or face,
 * is told to skip it for now; anyone with a bleeding disorder, on blood thinners or with numb hands or feet is sent
 * to their doctor. Otherwise: six minutes, one on each point (palms, the web of the thumb, soles, the web of the big
 * toe, between the eyebrows) and one to rest, with a timer and a drawing of where to touch. Start, pause, step back
 * or forward, start again; the step's name is announced when it changes.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { MARMAS, SELF_MARMA_CHECKS, SELF_MARMA_STEPS, SELF_MARMA_TEXT, type SelfMarmaSpot } from '@/content/visuals/m14';
import { SpotDrawing, SPOTS, type SpotArt } from '@/diagrams/m14';
import { useL, useSanskrit } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { Safety } from '@/ui/kit';
import { fill } from '../m08/shared';

const TOTAL = SELF_MARMA_STEPS.reduce((n, s) => n + s.seconds, 0);
/** The second at which each step ends, and at which it starts. */
const ENDS = SELF_MARMA_STEPS.reduce<number[]>((acc, s) => [...acc, (acc.at(-1) ?? 0) + s.seconds], []);
const STARTS = ENDS.map((e, i) => e - SELF_MARMA_STEPS[i]!.seconds);
const mmss = (s: number) => {
  const n = Math.max(0, Math.ceil(s));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
};
/** The drawing for each step; the closing rest shows the face, eyes closed, with no point lit. */
const artFor = (spot: SelfMarmaSpot): SpotArt => (spot === 'rest' ? 'face' : SPOTS[spot].art);

export default function SelfMarma() {
  const l = useL();
  const legendId = useId();
  const [ticked, setTicked] = useState<string[]>([]);
  const [none, setNone] = useState(false);
  const [open, setOpen] = useState(false);

  const toggle = (id: string, on: boolean) => {
    setNone(false);
    setTicked((x) => (on ? [...x, id] : x.filter((y) => y !== id)));
  };
  const stop = ticked.some((id) => !SELF_MARMA_CHECKS.find((c) => c.id === id)?.ask);
  const ask = !stop && ticked.length > 0;

  if (!open) {
    return (
      <div className="abh-ix">
        <fieldset className="fasting-checks" aria-describedby={legendId}>
          <legend className="label">{l(SELF_MARMA_TEXT.checks)}</legend>
          <p id={legendId}>{l(SELF_MARMA_TEXT.check)}</p>
          {SELF_MARMA_CHECKS.map((c) => (
            <label key={c.id} className="check">
              <input type="checkbox" checked={ticked.includes(c.id)} onChange={(e) => toggle(c.id, e.target.checked)} />
              <span>{l(c.text)}</span>
            </label>
          ))}
          <label className="check check-none">
            <input type="checkbox" checked={none} onChange={(e) => { setNone(e.target.checked); if (e.target.checked) setTicked([]); }} />
            <span>{l(SELF_MARMA_TEXT.noneApply)}</span>
          </label>
        </fieldset>
        <button type="button" className="btn btn-primary" disabled={!none && ticked.length === 0} onClick={() => setOpen(true)}>
          <Icon name="right" /> {l(SELF_MARMA_TEXT.continue)}
        </button>
      </div>
    );
  }

  const again = (
    <button type="button" className="btn btn-secondary" onClick={() => setOpen(false)}>
      <Icon name="undo" /> {l(SELF_MARMA_TEXT.again)}
    </button>
  );

  if (stop || ask) {
    return (
      <div className="abh-ix">
        <Safety title={stop ? SELF_MARMA_TEXT.stopTitle : SELF_MARMA_TEXT.askTitle} text={stop ? SELF_MARMA_TEXT.stopText : SELF_MARMA_TEXT.askText} />
        {again}
      </div>
    );
  }

  return (
    <div className="abh-ix">
      <p className="sm-how"><Icon name="check" className="icon-sm" /> {l(SELF_MARMA_TEXT.how)}</p>
      <RoutineTimer />
      <p className="hint">{l(SELF_MARMA_TEXT.note)}</p>
      {again}
    </div>
  );
}

/** The guided routine: the point for this step lit on its drawing, the step's instructions and a timer. */
function RoutineTimer() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  /** Whether the routine has begun: a pause straight after Start still counts as begun. */
  const [begun, setBegun] = useState(false);
  const started = useRef<{ at: number; from: number } | null>(null);

  useEffect(() => {
    if (!running) return;
    started.current = { at: performance.now(), from: elapsed };
    const id = setInterval(() => {
      const s = started.current;
      if (!s) return;
      const next = Math.min(TOTAL, s.from + (performance.now() - s.at) / 1000);
      setElapsed(next);
      if (next >= TOTAL) setRunning(false);
    }, 250);
    return () => clearInterval(id);
    // The interval restarts from the current time whenever the timer is started; a jump moves its starting point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const done = elapsed >= TOTAL;
  const index = done ? SELF_MARMA_STEPS.length - 1 : ENDS.findIndex((e) => elapsed < e);
  const step = SELF_MARMA_STEPS[index]!;
  const fresh = !begun;
  const marma = step.marma ? MARMAS.find((m) => m.id === step.marma) : undefined;

  const jump = (to: number) => {
    const at = Math.max(0, Math.min(TOTAL, to));
    setElapsed(at);
    if (started.current) started.current = { at: performance.now(), from: at };
    if (at >= TOTAL) setRunning(false);
  };
  // Back goes to the start of this step, or to the step before if this one has only just begun.
  const back = () => jump(elapsed - STARTS[index]! > 3 || index === 0 ? STARTS[index]! : STARTS[index - 1]!);
  const restart = () => { setRunning(false); setBegun(false); setElapsed(0); started.current = null; };

  return (
    <div className="abh-timer">
      <div className="abh-top">
        <svg viewBox="0 0 120 152" className="abh-figure sm-figure" role="img" aria-label={fill(l(SELF_MARMA_TEXT.figure), { spot: l(step.title) })}>
          <SpotDrawing art={artFor(step.id)} on={fresh || step.id === 'rest' ? null : step.id} />
        </svg>
        <div className="mindful-now">
          <p className="label">{fill(l(SELF_MARMA_TEXT.step), { n: index + 1, total: SELF_MARMA_STEPS.length })}</p>
          <h3 aria-live="polite">
            {l(step.title)} {marma && !l(step.title).includes(sa(marma)) && <span className={saClass} lang={lang}>{sa(marma)}</span>}
          </h3>
          <p>{fresh ? l(SELF_MARMA_TEXT.ready) : done ? l(SELF_MARMA_TEXT.done) : l(step.text)}</p>
          {!fresh && !done && (
            <p className="muted">
              {fill(l(SELF_MARMA_TEXT.left), { time: mmss(ENDS[index]! - elapsed) })} · {fill(l(SELF_MARMA_TEXT.total), { time: mmss(TOTAL - elapsed) })}
            </p>
          )}
          <div className="abh-bar" aria-hidden="true"><span style={{ width: `${(elapsed / TOTAL) * 100}%` }} /></div>
        </div>
      </div>
      <div className="mindful-actions">
        {!done && (
          <button type="button" className="btn btn-primary" onClick={() => { setBegun(true); setRunning((r) => !r); }}>
            <Icon name="clock" /> {l(running ? SELF_MARMA_TEXT.pause : fresh ? SELF_MARMA_TEXT.start : SELF_MARMA_TEXT.resume)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={back}>
            <Icon name="left" /> {l(SELF_MARMA_TEXT.back)}
          </button>
        )}
        {!fresh && !done && (
          <button type="button" className="btn btn-secondary" onClick={() => jump(ENDS[index]!)}>
            <Icon name="right" /> {l(SELF_MARMA_TEXT.next)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(SELF_MARMA_TEXT.restart)}
          </button>
        )}
      </div>
      <ol className="mindful-steps">
        {SELF_MARMA_STEPS.map((s, i) => (
          <li key={s.id} className={!fresh && i === index && !done ? 'now' : !fresh && (i < index || done) ? 'past' : ''} aria-current={!fresh && i === index && !done ? 'step' : undefined}>
            <b>{l(s.title)}</b> <span className="muted">{mmss(s.seconds)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
