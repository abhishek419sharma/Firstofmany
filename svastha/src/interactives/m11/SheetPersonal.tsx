/**
 * The personal block of the Module 11 cheat sheet: the learner's routine from the Routine Builder, or the routine
 * suggested for them until they save one, with the three to start with starred, and their saved wind-down. It
 * always has a routine to show, since the profile starts with a wake and sleep time; the link does not print.
 */
import { useId } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { PRACTICE_TEXT, ROUTINE_SHEET, ROUTINE_TIMELINE } from '@/content/visuals/m11';
import { formatClock } from '@/engine/dates';
import { useL } from '@/app/hooks';
import { lessonUrl } from '@/app/urls';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';
import { useRoutine, useSavedWindDown } from './useRoutine';

export default function SheetPersonal() {
  const { t } = useTranslation();
  const l = useL();
  const headingId = useId();
  const r = useRoutine();
  const wd = useSavedWindDown();
  const wake = r.items.find((x) => x.id === 'wake')?.at ?? 390;
  const sleep = r.items.find((x) => x.id === 'sleep')?.at ?? 1350;
  return (
    <section className="sheet-personal sheet-routine" aria-labelledby={headingId}>
      <div>
        <h2 id={headingId}>{l(ROUTINE_SHEET.title)}</h2>
        <p>
          {r.saved
            ? fill(l(ROUTINE_SHEET.saved), { wake: formatClock(wake), sleep: formatClock(sleep) })
            : fill(l(ROUTINE_SHEET.suggested), { who: r.dosha ? t(`dosha.${r.dosha}`) : l(ROUTINE_SHEET.everyone) })}{' '}
          <Link className="no-print" to={lessonUrl('11.4', 'interactive')}>{l(ROUTINE_SHEET.change)}</Link>
        </p>
        {wd && (
          <p className="sheet-wind-down">
            <b>{l(ROUTINE_SHEET.windDown)}, {formatClock(wd.plan.start)}:</b> {wd.cards.map((c) => l(c.text)).join(' · ')}
          </p>
        )}
      </div>
      <ol className="sheet-routine-list">
        {r.items.map((e) => (
          <li key={e.id}>
            <b>{formatClock(e.at)}</b> {l(PRACTICE_TEXT[e.id].name)}
            {r.focus.includes(e.id) && <> <Icon name="star" className="icon-sm sheet-star" label={l(ROUTINE_TIMELINE.focus)} /></>}
          </li>
        ))}
      </ol>
    </section>
  );
}
