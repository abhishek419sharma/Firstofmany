/**
 * The personal block of the Module 13 cheat sheet: the learner's row of the dosha and guna grid, and the practices
 * for clarity they chose in the Sattva Planner (habits `sattva-<id>`).
 */
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { DOSHA_GUNA, MIND_SHEET } from '@/content/visuals/m13';
import { useFocus, useL } from '@/app/hooks';
import { useHabits } from '@/store/habits';
import { doshaClass } from '@/ui/kit';
import { fill } from '../m08/shared';

export default function SheetPersonal() {
  const { t } = useTranslation();
  const l = useL();
  const headingId = useId();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const habits = useHabits((s) => s.list).filter((h) => h.id.startsWith('sattva-') && !h.archived);
  const label = (x: (typeof habits)[number]['label']) => (typeof x === 'string' ? x : l(x));

  return (
    <section className="sheet-personal sheet-mind" aria-labelledby={headingId}>
      <div className={doshaClass(mine)}>
        <h2 id={headingId}>{l(MIND_SHEET.title)}</h2>
        <p>
          {mine
            ? fill(l(MIND_SHEET.row), { dosha: t(`dosha.${mine}`), sattva: l(DOSHA_GUNA[mine].sattva), rajas: l(DOSHA_GUNA[mine].rajas), tamas: l(DOSHA_GUNA[mine].tamas) })
            : l(MIND_SHEET.rowNone)}
        </p>
      </div>
      <div>
        <p className="label">{l(MIND_SHEET.practices)}</p>
        {habits.length ? <ul>{habits.map((h) => <li key={h.id}>{label(h.label)}</li>)}</ul> : <p>{l(MIND_SHEET.none)}</p>}
      </div>
    </section>
  );
}
