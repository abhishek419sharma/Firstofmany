/**
 * 15.5 Guided Chakra Meditation: a gentle sitting of seven to ten minutes. A minute to settle, a share of the time at
 * each centre from the base of the spine to the crown, with its seed sound if the learner likes, a rest with the
 * whole body breathing, and half a minute to return. A timer with the centre lit on the figure; start, pause, step
 * back or forward, start again. The prompts can be spoken aloud where the browser can speak; speech stops on pause
 * and when the lesson is left. No breath holds and nothing forceful; a care note says to stop at any time.
 */
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { CHAKRA_ORDER, CHAKRAS, MEDITATION_LENGTHS, MEDITATION_STEPS, MEDITATION_TEXT, meditationPlan, type ChakraId } from '@/content/visuals/m15';
import { CHAKRA_FIGURE, ChakraFigureArt } from '@/diagrams/m15';
import { canSpeak, useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';
import { withStop } from '@/i18n/hindi';

const mmss = (s: number) => {
  const n = Math.max(0, Math.ceil(s));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
};
const isChakra = (id: string): id is ChakraId => (CHAKRA_ORDER as string[]).includes(id);
/** The seed sounds as a speech engine should say them: lower case, so they are not spelled out letter by letter. */
const SPOKEN = Object.fromEntries(
  CHAKRA_ORDER.flatMap((id) => (CHAKRAS[id].bija ? [[CHAKRAS[id].bija!.latin, CHAKRAS[id].bija!.say.toLowerCase()]] : [])),
) as Record<string, string>;
const forSpeech = (s: string) => s.replace(/\b[A-Z]{2,3}\b/g, (w) => SPOKEN[w] ?? w);

export default function ChakraMeditation() {
  const l = useL();
  const speakId = useId();
  const [minutes, setMinutes] = useState(10);
  const [speak, setSpeak] = useState(false);
  const [voice, setVoice] = useState(false);
  useEffect(() => setVoice(canSpeak()), []);

  const plan = useMemo(() => meditationPlan(minutes), [minutes]);
  const total = plan.reduce((a, b) => a + b, 0);
  const ends = useMemo(() => plan.reduce<number[]>((acc, s) => [...acc, (acc.at(-1) ?? 0) + s], []), [plan]);
  const starts = ends.map((e, i) => e - plan[i]!);

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [begun, setBegun] = useState(false);
  const started = useRef<{ at: number; from: number } | null>(null);
  const spoken = useRef(-1);
  /** Whether this timer has spoken, so that stopping never cuts off speech started elsewhere on the page. */
  const talking = useRef(false);
  const hush = () => {
    if (talking.current && canSpeak()) window.speechSynthesis.cancel();
    talking.current = false;
  };

  useEffect(() => {
    if (!running) return;
    started.current = { at: performance.now(), from: elapsed };
    const id = setInterval(() => {
      const s = started.current;
      if (!s) return;
      const next = Math.min(total, s.from + (performance.now() - s.at) / 1000);
      setElapsed(next);
      if (next >= total) setRunning(false);
    }, 250);
    return () => clearInterval(id);
    // The interval restarts from the current time whenever the timer is started; a jump moves its starting point.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const done = elapsed >= total;
  const index = done ? MEDITATION_STEPS.length - 1 : ends.findIndex((e) => elapsed < e);
  const step = MEDITATION_STEPS[index]!;
  const fresh = !begun;

  // Speak each step's prompt once, as it begins; stop speaking on pause and when the lesson is left.
  useEffect(() => {
    if (!running || !speak || !voice || spoken.current === index) return;
    spoken.current = index;
    const synth = window.speechSynthesis;
    if (talking.current) synth.cancel();
    const u = new SpeechSynthesisUtterance(forSpeech(`${withStop(l(step.title))} ${l(step.text)}`));
    u.rate = 0.85;
    synth.speak(u);
    talking.current = true;
  }, [index, running, speak, voice, step, l]);
  useEffect(() => {
    if (!running) hush();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => hush, []);

  const jump = (to: number) => {
    const at = Math.max(0, Math.min(total, to));
    setElapsed(at);
    if (started.current) started.current = { at: performance.now(), from: at };
    if (at >= total) setRunning(false);
  };
  // Back goes to the start of this step, or to the step before if this one has only just begun.
  const back = () => jump(elapsed - starts[index]! > 3 || index === 0 ? starts[index]! : starts[index - 1]!);
  const restart = () => {
    setRunning(false);
    setBegun(false);
    setElapsed(0);
    started.current = null;
    spoken.current = -1;
    hush();
  };
  const toggle = () => {
    setBegun(true);
    setRunning((r) => !r);
  };

  const centre = !fresh && !done && isChakra(step.id) ? step.id : null;
  const place = centre ? l(CHAKRAS[centre].short) : l(step.title);

  return (
    <div className="abh-timer cm-ix">
      {fresh && (
        <div className="cm-setup">
          <p className="label">{l(MEDITATION_TEXT.length)}</p>
          <Segmented
            label={l(MEDITATION_TEXT.length)}
            value={String(minutes)}
            options={MEDITATION_LENGTHS.map((m) => ({ value: String(m), label: fill(l(MEDITATION_TEXT.minutes), { n: m }) }))}
            onChange={(v) => setMinutes(Number(v))}
          />
          {voice && (
            <label className="cm-speak" htmlFor={speakId}>
              <input id={speakId} type="checkbox" checked={speak} onChange={(e) => setSpeak(e.target.checked)} /> {l(MEDITATION_TEXT.speak)}
            </label>
          )}
        </div>
      )}
      <div className="abh-top cm-top">
        <svg viewBox={`0 0 ${CHAKRA_FIGURE.w} ${CHAKRA_FIGURE.h}`} className="abh-figure cm-figure" role="img" aria-label={fill(l(MEDITATION_TEXT.figure), { place })}>
          <ChakraFigureArt active={centre} faded={step.id === 'rest' && !done ? undefined : centre ? (id) => id !== centre : undefined} r={12} />
        </svg>
        <div className="mindful-now">
          <p className="label">{fill(l(MEDITATION_TEXT.step), { n: index + 1, total: MEDITATION_STEPS.length })}</p>
          <h3 aria-live="polite">{l(step.title)}</h3>
          <p>{fresh ? l(MEDITATION_TEXT.ready) : done ? l(MEDITATION_TEXT.done) : l(step.text)}</p>
          {!fresh && !done && (
            <p className="muted">
              {fill(l(MEDITATION_TEXT.left), { time: mmss(ends[index]! - elapsed) })} · {fill(l(MEDITATION_TEXT.total), { time: mmss(total - elapsed) })}
            </p>
          )}
          <div className="abh-bar" aria-hidden="true"><span style={{ width: `${(elapsed / total) * 100}%` }} /></div>
        </div>
      </div>
      <div className="mindful-actions">
        {!done && (
          <button type="button" className="btn btn-primary" onClick={toggle}>
            <Icon name="clock" /> {l(running ? MEDITATION_TEXT.pause : fresh ? MEDITATION_TEXT.start : MEDITATION_TEXT.resume)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={back}>
            <Icon name="left" /> {l(MEDITATION_TEXT.back)}
          </button>
        )}
        {!fresh && !done && (
          <button type="button" className="btn btn-secondary" onClick={() => jump(ends[index]!)}>
            <Icon name="right" /> {l(MEDITATION_TEXT.next)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(MEDITATION_TEXT.restart)}
          </button>
        )}
      </div>
      <ol className="mindful-steps">
        {MEDITATION_STEPS.map((s, i) => (
          <li key={s.id} className={!fresh && i === index && !done ? 'now' : !fresh && (i < index || done) ? 'past' : ''} aria-current={!fresh && i === index && !done ? 'step' : undefined}>
            <b>{l(s.title)}</b> <span className="muted">{mmss(plan[i]!)}</span>
          </li>
        ))}
      </ol>
      <p className="hint cm-care"><Icon name="alert" className="icon-sm" /> {l(MEDITATION_TEXT.care)}</p>
      <p className="hint">{l(MEDITATION_TEXT.note)}</p>
    </div>
  );
}
