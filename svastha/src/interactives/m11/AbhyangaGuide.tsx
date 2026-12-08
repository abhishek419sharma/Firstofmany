/**
 * 11.2 Abhyanga guide: a safety check first. Anyone unwell today is told to skip it; anyone pregnant or with a heart,
 * circulation or skin condition is sent to their doctor. Otherwise: the oil for each dosha, then a guided
 * self-massage in eight timed steps, 13 minutes in all, with the area to work on lit up on a figure. Start, pause,
 * step back or forward, start again; the step's name is announced when it changes.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { ABHYANGA_CHECKS, ABHYANGA_OILS, ABHYANGA_STEPS, ABHYANGA_TEXT, type AbhyangaArea } from '@/content/visuals/m11';
import { BodyFigure, FIGURE } from '@/art/body';
import { useFocus, useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { doshaClass, Safety, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const TOTAL = ABHYANGA_STEPS.reduce((n, s) => n + s.seconds, 0);
/** The second at which each step ends, and at which it starts. */
const ENDS = ABHYANGA_STEPS.reduce<number[]>((acc, s) => [...acc, (acc.at(-1) ?? 0) + s.seconds], []);
const STARTS = ENDS.map((e, i) => e - ABHYANGA_STEPS[i]!.seconds);
const mmss = (s: number) => {
  const n = Math.max(0, Math.ceil(s));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
};

export default function AbhyangaGuide() {
  const { t } = useTranslation();
  const l = useL();
  const legendId = useId();
  const focus = useFocus();
  const [ticked, setTicked] = useState<string[]>([]);
  const [none, setNone] = useState(false);
  const [open, setOpen] = useState(false);
  const [dosha, setDosha] = useState<Dosha>(focus.focus ?? 'vata');

  const toggle = (id: string, on: boolean) => {
    setNone(false);
    setTicked((x) => (on ? [...x, id] : x.filter((y) => y !== id)));
  };
  const stop = ticked.some((id) => !ABHYANGA_CHECKS.find((c) => c.id === id)?.ask);
  const ask = !stop && ticked.length > 0;

  if (!open) {
    return (
      <div className="abh-ix">
        <fieldset className="fasting-checks" aria-describedby={legendId}>
          <legend className="label">{l(ABHYANGA_TEXT.checks)}</legend>
          <p id={legendId}>{l(ABHYANGA_TEXT.check)}</p>
          {ABHYANGA_CHECKS.map((c) => (
            <label key={c.id} className="check">
              <input type="checkbox" checked={ticked.includes(c.id)} onChange={(e) => toggle(c.id, e.target.checked)} />
              <span>{l(c.text)}</span>
            </label>
          ))}
          <label className="check check-none">
            <input type="checkbox" checked={none} onChange={(e) => { setNone(e.target.checked); if (e.target.checked) setTicked([]); }} />
            <span>{l(ABHYANGA_TEXT.noneApply)}</span>
          </label>
        </fieldset>
        <button type="button" className="btn btn-primary" disabled={!none && ticked.length === 0} onClick={() => setOpen(true)}>
          <Icon name="right" /> {l(ABHYANGA_TEXT.continue)}
        </button>
      </div>
    );
  }

  const again = (
    <button type="button" className="btn btn-secondary" onClick={() => setOpen(false)}>
      <Icon name="undo" /> {l(ABHYANGA_TEXT.again)}
    </button>
  );

  if (stop || ask) {
    return (
      <div className="abh-ix">
        <Safety title={stop ? ABHYANGA_TEXT.stopTitle : ABHYANGA_TEXT.askTitle} text={stop ? ABHYANGA_TEXT.stopText : ABHYANGA_TEXT.askText} />
        {again}
      </div>
    );
  }

  const oil = ABHYANGA_OILS[dosha];
  return (
    <div className="abh-ix">
      <Segmented<Dosha> label={l(ABHYANGA_TEXT.oilFor)} value={dosha} onChange={setDosha} options={DOSHAS.map((d) => ({ value: d, label: t(`dosha.${d}`) }))} />
      <section className={`ix-panel abh-oil ${doshaClass(dosha)}`} aria-label={fill(l(ABHYANGA_TEXT.oilTitle), { dosha: t(`dosha.${dosha}`) })}>
        <h3 className="d-text"><Icon name={dosha} /> {l(oil.oil)}</h3>
        <p><b>{l(ABHYANGA_TEXT.how)}</b> {l(oil.how)}</p>
        <p><b>{l(ABHYANGA_TEXT.why)}</b> {l(oil.why)}</p>
      </section>
      <MassageTimer />
      <p className="hint">{l(ABHYANGA_TEXT.note)}</p>
      {again}
    </div>
  );
}

/** The guided massage: a figure with the area lit, the step's instructions and a timer. */
function MassageTimer() {
  const l = useL();
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  /** Whether the massage has begun: a pause straight after Start still counts as begun. */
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
  const index = done ? ABHYANGA_STEPS.length - 1 : ENDS.findIndex((e) => elapsed < e);
  const step = ABHYANGA_STEPS[index]!;
  const fresh = !begun;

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
        <BodyZone area={step.id} label={fill(l(ABHYANGA_TEXT.figure), { area: l(step.title) })} />
        <div className="mindful-now">
          <p className="label">{fill(l(ABHYANGA_TEXT.step), { n: index + 1, total: ABHYANGA_STEPS.length })}</p>
          <h3 aria-live="polite">{l(step.title)}</h3>
          <p>{fresh ? l(ABHYANGA_TEXT.ready) : done ? l(ABHYANGA_TEXT.done) : l(step.text)}</p>
          {!fresh && !done && (
            <p className="muted">
              {fill(l(ABHYANGA_TEXT.left), { time: mmss(ENDS[index]! - elapsed) })} · {fill(l(ABHYANGA_TEXT.total), { time: mmss(TOTAL - elapsed) })}
            </p>
          )}
          <div className="abh-bar" aria-hidden="true"><span style={{ width: `${(elapsed / TOTAL) * 100}%` }} /></div>
        </div>
      </div>
      <div className="mindful-actions">
        {!done && (
          <button type="button" className="btn btn-primary" onClick={() => { setBegun(true); setRunning((r) => !r); }}>
            <Icon name="clock" /> {l(running ? ABHYANGA_TEXT.pause : fresh ? ABHYANGA_TEXT.start : ABHYANGA_TEXT.resume)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={back}>
            <Icon name="left" /> {l(ABHYANGA_TEXT.back)}
          </button>
        )}
        {!fresh && !done && (
          <button type="button" className="btn btn-secondary" onClick={() => jump(ENDS[index]!)}>
            <Icon name="right" /> {l(ABHYANGA_TEXT.next)}
          </button>
        )}
        {!fresh && (
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(ABHYANGA_TEXT.restart)}
          </button>
        )}
      </div>
      <ol className="mindful-steps">
        {ABHYANGA_STEPS.map((s, i) => (
          <li key={s.id} className={!fresh && i === index && !done ? 'now' : !fresh && (i < index || done) ? 'past' : ''} aria-current={!fresh && i === index && !done ? 'step' : undefined}>
            <b>{l(s.title)}</b> <span className="muted">{mmss(s.seconds)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
const ARM_L = 'M60 98C50 102 46 112 44 126L36 208C35 216 38 224 44 226C50 228 54 222 54 214L61 134Z';
const ARM_R = 'M140 98C150 102 154 112 156 126L164 208C165 216 162 224 156 226C150 228 146 222 146 214L139 134Z';
const TRUNK = 'M66 104H134L132 160C131 180 132 200 134 238H66C68 200 69 180 68 160Z';

/** Where each step works: the area to light up, long strokes as dashed lines and circles round the joints. */
const ZONES: Record<AbhyangaArea, { zone: string; strokes: string[]; circles: [number, number, number][]; behind?: boolean }> = {
  head: { zone: 'M78 46C78 12 122 12 122 46C114 32 86 32 78 46Z', strokes: [], circles: [[100, 25, 4], [88, 31, 4], [112, 31, 4]] },
  face: { zone: `${ell(100, 52, 15, 16)}${ell(79, 48, 5, 9)}${ell(121, 48, 5, 9)}`, strokes: [], circles: [[87, 43, 3.5], [113, 43, 3.5], [91, 60, 3.5], [109, 60, 3.5]] },
  neck: {
    zone: 'M89 62H111V88H89ZM60 100C66 90 80 87 89 86H111C120 87 134 90 140 100L137 110C130 102 120 98 111 97H89C80 98 70 102 63 110Z',
    strokes: ['M95 66V84', 'M105 66V84'], circles: [[70, 98, 5], [130, 98, 5]],
  },
  arms: {
    zone: `${ARM_L}${ARM_R}`,
    strokes: ['M52 118L47 158', 'M45 178L41 204', 'M148 118L153 158', 'M155 178L159 204'],
    circles: [[55, 106, 5], [145, 106, 5], [47, 168, 5], [153, 168, 5], [42, 214, 4], [158, 214, 4]],
  },
  trunk: { zone: TRUNK, strokes: [], circles: [[86, 122, 9], [114, 122, 9], [100, 192, 20]] },
  back: { zone: `${TRUNK}`, strokes: ['M86 116V222', 'M114 116V222'], circles: [[74, 232, 7], [126, 232, 7]], behind: true },
  legs: {
    zone: 'M64 246H136L130 312L124 380H104L101 262H99L96 380H76L70 312Z',
    strokes: ['M81 258L83 300', 'M119 258L117 300', 'M82 326L85 368', 'M118 326L115 368'],
    circles: [[81, 313, 6], [119, 313, 6], [86, 376, 4.5], [114, 376, 4.5]],
  },
  feet: { zone: `${ell(86, 386, 15, 7)}${ell(114, 386, 15, 7)}`, strokes: [], circles: [[86, 386, 3.5], [114, 386, 3.5]] },
};

/** The figure with the area for this step lit, hatched when it is on the back of the body. */
function BodyZone({ area, label }: { area: AbhyangaArea; label: string }) {
  const hatch = useId().replace(/:/g, '');
  const z = ZONES[area];
  return (
    <svg viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`} className="abh-figure" role="img" aria-label={label}>
      <defs>
        <pattern id={hatch} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" stroke="var(--turmeric-strong)" strokeWidth="2.4" />
        </pattern>
      </defs>
      <BodyFigure />
      <path key={area} d={z.zone} className="abh-zone" style={z.behind ? { fill: `url(#${hatch})`, fillOpacity: 1 } : undefined} />
      {z.strokes.map((d) => <path key={d} d={d} className="abh-stroke" />)}
      {z.circles.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} className="abh-stroke" />)}
    </svg>
  );
}
