/**
 * 16.2 Animated Surya Namaskar: the twelve positions of a half-round, then the same with the other leg leading, on one
 * line figure that glides from position to position. Each position shows its name, its breath and a cue. The pace
 * (slow for vata, moderate for pitta, brisk for kapha) sets the seconds for each position; in step-by-step mode the
 * learner moves on when ready. With reduced motion the figure changes without gliding.
 */
import { useEffect, useRef, useState } from 'react';
import { POSE_NAMES, SURYA_PACE_ORDER, SURYA_PACES, SURYA_STEPS, SURYA_TEXT, type SuryaPaceId } from '@/content/visuals/m16';
import { BREATH_TONE, LEADS, suryaPose } from '@/diagrams/m16';
import { SaName, useHasSaName } from '@/ui/SaName';
import { useFocus, useL, useReducedMotion } from '@/app/hooks';
import { POSE_BOX, POSES, PoseFigure, usePoseGlide } from '@/art/poses';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

const PER_HALF = SURYA_STEPS.length;
/** A full round: each leg leads one half-round. */
const COUNT = PER_HALF * 2;

export default function SuryaNamaskar() {
  const l = useL();
  const hasSa = useHasSaName();
  const still = useReducedMotion();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const [pace, setPace] = useState<SuryaPaceId>(() => SURYA_PACE_ORDER.find((p) => SURYA_PACES[p].dosha === mine) ?? 'moderate');
  const [mode, setMode] = useState<'play' | 'step'>('play');
  const sec = SURYA_PACES[pace].seconds;
  const total = COUNT * sec;

  // Play mode runs on a clock; step mode keeps a position of its own.
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [begun, setBegun] = useState(false);
  const [at, setAt] = useState(0);
  const started = useRef<{ at: number; from: number } | null>(null);

  useEffect(() => {
    if (!running) return;
    started.current = { at: performance.now(), from: elapsed };
    const id = setInterval(() => {
      const s = started.current;
      if (!s) return;
      const next = Math.min(total, s.from + (performance.now() - s.at) / 1000);
      setElapsed(next);
      if (next >= total) setRunning(false);
    }, 100);
    return () => clearInterval(id);
    // The clock restarts from the current time whenever it is started; a jump moves its starting point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, total]);

  const playing = mode === 'play';
  const done = playing ? elapsed >= total : false;
  const index = playing ? Math.min(COUNT - 1, Math.floor(elapsed / sec)) : at;
  const half = Math.floor(index / PER_HALF);
  const step = SURYA_STEPS[index % PER_HALF]!;
  const poseId = suryaPose(step.pose, half);
  const name = POSE_NAMES[poseId];
  const lead = l(SURYA_TEXT[LEADS[half]!]);
  const pose = usePoseGlide(POSES[poseId], playing ? Math.min(1100, sec * 550) : 800, still);
  const fresh = playing && !begun;
  const lastStep = !playing && at === COUNT - 1;

  const jump = (i: number) => {
    const to = Math.max(0, Math.min(COUNT - 1, i));
    if (!playing) {
      setAt(to);
      return;
    }
    setBegun(true);
    setElapsed(to * sec);
    if (started.current) started.current = { at: performance.now(), from: to * sec };
  };
  const changePace = (p: SuryaPaceId) => {
    const from = index * SURYA_PACES[p].seconds;
    setPace(p);
    setElapsed(done ? 0 : from);
    if (started.current) started.current = { at: performance.now(), from: done ? 0 : from };
  };
  const changeMode = (m: 'play' | 'step') => {
    if (m === mode) return;
    setRunning(false);
    if (m === 'step') setAt(done ? 0 : index);
    else {
      setElapsed(at * sec);
      setBegun(at > 0);
    }
    setMode(m);
  };
  const restart = () => {
    setRunning(false);
    setBegun(false);
    setElapsed(0);
    setAt(0);
    started.current = null;
  };
  const toggle = () => {
    setBegun(true);
    setRunning((r) => !r);
  };

  return (
    <div className="sn-ix">
      <div className="sn-controls">
        <div>
          <p className="label">{l(SURYA_TEXT.pace)}</p>
          <Segmented
            label={l(SURYA_TEXT.pace)}
            value={pace}
            options={SURYA_PACE_ORDER.map((p) => ({ value: p, label: l(SURYA_PACES[p].label) }))}
            onChange={changePace}
          />
        </div>
        <div>
          <p className="label">{l(SURYA_TEXT.mode)}</p>
          <Segmented
            label={l(SURYA_TEXT.mode)}
            value={mode}
            options={[{ value: 'play', label: l(SURYA_TEXT.play) }, { value: 'step', label: l(SURYA_TEXT.step) }]}
            onChange={changeMode}
          />
        </div>
      </div>
      <p className="hint">{l(SURYA_PACES[pace].text)}</p>
      <div className="pose-top">
        <div className="pose-stage">
          <svg viewBox={`0 0 ${POSE_BOX} ${POSE_BOX}`} role="img" aria-label={fill(l(SURYA_TEXT.figure), { n: (index % PER_HALF) + 1, name: l(name.name) })}>
            <PoseFigure pose={pose} />
          </svg>
        </div>
        <div className="pose-now">
          <p className="label">
            {fill(l(SURYA_TEXT.position), { n: (index % PER_HALF) + 1 })} · {fill(l(SURYA_TEXT.half), { n: half + 1, lead })}
          </p>
          <h3 aria-live={playing ? undefined : 'polite'}>{l(name.name)}</h3>
          {hasSa(name, l(name.name)) && (
            <p className="pose-sa">
              <SaName iast={name.iast} deva={name.deva} beside={l(name.name)} />
            </p>
          )}
          <p className="pose-breath" style={{ color: BREATH_TONE[step.breath] }}>
            <Icon name={step.breath === 'in' ? 'up' : step.breath === 'out' ? 'down' : 'clock'} className="icon-sm" /> {l(SURYA_TEXT.breath[step.breath])}
          </p>
          <p>{fresh ? l(SURYA_TEXT.ready) : done || lastStep ? `${fill(l(step.cue), { lead })} ${l(SURYA_TEXT.done)}` : fill(l(step.cue), { lead })}</p>
          <div className="abh-bar" aria-hidden="true">
            <span style={{ width: `${(playing ? elapsed / total : (at + 1) / COUNT) * 100}%` }} />
          </div>
        </div>
      </div>
      <div className="mindful-actions">
        {playing && !done && (
          <button type="button" className="btn btn-primary" onClick={toggle}>
            <Icon name="clock" /> {l(running ? SURYA_TEXT.pause : fresh ? SURYA_TEXT.start : SURYA_TEXT.resume)}
          </button>
        )}
        <button type="button" className="btn btn-secondary" onClick={() => jump(index - 1)} disabled={index === 0}>
          <Icon name="left" /> {l(SURYA_TEXT.prev)}
        </button>
        <button type="button" className={`btn ${playing ? 'btn-secondary' : 'btn-primary'}`} onClick={() => jump(index + 1)} disabled={index === COUNT - 1}>
          <Icon name="right" /> {l(SURYA_TEXT.next)}
        </button>
        {(begun || at > 0) && (
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(SURYA_TEXT.restart)}
          </button>
        )}
      </div>
      <ol className="sn-dots">
        {SURYA_STEPS.map((s, i) => {
          const id = suryaPose(s.pose, half);
          const now = i === index % PER_HALF;
          return (
            <li key={i}>
              <button
                type="button"
                className={now ? 'now' : undefined}
                aria-current={now ? 'step' : undefined}
                aria-label={fill(l(SURYA_TEXT.figure), { n: i + 1, name: l(POSE_NAMES[id].name) })}
                onClick={() => jump(half * PER_HALF + i)}
              >
                {i + 1}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="hint cm-care"><Icon name="alert" className="icon-sm" /> {l(SURYA_TEXT.care)}</p>
      <p className="hint">{l(SURYA_TEXT.note)}</p>
    </div>
  );
}
