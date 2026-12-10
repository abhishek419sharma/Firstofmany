/**
 * 16.4 Breath Pacer: a circle that grows as you breathe in, stays full while you hold and shrinks as you breathe out,
 * with the count, for the breathing practices of Lesson 16.4. Alternate-nostril breathing shows which nostril is open.
 * Skull-shining breath is paced as quick breaths out with a rest between rounds, and its cautions must be answered
 * first. Learners can set their own counts, with a short hold if they wish. With reduced motion the circle stays still
 * and a bar fills through each phase instead.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BREATH_BY_DOSHA, BREATH_ORDER, BREATHS, KAPALABHATI_CHECKS, PACER_LENGTHS, PACER_TEXT, type BreathId, type BreathPattern, type Side,
} from '@/content/visuals/m16';
import { mmss } from '@/diagrams/m16';
import { SaName, useHasSaName } from '@/ui/SaName';
import { useFocus, useL, useReducedMotion } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { Safety, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

type Phase = 'in' | 'hold' | 'out' | 'stroke' | 'rest';
type Moment = { phase: Phase; into: number; length: number; breath: number; round: number };

/** Where a pattern is `t` seconds in: the phase, how far into it, and which breath or round. */
export function momentOf(p: BreathPattern, t: number): Moment {
  if (p.kind === 'paced') {
    const cycle = p.in + p.hold + p.out;
    const breath = Math.floor(t / cycle);
    const u = t - breath * cycle;
    if (u < p.in) return { phase: 'in', into: u, length: p.in, breath, round: 0 };
    if (u < p.in + p.hold) return { phase: 'hold', into: u - p.in, length: p.hold, breath, round: 0 };
    return { phase: 'out', into: u - p.in - p.hold, length: p.out, breath, round: 0 };
  }
  const work = p.count * p.every;
  const round = Math.floor(t / (work + p.rest));
  const u = t - round * (work + p.rest);
  if (u < work) {
    const n = Math.floor(u / p.every);
    return { phase: 'stroke', into: u - n * p.every, length: p.every, breath: n, round };
  }
  return { phase: 'rest', into: u - work, length: p.rest, breath: 0, round };
}

/** The length of a session: whole breaths filling the minutes chosen, or every round of the strokes. */
export function sessionLength(p: BreathPattern, minutes: number) {
  if (p.kind === 'strokes') return p.rounds * (p.count * p.every + p.rest);
  const cycle = p.in + p.hold + p.out;
  return Math.max(1, Math.round((minutes * 60) / cycle)) * cycle;
}

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
/** How full the circle is, from 0 to 1. */
function fullness(m: Moment) {
  const x = m.length ? Math.min(1, m.into / m.length) : 1;
  switch (m.phase) {
    case 'in': return ease(x);
    case 'hold': return 1;
    case 'out': return 1 - ease(x);
    // A sharp breath out in the first quarter of each beat, then a passive breath in.
    case 'stroke': return x < 0.25 ? 0.8 - (x / 0.25) * 0.3 : 0.5 + ((x - 0.25) / 0.75) * 0.3;
    default: return 0.45;
  }
}

export default function BreathPacer() {
  const { t } = useTranslation();
  const l = useL();
  const hasSa = useHasSaName();
  const still = useReducedMotion();
  const legendId = useId();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const suggested = mine ? BREATH_BY_DOSHA[mine] : [];
  const choices: BreathId[] = [...suggested, ...BREATH_ORDER.filter((id) => !suggested.includes(id))];
  const [id, setId] = useState<BreathId>(choices[0]!);
  const practice = BREATHS[id];
  const [minutes, setMinutes] = useState(3);
  const [own, setOwn] = useState<{ in: number; hold: number; out: number } | null>(null);
  const pattern: BreathPattern = practice.pattern.kind === 'paced' && own ? { kind: 'paced', ...own } : practice.pattern;
  const total = sessionLength(pattern, minutes);

  // The cautions for skull-shining breath: answered once per visit.
  const [ticked, setTicked] = useState<number[]>([]);
  const [none, setNone] = useState(false);
  const [answered, setAnswered] = useState(false);
  const gated = !!practice.gated;
  const blocked = gated && answered && ticked.length > 0;
  const open = !gated || (answered && !blocked);

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [begun, setBegun] = useState(false);
  const started = useRef<{ at: number; from: number } | null>(null);

  useEffect(() => {
    if (!running) return;
    started.current = { at: performance.now(), from: elapsed };
    let frame = 0;
    const tick = () => {
      const s = started.current;
      if (!s) return;
      const next = Math.min(total, s.from + (performance.now() - s.at) / 1000);
      setElapsed(next);
      if (next >= total) setRunning(false);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // The clock restarts from the current time whenever it is started.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const reset = () => {
    setRunning(false);
    setBegun(false);
    setElapsed(0);
    started.current = null;
  };
  const choose = (next: BreathId) => {
    reset();
    setOwn(null);
    setId(next);
  };
  const setCount = (k: 'in' | 'hold' | 'out', v: number) => {
    reset();
    const base = practice.pattern.kind === 'paced' ? practice.pattern : { in: 4, hold: 0, out: 4 };
    setOwn({ in: own?.in ?? base.in, hold: own?.hold ?? base.hold, out: own?.out ?? base.out, [k]: v });
  };
  const toggle = () => {
    setBegun(true);
    setRunning((r) => !r);
  };

  const done = elapsed >= total;
  const m = momentOf(pattern, Math.min(elapsed, total - 0.001));
  const fresh = !begun;
  // Alternate nostrils: in through the left, out through the right, in through the right, out through the left.
  const nostril: Side | null = practice.nostrils && !fresh && !done && m.phase !== 'hold' ? (m.phase === 'in') === (m.breath % 2 === 0) ? 'left' : 'right' : null;
  const phaseName =
    m.phase === 'in' && practice.inLabel ? l(practice.inLabel)
    : m.phase === 'out' && practice.outLabel ? l(practice.outLabel)
    : l(PACER_TEXT.phase[m.phase]);
  const shown = fresh || done ? '' : nostril ? fill(l(PACER_TEXT.through), { phase: l(PACER_TEXT.phase[m.phase]), nostril: l(PACER_TEXT.nostril[nostril]) }) : phaseName;
  const count =
    fresh || done ? ''
    : m.phase === 'stroke' ? String(m.breath + 1)
    : m.phase === 'rest' ? String(Math.ceil(m.length - m.into))
    : String(Math.min(m.length, Math.floor(m.into) + 1));
  const r = still || fresh || done ? 62 : 30 + 60 * fullness(m);
  const strokes = pattern.kind === 'strokes' ? pattern : null;

  return (
    <div className="bp-ix">
      <p className="label">{l(PACER_TEXT.practice)}</p>
      <div className="bp-choices" role="group" aria-label={l(PACER_TEXT.practice)}>
        {choices.map((c) => (
          <button key={c} type="button" className="chip-btn" aria-pressed={c === id} onClick={() => choose(c)}>
            {suggested.includes(c) && <Icon name="star" className="icon-sm" />} {l(BREATHS[c].name)}
          </button>
        ))}
      </div>
      {mine && <p className="hint"><Icon name="star" className="icon-sm" /> {fill(l(PACER_TEXT.suggested), { dosha: t(`dosha.${mine}`) })}</p>}

      <div className="bp-about">
        <h3>
          {l(practice.name)}
          {hasSa(practice, l(practice.name)) && <> · <SaName iast={practice.iast} deva={practice.deva} beside={l(practice.name)} /></>}
        </h3>
        <p>{l(practice.what)}</p>
        <ol>{practice.how.map((h, i) => <li key={i}>{l(h)}</li>)}</ol>
      </div>
      {practice.care && <Safety text={practice.care} />}

      {gated && !answered && (
        <div className="bp-gate">
          <fieldset className="fasting-checks" aria-describedby={legendId}>
            <legend className="label">{l(PACER_TEXT.gateTitle)}</legend>
            <p id={legendId}>{l(PACER_TEXT.gateText)}</p>
            {KAPALABHATI_CHECKS.map((c, i) => (
              <label key={i} className="check">
                <input
                  type="checkbox"
                  checked={ticked.includes(i)}
                  onChange={(e) => {
                    setNone(false);
                    setTicked(e.target.checked ? [...ticked, i] : ticked.filter((x) => x !== i));
                  }}
                />
                <span>{l(c)}</span>
              </label>
            ))}
            <label className="check check-none">
              <input type="checkbox" checked={none} onChange={(e) => { setNone(e.target.checked); if (e.target.checked) setTicked([]); }} />
              <span>{l(PACER_TEXT.none)}</span>
            </label>
          </fieldset>
          <button type="button" className="btn btn-primary" disabled={!none && ticked.length === 0} onClick={() => setAnswered(true)}>
            <Icon name="right" /> {l(PACER_TEXT.proceed)}
          </button>
        </div>
      )}
      {blocked && (
        <div className="bp-gate">
          <Safety text={PACER_TEXT.blocked} />
          <button type="button" className="btn btn-secondary" onClick={() => { setAnswered(false); setTicked([]); setNone(false); }}>
            <Icon name="undo" /> {l(PACER_TEXT.again)}
          </button>
        </div>
      )}

      {open && (
        <>
          {pattern.kind === 'paced' && (
            <div className="bp-setup">
              <div>
                <p className="label">{l(PACER_TEXT.length)}</p>
                <Segmented
                  label={l(PACER_TEXT.length)}
                  value={String(minutes)}
                  options={PACER_LENGTHS.map((n) => ({ value: String(n), label: fill(l(PACER_TEXT.minutes), { n }) }))}
                  onChange={(v) => { reset(); setMinutes(Number(v)); }}
                />
              </div>
              <details className="bp-own">
                <summary>{l(PACER_TEXT.custom)}</summary>
                {(['in', 'hold', 'out'] as const).map((k) => {
                  const range = k === 'in' ? [2, 8] : k === 'hold' ? [0, 4] : [2, 10];
                  const value = pattern[k];
                  return (
                    <label key={k} className="bp-count">
                      <span>{l(k === 'in' ? PACER_TEXT.inCount : k === 'hold' ? PACER_TEXT.holdCount : PACER_TEXT.outCount)}</span>
                      <input type="range" min={range[0]} max={range[1]} step={1} value={value} onChange={(e) => setCount(k, Number(e.target.value))} />
                      <output>{fill(l(PACER_TEXT.seconds), { n: value })}</output>
                    </label>
                  );
                })}
                <p className="hint">{l(PACER_TEXT.holdNote)}</p>
              </details>
            </div>
          )}

          <div className="bp-stage">
            <svg viewBox="0 0 200 200" className="bp-circle" role="img" aria-label={done ? l(PACER_TEXT.done) : fresh ? l(PACER_TEXT.ready) : `${shown} ${count}`.trim()}>
              <circle cx="100" cy="100" r="92" fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="2 5" />
              <circle cx="100" cy="100" r="30" fill="none" stroke="var(--line)" strokeWidth="1" />
              <circle cx="100" cy="100" r={r.toFixed(1)} fill={m.phase === 'stroke' || m.phase === 'out' ? 'var(--neem-tint)' : 'var(--indigo-tint)'}
                stroke={m.phase === 'stroke' || m.phase === 'out' ? 'var(--neem)' : 'var(--indigo)'} strokeWidth="2" />
              {!fresh && !done && (
                <text x="100" y="112" textAnchor="middle" className="bp-count-text">{count}</text>
              )}
            </svg>
            <div className="bp-now">
              <p className="bp-phase" aria-live="off">{done ? l(PACER_TEXT.done) : fresh ? l(PACER_TEXT.ready) : shown}</p>
              {practice.nostrils && !fresh && !done && <Nostrils open={nostril} label={l(PACER_TEXT.nostrilFigure)} />}
              {still && !fresh && !done && (
                <div className="abh-bar" aria-hidden="true"><span style={{ width: `${Math.min(1, m.into / (m.length || 1)) * 100}%` }} /></div>
              )}
              <p className="muted">
                {strokes
                  ? <>{fill(l(PACER_TEXT.strokes), { n: strokes.count, rest: strokes.rest })}{!fresh && !done && <> · {fill(l(PACER_TEXT.round), { n: m.round + 1, total: strokes.rounds })}</>}</>
                  : pattern.kind === 'paced' && fill(l(PACER_TEXT.counts), { in: pattern.in, hold: pattern.hold, out: pattern.out })}
                {!fresh && !done && <> · {fill(l(PACER_TEXT.left), { time: mmss(Math.ceil(total - elapsed)) })}</>}
              </p>
            </div>
          </div>
          <div className="mindful-actions">
            {!done && (
              <button type="button" className="btn btn-primary" onClick={toggle}>
                <Icon name="clock" /> {l(running ? PACER_TEXT.pause : fresh ? PACER_TEXT.start : PACER_TEXT.resume)}
              </button>
            )}
            {!fresh && (
              <button type="button" className="btn btn-secondary" onClick={reset}>
                <Icon name="undo" /> {l(PACER_TEXT.stop)}
              </button>
            )}
          </div>
        </>
      )}
      <p className="hint cm-care"><Icon name="alert" className="icon-sm" /> {l(PACER_TEXT.care)}</p>
    </div>
  );
}

/** Two nostrils seen from below: the open one ringed in indigo, the closed one with a fingertip over it. */
function Nostrils({ open, label }: { open: Side | null; label: string }) {
  const l = useL();
  const state = open ? fill(l(PACER_TEXT.open), { side: l(PACER_TEXT.nostril[open]) }) : '';
  // The learner's left nostril is on our right as we face them.
  const nostril = (side: Side, cx: number) => {
    const on = open === side;
    return (
      <g key={side}>
        <ellipse cx={cx} cy="34" rx="9" ry="6" fill={on ? 'var(--indigo-tint)' : 'var(--paper-sunk)'} stroke={on ? 'var(--indigo)' : 'var(--line-strong)'} strokeWidth="1.6" />
        {!on && <circle cx={cx} cy="34" r="7" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1.2" />}
      </g>
    );
  };
  return (
    <svg viewBox="0 0 80 52" className="bp-nose" role="img" aria-label={fill(label, { state })}>
      <path d="M40 6C33 14 26 22 22 30c-4 8 2 15 10 15h16c8 0 14-7 10-15-4-8-11-16-18-24Z" fill="none" stroke="var(--ink-subtle)" strokeWidth="1.4" />
      {nostril('right', 31)}
      {nostril('left', 49)}
    </svg>
  );
}
