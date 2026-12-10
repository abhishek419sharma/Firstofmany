/**
 * 8.3 Thermometer sort: twenty foods, one at a time, to sort as heating or cooling by potency. The answer comes from
 * the food database; each food's line explains it, and the starred surprises are the foods that break the taste rule
 * or feel one way and act another. Honey is left out, because the sources disagree on its potency.
 */
import { useState } from 'react';
import { FOOD_BY_ID, type Food, type Virya } from '@/content/foods';
import { SORT_FOODS, SORT_TEXT, TASTE_BY_ID } from '@/content/visuals/m08';
import { useTranslation } from 'react-i18next';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { fill } from './shared';

type Answer = { id: string; said: Virya };

export default function ThermometerSort() {
  const l = useL();
  const hi = useTranslation().i18n.language === 'hi';
  const [answers, setAnswers] = useState<Answer[]>([]);
  /** True while the feedback for the latest answer is showing. */
  const [reveal, setReveal] = useState(false);
  const food = (id: string) => FOOD_BY_ID[id] as Food;
  const total = SORT_FOODS.length;
  const done = answers.length === total && !reveal;
  const idx = reveal ? answers.length - 1 : answers.length;
  const item = SORT_FOODS[idx];
  const last = answers[answers.length - 1];
  const viryaName = (v: Virya) => l(v === 'heating' ? SORT_TEXT.heating : SORT_TEXT.cooling).toLocaleLowerCase();
  const score = answers.filter((a) => food(a.id).virya === a.said).length;

  const answer = (said: Virya) => {
    if (!item || reveal) return;
    setAnswers((a) => [...a, { id: item.id, said }]);
    setReveal(true);
  };
  const restart = () => {
    setAnswers([]);
    setReveal(false);
  };

  const placed = (v: Virya) =>
    (done ? SORT_FOODS.map((s) => s.id) : answers.map((a) => a.id)).filter((id) => food(id).virya === v);
  const missed = (id: string) => answers.some((a) => a.id === id && food(id).virya !== a.said);
  const surprise = (id: string) => SORT_FOODS.find((s) => s.id === id)?.surprise;

  return (
    <div className="sort-ix">
      <p className="hint">{l(SORT_TEXT.rule)}</p>

      {!done && item && (
        <section className="ix-panel sort-card" aria-live="polite">
          <p className="label">{fill(l(SORT_TEXT.progress), { n: idx + 1, total })}</p>
          <h3 className="ix-panel-title">
            {l(food(item.id).name)}
            {/* The local name in Latin letters helps English readers; Hindi readers already see it. */}
            {!hi && food(item.id).name.lat && <span className="sort-local" lang="hi-Latn"> · {food(item.id).name.lat}</span>}
          </h3>
          <p className="sort-tastes">{fill(l(SORT_TEXT.tastes), { tastes: food(item.id).tastes.map((t) => l(TASTE_BY_ID[t].name).toLocaleLowerCase()).join(', ') })}</p>
          {!reveal ? (
            <>
              <p className="sort-q">{l(SORT_TEXT.question)}</p>
              <div className="btn-row">
                <button type="button" className="btn btn-secondary sort-hot" onClick={() => answer('heating')}>
                  <Icon name="sun" /> {l(SORT_TEXT.heating)}
                </button>
                <button type="button" className="btn btn-secondary sort-cool" onClick={() => answer('cooling')}>
                  <Icon name="moon" /> {l(SORT_TEXT.cooling)}
                </button>
              </div>
            </>
          ) : (
            last && (
              <div className={`sort-feedback ${food(last.id).virya === last.said ? 'right' : 'wrong'}`}>
                <p>
                  <Icon name={food(last.id).virya === last.said ? 'check' : 'cross'} />{' '}
                  <b>{fill(l(food(last.id).virya === last.said ? SORT_TEXT.right : SORT_TEXT.wrong), { food: l(food(last.id).name), virya: viryaName(food(last.id).virya) })}</b>
                </p>
                {item.surprise && (
                  <p className="sort-surprise">
                    <Icon name="star" /> {l(SORT_TEXT.surprise)}
                  </p>
                )}
                <p>{l(item.why)}</p>
                <button type="button" className="btn btn-primary" onClick={() => setReveal(false)}>
                  {answers.length === total ? l(SORT_TEXT.finish) : l(SORT_TEXT.next)} <Icon name="right" />
                </button>
              </div>
            )
          )}
        </section>
      )}

      {done && (
        <section className="ix-result" role="status">
          <p><b>{fill(l(SORT_TEXT.score), { n: score, total })}</b></p>
          <p>{l(SORT_TEXT.surprises)}</p>
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(SORT_TEXT.again)}
          </button>
        </section>
      )}

      <div className="sort-columns">
        {(['heating', 'cooling'] as const).map((v) => (
          <section key={v} className={`sort-col sort-col-${v}`}>
            <h3 className="label">
              <Icon name={v === 'heating' ? 'sun' : 'moon'} /> {l(v === 'heating' ? SORT_TEXT.heatingCol : SORT_TEXT.coolingCol)}
            </h3>
            <ul>
              {placed(v).map((id) => (
                <li key={id} className={missed(id) ? 'missed' : ''}>
                  {l(food(id).name)}
                  {surprise(id) && <span className="sort-star" aria-label={l(SORT_TEXT.surprise)}>★</span>}
                  {missed(id) && <Icon name="cross" label={l(SORT_TEXT.missed)} />}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="hint">{l(SORT_TEXT.honey)}</p>
    </div>
  );
}
