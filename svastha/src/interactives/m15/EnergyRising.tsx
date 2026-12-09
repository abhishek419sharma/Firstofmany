/**
 * 15.4 Energy-Rising Animation: the teaching of Kundalini's rise, in eight stages. She sleeps coiled at the base of
 * the spine; in deep meditation, the texts say, she wakes, enters the central channel and pierces each centre in
 * turn, up to the thousand-petalled lotus at the crown. Play steps through the stages by itself; Back and Next move
 * one at a time. The light moves smoothly between centres, or jumps when motion is reduced. A picture of a teaching,
 * not an exercise: the note says forceful practices need a qualified teacher.
 */
import { useEffect, useState } from 'react';
import { CHAKRA_ORDER, RISING_STAGES, RISING_TEXT, type ChakraId } from '@/content/visuals/m15';
import { CHAKRA_FIGURE, CHAKRA_X, CHAKRA_Y, ChakraBody, ChakraWheel } from '@/diagrams/m15';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';

/** Seconds each stage shows while playing. */
const STAGE_SECONDS = 2.6;
const LAST = RISING_STAGES.length - 1;
const BASE = CHAKRA_Y.muladhara;
const TOP = CHAKRA_Y.sahasrara;

/** A coil of three and a half turns around the base of the spine, winding in to its head. */
const COIL = (() => {
  const turns = 3.5;
  const n = 84;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const a = Math.PI / 2 + t * turns * 2 * Math.PI;
    const r = 17 - 11 * t;
    return `${(CHAKRA_X + r * Math.cos(a)).toFixed(1)} ${(BASE + r * 0.55 * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join('L')}`;
})();

export default function EnergyRising() {
  const l = useL();
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setStage((s) => {
        if (s >= LAST) return s;
        return s + 1;
      });
    }, STAGE_SECONDS * 1000);
    return () => clearInterval(id);
  }, [playing]);
  useEffect(() => {
    if (stage >= LAST) setPlaying(false);
  }, [stage]);

  const at: ChakraId | null = stage === 0 ? null : CHAKRA_ORDER[stage - 1]!;
  const y = at ? CHAKRA_Y[at] : BASE;
  const reached = (id: ChakraId) => CHAKRA_ORDER.indexOf(id) < stage;
  const play = () => {
    if (playing) setPlaying(false);
    else {
      if (stage >= LAST) setStage(0);
      setPlaying(true);
    }
  };
  const go = (to: number) => { setPlaying(false); setStage(Math.max(0, Math.min(LAST, to))); };
  const text = l(RISING_STAGES[stage]!);
  // the share of the channel lit, from the base up to the centre reached
  const lit = (BASE - y) / (BASE - TOP);

  return (
    <div className="rising-ix">
      <div className="rising-stage">
        <svg viewBox={`0 0 ${CHAKRA_FIGURE.w} ${CHAKRA_FIGURE.h}`} className="rising-svg" role="img" aria-label={fill(l(RISING_TEXT.figure), { stage: text })}>
          <ChakraBody />
          <path d={`M${CHAKRA_X} ${BASE}V${TOP + 10}`} stroke="var(--turmeric-tint)" strokeWidth="7" strokeLinecap="round" />
          <path d={`M${CHAKRA_X} ${BASE}V${TOP + 10}`} stroke="var(--line-strong)" strokeWidth="1.4" strokeLinecap="round" />
          {/* the light that has risen so far */}
          <path
            d={`M${CHAKRA_X} ${BASE}V${TOP}`}
            pathLength={1}
            className="rising-trail"
            stroke="var(--turmeric-strong)"
            strokeWidth="4"
            style={{ strokeDasharray: `${lit.toFixed(3)} 1` }}
          />
          {CHAKRA_ORDER.map((id) => (
            <g key={id} opacity={reached(id) ? 1 : 0.3} className="rising-wheel">
              {at === id && <circle cx={CHAKRA_X} cy={CHAKRA_Y[id]} r="22" fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" strokeWidth="1.5" />}
              <ChakraWheel id={id} cx={CHAKRA_X} cy={CHAKRA_Y[id]} r={at === id ? 15 : 11} />
            </g>
          ))}
          {/* asleep: coiled at the base; awake: a point of light at the centre she has reached */}
          {stage === 0 ? (
            <path d={COIL} fill="none" stroke="var(--kumkum)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <g className="rising-light" style={{ transform: `translateY(${(y - BASE).toFixed(1)}px)` }}>
              <circle cx={CHAKRA_X} cy={BASE} r="8" fill="var(--turmeric)" opacity="0.45" />
              <circle cx={CHAKRA_X} cy={BASE} r="4" fill="var(--turmeric-strong)" stroke="var(--surface)" strokeWidth="1.5" />
            </g>
          )}
          {stage === LAST && (
            <g aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => {
                const a = (i * Math.PI) / 6;
                return (
                  <path
                    key={i}
                    d={`M${(CHAKRA_X + 26 * Math.cos(a)).toFixed(1)} ${(TOP + 26 * Math.sin(a)).toFixed(1)}L${(CHAKRA_X + 34 * Math.cos(a)).toFixed(1)} ${(TOP + 34 * Math.sin(a)).toFixed(1)}`}
                    stroke="var(--turmeric-strong)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          )}
        </svg>
        <div className="rising-side">
          <p className="label">{fill(l(RISING_TEXT.stage), { n: stage + 1, total: RISING_STAGES.length })}</p>
          <p className="rising-text" aria-live="polite">{text}</p>
          <ol className="rising-dots" aria-hidden="true">
            {RISING_STAGES.map((_, i) => <li key={i} className={i === stage ? 'now' : i < stage ? 'past' : ''} />)}
          </ol>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={play}>
              <Icon name={playing ? 'clock' : 'up'} /> {l(playing ? RISING_TEXT.pause : RISING_TEXT.play)}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => go(stage - 1)} disabled={stage === 0}>
              <Icon name="left" /> {l(RISING_TEXT.back)}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => go(stage + 1)} disabled={stage === LAST}>
              <Icon name="right" /> {l(RISING_TEXT.next)}
            </button>
            {stage > 0 && (
              <button type="button" className="btn btn-secondary" onClick={() => go(0)}>
                <Icon name="undo" /> {l(RISING_TEXT.again)}
              </button>
            )}
          </div>
        </div>
      </div>
      <p className="hint"><Icon name="alert" className="icon-sm" /> {l(RISING_TEXT.note)}</p>
    </div>
  );
}
