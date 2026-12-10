/**
 * 10.3 Eight factors wheel: three real meals to judge factor by factor (Charaka Samhita, Vimanasthana ch. 1). For
 * each factor the learner says whether it helps the meal or counts against it, sees why, and can then fix the meal:
 * every strike turns green on the wheel, with its fix.
 */
import { useState } from 'react';
import { useL, useSanskrit } from '@/app/hooks';
import { FACTOR_MEALS, FACTOR_WHEEL, FACTORS, FACTORS_TEXT, type FactorId } from '@/content/visuals/m10';
import { FactorWheelArt, type FactorState } from '@/diagrams/m10';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';
import { withStop } from '@/i18n/hindi';

type Answer = 'fine' | 'strike';

export default function EightFactorsWheel() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const [mealId, setMealId] = useState(FACTOR_MEALS[0]!.id);
  const [answers, setAnswers] = useState<Partial<Record<FactorId, Answer>>>({});
  const [fixed, setFixed] = useState(false);
  const meal = FACTOR_MEALS.find((m) => m.id === mealId)!;

  const choose = (id: string) => { setMealId(id); setAnswers({}); setFixed(false); };
  const judged = FACTORS.filter((f) => answers[f.id]);
  const right = judged.filter((f) => (answers[f.id] === 'strike') === meal.calls[f.id].strike).length;
  const strikesFound = judged.filter((f) => meal.calls[f.id].strike).length;
  const states: FactorState[] = FACTORS.map((f) => {
    const call = meal.calls[f.id];
    if (fixed && call.strike) return 'fixed';
    if (!answers[f.id] && !fixed) return 'unknown';
    return call.strike ? 'strike' : 'fine';
  });
  const wheelLabel = fixed
    ? fill(l(FACTORS_TEXT.wheelFixed), { meal: l(meal.name) })
    : fill(l(FACTORS_TEXT.wheel), { meal: l(meal.name), strikes: strikesFound, left: 8 - judged.length });

  return (
    <div className="factors-ix">
      <Segmented label={l(FACTORS_TEXT.meal)} value={mealId} onChange={choose} options={FACTOR_MEALS.map((m) => ({ value: m.id, label: l(m.short) }))} />
      <p className="factors-scene"><b>{withStop(l(meal.name))}</b> {l(meal.scene)}</p>

      <div className="factors-body">
        <div className="factors-wheel">
          <svg viewBox="0 0 360 392" role="img" aria-label={wheelLabel}>
            <FactorWheelArt states={states} hub={l(FACTOR_WHEEL.hub)} />
          </svg>
        </div>
        <div>
          <p className="hint">{l(FACTORS_TEXT.ask)}</p>
          <ol className="factors-list">
            {FACTORS.map((f) => {
              const call = meal.calls[f.id];
              const a = answers[f.id];
              const shown = a || fixed;
              return (
                <li key={f.id} className={shown ? (call.strike ? (fixed ? 'fixed' : 'strike') : 'fine') : ''}>
                  <p className="factors-q">
                    <b>{l(f.name)}</b> {sa(f.sa, l(f.name)) && <i className={saClass} lang={lang}>{sa(f.sa, l(f.name))}</i>}
                    <span className="muted"> · {l(f.question)}</span>
                  </p>
                  {!fixed && (
                    <div className="factors-answer" role="group" aria-label={l(f.name)}>
                      {(['fine', 'strike'] as const).map((v) => (
                        <button key={v} type="button" className="btn btn-secondary" aria-pressed={a === v} onClick={() => setAnswers((x) => ({ ...x, [f.id]: v }))}>
                          {l(v === 'fine' ? FACTORS_TEXT.fine : FACTORS_TEXT.strike)}
                        </button>
                      ))}
                    </div>
                  )}
                  {shown && (
                    <p className="factors-why">
                      {a && !fixed && <b>{l((a === 'strike') === call.strike ? FACTORS_TEXT.right : FACTORS_TEXT.notQuite)} </b>}
                      <b>{l(call.strike ? FACTORS_TEXT.isStrike : FACTORS_TEXT.isFine)}</b> {l(call.why)}
                      {fixed && call.fix && <><br /><Icon name="check" /> <b>{l(FACTORS_TEXT.fix)}</b> {l(call.fix)}</>}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="factors-progress" role="status">
            {fill(l(FACTORS_TEXT.progress), { done: judged.length, right, strikes: strikesFound })}
          </p>
          <div className="factors-actions">
            {!fixed && (
              <button type="button" className="btn btn-primary" onClick={() => setFixed(true)}>
                <Icon name="sprout" /> {l(FACTORS_TEXT.fixIt)}
              </button>
            )}
            <button type="button" className="btn btn-secondary" onClick={() => choose(mealId)}>
              <Icon name="undo" /> {l(FACTORS_TEXT.again)}
            </button>
          </div>
          {fixed && (
            <section className="ix-panel factors-fixed">
              <h3 className="label">{l(FACTORS_TEXT.fixed)}</h3>
              <p>{l(meal.fixed)}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
