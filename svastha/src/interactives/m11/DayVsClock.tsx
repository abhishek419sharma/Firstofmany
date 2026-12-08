/**
 * 11.1 Your day vs the dosha clock: six times from a usual weekday, each judged against the dosha clock for today's
 * sunrise and sunset (judgeDay in engine/routine.ts). A ring shows where each falls, coloured by verdict; a list says
 * why; and one change, chosen by the learner, goes into their habits.
 */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { DAY_CHECKS, DAY_TEXT, IDEAL_DAY_RING } from '@/content/visuals/m11';
import { clockBlocks, type ClockBlock } from '@/engine/clock';
import { formatClock, norm1440, parseHM } from '@/engine/dates';
import { judgeDay, type DayCheck, type DayCheckId, type Verdict } from '@/engine/routine';
import { useL, useNow } from '@/app/hooks';
import { toast } from '@/app/notify';
import { useHabits } from '@/store/habits';
import { useProfile } from '@/store/profile';
import { useSettings } from '@/store/settings';
import { useSun } from '@/ui/DoshaClock';
import { deg, ringSegment } from '@/ui/geometry';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';

type Field = 'wake' | 'exercise' | 'mainMeal' | 'dinner' | 'screensOff' | 'sleep';
const FIELDS: { field: Field; text: keyof typeof DAY_TEXT }[] = [
  { field: 'wake', text: 'wake' },
  { field: 'exercise', text: 'exercise' },
  { field: 'mainMeal', text: 'mainMeal' },
  { field: 'dinner', text: 'dinner' },
  { field: 'screensOff', text: 'screens' },
  { field: 'sleep', text: 'sleep' },
];
const VERDICT_TEXT: Record<Verdict, keyof typeof DAY_TEXT> = { with: 'with', close: 'close', against: 'against' };

export default function DayVsClock() {
  const { t } = useTranslation();
  const l = useL();
  const nameId = useId();
  const profileWake = useProfile((s) => s.wake);
  const profileSleep = useProfile((s) => s.sleep);
  const [times, setTimes] = useState<Record<Field, string>>(() => ({
    wake: profileWake || '06:30',
    exercise: '07:00',
    mainMeal: '13:00',
    dinner: '20:00',
    screensOff: profileSleep || '22:30',
    sleep: profileSleep || '22:30',
  }));
  const [noExercise, setNoExercise] = useState(true);
  const [choice, setChoice] = useState<DayCheckId | null>(null);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const habits = useHabits((s) => s.list);
  const add = useHabits((s) => s.add);
  const { today } = useNow();
  const sun = useSun(today);
  const mode = useSettings((s) => s.clockMode);

  const m = (f: Field, fallback: number) => parseHM(times[f]) ?? fallback;
  const checks = judgeDay({
    wake: m('wake', 390),
    exercise: noExercise ? null : m('exercise', 420),
    mainMeal: m('mainMeal', 780),
    dinner: m('dinner', 1200),
    screensOff: m('screensOff', 1350),
    sleep: m('sleep', 1350),
  }, sun.sunrise, sun.sunset);
  const count = (v: Verdict) => checks.filter((c) => c.verdict === v).length;
  const toChange = checks.filter((c) => c.verdict !== 'with');
  const chosen = choice && toChange.some((c) => c.id === choice) ? choice : null;
  const habitId = chosen ? `day-${chosen}` : '';
  const inHabits = !!chosen && habits.some((h) => h.id === habitId && !h.archived);
  const set = (f: Field, v: string) => v && setTimes((x) => ({ ...x, [f]: v }));

  return (
    <div className="dvc-ix">
      <div className="dvc-inputs">
        {FIELDS.map(({ field, text }) => (
          <div key={field} className="food-field">
            <label className="label" htmlFor={`${nameId}-${field}`}>{l(DAY_TEXT[text])}</label>
            <input
              id={`${nameId}-${field}`}
              className="input"
              type="time"
              value={times[field]}
              disabled={field === 'exercise' && noExercise}
              onChange={(e) => set(field, e.target.value)}
            />
            {field === 'exercise' && (
              <label className="check">
                <input type="checkbox" checked={noExercise} onChange={(e) => setNoExercise(e.target.checked)} />
                <span>{l(DAY_TEXT.noExercise)}</span>
              </label>
            )}
          </div>
        ))}
      </div>
      <p className="hint">{fill(l(DAY_TEXT.sun), { sunrise: formatClock(sun.sunrise), noon: formatClock(Math.round((sun.sunrise + sun.sunset) / 2)), sunset: formatClock(sun.sunset) })}</p>

      <DayRing
        checks={checks}
        blocks={clockBlocks(mode, sun.sunrise, sun.sunset)}
        sunrise={sun.sunrise}
        sunset={sun.sunset}
        label={fill(l(DAY_TEXT.ringLabel), { with: count('with'), close: count('close'), against: count('against') })}
        dosha={(d) => t(`dosha.${d}`)}
        text={{ noon: l(IDEAL_DAY_RING.noon), midnight: l(IDEAL_DAY_RING.midnight) }}
      />
      <ul className="dvc-key" aria-hidden="true">
        {(['with', 'close', 'against'] as const).map((v) => (
          <li key={v}><span className={`dvc-dot v-${v}`} /> {l(DAY_TEXT[VERDICT_TEXT[v]])}</li>
        ))}
      </ul>
      <p className="dvc-score" aria-live="polite"><b>{fill(l(DAY_TEXT.score), { with: count('with') })}</b></p>

      <ol className="dvc-list">
        {checks.map((c, i) => {
          const d = DAY_CHECKS[c.id];
          return (
            <li key={c.id} className={`v-${c.verdict}`}>
              <span className={`dvc-num v-${c.verdict}`} aria-hidden="true">{i + 1}</span>
              <div>
                <p className="dvc-head">
                  <b>{l(d.name)}</b>
                  <span className="muted"> · {c.at === null ? l(DAY_TEXT.none) : formatClock(c.at)}</span>
                  <span className={`verdict-tag dvc-tag v-${c.verdict}`}>{l(DAY_TEXT[VERDICT_TEXT[c.verdict]])}</span>
                </p>
                <p>{l(d[c.verdict])}</p>
              </div>
            </li>
          );
        })}
      </ol>

      {toChange.length === 0 ? (
        <p className="ix-panel dvc-all">{l(DAY_TEXT.allWith)}</p>
      ) : (
        <fieldset className="ix-panel dvc-choose">
          <legend className="label">{l(DAY_TEXT.choose)}</legend>
          <p className="hint">{l(DAY_TEXT.chooseHint)}</p>
          {toChange.map((c) => (
            <label key={c.id} className="check">
              <input type="radio" name={`${nameId}-change`} checked={chosen === c.id} onChange={() => setChoice(c.id)} />
              <span>{l(DAY_CHECKS[c.id].change)}</span>
            </label>
          ))}
          {chosen && (inHabits ? (
            <p className="added" role="status"><Icon name="check" className="icon-sm" /> {l(justAdded === habitId ? DAY_TEXT.added : DAY_TEXT.inHabits)}</p>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                add({ id: habitId, label: DAY_CHECKS[chosen].change, fromLesson: '11.1' });
                setJustAdded(habitId);
                toast({ text: `${t('lesson.habitAdded')}: ${l(DAY_CHECKS[chosen].change)}`, icon: 'sprout' });
              }}
            >
              <Icon name="plus" /> {l(DAY_TEXT.add)}
            </button>
          ))}
        </fieldset>
      )}
      <p className="hint">{l(DAY_TEXT.note)}</p>
    </div>
  );
}

const f = (n: number) => n.toFixed(1);
/** Midnight at the bottom, noon at the top, time running clockwise, as on the live clock. */
const clockAngle = (min: number) => deg(90 + (min / 1440) * 360);
const span = (b: ClockBlock) => ((b.end - b.start + 1440) % 1440) || 1440;
const at = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
/** Minutes between two clock times, the short way round. */
const apart = (a: number, b: number) => {
  const d = Math.abs(norm1440(a) - norm1440(b));
  return Math.min(d, 1440 - d);
};
const ROWS = [120, 142, 164];

/** The day on the dosha clock: each check a numbered marker in its verdict's colour, stepped outwards when close. */
function DayRing({ checks, blocks, sunrise, sunset, label, dosha, text }: {
  checks: DayCheck[]; blocks: ClockBlock[]; sunrise: number; sunset: number; label: string;
  dosha: (d: Dosha) => string; text: { noon: string; midnight: string };
}) {
  const CX = 180, CY = 176;
  const [dx0, dy0] = at(CX, CY, 70, clockAngle(sunrise));
  const [dx1, dy1] = at(CX, CY, 70, clockAngle(sunset));
  const [sx, sy] = at(CX, CY, 52, clockAngle(sunrise));
  const [mx, my] = at(CX, CY, 52, clockAngle(sunset));
  // Place each marker on the innermost row with no marker within 45 minutes of it.
  const placed: { i: number; c: DayCheck; row: number }[] = [];
  checks.forEach((c, i) => {
    if (c.at === null) return;
    const row = ROWS.findIndex((_, r) => !placed.some((p) => p.row === r && apart(p.c.at!, c.at!) < 45));
    placed.push({ i, c, row: row < 0 ? ROWS.length - 1 : row });
  });
  return (
    <svg viewBox="0 0 360 352" className="dvc-ring" role="img" aria-label={label}>
      <circle cx={CX} cy={CY} r="70" className="clock-night" />
      <path d={`M${CX} ${CY}L${f(dx0)} ${f(dy0)}A70 70 0 0 1 ${f(dx1)} ${f(dy1)}Z`} className="clock-day" />
      {blocks.map((b) => {
        const [x, y] = at(CX, CY, 87, clockAngle(b.start + span(b) / 2));
        return (
          <g key={b.index}>
            <path d={ringSegment(CX, CY, 74, 100, clockAngle(b.start), clockAngle(b.start + span(b)))} className={`clock-seg d-${b.dosha}`} />
            {span(b) >= 150 && (
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" style={{ font: '600 11.5px var(--f-body)', fill: 'var(--ink)' }}>{dosha(b.dosha)}</text>
            )}
          </g>
        );
      })}
      {Array.from({ length: 24 }, (_, h) => {
        const [x0, y0] = at(CX, CY, 101, clockAngle(h * 60));
        const [x1, y1] = at(CX, CY, h % 6 ? 105 : 109, clockAngle(h * 60));
        return <path key={h} d={`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`} stroke="var(--ink)" strokeWidth={h % 6 ? 1 : 1.6} />;
      })}
      <text x={CX} y={CY - 44} textAnchor="middle" style={{ font: '600 11.5px var(--f-body)', fill: 'var(--ink-muted)' }}>{text.noon}</text>
      <text x={CX} y={CY + 54} textAnchor="middle" style={{ font: '600 11.5px var(--f-body)', fill: 'var(--ink-muted)' }}>{text.midnight}</text>
      <circle cx={sx} cy={sy} r="6" className="clock-sun" />
      <path d={`M${f(mx + 2)} ${f(my - 7)}a7 7 0 1 0 5 11.5 5.5 5.5 0 0 1-5-11.5Z`} fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
      {placed.map(({ i, c, row }) => {
        const a = clockAngle(c.at!);
        const r = ROWS[row]!;
        const [lx0, ly0] = at(CX, CY, 100, a);
        const [lx1, ly1] = at(CX, CY, r - 10, a);
        const [x, y] = at(CX, CY, r, a);
        return (
          <g key={c.id}>
            <path d={`M${f(lx0)} ${f(ly0)}L${f(lx1)} ${f(ly1)}`} stroke="var(--ink)" strokeWidth="1.3" />
            <circle cx={x} cy={y} r="10" className={`dvc-mark v-${c.verdict}`} />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className={`dvc-mark-n v-${c.verdict}`}>{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}
