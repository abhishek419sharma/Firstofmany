/**
 * 10.5 Mindful bite: a guided five minutes with one bite of food, in seven timed steps, with a ring that fills as the
 * minutes pass. Start, pause, skip to the next step or start again; the step's name is announced when it changes.
 */
import { useEffect, useRef, useState } from 'react';
import { MINDFUL_STEPS, MINDFUL_TEXT } from '@/content/visuals/m10';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';

const TOTAL = MINDFUL_STEPS.reduce((n, s) => n + s.seconds, 0);
/** The second at which each step ends. */
const ENDS = MINDFUL_STEPS.reduce<number[]>((acc, s) => [...acc, (acc.at(-1) ?? 0) + s.seconds], []);
const mmss = (s: number) => {
  const n = Math.max(0, Math.ceil(s));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
};

export default function MindfulBite() {
  const l = useL();
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  /** Whether the exercise has begun: a pause straight after Start still counts as begun. */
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
    // The interval restarts from the current time whenever the timer is started or a step is skipped.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const done = elapsed >= TOTAL;
  const index = done ? MINDFUL_STEPS.length - 1 : ENDS.findIndex((e) => elapsed < e);
  const step = MINDFUL_STEPS[index]!;
  const stepLeft = ENDS[index]! - elapsed;
  const fresh = !begun;

  const skip = () => {
    const to = Math.min(TOTAL, ENDS[index]!);
    setElapsed(to);
    if (started.current) started.current = { at: performance.now(), from: to };
    if (to >= TOTAL) setRunning(false);
  };
  const restart = () => { setRunning(false); setBegun(false); setElapsed(0); started.current = null; };

  const R = 52, C = 2 * Math.PI * R;
  return (
    <div className="mindful-ix">
      <div className="mindful-top">
        <svg viewBox="0 0 120 120" className="mindful-ring" aria-hidden="true" focusable="false">
          <circle cx="60" cy="60" r={R} fill="none" stroke="var(--line)" strokeWidth="9" />
          {elapsed > 0 && (
            <circle cx="60" cy="60" r={R} fill="none" stroke="var(--neem)" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(C * elapsed) / TOTAL} ${C}`} transform="rotate(-90 60 60)" />
          )}
          <text x="60" y="58" textAnchor="middle" style={{ font: '700 20px var(--f-body)', fill: 'var(--ink)' }}>{mmss(TOTAL - elapsed)}</text>
          <text x="60" y="76" textAnchor="middle" style={{ font: '600 10.5px var(--f-body)', fill: 'var(--ink-muted)' }}>{index + 1} / {MINDFUL_STEPS.length}</text>
        </svg>
        <div className="mindful-now">
          <p className="label">{fill(l(MINDFUL_TEXT.step), { n: index + 1, total: MINDFUL_STEPS.length })}</p>
          <h3 aria-live="polite">{l(step.title)}</h3>
          <p>{fresh ? l(MINDFUL_TEXT.ready) : done ? l(MINDFUL_TEXT.done) : l(step.text)}</p>
          {!fresh && !done && (
            <p className="muted">
              {fill(l(MINDFUL_TEXT.left), { time: mmss(stepLeft) })} · {fill(l(MINDFUL_TEXT.total), { time: mmss(TOTAL - elapsed) })}
            </p>
          )}
        </div>
      </div>
      <div className="mindful-actions">
        {!done && (
          <button type="button" className="btn btn-primary" onClick={() => { setBegun(true); setRunning((r) => !r); }}>
            <Icon name="clock" /> {l(running ? MINDFUL_TEXT.pause : fresh ? MINDFUL_TEXT.start : MINDFUL_TEXT.resume)}
          </button>
        )}
        {!fresh && !done && (
          <button type="button" className="btn btn-secondary" onClick={skip}>
            <Icon name="right" /> {l(MINDFUL_TEXT.next)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(MINDFUL_TEXT.restart)}
          </button>
        )}
      </div>
      <h3 className="label">{l(MINDFUL_TEXT.steps)}</h3>
      <ol className="mindful-steps">
        {MINDFUL_STEPS.map((s, i) => (
          <li key={s.id} className={!fresh && i === index && !done ? 'now' : !fresh && (i < index || done) ? 'past' : ''} aria-current={!fresh && i === index && !done ? 'step' : undefined}>
            <b>{l(s.title)}</b> <span className="muted">{mmss(s.seconds)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
