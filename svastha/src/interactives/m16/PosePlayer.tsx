/**
 * 16.3 Pose Sequence Player: the three fifteen-minute sequences of Lesson 16.3, played pose by pose with a timer, a
 * breath count, a cue and an easier version. The learner's dosha's sequence comes first. Flows move with the breath:
 * Cat and Cow and the arm raises change with each half-breath, and the Sun Salutation steps through its positions at
 * the sequence's pace, the leading leg changing each half-round. One-sided poses are drawn on the side being practised.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import {
  FLOW_NAMES, PLAYER_TEXT, POSE_NAMES, SEQUENCES, SIDE_TEXT, SURYA_STEPS, SURYA_TEXT, type FlowId, type PoseName, type SequenceStep,
} from '@/content/visuals/m16';
import { BREATH_TONE, mirrorFor, mmss, sideKind, stepPose } from '@/diagrams/m16';
import { SaName, useHasSaName } from '@/ui/SaName';
import { useFocus, useL, useReducedMotion } from '@/app/hooks';
import { POSE_BOX, PoseFigure, usePoseGlide } from '@/art/poses';
import { Icon } from '@/ui/Icon';
import { doshaClass, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const isFlow = (p: SequenceStep['pose']): p is FlowId => p === 'cat-cow' || p === 'arm-raise' || p === 'sun';
const nameOf = (s: SequenceStep): PoseName => (isFlow(s.pose) ? FLOW_NAMES[s.pose] : POSE_NAMES[s.pose]);
/** A countdown: whole seconds, rounded up, so it shows 0:00 only at the end. */
const left = (s: number) => mmss(Math.ceil(Math.max(0, s)));

export default function PosePlayer() {
  const { t } = useTranslation();
  const l = useL();
  const hasSa = useHasSaName();
  const still = useReducedMotion();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const choices = mine ? [mine, ...DOSHAS.filter((d) => d !== mine)] : DOSHAS;
  const [dosha, setDosha] = useState<Dosha>(choices[0]!);
  const seq = SEQUENCES[dosha];
  const plan = seq.steps;
  const ends = useMemo(() => plan.reduce<number[]>((acc, s) => [...acc, (acc.at(-1) ?? 0) + s.seconds], []), [plan]);
  const total = ends.at(-1) ?? 0;
  const starts = ends.map((e, i) => e - plan[i]!.seconds);

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [begun, setBegun] = useState(false);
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
    }, 200);
    return () => clearInterval(id);
    // The clock restarts from the current time whenever it is started; a jump moves its starting point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const done = elapsed >= total;
  const index = done ? plan.length - 1 : Math.max(0, ends.findIndex((e) => elapsed < e));
  const step = plan[index]!;
  const into = Math.max(0, elapsed - starts[index]!);
  // Flows change with each half-breath, or with each position of the Sun Salutation.
  const beat = step.pose === 'sun' ? (step.pace ?? 4) : seq.breath / 2;
  const phase = isFlow(step.pose) && !done ? Math.floor(into / beat) : 0;
  const pose = usePoseGlide(stepPose(step, dosha, phase), isFlow(step.pose) ? Math.min(900, beat * 600) : 900, still);
  const name = nameOf(step);
  const fresh = !begun;
  const sun = step.pose === 'sun' ? SURYA_STEPS[phase % SURYA_STEPS.length]! : null;

  const jump = (to: number) => {
    const at = Math.max(0, Math.min(total, to));
    setBegun(true);
    setElapsed(at);
    if (started.current) started.current = { at: performance.now(), from: at };
    if (at >= total) setRunning(false);
  };
  // Back goes to the start of this pose, or to the pose before if this one has only just begun.
  const back = () => jump(elapsed - starts[index]! > 3 || index === 0 ? starts[index]! : starts[index - 1]!);
  const restart = () => {
    setRunning(false);
    setBegun(false);
    setElapsed(0);
    started.current = null;
  };
  const choose = (d: Dosha) => {
    restart();
    setDosha(d);
  };
  const toggle = () => {
    setBegun(true);
    setRunning((r) => !r);
  };
  const sideText = (s: SequenceStep) => (s.side ? l(SIDE_TEXT[sideKind(s.pose)][s.side]) : null);

  return (
    <div className="pp-ix">
      <p className="label">{l(PLAYER_TEXT.sequence)}{mine && <span className="muted"> · {l(PLAYER_TEXT.yours)}</span>}</p>
      <Segmented
        label={l(PLAYER_TEXT.sequence)}
        value={dosha}
        options={choices.map((d) => ({ value: d, label: `${t(`dosha.${d}`)}: ${l(SEQUENCES[d].title)}` }))}
        onChange={choose}
      />
      <p className="hint">{l(seq.aim)}</p>
      <div className={`pose-top ${doshaClass(dosha)}`}>
        <div className="pose-stage">
          <svg viewBox={`0 0 ${POSE_BOX} ${POSE_BOX}`} role="img" aria-label={fill(l(PLAYER_TEXT.figure), { name: [l(name.name), sideText(step)].filter(Boolean).join(', ') })}>
            <PoseFigure pose={pose} mirror={mirrorFor(step.pose, step.side)} />
          </svg>
        </div>
        <div className="pose-now">
          <p className="label">{fill(l(PLAYER_TEXT.step), { n: index + 1, total: plan.length })}</p>
          <h3 aria-live="polite">{l(name.name)}{step.side && <span className="pose-side">, {sideText(step)}</span>}</h3>
          {hasSa(name, l(name.name)) && (
            <p className="pose-sa">
              <SaName iast={name.iast} deva={name.deva} beside={l(name.name)} />
            </p>
          )}
          <p className="muted">
            {step.pose === 'sun'
              ? fill(l(PLAYER_TEXT.rounds), { n: step.rounds ?? 1, p: (phase % SURYA_STEPS.length) + 1 })
              : fill(l(PLAYER_TEXT.breaths), { n: Math.max(1, Math.round(step.seconds / seq.breath)) })}
            {sun && !fresh && !done && (
              <span style={{ color: BREATH_TONE[sun.breath] }}> · {l(SURYA_TEXT.breath[sun.breath])}</span>
            )}
          </p>
          <p>{fresh ? l(PLAYER_TEXT.ready) : done ? l(PLAYER_TEXT.done) : l(step.cue)}</p>
          {!done && <p className="pose-mod"><b>{l(PLAYER_TEXT.easier)}</b> {l(step.mod)}</p>}
          {!fresh && !done && (
            <p className="muted">
              {fill(l(PLAYER_TEXT.left), { time: left(ends[index]! - elapsed) })} · {fill(l(PLAYER_TEXT.total), { time: left(total - elapsed) })}
            </p>
          )}
          <div className="abh-bar" aria-hidden="true"><span style={{ width: `${(elapsed / total) * 100}%` }} /></div>
        </div>
      </div>
      <div className="mindful-actions">
        {!done && (
          <button type="button" className="btn btn-primary" onClick={toggle}>
            <Icon name="clock" /> {l(running ? PLAYER_TEXT.pause : fresh ? PLAYER_TEXT.start : PLAYER_TEXT.resume)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={back}>
            <Icon name="left" /> {l(PLAYER_TEXT.back)}
          </button>
        )}
        {!done && (
          <button type="button" className="btn btn-secondary" onClick={() => jump(ends[index]!)}>
            <Icon name="right" /> {l(PLAYER_TEXT.next)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(PLAYER_TEXT.restart)}
          </button>
        )}
      </div>
      <ol className="mindful-steps">
        {plan.map((s, i) => {
          const now = !fresh && i === index && !done;
          return (
            <li key={i} className={now ? 'now' : !fresh && (i < index || done) ? 'past' : ''} aria-current={now ? 'step' : undefined}>
              <b>{l(nameOf(s).name)}</b>{s.side && <span>, {sideText(s)}</span>} <span className="muted">{mmss(s.seconds)}</span>
            </li>
          );
        })}
      </ol>
      <p className="hint cm-care"><Icon name="alert" className="icon-sm" /> {l(PLAYER_TEXT.care)}</p>
      <p className="hint">{fill(l(PLAYER_TEXT.note), { s: seq.breath })}</p>
    </div>
  );
}
