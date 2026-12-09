/**
 * The personal block of the Module 18 cheat sheet: the kitchari for the learner's dosha, made the way their profile
 * says they eat, and the rejuvenation habits they keep from the Rasayana Wheel, with this week's days. On screen it
 * sits at the top of the sheet; the `print` copy prints on a page of its own after the sheet, with its own footer,
 * and prints nothing while there is nothing of the learner's to show.
 */
import { useId } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { LText } from '@/content/schema';
import { KITCHARI_DIETS, KITCHARI_TEXT, RASAYANA_HABITS, SHEET_TEXT } from '@/content/visuals/m18';
import { weekOf } from '@/engine/dates';
import { kitchari, kitchariDiet } from '@/engine/kitchari';
import { useFocus, useL, useNow } from '@/app/hooks';
import { useHabits } from '@/store/habits';
import { useProfile } from '@/store/profile';
import { doshaClass } from '@/ui/kit';

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));

export default function SheetPersonal({ print = false }: { print?: boolean }) {
  const { t } = useTranslation();
  const l = useL();
  const headingId = useId();
  const { today } = useNow();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const diet = kitchariDiet(useProfile((s) => s.diet));
  const list = useHabits((s) => s.list);
  const log = useHabits((s) => s.log);

  const week = weekOf(today);
  const kept = RASAYANA_HABITS.filter((h) => list.some((x) => x.id === h.id && !x.archived));
  if (print && !mine && !kept.length) return null;
  const r = mine ? kitchari(mine, diet) : null;
  const all = (xs: LText[]) => xs.map((x) => l(x)).join(' · ');
  const pot: [LText, string][] = r
    ? [
        [KITCHARI_TEXT.base, all(r.base)],
        [KITCHARI_TEXT.fat, l(r.fat)],
        [KITCHARI_TEXT.spices, all(r.spices)],
        [KITCHARI_TEXT.veg, all(r.veg)],
        [KITCHARI_TEXT.finish, l(r.finish)],
        [SHEET_TEXT.drink, l(r.drink)],
      ]
    : [];

  return (
    <section className={`sheet-personal sheet-practice sheet-reset${print ? ' sheet-own-page' : ''}`} aria-labelledby={headingId}>
      <div className={doshaClass(mine)}>
        <h2 id={headingId}>{l(SHEET_TEXT.heading)}</h2>
        {r && mine ? (
          <>
            <p className="label">{fill(l(SHEET_TEXT.kitchari), { dosha: t(`dosha.${mine}`), diet: l(KITCHARI_DIETS.find((x) => x.id === diet)!.name) })}</p>
            <ul className="sheet-kitchari">
              {pot.map(([k, v]) => (
                <li key={k.en}>
                  <strong>{l(k)}:</strong> {v}
                </li>
              ))}
            </ul>
            <p className="sheet-tip">{l(r.tip)}</p>
          </>
        ) : (
          <p>
            {l(SHEET_TEXT.noDosha)}{' '}
            <Link className="no-print" to="/practice/assessment">{l(SHEET_TEXT.take)}</Link>
          </p>
        )}
      </div>
      <div>
        <p className="label">{l(SHEET_TEXT.habits)}</p>
        {kept.length ? (
          <ul>
            {kept.map((h) => (
              <li key={h.id}>
                {l(h.label)}: {fill(l(SHEET_TEXT.days), { n: week.filter((d) => (log[d] ?? []).includes(h.id)).length })}
              </li>
            ))}
          </ul>
        ) : (
          <p>{l(SHEET_TEXT.noHabits)}</p>
        )}
      </div>
      {print && <p className="sheet-foot">{l(SHEET_TEXT.foot)}</p>}
    </section>
  );
}
