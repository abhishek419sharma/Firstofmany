/**
 * 19.2 Plan Generator: the learner's plan on one screen, built from their profile and earlier lessons: a daily
 * routine, seven days of meals, practices, this season's advice and their habits. They choose an Indian or a global
 * kitchen, swap any dish, ask for a new menu, hide the sections they do not want and add one intention, all saved in
 * the profile on this device. "Print or save as PDF" opens the Module 19 cheat sheet, which prints the whole plan on
 * a page of its own.
 */
import { useId, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { itemName } from '@/content/foods';
import { PLAN_SECTIONS, PLAN_TEXT } from '@/content/visuals/m19';
import { nextSwap, PLAN_MEALS, swapOptions, type PlanItem, type PlanMeal } from '@/engine/plan';
import { useL, useList, useNow } from '@/app/hooks';
import { cheatSheetUrl, lessonUrl } from '@/app/urls';
import { MAX_INTENTION, type PlanSectionId } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { doshaClass, Safety, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';
import { useSeasonName } from '../m12/shared';
import { PlanHabits, PlanPracticeList, PlanRoutine, PlanSeason, weekdayLong, weekdayShort } from './PlanView';
import { usePlan } from './usePlan';

export default function PlanGenerator() {
  const { t } = useTranslation();
  const l = useL();
  const list = useList();
  const p = usePlan();
  const { today } = useNow();
  const seasonName = useSeasonName();
  const hintId = useId();
  const [day, setDay] = useState(() => Math.max(0, p.days.indexOf(today)));
  const [status, setStatus] = useState('');
  const { plan, food } = p;
  const shown = (id: PlanSectionId) => !plan.hidden.includes(id);
  const basis = food.focus.basis;
  const dosha = food.focus.focus;
  const season = seasonName(p.season.key);
  const edits = Object.keys(plan.edits).length;

  const swap = (meal: PlanMeal, it: PlanItem) => {
    const next = nextSwap(swapOptions(p.input, p.week, day, meal, it.part), it.dish);
    if (!next) {
      setStatus(l(PLAN_TEXT.noSwap));
      return;
    }
    const rest = { ...plan.edits };
    delete rest[it.key];
    p.save({ edits: next === it.base ? rest : { ...rest, [it.key]: next } });
    setStatus(`${l(PLAN_TEXT.meal[meal])}: ${itemName(next)}`);
  };
  const toggle = (id: PlanSectionId, on: boolean) => p.save({ hidden: on ? plan.hidden.filter((h) => h !== id) : [...plan.hidden, id] });

  return (
    <div className={`plan-ix ${doshaClass(dosha)}`}>
      <p className="hint">{l(PLAN_TEXT.intro)}</p>
      <p className="plan-basis">
        <strong>
          {food.target.length
            ? fill(l(PLAN_TEXT.builtFor), { dosha: list(food.target.map((d) => t(`dosha.${d}`))), season })
            : fill(l(PLAN_TEXT.builtGeneral), { season })}
        </strong>
        {basis && <> {fill(l(PLAN_TEXT.basis[basis]), { dosha: dosha ? t(`dosha.${dosha}`) : '' })}</>}
      </p>
      {!basis && (
        <p className="note-box">
          {l(PLAN_TEXT.noResult)} <Link to="/practice/quick-dosha-quiz">{l(PLAN_TEXT.takeQuiz)}</Link>
        </p>
      )}

      <div className="plan-controls">
        <div className="food-field">
          <span className="label">{l(PLAN_TEXT.kitchen)}</span>
          <Segmented
            label={l(PLAN_TEXT.kitchen)}
            value={plan.cuisine}
            options={(['indian', 'global'] as const).map((c) => ({ value: c, label: l(PLAN_TEXT[c]) }))}
            onChange={(cuisine) => p.save({ cuisine })}
          />
          <span className="hint">
            {p.diet ? fill(l(PLAN_TEXT.diet), { diet: t(`welcome.diets.${p.diet}`) }) : l(PLAN_TEXT.dietAny)}{' '}
            <Link to="/me">{l(PLAN_TEXT.dietChange)}</Link>
          </span>
        </div>
        <fieldset className="plan-show">
          <legend className="label">{l(PLAN_TEXT.show)}</legend>
          {PLAN_SECTIONS.map((s) => (
            <label key={s.id} className="check">
              <input type="checkbox" checked={shown(s.id)} onChange={(e) => toggle(s.id, e.target.checked)} />
              <span>{l(s.name)}</span>
            </label>
          ))}
        </fieldset>
        <div className="food-field plan-intention-field">
          <label className="label" htmlFor={`${hintId}-input`}>{l(PLAN_TEXT.intention)}</label>
          <input
            id={`${hintId}-input`}
            className="input"
            type="text"
            maxLength={MAX_INTENTION}
            value={plan.intention}
            aria-describedby={hintId}
            onChange={(e) => p.save({ intention: e.target.value })}
          />
          <span id={hintId} className="hint">{l(PLAN_TEXT.intentionHint)}</span>
        </div>
      </div>

      <div className="plan-doc">
        {plan.intention.trim() && (
          <p className="plan-intention">
            <span className="label">{l(PLAN_TEXT.intention)}</span> {plan.intention.trim()}
          </p>
        )}

        {shown('routine') && (
          <section className="plan-sec" aria-labelledby={`${hintId}-routine`}>
            <h2 id={`${hintId}-routine`}><Icon name="clock" /> {l(PLAN_TEXT.routine)}</h2>
            <p className="hint">{l(p.routine.saved ? PLAN_TEXT.routineSaved : PLAN_TEXT.routineSuggested)}</p>
            <PlanRoutine routine={p.routine} />
          </section>
        )}

        {shown('meals') && (
          <section className="plan-sec" aria-labelledby={`${hintId}-meals`}>
            <h2 id={`${hintId}-meals`}><Icon name="fire" /> {l(PLAN_TEXT.meals)}</h2>
            <p className="hint">{l(PLAN_TEXT.mealsHint)}</p>
            <div className="plan-days" role="group" aria-label={l(PLAN_TEXT.days)}>
              {p.days.map((iso, i) => (
                <button key={iso} type="button" aria-pressed={i === day} className={iso === today ? 'is-today' : undefined} onClick={() => setDay(i)}>
                  <span aria-hidden="true">{weekdayShort(iso)}</span>
                  <span className="sr-only">{weekdayLong(iso)}</span>
                </button>
              ))}
            </div>
            <h3 className="plan-day-name">{weekdayLong(p.days[day]!)}</h3>
            <ul className="plan-meals">
              {PLAN_MEALS.map((m) => (
                <li key={m} className="plan-meal">
                  <span className="plan-meal-name">{l(PLAN_TEXT.meal[m])}</span>
                  <ul className="plan-dishes">
                    {p.week[day]![m].map((it) => (
                      <li key={it.key} className={it.edited ? 'is-swapped' : undefined}>
                        <span className="plan-dish">
                          {itemName(it.dish)}
                          {it.edited && <span className="plan-swapped"> · {l(PLAN_TEXT.swapped)}</span>}
                        </span>
                        <button type="button" className="btn btn-quiet plan-swap" aria-label={fill(l(PLAN_TEXT.swapFor), { dish: itemName(it.dish) })} onClick={() => swap(m, it)}>
                          {l(PLAN_TEXT.swap)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <div className="btn-row plan-menu-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  p.save({ seed: plan.seed + 1 });
                  setStatus(l(PLAN_TEXT.newMenuDone));
                }}
              >
                {l(PLAN_TEXT.newMenu)}
              </button>
              {edits > 0 && (
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => {
                    p.save({ edits: {} });
                    setStatus(l(PLAN_TEXT.swapsUndone));
                  }}
                >
                  <Icon name="undo" /> {l(PLAN_TEXT.undoSwaps)}
                </button>
              )}
            </div>
            <p className="plan-status" role="status">{status}</p>
          </section>
        )}

        {shown('practices') && (
          <section className="plan-sec" aria-labelledby={`${hintId}-practices`}>
            <h2 id={`${hintId}-practices`}><Icon name="seated" /> {l(PLAN_TEXT.practices)}</h2>
            <p className="hint">{l(PLAN_TEXT.practicesHint)}</p>
            <PlanPracticeList practices={p.practices} links />
          </section>
        )}

        {shown('season') && (
          <section className="plan-sec" aria-labelledby={`${hintId}-season`}>
            <h2 id={`${hintId}-season`}><Icon name="sun" /> {l(PLAN_TEXT.season)}: {season}</h2>
            <PlanSeason season={p.season} />
          </section>
        )}

        {shown('habits') && (
          <section className="plan-sec" aria-labelledby={`${hintId}-habits`}>
            <h2 id={`${hintId}-habits`}><Icon name="sprout" /> {l(PLAN_TEXT.habits)}</h2>
            <PlanHabits habits={p.habits} />
            <p className="hint"><Link to={lessonUrl('19.3')}>{l(PLAN_TEXT.habitsTrack)}</Link></p>
          </section>
        )}
      </div>

      <div className="plan-print">
        <Link className="btn btn-primary" to={cheatSheetUrl('m19')}>
          <Icon name="print" /> {l(PLAN_TEXT.print)}
        </Link>
        <p className="hint">{l(PLAN_TEXT.printHint)}</p>
        {p.saved && <p className="hint plan-saved"><Icon name="check" /> {l(PLAN_TEXT.saved)}</p>}
      </div>
      <Safety text={PLAN_TEXT.safety} />
    </div>
  );
}
