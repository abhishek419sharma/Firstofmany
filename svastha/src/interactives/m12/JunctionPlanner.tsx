/**
 * 12.4 Junction Planner: the next change of season where the learner lives (or the one under way), in their own
 * season model, with its fourteen-day window and four quarter steps dated a few days apart (QUARTER_STEPS in
 * engine/seasons.ts). Steps can be ticked off; step 1 can go into the learner's habits. Earlier and later
 * junctions can be browsed.
 */
import { useId, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha, Season } from '@/content/schema';
import { SEASON_BY_ID, TEMPERATE_SEASONS } from '@/content/time/seasons';
import { JUNCTION_SWAPS_SIX, JUNCTION_SWAPS_THREE, JUNCTION_TEXT } from '@/content/visuals/m12';
import { addDays, daysBetween, ymdFromISO } from '@/engine/dates';
import { boundariesAround, QUARTER_STEPS } from '@/engine/year';
import { useL, useNow, useSanskrit } from '@/app/hooks';
import { toast } from '@/app/notify';
import { useHabits } from '@/store/habits';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';
import { dayMonth } from './shared';

export default function JunctionPlanner() {
  const { t } = useTranslation();
  const l = useL();
  const headingId = useId();
  const { today } = useNow();
  const region = useProfile((s) => s.region);
  const habits = useHabits((s) => s.list);
  const add = useHabits((s) => s.add);
  const all = useMemo(() => boundariesAround(ymdFromISO(today), region), [today, region]);
  const [shift, setShift] = useState(0);
  const [done, setDone] = useState<Record<string, boolean[]>>({});
  const [justAdded, setJustAdded] = useState('');

  const idx = Math.min(all.list.length - 1, Math.max(0, all.current + shift));
  const b = all.list[idx]!;
  const three = all.model === 'temperate-three';
  const { sa, lang, className: saClass } = useSanskrit();
  const title = (k: string) => (three ? l(TEMPERATE_SEASONS[k as Dosha].name) : l(SEASON_BY_ID[k as Season].english));
  const swaps = three ? JUNCTION_SWAPS_THREE[b.to as Dosha] : JUNCTION_SWAPS_SIX[b.to as Season];
  const start = addDays(b.date, -7), end = addDays(b.date, 6);
  const into = daysBetween(start, today);
  const ticks = done[b.date] ?? [false, false, false, false];
  const count = ticks.filter(Boolean).length;
  const habitId = `junction-${b.to}`;
  const inHabits = habits.some((h) => h.id === habitId && !h.archived);

  return (
    <div className="jp-ix">
      {three && <p className="hint">{l(JUNCTION_TEXT.three)}</p>}
      <section className="card jp-card" aria-labelledby={headingId}>
        <p className="label">{l(idx === all.current ? JUNCTION_TEXT.next : JUNCTION_TEXT.other)}</p>
        <h3 id={headingId}>
          {fill(l(JUNCTION_TEXT.heading), { from: title(b.from), to: title(b.to) })}
          {!three && sa(SEASON_BY_ID[b.from as Season].sa, title(b.from)) && (
            <span className="jp-sa"> · <span className={saClass} lang={lang}>{sa(SEASON_BY_ID[b.from as Season].sa)}</span> → <span className={saClass} lang={lang}>{sa(SEASON_BY_ID[b.to as Season].sa)}</span></span>
          )}
        </h3>
        <p>{fill(l(JUNCTION_TEXT.window), { start: dayMonth(start), end: dayMonth(end), to: title(b.to), boundary: dayMonth(b.date) })}</p>
        {into >= 0 && into < 14 && <p className="junction">{fill(l(JUNCTION_TEXT.inNow), { day: into + 1 })}</p>}
        {into >= 14 && <p className="muted">{l(JUNCTION_TEXT.past)}</p>}
        <div className="jp-nav">
          <button type="button" className="btn btn-secondary" disabled={idx === 0} onClick={() => setShift(shift - 1)}>
            <Icon name="left" /> {l(JUNCTION_TEXT.earlier)}
          </button>
          <button type="button" className="btn btn-secondary" disabled={idx === all.list.length - 1} onClick={() => setShift(shift + 1)}>
            {l(JUNCTION_TEXT.later)} <Icon name="right" />
          </button>
        </div>
      </section>
      <ol className="jp-steps">
        {swaps.map((sw, i) => {
          const date = addDays(b.date, QUARTER_STEPS[i]!);
          return (
            <li key={i} className={ticks[i] ? 'done' : undefined}>
              <p className="label">{fill(l(JUNCTION_TEXT.step), { n: i + 1, date: dayMonth(date) })}</p>
              <h4>{l(sw.title)}</h4>
              <p>{l(sw.text)}</p>
              <label className="check">
                <input
                  type="checkbox"
                  checked={ticks[i] ?? false}
                  aria-label={fill(l(JUNCTION_TEXT.doneFor), { n: i + 1, title: l(sw.title) })}
                  onChange={(e) => setDone({ ...done, [b.date]: ticks.map((x, k) => (k === i ? e.target.checked : x)) })}
                />
                <span aria-hidden="true">{l(JUNCTION_TEXT.done)}</span>
              </label>
            </li>
          );
        })}
      </ol>
      <p role="status" className="jp-progress">{count === 4 ? l(JUNCTION_TEXT.allDone) : fill(l(JUNCTION_TEXT.progress), { n: count })}</p>
      {inHabits ? (
        <p className="added" role="status"><Icon name="check" className="icon-sm" /> {l(justAdded === habitId ? JUNCTION_TEXT.added : JUNCTION_TEXT.inHabits)}</p>
      ) : (
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            add({ id: habitId, label: swaps[0].title, fromLesson: '12.4' });
            setJustAdded(habitId);
            toast({ text: `${t('lesson.habitAdded')}: ${l(swaps[0].title)}`, icon: 'sprout' });
          }}
        >
          <Icon name="plus" /> {l(JUNCTION_TEXT.add)}
        </button>
      )}
      <p className="hint">{l(JUNCTION_TEXT.note)}</p>
    </div>
  );
}
