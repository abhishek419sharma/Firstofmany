/**
 * 16.5 Meditation Timer: a quiet timer for five meditation styles. The style's prompts change through the sitting; a
 * bell sounds at the start and the end and, if wanted, at intervals; and a streak counts the days in a row with a
 * finished sitting. Styles that suit the learner's dosha (a modern suggestion) are starred. Bells are struck with the
 * Web Audio API only after the learner presses Start, and a ring on the screen shows each bell for those without sound.
 * A finished sitting ticks the Meditate habit for today, which is what the streak counts.
 */
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FIT_TEXT, MEDITATION_HABIT, MEDITATION_STYLES, STYLE_ORDER, TIMER_BELLS, TIMER_LENGTHS, TIMER_TEXT, type MeditationStyleId,
} from '@/content/visuals/m16';
import { mmss } from '@/diagrams/m16';
import { SaName, useHasSaName } from '@/ui/SaName';
import { useFocus, useL, useReducedMotion, useTimeZone } from '@/app/hooks';
import { POSE_BOX, POSES, PoseFigure, usePoseGlide, type Pose } from '@/art/poses';
import { addDays, todayISO } from '@/engine/dates';
import { useHabits } from '@/store/habits';
import { useProgress } from '@/store/progress';
import { Icon } from '@/ui/Icon';
import { Safety, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';
import { withStop } from '@/i18n/hindi';

/** Days in a row with a finished sitting, counted back from today, or from yesterday if today has none yet. */
export function streakOf(log: Record<string, string[]>, today: string, id = MEDITATION_HABIT.id) {
  let day = log[today]?.includes(id) ? today : addDays(today, -1);
  let n = 0;
  while (log[day]?.includes(id)) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}

/** A soft bell: three sine partials that fade over four seconds. */
function strike(ctx: AudioContext) {
  const now = ctx.currentTime;
  for (const [freq, gain] of [[528, 0.2], [1056, 0.06], [1584, 0.025]] as const) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gain, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 4);
    o.connect(g).connect(ctx.destination);
    o.start(now);
    o.stop(now + 4.1);
  }
}

/** The walking figure's other step: arms and legs swapped. */
const STEP_B: Pose = { ...POSES.walking, armN: POSES.walking.armF, armF: POSES.walking.armN, legN: POSES.walking.legF, legF: POSES.walking.legN };
const POSTURE: Record<'seated' | 'gazing' | 'lying', Pose> = { seated: POSES.sukhasana, gazing: POSES.sukhasana, lying: POSES.savasana };

export default function MeditationTimer() {
  const { t, i18n } = useTranslation();
  const l = useL();
  const hasSa = useHasSaName();
  const still = useReducedMotion();
  const tz = useTimeZone();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const [style, setStyle] = useState<MeditationStyleId>(() => STYLE_ORDER.find((s) => mine && MEDITATION_STYLES[s].fit[mine] === 'good') ?? 'soham');
  const [minutes, setMinutes] = useState(5);
  const [interval, setInterval_] = useState(0);
  const [sound, setSound] = useState(true);
  const s = MEDITATION_STYLES[style];
  const total = minutes * 60;

  const list = useHabits((x) => x.list);
  const log = useHabits((x) => x.log);
  const add = useHabits((x) => x.add);
  const mark = useHabits((x) => x.mark);
  const touchDay = useProgress((x) => x.touchDay);

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [begun, setBegun] = useState(false);
  const [ended, setEnded] = useState(false);
  const [rang, setRang] = useState(0);
  const started = useRef<{ at: number; from: number } | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const bells = useRef(0);
  const finished = useRef(false);

  const ring = () => {
    setRang(Date.now());
    if (sound && audio.current) {
      try {
        strike(audio.current);
      } catch {
        // No sound this time; the ring on the screen still shows the bell.
      }
    }
  };

  useEffect(() => {
    if (!running) return;
    started.current = { at: performance.now(), from: elapsed };
    const id = setInterval(() => {
      const st = started.current;
      if (!st) return;
      const next = Math.min(total, st.from + (performance.now() - st.at) / 1000);
      setElapsed(next);
      if (next >= total) setRunning(false);
    }, 250);
    return () => clearInterval(id);
    // The clock restarts from the current time whenever it is started.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const done = begun && elapsed >= total;
  // Interval bells, and the closing bell with the day's tick for the streak.
  useEffect(() => {
    if (!begun || ended) return;
    if (done) {
      if (finished.current) return;
      finished.current = true;
      ring();
      if (!list.some((h) => h.id === MEDITATION_HABIT.id)) add({ id: MEDITATION_HABIT.id, label: MEDITATION_HABIT.label, fromLesson: '16.5' });
      mark(todayISO(tz), MEDITATION_HABIT.id);
      touchDay(tz);
      return;
    }
    if (interval > 0) {
      const k = Math.floor(elapsed / (interval * 60));
      if (k > bells.current) {
        bells.current = k;
        ring();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed, done]);

  // The ring on the screen fades after a moment.
  const [showRing, setShowRing] = useState(false);
  useEffect(() => {
    if (!rang) return;
    setShowRing(true);
    const id = setTimeout(() => setShowRing(false), 2200);
    return () => clearTimeout(id);
  }, [rang]);

  useEffect(() => () => {
    void audio.current?.close();
  }, []);

  const toggle = () => {
    if (!begun) {
      const AC = typeof window !== 'undefined' ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) : undefined;
      if (sound && AC && !audio.current) {
        try {
          audio.current = new AC();
        } catch {
          audio.current = null;
        }
      }
      setBegun(true);
      ring();
    }
    setRunning((r) => !r);
  };
  const reset = () => {
    setRunning(false);
    setBegun(false);
    setEnded(false);
    setElapsed(0);
    started.current = null;
    bells.current = 0;
    finished.current = false;
  };
  const endEarly = () => {
    setRunning(false);
    setEnded(true);
  };

  // The walking figure steps while the sitting runs.
  const [stepB, setStepB] = useState(false);
  useEffect(() => {
    if (s.posture !== 'walking' || !running || still) return;
    const id = setInterval(() => setStepB((b) => !b), 1600);
    return () => clearInterval(id);
  }, [s.posture, running, still]);
  const target = s.posture === 'walking' ? (stepB ? STEP_B : POSES.walking) : POSTURE[s.posture];
  const pose = usePoseGlide(target, 1200, still);

  const fresh = !begun;
  const prompt = s.prompts[Math.min(s.prompts.length - 1, Math.floor((elapsed / total) * s.prompts.length))]!;
  const today = todayISO(tz);
  const streak = streakOf(log, today);
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const dayName = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(i18n.language, { weekday: 'short', timeZone: 'UTC' });

  return (
    <div className="mt-ix">
      {fresh && (
        <div className="mt-setup">
          <p className="label">{l(TIMER_TEXT.style)}</p>
          <div className="bp-choices" role="group" aria-label={l(TIMER_TEXT.style)}>
            {STYLE_ORDER.map((id) => (
              <button key={id} type="button" className="chip-btn" aria-pressed={id === style} onClick={() => setStyle(id)}>
                {mine && MEDITATION_STYLES[id].fit[mine] === 'good' && <Icon name="star" className="icon-sm" />} {l(MEDITATION_STYLES[id].name)}
              </button>
            ))}
          </div>
          {mine && <p className="hint"><Icon name="star" className="icon-sm" /> {fill(l(TIMER_TEXT.suggested), { dosha: t(`dosha.${mine}`) })}</p>}
          <div className="bp-about">
            <h3>
              {l(s.name)}
              {hasSa(s, l(s.name)) && <> · <SaName iast={s.iast} deva={s.deva} beside={l(s.name)} /></>}
            </h3>
            <p className="muted">{l(s.from)}</p>
            <p>{l(s.how)}</p>
            {mine && <p><b>{t(`dosha.${mine}`)}: {withStop(l(FIT_TEXT[s.fit[mine]]))}</b> {l(s.why[mine])}</p>}
          </div>
          {s.care && <Safety text={s.care} />}
          <div className="sn-controls">
            <div>
              <p className="label">{l(TIMER_TEXT.length)}</p>
              <Segmented
                label={l(TIMER_TEXT.length)}
                value={String(minutes)}
                options={TIMER_LENGTHS.map((n) => ({ value: String(n), label: fill(l(TIMER_TEXT.minutes), { n }) }))}
                onChange={(v) => {
                  setMinutes(Number(v));
                  if (interval >= Number(v)) setInterval_(0);
                }}
              />
            </div>
            <div>
              <p className="label">{l(TIMER_TEXT.bells)}</p>
              <Segmented
                label={l(TIMER_TEXT.bells)}
                value={String(interval)}
                options={TIMER_BELLS.filter((n) => n < minutes).map((n) => ({ value: String(n), label: n ? fill(l(TIMER_TEXT.every), { n }) : l(TIMER_TEXT.off) }))}
                onChange={(v) => setInterval_(Number(v))}
              />
            </div>
          </div>
          <label className="cm-speak">
            <input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} /> {l(TIMER_TEXT.sound)}
          </label>
        </div>
      )}
      <div className="pose-top">
        <div className={`pose-stage mt-stage${showRing ? ' mt-ring' : ''}`}>
          <svg viewBox={`0 0 ${POSE_BOX} ${POSE_BOX}`} role="img" aria-label={fill(l(TIMER_TEXT.figure), { style: l(s.name) })}>
            <PoseFigure pose={pose} />
            {s.posture === 'gazing' && (
              <g className="mt-candle" aria-hidden="true">
                <rect x="103" y="96" width="7" height="14" rx="1.5" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1" />
                <path d="M106.5 84c3 4 4 6.5 4 8.5a4 4 0 0 1-8 0c0-2 1-4.5 4-8.5Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth=".8" />
              </g>
            )}
          </svg>
          {showRing && <span className="mt-bell"><Icon name="diya" className="icon-sm" /> {l(TIMER_TEXT.bell)}</span>}
        </div>
        <div className="pose-now">
          <p className="label">{l(s.name)}</p>
          <h3 className="mt-time">{fill(l(TIMER_TEXT.left), { time: mmss(Math.ceil(total - elapsed)) })}</h3>
          <p aria-live="polite">{fresh ? l(TIMER_TEXT.ready) : done ? l(TIMER_TEXT.done) : ended ? l(TIMER_TEXT.ended) : l(prompt)}</p>
          <div className="abh-bar" aria-hidden="true"><span style={{ width: `${(elapsed / total) * 100}%` }} /></div>
        </div>
      </div>
      <div className="mindful-actions">
        {!done && !ended && (
          <button type="button" className="btn btn-primary" onClick={toggle}>
            <Icon name="clock" /> {l(running ? TIMER_TEXT.pause : fresh ? TIMER_TEXT.start : TIMER_TEXT.resume)}
          </button>
        )}
        {begun && !done && !ended && (
          <button type="button" className="btn btn-secondary" onClick={endEarly}>
            <Icon name="cross" /> {l(TIMER_TEXT.end)}
          </button>
        )}
        {(done || ended) && (
          <button type="button" className="btn btn-primary" onClick={reset}>
            <Icon name="undo" /> {l(TIMER_TEXT.again)}
          </button>
        )}
      </div>
      <div className="mt-streak">
        <p className="label">{l(TIMER_TEXT.week)}</p>
        <ol className="mt-week">
          {week.map((d) => {
            const sat = !!log[d]?.includes(MEDITATION_HABIT.id);
            return (
              <li key={d} className={sat ? 'sat' : undefined} aria-label={fill(l(sat ? TIMER_TEXT.sat : TIMER_TEXT.missed), { day: dayName(d) })}>
                <span aria-hidden="true">{dayName(d)}</span>
                <span className="mt-dot" aria-hidden="true">{sat && <Icon name="check" className="icon-sm" />}</span>
              </li>
            );
          })}
        </ol>
        <p><b>{streak ? fill(l(TIMER_TEXT.streak), { n: streak }) : l(TIMER_TEXT.streakNone)}</b></p>
        <p className="hint">{l(TIMER_TEXT.habit)}</p>
      </div>
      <p className="hint cm-care"><Icon name="alert" className="icon-sm" /> {l(TIMER_TEXT.care)}</p>
      <p className="hint">{l(TIMER_TEXT.note)}</p>
    </div>
  );
}
