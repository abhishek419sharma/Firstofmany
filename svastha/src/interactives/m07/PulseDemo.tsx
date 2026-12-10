/**
 * 7.4 Pulse demo: choose a dosha to see where later texts say its pulse is felt (the Wrist art) and a moving trace
 * of the movement they describe: quick, thin and irregular like a snake for Vata, strong and jumping like a frog for
 * Pitta, slow and full like a swan for Kapha. An illustration, not a recording. Below it, a 30-second timer to count
 * one's own resting pulse: the everyday check anyone can make. The trace stops when less motion is asked for, or
 * with the pause button.
 */
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { PULSE_TEXT, PULSES } from '@/content/visuals/m07';
import { FINGER_X, Wrist } from '@/art/wrist';
import { useNotify } from '@/app/notify';
import { useL, useSanskrit, useLoopTime, useReducedMotion } from '@/app/hooks';
import { Segmented } from '@/ui/kit';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const PERIOD = 4;
/** The trace repeats every 360 units, the width of the picture, so it scrolls without a seam. */
const SPAN = 360;
const BASE = 82;
const COUNT_SECONDS = 30;

type Beat = { x: number; a: number };
/** Where the beats fall in one span, and how tall each is: irregular for Vata, even for Pitta and Kapha. */
const BEATS: Record<Dosha, Beat[]> = {
  vata: [0, 38, 92, 126, 180, 228, 262, 316].map((x, k) => ({ x, a: [34, 22, 38, 25, 31, 20, 36, 27][k]! })),
  pitta: [0, 60, 120, 180, 240, 300].map((x) => ({ x, a: 58 })),
  kapha: [0, 90, 180, 270].map((x) => ({ x, a: 46 })),
};

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');

/** The height of the trace at x: thin peaks on a wavy line for Vata, a sharp rise and a slower fall for Pitta, broad swells for Kapha. */
function height(d: Dosha, x: number) {
  let y = d === 'vata' ? 5 * Math.sin((2 * Math.PI * x) / 60) : 0;
  for (const b of BEATS[d]) {
    for (const shift of [-SPAN, 0, SPAN]) {
      const dx = x - b.x - shift;
      if (Math.abs(dx) > 70) continue;
      if (d === 'vata') y += b.a * Math.exp(-((dx / 6) ** 2));
      else if (d === 'pitta') y += b.a * (dx < 0 ? Math.exp(-((dx / 3.5) ** 2)) : Math.exp(-((dx / 10) ** 2))) + 0.22 * b.a * Math.exp(-(((dx - 22) / 5) ** 2));
      else y += b.a * Math.exp(-((dx / 19) ** 2));
    }
  }
  return y;
}

function trace(d: Dosha, offset: number) {
  let path = '';
  for (let x = 0; x <= SPAN; x += 2) {
    const u = (((x + offset) % SPAN) + SPAN) % SPAN;
    path += `${x ? 'L' : 'M'}${x} ${(BASE - height(d, u)).toFixed(1)}`;
  }
  return path;
}

type Phase = 'idle' | 'counting' | 'done';

/** A 30-second timer to count one's own resting pulse, and the beats a minute that works out to. */
function OwnPulse() {
  const l = useL();
  const announce = useNotify((s) => s.announce);
  const [phase, setPhase] = useState<Phase>('idle');
  const [left, setLeft] = useState(COUNT_SECONDS);
  const [beats, setBeats] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const T = PULSE_TEXT.own;

  useEffect(() => {
    if (phase !== 'counting') return;
    const end = Date.now() + COUNT_SECONDS * 1000;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) setPhase('done');
    }, 200);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'done') return;
    announce(l(T.done));
    input.current?.focus();
  }, [phase, announce, l, T.done]);

  const start = () => {
    setBeats('');
    setLeft(COUNT_SECONDS);
    setPhase('counting');
  };
  const n = Number(beats);
  const valid = beats.trim() !== '' && Number.isInteger(n) && n >= 5 && n <= 120;

  return (
    <section className="pulse-own">
      <h3 className="label">{l(T.title)}</h3>
      <p>{l(T.how)}</p>
      {phase === 'idle' && (
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={start}>{l(T.start)}</button>
        </div>
      )}
      {phase === 'counting' && (
        <>
          <p className="pulse-timer" role="timer">{fill(l(T.counting), { s: String(left) })}</p>
          <div className="pulse-progress" aria-hidden="true">
            <span style={{ width: `${((COUNT_SECONDS - left) / COUNT_SECONDS) * 100}%` }} />
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn-secondary" onClick={() => setPhase('idle')}>{l(T.stop)}</button>
          </div>
        </>
      )}
      {phase === 'done' && (
        <>
          <p className="pulse-timer">{l(T.done)}</p>
          <div className="field pulse-beats">
            <label htmlFor="pulse-beats">{l(T.beats)}</label>
            <input id="pulse-beats" ref={input} type="number" inputMode="numeric" min={5} max={120} step={1} value={beats} onChange={(e) => setBeats(e.target.value)} />
          </div>
          <div aria-live="polite">
            {valid && (
              <>
                <p className="pulse-result">{fill(l(T.result), { bpm: String(n * 2) })}</p>
                <p className="small">{l(T.range)}</p>
              </>
            )}
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn-secondary" onClick={start}>{l(T.again)}</button>
          </div>
        </>
      )}
    </section>
  );
}

export default function PulseDemo() {
  const { t } = useTranslation();
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const reduced = useReducedMotion();
  const [dosha, setDosha] = useState<Dosha>('vata');
  const [paused, setPaused] = useState(false);
  const [time] = useLoopTime(PERIOD, !reduced && !paused);
  const offset = reduced ? 0 : (time / PERIOD) * SPAN;
  const p = PULSES[dosha];
  const x = FINGER_X[dosha];

  return (
    <div className="pulse-ix">
      <Segmented label={l(PULSE_TEXT.choose)} value={dosha} options={DOSHAS.map((d) => ({ value: d, label: t(`dosha.${d}`) }))} onChange={setDosha} />
      <svg className="pulse-wrist" viewBox="0 0 360 200" role="img" aria-label={`${l(PULSE_TEXT.wrist)}: ${l(p.finger)}`}>
        <Wrist active={dosha} />
        <text x="8" y="64" className="pulse-tag">{l(PULSE_TEXT.thumb)}</text>
        <path d="M296 18L265 72" stroke="var(--ink-muted)" strokeWidth="1" />
        <text x="352" y="13" textAnchor="end" className="pulse-tag">{l(PULSE_TEXT.crease)}</text>
        <text x={x} y="176" textAnchor="middle" className={`pulse-finger d-${dosha}`}>{l(p.finger)}</text>
      </svg>
      <svg
        className="pulse-wave"
        viewBox="0 0 360 100"
        role="img"
        aria-label={fill(l(PULSE_TEXT.waveAlt), { dosha: t(`dosha.${dosha}`), finger: l(p.finger), gait: l(p.gait) })}
      >
        <path d={`M0 ${BASE}H360`} stroke="var(--line)" strokeWidth="1" />
        <path d={trace(dosha, offset)} fill="none" stroke={`var(--${dosha})`} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      {!reduced && (
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={() => setPaused((v) => !v)}>{l(paused ? PULSE_TEXT.play : PULSE_TEXT.pause)}</button>
        </div>
      )}
      <section className={`fire-panel pulse-panel d-${dosha}`}>
        <h3 className="fire-title"><span className="dosha-word">{t(`dosha.${dosha}`)}</span></h3>
        <dl className="fire-facts">
          <dt>{l(PULSE_TEXT.under)}</dt>
          <dd>{l(p.finger)}</dd>
          <dt>{l(PULSE_TEXT.like)}</dt>
          <dd>
            {l(p.animal)} <i className={saClass} lang={lang}>{sa(p.animalSa, l(p.animal))}</i>
          </dd>
        </dl>
        <p className="flow-what">{l(p.gait)}</p>
      </section>
      <p className="hint">{l(PULSE_TEXT.note)} {l(PULSE_TEXT.source)}</p>
      <OwnPulse />
    </div>
  );
}
