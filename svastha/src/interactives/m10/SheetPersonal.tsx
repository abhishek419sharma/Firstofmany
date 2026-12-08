/**
 * The personal block of the Module 10 cheat sheet: the learner's meal times from the planner, worked out from the
 * wake and sleep times in their profile, their dosha and today's sun. It always has times to show, since the profile
 * starts with a wake and sleep time; the link to the planner does not print.
 */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { PLANNER_TEXT, SHEET_TEXT } from '@/content/visuals/m10';
import { formatClock, parseHM } from '@/engine/dates';
import { mealPlan } from '@/engine/meals';
import { useFocus, useL, useNow } from '@/app/hooks';
import { lessonUrl } from '@/app/urls';
import { useProfile } from '@/store/profile';
import { useSun } from '@/ui/DoshaClock';
import { fill } from '../m08/shared';
import { planEntries } from './MealTimingPlanner';

export default function SheetPersonal() {
  const { t } = useTranslation();
  const l = useL();
  const wake = useProfile((s) => s.wake);
  const sleep = useProfile((s) => s.sleep);
  const focus = useFocus();
  const { today } = useNow();
  const sun = useSun(today);
  const plan = mealPlan(parseHM(wake) ?? 390, parseHM(sleep) ?? 1350, focus.focus, sun.sunrise, sun.sunset);
  return (
    <section className="sheet-personal sheet-meals" aria-label={l(SHEET_TEXT.title)}>
      <div>
        <h2>{l(SHEET_TEXT.title)}</h2>
        <p>
          {fill(l(SHEET_TEXT.basis), { wake: formatClock(plan.wake), sleep: formatClock(plan.sleep), who: focus.focus ? t(`dosha.${focus.focus}`) : l(SHEET_TEXT.everyone) })}{' '}
          <Link className="no-print" to={lessonUrl('10.2', 'interactive')}>{l(SHEET_TEXT.change)}</Link>
        </p>
      </div>
      <ol className="sheet-meal-list">
        {planEntries(plan).map((r) => (
          <li key={r.key}><b>{formatClock(r.at)}</b> {l(PLANNER_TEXT[r.key])}</li>
        ))}
      </ol>
    </section>
  );
}
