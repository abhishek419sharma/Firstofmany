/**
 * 18.4 Rasayana wheel: eight small habits on six spokes (food, herbs, sleep, movement, people, conduct), ticked day by
 * day for this week (Monday to Sunday). A tick saves the habit to the learner's habit list and to its log, so the same
 * habit can be ticked on the Today page. The ticks fill the jar from Lesson 6.4: a teaching picture, not a measurement.
 */
import { RASAYANA_HABITS, SPOKES, WHEEL_TEXT } from '@/content/visuals/m18';
import { OJAS_TEXT } from '@/content/visuals/m06';
import { formatDate, weekOf } from '@/engine/dates';
import { ojasBand, rasayanaLevel } from '@/engine/ojas';
import { useL, useNow } from '@/app/hooks';
import { useHabits } from '@/store/habits';
import { useProgress } from '@/store/progress';
import { Icon } from '@/ui/Icon';
import { OjasJar } from '@/ui/OjasJar';
import { Tags } from '@/ui/kit';
import { localeTag, withStop } from '@/i18n/hindi';

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));
const SPOKE = Object.fromEntries(SPOKES.map((s) => [s.id, s]));

// The wheel: one sector per habit, one ring per day (Monday nearest the hub).
const C = 100;
const HUB = 24;
const RING = 10;
const point = (r: number, a: number) => `${(C + r * Math.sin(a)).toFixed(1)} ${(C - r * Math.cos(a)).toFixed(1)}`;
function cell(i: number, n: number, ring: number) {
  const gap = 0.03;
  const a0 = (i * 2 * Math.PI) / n + gap;
  const a1 = ((i + 1) * 2 * Math.PI) / n - gap;
  const r0 = HUB + ring * RING + 0.8;
  const r1 = HUB + (ring + 1) * RING - 0.8;
  return `M${point(r1, a0)}A${r1.toFixed(1)} ${r1.toFixed(1)} 0 0 1 ${point(r1, a1)}L${point(r0, a1)}A${r0.toFixed(1)} ${r0.toFixed(1)} 0 0 0 ${point(r0, a0)}Z`;
}

export default function RasayanaWheel() {
  const l = useL();
  const { today, tz } = useNow();
  const list = useHabits((s) => s.list);
  const log = useHabits((s) => s.log);
  const add = useHabits((s) => s.add);
  const toggle = useHabits((s) => s.toggle);
  const remove = useHabits((s) => s.remove);
  const touchDay = useProgress((s) => s.touchDay);

  const days = weekOf(today);
  const listed = (id: string) => list.some((h) => h.id === id && !h.archived);
  const ticked = (id: string, day: string) => listed(id) && (log[day] ?? []).includes(id);
  const ticks = RASAYANA_HABITS.reduce((n, h) => n + days.filter((d) => ticked(h.id, d)).length, 0);
  const level = rasayanaLevel(ticks);

  const tick = (id: string, label: (typeof RASAYANA_HABITS)[number]['label'], day: string) => {
    const on = ticked(id, day);
    if (!listed(id)) add({ id, label, fromLesson: '18.4' });
    if (!on && day === today) touchDay(tz);
    // A habit that was removed keeps its old log: toggling would undo a day it already has, so set it instead.
    if (!on && (log[day] ?? []).includes(id)) return;
    toggle(day, id);
  };

  const weekday = (d: string, style: 'short' | 'long') => formatDate(d, localeTag(), { weekday: style });
  const short = (d: string) => formatDate(d, localeTag(), { day: 'numeric', month: 'short' });

  return (
    <div className="wheel-ix">
      <p className="hint">{l(WHEEL_TEXT.intro)}</p>
      <div className="wheel-top">
        <svg viewBox="0 0 200 200" className="wheel-svg" aria-hidden="true">
          {RASAYANA_HABITS.map((h, i) =>
            days.map((d, ring) => (
              <path
                key={`${h.id}-${d}`}
                d={cell(i, RASAYANA_HABITS.length, ring)}
                fill={ticked(h.id, d) ? SPOKE[h.spoke]!.colour : 'var(--paper-sunk)'}
                stroke="var(--line)"
                strokeWidth="0.6"
              />
            )),
          )}
          <circle cx={C} cy={C} r={HUB - 3} fill="var(--turmeric-tint)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d={`M${C - 7} ${C + 3}q7 -14 14 0q-7 8 -14 0Z`} fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
        </svg>
        <div className="wheel-meter">
          <OjasJar level={level} />
          <p className={`ojas-band${ticks ? ` ojas-${ojasBand(level)}` : ''}`} role="status" aria-live="polite">
            {ticks === 0 ? l(WHEEL_TEXT.empty) : <>{withStop(fill(l(WHEEL_TEXT.meter), { level: l(OJAS_TEXT.levels[ojasBand(level)]) }))} {withStop(ticks === 1 ? l(WHEEL_TEXT.tick) : fill(l(WHEEL_TEXT.ticks), { n: ticks }))}</>}
          </p>
        </div>
      </div>
      <ul className="wheel-key" aria-label={l(WHEEL_TEXT.key)}>
        {SPOKES.map((s) => (
          <li key={s.id}><span className="wheel-dot" style={{ background: s.colour }} aria-hidden="true" /> {l(s.name)}</li>
        ))}
      </ul>

      <h3 className="label wheel-week">{fill(l(WHEEL_TEXT.week), { from: short(days[0]!), to: short(days[6]!) })}</h3>
      <ul className="wheel-habits">
        {RASAYANA_HABITS.map((h) => {
          const name = l(h.label);
          return (
            <li key={h.id} className="wheel-habit">
              <div className="wheel-habit-head">
                <span className="wheel-dot" style={{ background: SPOKE[h.spoke]!.colour }} aria-hidden="true" />
                <span className="wheel-spoke">{l(SPOKE[h.spoke]!.name)}</span>
                <Tags tags={h.tags} />
              </div>
              <p className="wheel-habit-name">{name}</p>
              <div className="wheel-days" role="group" aria-label={name}>
                {days.map((d) => (
                  <label key={d} className={`wheel-day${d === today ? ' is-today' : ''}`}>
                    <span aria-hidden="true">{weekday(d, 'short')}</span>
                    <input
                      type="checkbox"
                      checked={ticked(h.id, d)}
                      disabled={d > today}
                      aria-label={fill(l(WHEEL_TEXT.dayOf), { habit: name, day: weekday(d, 'long') })}
                      onChange={() => tick(h.id, h.label, d)}
                    />
                  </label>
                ))}
              </div>
              <details className="wheel-why">
                <summary>{l(WHEEL_TEXT.why)}</summary>
                <p>{l(h.why)}</p>
              </details>
              {listed(h.id) && (
                <p className="wheel-listed">
                  <span><Icon name="check" /> {l(WHEEL_TEXT.inList)}</span>
                  <button type="button" className="btn btn-quiet" aria-label={`${l(WHEEL_TEXT.remove)}: ${name}`} onClick={() => remove(h.id)}>{l(WHEEL_TEXT.remove)}</button>
                </p>
              )}
            </li>
          );
        })}
      </ul>
      {days.some((d) => d > today) && <p className="hint">{l(WHEEL_TEXT.future)}</p>}
      <p className="hint">{l(WHEEL_TEXT.note)}</p>
    </div>
  );
}
