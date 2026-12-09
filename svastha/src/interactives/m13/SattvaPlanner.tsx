/**
 * 13.4 Sattva Planner: choose up to three practices for the coming week, each with the tradition's reason and the
 * research where there is some, marked when it suits the learner's dosha. The chosen practices go into the habit
 * tracker as `sattva-<id>`; ones already there start ticked.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SATTVA_PLANNER_TEXT, SATTVA_PRACTICES } from '@/content/visuals/m13';
import { useFocus, useL } from '@/app/hooks';
import { toast } from '@/app/notify';
import { useHabits } from '@/store/habits';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';

export const MAX_PRACTICES = 3;
export const sattvaHabitId = (id: string) => `sattva-${id}`;

export default function SattvaPlanner() {
  const { t } = useTranslation();
  const l = useL();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const habits = useHabits((s) => s.list);
  const add = useHabits((s) => s.add);
  const inHabits = (id: string) => habits.some((h) => h.id === sattvaHabitId(id) && !h.archived);
  const [chosen, setChosen] = useState<string[]>(() => SATTVA_PRACTICES.filter((p) => inHabits(p.id)).slice(0, MAX_PRACTICES).map((p) => p.id));
  const [justAdded, setJustAdded] = useState(false);
  const full = chosen.length >= MAX_PRACTICES;
  const picked = SATTVA_PRACTICES.filter((p) => chosen.includes(p.id));
  const toAdd = picked.filter((p) => !inHabits(p.id));

  const toggle = (id: string, on: boolean) => {
    setJustAdded(false);
    setChosen(on ? [...chosen, id].slice(0, MAX_PRACTICES) : chosen.filter((c) => c !== id));
  };
  const addAll = () => {
    for (const p of toAdd) add({ id: sattvaHabitId(p.id), label: p.title, fromLesson: '13.4' });
    setJustAdded(true);
    toast({ text: `${t('lesson.habitAdded')}: ${toAdd.map((p) => l(p.title)).join(', ')}`, icon: 'sprout' });
  };

  return (
    <div className="sp-ix">
      <p className="sp-head">
        <b>{l(SATTVA_PLANNER_TEXT.choose)}</b>{' '}
        <span className="muted" role="status">{fill(l(SATTVA_PLANNER_TEXT.count), { n: chosen.length })}</span>
      </p>
      {full && <p className="hint">{l(SATTVA_PLANNER_TEXT.full)}</p>}
      <ul className="sp-list">
        {SATTVA_PRACTICES.map((p) => {
          const on = chosen.includes(p.id);
          const suitsMine = !!mine && p.suits.includes(mine);
          return (
            <li key={p.id} className={on ? 'on' : undefined}>
              <label className="check">
                <input type="checkbox" checked={on} disabled={!on && full} onChange={(e) => toggle(p.id, e.target.checked)} />
                <span>
                  <b>{l(p.title)}</b>
                  <span className="sp-why">{l(p.why)}</span>
                  <span className="sp-suits">
                    {suitsMine
                      ? <span className="sp-yours"><Icon name="star" className="icon-sm" /> {l(SATTVA_PLANNER_TEXT.yours)}</span>
                      : fill(l(SATTVA_PLANNER_TEXT.suits), { doshas: p.suits.map((d) => t(`dosha.${d}`)).join(', ') })}
                    {inHabits(p.id) && <span className="sp-inhabits"> · {l(SATTVA_PLANNER_TEXT.inHabits)}</span>}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <section className="ix-panel sp-week">
        <h3 className="label">{l(SATTVA_PLANNER_TEXT.week)}</h3>
        {picked.length ? (
          <ol>{picked.map((p) => <li key={p.id}>{l(p.title)}</li>)}</ol>
        ) : (
          <p className="muted">{l(SATTVA_PLANNER_TEXT.empty)}</p>
        )}
        {toAdd.length > 0 ? (
          <button type="button" className="btn btn-primary" onClick={addAll}>
            <Icon name="plus" /> {l(SATTVA_PLANNER_TEXT.add)}
          </button>
        ) : (
          picked.length > 0 && (
            <p className="added" role="status"><Icon name="check" className="icon-sm" /> {l(justAdded ? SATTVA_PLANNER_TEXT.added : SATTVA_PLANNER_TEXT.inHabits)}</p>
          )
        )}
      </section>
      <p className="hint">{l(SATTVA_PLANNER_TEXT.note)}</p>
    </div>
  );
}
