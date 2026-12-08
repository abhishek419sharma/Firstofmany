/**
 * 10.4 Food combination checker: pick two to four foods, say when they are eaten, and see every combination the
 * tradition warns about, with its reason, whether the rule is classical or modern, the research, and a kinder
 * alternative. Verdicts come from the food database (content/foods/pairings.ts), shared with the Thali Builder.
 */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FOOD_BY_ID, FOODS, pairingsFor } from '@/content/foods';
import { CHECKER_EXAMPLES, CHECKER_QUICK, CHECKER_TEXT } from '@/content/visuals/m10';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { Segmented, Tags } from '@/ui/kit';
import { fill } from '../m08/shared';
import { lowerFirst, searchFoods, useFoodName } from '../m09/shared';

const MAX = 4;
type Meal = 'breakfast' | 'lunch' | 'dinner';

export default function CombinationChecker() {
  const { i18n } = useTranslation();
  const l = useL();
  const name = useFoodName();
  const listId = useId();
  const [foods, setFoods] = useState<string[]>([]);
  const [meal, setMeal] = useState<Meal>('lunch');
  const [heated, setHeated] = useState(false);
  const [query, setQuery] = useState('');

  const full = foods.length >= MAX;
  const add = (id: string) => {
    setFoods((f) => (f.includes(id) || f.length >= MAX ? f : [...f, id]));
    setQuery('');
  };
  const remove = (id: string) => setFoods((f) => f.filter((x) => x !== id));
  const matches = query.trim() ? searchFoods(FOODS, query).filter((f) => !foods.includes(f.id)).slice(0, 6) : [];
  const hasHoney = foods.includes('honey');
  const hits = pairingsFor(foods, { meal, heated: hasHoney && heated ? ['honey'] : [] });
  const nameOf = (id: string, lower = false) => {
    const f = FOOD_BY_ID[id];
    return f ? name(f, lower) : id;
  };

  return (
    <div className="checker-ix">
      <div className="checker-pick">
        <label className="food-field">
          <span className="label">{l(CHECKER_TEXT.add)}</span>
          <input
            className="input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={l(CHECKER_TEXT.placeholder)}
            disabled={full}
            aria-describedby={full ? `${listId}-full` : undefined}
          />
        </label>
        {matches.length > 0 && (
          <ul className="checker-matches" aria-label={l(CHECKER_TEXT.add)}>
            {matches.map((f) => (
              <li key={f.id}>
                <button type="button" className="btn btn-secondary" onClick={() => add(f.id)}>
                  <Icon name="plus" /> {name(f)}
                </button>
              </li>
            ))}
          </ul>
        )}
        {query.trim() && matches.length === 0 && <p className="hint">{l(CHECKER_TEXT.noMatch)}</p>}
        <p className="label">{l(CHECKER_TEXT.quick)}</p>
        <ul className="chip-list checker-quick">
          {CHECKER_QUICK.filter((id) => FOOD_BY_ID[id]).map((id) => (
            <li key={id}>
              <button type="button" className="chip chip-btn" onClick={() => add(id)} disabled={full || foods.includes(id)} aria-pressed={foods.includes(id)}>
                {nameOf(id)}
              </button>
            </li>
          ))}
        </ul>
        <p className="label">{l(CHECKER_TEXT.examples)}</p>
        <div className="checker-examples">
          {CHECKER_EXAMPLES.map((x) => (
            <button
              key={x.id}
              type="button"
              className="btn btn-secondary"
              onClick={() => { setFoods(x.foods.filter((id) => FOOD_BY_ID[id]).slice(0, MAX)); setMeal(x.meal); setHeated(!!x.heated); setQuery(''); }}
            >
              {l(x.name)}
            </button>
          ))}
        </div>
      </div>

      <section className="ix-panel checker-chosen" aria-labelledby={`${listId}-chosen`}>
        <h3 className="label" id={`${listId}-chosen`}>{l(CHECKER_TEXT.chosen)}</h3>
        {foods.length === 0 ? (
          <p className="muted">{l(CHECKER_TEXT.empty)}</p>
        ) : (
          <ul className="chip-list">
            {foods.map((id) => (
              <li key={id}>
                <button type="button" className="chip chip-btn" onClick={() => remove(id)} aria-label={fill(l(CHECKER_TEXT.remove), { food: nameOf(id, true) })}>
                  {nameOf(id)} <Icon name="cross" />
                </button>
              </li>
            ))}
          </ul>
        )}
        {full && <p className="hint" id={`${listId}-full`}>{l(CHECKER_TEXT.full)}</p>}
        <Segmented<Meal>
          label={l(CHECKER_TEXT.when)}
          value={meal}
          onChange={setMeal}
          options={(['breakfast', 'lunch', 'dinner'] as const).map((m) => ({ value: m, label: l(CHECKER_TEXT[m]) }))}
        />
        {hasHoney && (
          <label className="check">
            <input type="checkbox" checked={heated} onChange={(e) => setHeated(e.target.checked)} />
            <span>{l(CHECKER_TEXT.heated)}</span>
          </label>
        )}
        {foods.length > 0 && (
          <button type="button" className="btn btn-secondary" onClick={() => { setFoods([]); setHeated(false); }}>
            <Icon name="undo" /> {l(CHECKER_TEXT.clear)}
          </button>
        )}
      </section>

      <section className="checker-result" aria-labelledby={`${listId}-result`}>
        <h3 className="label" id={`${listId}-result`}>{l(CHECKER_TEXT.result)}</h3>
        <p role="status" className={hits.length ? 'checker-count' : foods.length >= 2 ? 'checker-none' : 'muted'}>
          {hits.length > 1 ? fill(l(CHECKER_TEXT.found), { n: hits.length })
            : hits.length === 1 ? l(CHECKER_TEXT.foundOne)
            : foods.length >= 2 ? l(CHECKER_TEXT.none)
            : l(CHECKER_TEXT.pick)}
        </p>
        {hits.length > 0 && (
          <ul className="thali-hits">
            {hits.map((h) => (
              <li key={h.pairing.id} className={h.pairing.verdict === 'traditionally-avoided' ? 'avoid' : 'easy'}>
                <p className="thali-hit-head">
                  <span className="thali-verdict">{l(h.pairing.verdict === 'traditionally-avoided' ? CHECKER_TEXT.avoided : CHECKER_TEXT.goEasy)}</span>
                  <b>
                    {h.foods.length > 1
                      ? fill(l(CHECKER_TEXT.between), { a: nameOf(h.foods[0]!), b: lowerFirst(nameOf(h.foods[1]!), i18n.language) })
                      : `${nameOf(h.foods[0]!)}${h.pairing.condition ? `, ${l(h.pairing.condition)}` : ''}`}
                  </b>
                </p>
                <p>{l(h.pairing.why)}</p>
                <p className="muted">{l(h.pairing.evidence === 'limited' ? CHECKER_TEXT.evidenceLimited : CHECKER_TEXT.evidenceNone)}</p>
                <p><b>{l(CHECKER_TEXT.instead)}</b> {l(h.pairing.alternative)}</p>
                <Tags tags={h.pairing.tags} />
              </li>
            ))}
          </ul>
        )}
        <p className="hint">{l(CHECKER_TEXT.note)}</p>
      </section>
    </div>
  );
}
