/**
 * 10.2 Meal-timing planner: the learner's wake and sleep times, saved in their profile, become a day of meal times
 * laid over the dosha clock, adjusted for their dosha (engine/meals.ts). The same times print on the Module 10 cheat
 * sheet.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { PERIOD_GUIDE, PLANNER_FLAGS, PLANNER_TEXT, PLANNER_TIPS } from '@/content/visuals/m10';
import { blockAt, clockBlocks, type ClockBlock } from '@/engine/clock';
import { formatClock, norm1440, parseHM } from '@/engine/dates';
import { mealPlan, type MealPlan } from '@/engine/meals';
import { useFocus, useL, useNow } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { useSettings } from '@/store/settings';
import { useSun } from '@/ui/DoshaClock';
import { Icon } from '@/ui/Icon';
import { doshaClass, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

type Who = Dosha | 'general';
const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

/** The day's entries in order, for the list and the bar. */
export function planEntries(plan: MealPlan) {
  const rows: { key: 'wakeUp' | 'breakfast' | 'lunch' | 'snack' | 'dinner' | 'bed'; at: number }[] = [
    { key: 'wakeUp', at: plan.wake },
    { key: 'breakfast', at: plan.breakfast },
    { key: 'lunch', at: plan.lunch },
    ...(plan.snack !== null ? [{ key: 'snack' as const, at: plan.snack }] : []),
    { key: 'dinner', at: plan.dinner },
    { key: 'bed', at: plan.sleep },
  ];
  return rows;
}

export default function MealTimingPlanner() {
  const { t } = useTranslation();
  const l = useL();
  const wake = useProfile((s) => s.wake);
  const sleep = useProfile((s) => s.sleep);
  const update = useProfile((s) => s.update);
  const focus = useFocus();
  const [who, setWho] = useState<Who>(focus.focus ?? 'general');
  const { today } = useNow();
  const sun = useSun(today);
  const mode = useSettings((s) => s.clockMode);
  const blocks = clockBlocks(mode, sun.sunrise, sun.sunset);
  const plan = mealPlan(parseHM(wake) ?? 390, parseHM(sleep) ?? 1350, who === 'general' ? null : who, sun.sunrise, sun.sunset);
  const rows = planEntries(plan);
  const period = (m: number) => {
    const b = blockAt(blocks, m);
    return { b, name: l(PERIOD_GUIDE[b.dosha][b.part].name) };
  };

  return (
    <div className="planner-ix">
      <div className="planner-inputs">
        <label className="food-field">
          <span className="label">{l(PLANNER_TEXT.wake)}</span>
          <input className="input" type="time" value={wake} onChange={(e) => e.target.value && update({ wake: e.target.value })} />
        </label>
        <label className="food-field">
          <span className="label">{l(PLANNER_TEXT.sleep)}</span>
          <input className="input" type="time" value={sleep} onChange={(e) => e.target.value && update({ sleep: e.target.value })} />
        </label>
      </div>
      <Segmented<Who>
        label={l(PLANNER_TEXT.timedFor)}
        value={who}
        onChange={setWho}
        options={[{ value: 'general', label: l(PLANNER_TEXT.general) }, ...DOSHAS.map((d) => ({ value: d, label: t(`dosha.${d}`) }))]}
      />

      <DayBar plan={plan} blocks={blocks} label={fill(l(PLANNER_TEXT.barLabel), {
        wake: formatClock(plan.wake), breakfast: formatClock(plan.breakfast), lunch: formatClock(plan.lunch), dinner: formatClock(plan.dinner), sleep: formatClock(plan.sleep),
      })} />

      <h3 className="label">{l(PLANNER_TEXT.day)}</h3>
      <ol className="planner-list">
        {rows.map((r, i) => {
          const p = period(r.at);
          return (
            <li key={r.key} className={doshaClass(p.b.dosha)}>
              <span className="planner-num" aria-hidden="true">{i + 1}</span>
              <span className="planner-time">{formatClock(r.at)}</span>
              <span>
                <b>{l(PLANNER_TEXT[r.key])}</b>
                <span className="muted"> · {p.name}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <p>{fill(l(PLANNER_TEXT.overnight), { hours: Math.round(plan.overnight) })}</p>
      <p className={`ix-panel planner-tip ${doshaClass(who === 'general' ? null : who)}`}>
        {who !== 'general' && <Icon name={who} />}
        <span>{l(PLANNER_TIPS[who])}</span>
      </p>
      {plan.flags.length > 0 && (
        <ul className="planner-flags">
          {plan.flags.map((f) => <li key={f}><Icon name="alert" /> <span>{l(PLANNER_FLAGS[f])}</span></li>)}
        </ul>
      )}
      <p className="hint">{l(PLANNER_TEXT.saved)}</p>
      <p className="hint">{l(PLANNER_TEXT.note)}</p>
    </div>
  );
}

/** The 24 hours from midnight as a bar of dosha periods, with sleep shaded and each entry numbered above it. */
function DayBar({ plan, blocks, label }: { plan: MealPlan; blocks: ClockBlock[]; label: string }) {
  const X0 = 14, W = 332, Y = 40, H = 22;
  /** x for a minute from 0 to 1440. */
  const x = (m: number) => X0 + (m / 1440) * W;
  /** A span that may wrap past midnight, as one or two [start, end] pieces within the day. */
  const pieces = (a: number, b: number): [number, number][] => {
    const s = norm1440(a), e = norm1440(b);
    return s < e ? [[s, e]] : [[s, 1440], [0, e]];
  };
  const rows = planEntries(plan);
  return (
    <svg viewBox="0 0 360 96" className="planner-bar" role="img" aria-label={label}>
      {blocks.flatMap((b) => pieces(b.start, b.end).map(([s, e], k) => (
        <rect key={`${b.index}-${k}`} x={x(s)} y={Y} width={x(e) - x(s)} height={H} className={`clock-seg d-${b.dosha}`} />
      )))}
      {pieces(plan.sleep, plan.wake).map(([s, e], k) => (
        <rect key={`n${k}`} x={x(s)} y={Y} width={x(e) - x(s)} height={H} fill="var(--indigo)" opacity=".28" />
      ))}
      <rect x={X0} y={Y} width={W} height={H} fill="none" stroke="var(--ink)" strokeWidth="1.2" rx="3" />
      {[0, 6, 12, 18, 24].map((h) => (
        <g key={h}>
          <path d={`M${X0 + (h / 24) * W} ${Y + H}v5`} stroke="var(--ink)" strokeWidth="1" />
          <text x={X0 + (h / 24) * W} y={Y + H + 17} textAnchor="middle" style={{ font: '600 11px var(--f-body)', fill: 'var(--ink-muted)' }}>{h}</text>
        </g>
      ))}
      {rows.map((r, i) => {
        // Entries close together alternate between two heights, so their numbers never overlap.
        const lift = i % 2 ? 0 : 14;
        const cx = x(norm1440(r.at));
        return (
          <g key={r.key}>
            <path d={`M${cx} ${Y - 4 - lift}V${Y + H}`} stroke="var(--ink)" strokeWidth="1.2" />
            <circle cx={cx} cy={Y - 12 - lift} r="8" fill="var(--indigo)" />
            <text x={cx} y={Y - 12 - lift} textAnchor="middle" dominantBaseline="central" style={{ font: '700 10px var(--f-body)', fill: 'var(--on-solid)' }}>{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}
