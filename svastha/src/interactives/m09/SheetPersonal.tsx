/**
 * The personal block of the Module 9 cheat sheet: My Foods, the learner's favour and go easy on lists for every food
 * group, sorted for their type, diet style and season, and a sample day. On screen it sits at the top of the sheet,
 * and before any assessment it says how to get one. The `print` copy prints on a page of its own after the sheet,
 * with its own footer, and prints nothing before an assessment.
 */
import { useId } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { CATEGORY_LABEL, FOOD_CATEGORIES, FOODS, MEALS, sampleDay, suits } from '@/content/foods';
import { MENUS_TEXT, MY_PLATE_DIAGRAM, SHEET_TEXT } from '@/content/visuals/m09';
import { verdict } from '@/engine/food';
import { useL } from '@/app/hooks';
import { useFoodTarget } from '@/app/food-target';
import { useProfile } from '@/store/profile';
import { fill, useFoodName, useItemList, useListFormat } from './shared';

export default function SheetPersonal({ print = false }: { print?: boolean }) {
  const { t } = useTranslation();
  const headingId = useId();
  const l = useL();
  const name = useFoodName();
  const list = useListFormat();
  const items = useItemList();
  const { target, season, seasonName } = useFoodTarget();
  const diet = useProfile((s) => s.diet);

  if (!target.length) {
    if (print) return null;
    return (
      <section className="sheet-personal sheet-personal-empty" aria-label={l(SHEET_TEXT.title)}>
        <p>
          {l(SHEET_TEXT.none)}{' '}
          <Link className="no-print" to="/practice/assessment">{l(SHEET_TEXT.take)}</Link>
        </p>
      </section>
    );
  }

  const foods = FOODS.filter((f) => suits(f, diet));
  const lead: Dosha = target.length === 1 ? target[0]! : season && target.includes(season) ? season : target[0]!;
  const day = sampleDay(lead, 'indian', diet ?? 'vegetarian');
  const rows = FOOD_CATEGORIES.map((c) => {
    const inGroup = foods.filter((f) => f.category === c);
    const names = (v: 'favour' | 'reduce') => inGroup.filter((f) => verdict(f.effects, target, season) === v).map((f) => name(f, true)).sort((a, b) => a.localeCompare(b));
    return { c, favour: names('favour'), reduce: names('reduce') };
  }).filter((r) => r.favour.length || r.reduce.length);

  return (
    <section className={`sheet-personal sheet-foods${print ? ' sheet-own-page' : ''}`} aria-labelledby={headingId}>
      <div>
        <h2 id={headingId}>{l(SHEET_TEXT.title)}</h2>
        <p>
          <strong>{fill(l(MY_PLATE_DIAGRAM.builtFor), { doshas: list(target.map((d) => t(`dosha.${d}`))) })}</strong>
          {' · '}{fill(l(MY_PLATE_DIAGRAM.season), { season: l(seasonName) })}
          {' · '}{fill(l(SHEET_TEXT.diet), { diet: diet ? t(`welcome.diets.${diet}`) : l(SHEET_TEXT.anyDiet) })}
        </p>
        <table className="sheet-foods-table">
          <thead>
            <tr><th scope="col" /><th scope="col">{l(SHEET_TEXT.favour)}</th><th scope="col">{l(SHEET_TEXT.reduce)}</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.c}>
                <th scope="row">{l(CATEGORY_LABEL[r.c])}</th>
                <td data-label={l(SHEET_TEXT.favour)}>{r.favour.join(', ') || '—'}</td>
                <td data-label={l(SHEET_TEXT.reduce)}>{r.reduce.join(', ') || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="hint">{l(SHEET_TEXT.rest)}</p>
      </div>
      <div>
        <h2>{l(SHEET_TEXT.day)}</h2>
        <ul className="sheet-day">
          {MEALS.map((m) => (
            <li key={m}><strong>{l(MENUS_TEXT.meals[m])}:</strong> {day[m].plate.length ? items(day[m].plate) : '—'}</li>
          ))}
        </ul>
      </div>
      {print && <p className="sheet-foot">{l(SHEET_TEXT.foot)}</p>}
    </section>
  );
}
