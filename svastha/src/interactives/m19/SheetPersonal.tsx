/**
 * The personal block of the Module 19 cheat sheet: the learner's whole plan from the Plan Generator (Lesson 19.2),
 * with the sections they chose to show: their intention, daily routine, the week's menu, practices, this season and
 * habits. On screen it sits at the top of the sheet; the `print` copy prints on a page of its own after the sheet,
 * with its own footer. Until the learner opens the Plan Generator it shows the plan as first built for them.
 */
import { useId } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { PLAN_TEXT, SHEET_TEXT } from '@/content/visuals/m19';
import { useL, useList } from '@/app/hooks';
import { lessonUrl } from '@/app/urls';
import { useProfile } from '@/store/profile';
import { doshaClass } from '@/ui/kit';
import { fill } from '../m08/shared';
import { useSeasonName } from '../m12/shared';
import { PlanHabits, PlanMenuTable, PlanPracticeList, PlanRoutine, PlanSeason } from './PlanView';
import { usePlan } from './usePlan';

export default function SheetPersonal({ print = false }: { print?: boolean }) {
  const { t } = useTranslation();
  const l = useL();
  const list = useList();
  const headingId = useId();
  const name = useProfile((s) => s.name);
  const p = usePlan();
  const seasonName = useSeasonName();
  const { plan, food } = p;
  const shown = (id: (typeof plan.hidden)[number]) => !plan.hidden.includes(id);
  const season = seasonName(p.season.key);
  const built = food.target.length
    ? fill(l(PLAN_TEXT.builtFor), { dosha: list(food.target.map((d) => t(`dosha.${d}`))), season })
    : fill(l(PLAN_TEXT.builtGeneral), { season });

  return (
    <section className={`sheet-personal sheet-plan${print ? ' sheet-own-page' : ''} ${doshaClass(food.focus.focus)}`} aria-labelledby={headingId}>
      <div>
        <h2 id={headingId}>{l(SHEET_TEXT.title)}</h2>
        <p>
          {name && <><strong>{fill(l(SHEET_TEXT.forLabel), { who: name })}</strong> · </>}
          {built}
        </p>
        {!p.saved && (
          <p className="no-print hint">
            {l(SHEET_TEXT.noPlan)} <Link to={lessonUrl('19.2', 'interactive')}>{l(SHEET_TEXT.open)}</Link>
          </p>
        )}
        {plan.intention.trim() && (
          <p className="plan-intention"><span className="label">{l(PLAN_TEXT.intention)}</span> {plan.intention.trim()}</p>
        )}
      </div>
      {shown('routine') && (
        <div>
          <h3>{l(PLAN_TEXT.routine)}</h3>
          <PlanRoutine routine={p.routine} />
        </div>
      )}
      {shown('meals') && (
        <div>
          <h3>{l(PLAN_TEXT.meals)}</h3>
          <PlanMenuTable week={p.week} days={p.days} />
        </div>
      )}
      {shown('practices') && (
        <div>
          <h3>{l(PLAN_TEXT.practices)}</h3>
          <PlanPracticeList practices={p.practices} />
        </div>
      )}
      {shown('season') && (
        <div>
          <h3>{l(PLAN_TEXT.season)}: {season}</h3>
          <PlanSeason season={p.season} />
        </div>
      )}
      {shown('habits') && (
        <div>
          <h3>{l(PLAN_TEXT.habits)}</h3>
          <PlanHabits habits={p.habits} />
        </div>
      )}
      <p className="sheet-foot">{l(PLAN_TEXT.safety)}</p>
      {print && <p className="sheet-foot">{l(SHEET_TEXT.foot)}</p>}
    </section>
  );
}
