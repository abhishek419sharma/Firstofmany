/**
 * The parts of the personal plan that read the same in the Plan Generator (Lesson 19.2) and on the Module 19 cheat
 * sheet: the daily routine, the practices, this season's advice and the habits, and the week's menu as a table.
 */
import { Link } from 'react-router';
import type { LText } from '@/content/schema';
import { itemName } from '@/content/foods';
import { PRACTICE_TEXT } from '@/content/visuals/m11';
import { BREATHS, MEDITATION_STYLES } from '@/content/visuals/m16';
import { HABIT_TEXT, PLAN_TEXT } from '@/content/visuals/m19';
import { formatClock, formatDate } from '@/engine/dates';
import { PLAN_MEALS, type PlanDay } from '@/engine/plan';
import { useL } from '@/app/hooks';
import { lessonUrl } from '@/app/urls';
import type { Habit } from '@/store/habits';
import { fill } from '../m08/shared';
import { dayMonth, useSeasonName } from '../m12/shared';
import type { PlanPractices, usePlan } from './usePlan';
import { localeTag } from '@/i18n/hindi';

type Plan = ReturnType<typeof usePlan>;

const lowerFirst = (s: string) => s.charAt(0).toLocaleLowerCase('en') + s.slice(1);

/** "Mon", "Tue": the plan's days, Monday first. */
export const weekdayShort = (iso: string) => formatDate(iso, localeTag(), { weekday: 'short' });
export const weekdayLong = (iso: string) => formatDate(iso, localeTag(), { weekday: 'long' });

export function PlanRoutine({ routine }: { routine: Plan['routine'] }) {
  const l = useL();
  return (
    <ol className="plan-routine">
      {routine.items.map((x) => (
        <li key={x.id}>
          <span className="plan-time">{formatClock(x.at)}</span>
          <span>
            {l(PRACTICE_TEXT[x.id].name)}
            {routine.focus.includes(x.id) && <span className="plan-start"> · {l(PLAN_TEXT.startWith)}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function PlanPracticeList({ practices, links = false }: { practices: PlanPractices; links?: boolean }) {
  const l = useL();
  const breath = practices.breath.map((id, i) => (i ? lowerFirst(l(BREATHS[id].name)) : l(BREATHS[id].name))).join(', ');
  const rows: { label: LText; text: string; to: string }[] = [
    { label: PLAN_TEXT.breath, text: breath, to: '/practice/breath-pacer' },
    practices.sequence
      ? { label: PLAN_TEXT.poses, text: `${l(practices.sequence.title)}, ${fill(l(PLAN_TEXT.minutes), { n: practices.sequence.minutes })}`, to: '/practice/pose-player' }
      : { label: PLAN_TEXT.poses, text: l(PLAN_TEXT.sun), to: lessonUrl('16.2') },
    { label: PLAN_TEXT.meditation, text: l(MEDITATION_STYLES[practices.meditation].name), to: '/practice/meditation-timer' },
  ];
  return (
    <dl className="plan-pairs">
      {rows.map((r) => (
        <div key={r.label.en}>
          <dt>{l(r.label)}</dt>
          <dd>{links ? <Link to={r.to}>{r.text}</Link> : r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PlanSeason({ season }: { season: Plan['season'] }) {
  const l = useL();
  const name = useSeasonName();
  const j = season.junction;
  const rows: [LText, LText[]][] = [[PLAN_TEXT.favour, season.favour], [PLAN_TEXT.reduce, season.reduce], [PLAN_TEXT.routineTips, season.routine]];
  return (
    <>
      <dl className="plan-pairs">
        {rows.map(([label, items]) => (
          <div key={label.en}>
            <dt>{l(label)}</dt>
            <dd>{items.map((x) => l(x)).join('; ')}</dd>
          </div>
        ))}
      </dl>
      {j && (
        <p className="plan-junction">
          {j.kind === 'now'
            ? fill(l(PLAN_TEXT.junctionNow), { day: j.day, from: name(j.from), to: name(j.to) })
            : fill(l(PLAN_TEXT.junctionNext), { from: name(j.from), to: name(j.to), start: dayMonth(j.start), end: dayMonth(j.end) })}
        </p>
      )}
    </>
  );
}

export function PlanHabits({ habits }: { habits: readonly Habit[] }) {
  const l = useL();
  if (!habits.length) return <p className="muted">{l(PLAN_TEXT.habitsNone)}</p>;
  return (
    <ul className="plan-habits">
      {habits.map((h) => (
        <li key={h.id}>
          {l(h.label)}
          {h.anchor && <span className="muted"> · {fill(l(HABIT_TEXT.anchorShown), { anchor: h.anchor })}</span>}
        </li>
      ))}
    </ul>
  );
}

/** The week's menu, a row for each day. */
export function PlanMenuTable({ week, days }: { week: readonly PlanDay[]; days: readonly string[] }) {
  const l = useL();
  return (
    <table className="plan-menu-table">
      <thead>
        <tr>
          <th scope="col"><span className="sr-only">{l(PLAN_TEXT.days)}</span></th>
          {PLAN_MEALS.map((m) => <th key={m} scope="col">{l(PLAN_TEXT.meal[m])}</th>)}
        </tr>
      </thead>
      <tbody>
        {week.map((d, i) => (
          <tr key={days[i] ?? i}>
            <th scope="row">{days[i] ? weekdayShort(days[i]) : i + 1}</th>
            {PLAN_MEALS.map((m) => (
              <td key={m} data-label={l(PLAN_TEXT.meal[m])}>{d[m].map((it, k) => (k ? lowerFirst(itemName(it.dish)) : itemName(it.dish))).join(', ')}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
