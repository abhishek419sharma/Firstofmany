/**
 * 5.3 Ama through the day: plan two days, meal by meal, and compare them from 7 am to 7 am the next morning. The
 * chart shows food in the stomach and ama building up; the summary says how each day leaves you the next morning.
 * Stacked on a phone, side by side on a wider screen.
 */
import { useState } from 'react';
import { AMA_DAY_TEXT } from '@/content/visuals/m05';
import { BEDTIME, DAY_START, RUSHED_DAY, simulateDay, SLOTS, STEADY_DAY, SUPPER_TIMES, type DayMood, type DayPlan, type DayResult, type MealSize } from '@/engine/ama';
import { useL } from '@/app/hooks';

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));
const SIZES: MealSize[] = ['skip', 'light', 'regular', 'heavy'];
const MOODS: DayMood[] = ['calm', 'rushed', 'upset'];
const W = 340, H = 138, PAD = { l: 8, r: 8, t: 18, b: 22 };

/** Both charts share one scale, `top`, so the two days can be compared at a glance. */
function DayChart({ result, top, alt }: { result: DayResult; top: number; alt: string }) {
  const l = useL();
  const x = (t: number) => PAD.l + (t / 24) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / top) * (H - PAD.t - PAD.b);
  const line = (key: 'load' | 'ama') => result.points.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)} ${y(p[key]).toFixed(1)}`).join('');
  const sleepFrom = BEDTIME - DAY_START;
  return (
    <svg className="ama-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={alt}>
      <rect x={x(sleepFrom)} y={PAD.t} width={x(24) - x(sleepFrom)} height={H - PAD.t - PAD.b} fill="var(--indigo-tint)" />
      <text x={x(sleepFrom) + 2} y={PAD.t - 5} className="ama-chart-note">{l(AMA_DAY_TEXT.asleep)}</text>
      <path d={`${line('load')}L${x(24)} ${y(0)}L${x(0)} ${y(0)}Z`} fill="var(--sandal-tint)" stroke="none" />
      <path d={line('load')} fill="none" stroke="var(--sandal-strong)" strokeWidth="1.5" />
      <path d={line('ama')} fill="none" stroke="var(--kumkum)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d={`M${PAD.l} ${y(0)}H${W - PAD.r}`} stroke="var(--line-strong)" strokeWidth="1" />
      {AMA_DAY_TEXT.axis.map((a, i) => (
        <text key={i} x={x(i * 6)} y={H - 6} textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'} className="ama-chart-axis">{l(a)}</text>
      ))}
    </svg>
  );
}

function DayEditor({ index, plan, result, top, onChange }: { index: number; plan: DayPlan; result: DayResult; top: number; onChange: (p: DayPlan) => void }) {
  const l = useL();
  const id = (s: string) => `ama-${index}-${s}`;
  const morning = l(AMA_DAY_TEXT.morning[result.morning.level]);
  const preset = plan === STEADY_DAY ? 'steady' : plan === RUSHED_DAY ? 'rushed' : null;
  return (
    <section className={`ama-day ama-${result.morning.level}`} aria-labelledby={id('head')}>
      <h3 id={id('head')} className="ama-day-head">{l(AMA_DAY_TEXT.days[index]!)}</h3>
      <div className="ama-start">
        <span className="label">{l(AMA_DAY_TEXT.start)}</span>
        <div className="chip-row">
          <button type="button" className="chip chip-btn" aria-pressed={preset === 'steady'} onClick={() => onChange(STEADY_DAY)}>{l(AMA_DAY_TEXT.steady)}</button>
          <button type="button" className="chip chip-btn" aria-pressed={preset === 'rushed'} onClick={() => onChange(RUSHED_DAY)}>{l(AMA_DAY_TEXT.rushed)}</button>
        </div>
      </div>
      <div className="ama-fields">
        {SLOTS.map((slot) => (
          <div className="field" key={slot}>
            <label htmlFor={id(slot)}>{l(AMA_DAY_TEXT.slots[slot])}</label>
            <select className="select" id={id(slot)} value={plan[slot]} onChange={(e) => onChange({ ...plan, [slot]: e.target.value as MealSize })}>
              {SIZES.map((s) => <option key={s} value={s}>{l(AMA_DAY_TEXT.sizes[s])}</option>)}
            </select>
          </div>
        ))}
        <div className="field">
          <label htmlFor={id('at')}>{l(AMA_DAY_TEXT.supperAt)}</label>
          <select className="select" id={id('at')} value={plan.dinnerAt} onChange={(e) => onChange({ ...plan, dinnerAt: Number(e.target.value) })}>
            {SUPPER_TIMES.map((h, i) => <option key={h} value={h}>{l(AMA_DAY_TEXT.times[i]!)}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={id('mood')}>{l(AMA_DAY_TEXT.mood)}</label>
          <select className="select" id={id('mood')} value={plan.mood} onChange={(e) => onChange({ ...plan, mood: e.target.value as DayMood })}>
            {MOODS.map((m) => <option key={m} value={m}>{l(AMA_DAY_TEXT.moods[m])}</option>)}
          </select>
        </div>
      </div>
      <DayChart result={result} top={top} alt={fill(l(AMA_DAY_TEXT.chartAlt), { day: l(AMA_DAY_TEXT.days[index]!), morning })} />
      <p className="ama-legend" aria-hidden="true">
        <span className="ama-key ama-key-food" /> {l(AMA_DAY_TEXT.food)}
        <span className="ama-key ama-key-ama" /> {l(AMA_DAY_TEXT.ama)}
      </p>
      <div className="ama-morning" aria-live="polite">
        <p className="label">{l(AMA_DAY_TEXT.morningHead)}</p>
        <p>{morning}</p>
        <ul>
          <li>{fill(l(AMA_DAY_TEXT.onTop), { n: result.onTop.length })}</li>
          <li>{fill(l(AMA_DAY_TEXT.fullHours), { n: result.fullHours })}</li>
        </ul>
      </div>
    </section>
  );
}

export default function AmaDay() {
  const l = useL();
  const [days, setDays] = useState<[DayPlan, DayPlan]>([STEADY_DAY, RUSHED_DAY]);
  const results = days.map(simulateDay);
  const top = Math.max(8, ...results.flatMap((r) => r.points.map((p) => Math.max(p.load, p.ama))));
  return (
    <div className="ama-ix">
      <div className="ama-days">
        {days.map((plan, i) => (
          <DayEditor key={i} index={i} plan={plan} result={results[i]!} top={top} onChange={(p) => setDays(i === 0 ? [p, days[1]] : [days[0], p])} />
        ))}
      </div>
      <p className="hint sim-model">{l(AMA_DAY_TEXT.model)}</p>
    </div>
  );
}
