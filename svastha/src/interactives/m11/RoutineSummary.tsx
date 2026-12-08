/**
 * Your daily routine, in My Ayurveda under Your day: the routine saved from the Routine Builder, the three to start
 * with and the saved wind-down, with links to change it and to print it on the Module 11 cheat sheet. Before one is
 * saved, a pointer to the builder.
 */
import { Link } from 'react-router';
import { PRACTICE_TEXT, ROUTINE_SUMMARY } from '@/content/visuals/m11';
import { formatClock } from '@/engine/dates';
import { useL } from '@/app/hooks';
import { cheatSheetUrl, lessonUrl } from '@/app/urls';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';
import { useRoutine, useSavedWindDown } from './useRoutine';

export default function RoutineSummary() {
  const l = useL();
  const r = useRoutine();
  const wd = useSavedWindDown();
  const wake = r.items.find((x) => x.id === 'wake')?.at ?? 390;
  const sleep = r.items.find((x) => x.id === 'sleep')?.at ?? 1350;
  return (
    <div className="routine-summary">
      <h3>{l(ROUTINE_SUMMARY.title)}</h3>
      {r.saved ? (
        <>
          <p>{fill(l(ROUTINE_SUMMARY.practices), { n: r.items.length, wake: formatClock(wake), sleep: formatClock(sleep) })}</p>
          {r.focus.length > 0 && (
            <p>
              <b>{l(ROUTINE_SUMMARY.focus)}:</b>{' '}
              {r.focus.map((f) => `${l(PRACTICE_TEXT[f].name)} (${formatClock(r.items.find((x) => x.id === f)?.at ?? wake)})`).join(', ')}
            </p>
          )}
        </>
      ) : (
        <p>{l(ROUTINE_SUMMARY.none)}</p>
      )}
      {wd && <p>{fill(l(ROUTINE_SUMMARY.windDown), { time: formatClock(wd.plan.start), steps: wd.cards.map((c) => l(c.text)).join(', ') })}</p>}
      {r.saved ? (
        <p className="routine-summary-links">
          <Link to={lessonUrl('11.4', 'interactive')}>{l(ROUTINE_SUMMARY.edit)}</Link>
          {' · '}
          <Link to={cheatSheetUrl('m11')}>{l(ROUTINE_SUMMARY.print)}</Link>
        </p>
      ) : (
        <Link className="btn btn-secondary" to={lessonUrl('11.4', 'interactive')}><Icon name="clock" /> {l(ROUTINE_SUMMARY.build)}</Link>
      )}
    </div>
  );
}
