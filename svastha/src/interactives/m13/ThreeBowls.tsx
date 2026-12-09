/**
 * 13.3 Three Bowls: twenty foods and habits, one at a time, to sort into the sattvic, rajasic and tamasic bowls of
 * modern yoga teaching. Every answer is explained. Garlic and onion are disputed between the traditions, so either
 * of their two bowls counts; the explanation gives both views.
 */
import { useState } from 'react';
import { BOWL_ITEMS, BOWLS_TEXT, GUNAS, THREE_BOWLS, type BowlItem, type Guna } from '@/content/visuals/m13';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';

type Answer = { id: string; said: Guna };
const ITEM_BY_ID = Object.fromEntries(BOWL_ITEMS.map((b) => [b.id, b])) as Record<string, BowlItem>;

export default function ThreeBowls() {
  const l = useL();
  const [answers, setAnswers] = useState<Answer[]>([]);
  /** True while the feedback for the latest answer is showing. */
  const [reveal, setReveal] = useState(false);
  const total = BOWL_ITEMS.length;
  const done = answers.length === total && !reveal;
  const idx = reveal ? answers.length - 1 : answers.length;
  const item = BOWL_ITEMS[idx];
  const last = answers[answers.length - 1];
  const bowlName = (g: Guna) => l(THREE_BOWLS.bowls[g].name);
  const bowlList = (gs: Guna[]) => gs.map(bowlName).join(` ${l(BOWLS_TEXT.and)} `);
  const ok = (a: Answer) => ITEM_BY_ID[a.id]!.accept.includes(a.said);
  const score = answers.filter(ok).length;

  const answer = (said: Guna) => {
    if (!item || reveal) return;
    setAnswers((a) => [...a, { id: item.id, said }]);
    setReveal(true);
  };
  const restart = () => {
    setAnswers([]);
    setReveal(false);
  };

  return (
    <div className="bowls-ix">
      <p className="hint">{l(BOWLS_TEXT.rule)}</p>

      {!done && item && (
        <section className="ix-panel bowls-card" aria-live="polite">
          <p className="label">
            {fill(l(BOWLS_TEXT.progress), { n: idx + 1, total })} · {l(item.kind === 'food' ? BOWLS_TEXT.food : BOWLS_TEXT.habit)}
          </p>
          <h3 className="ix-panel-title">{l(item.name)}</h3>
          {!reveal ? (
            <>
              <p className="sort-q">{l(BOWLS_TEXT.question)}</p>
              <div className="btn-row bowls-choices">
                {GUNAS.map((g) => (
                  <button key={g} type="button" className={`btn btn-secondary g-${g}`} onClick={() => answer(g)}>
                    <span className="guna-dot" aria-hidden="true" /> {bowlName(g)}
                  </button>
                ))}
              </div>
            </>
          ) : (
            last && (
              <div className={`sort-feedback ${ok(last) ? 'right' : 'wrong'}`}>
                <p>
                  <Icon name={ok(last) ? 'check' : 'cross'} />{' '}
                  <b>
                    {ok(last)
                      ? item.disputed
                        ? fill(l(BOWLS_TEXT.either), { bowls: bowlList(item.accept) })
                        : fill(l(BOWLS_TEXT.right), { bowl: bowlName(last.said) })
                      : fill(l(BOWLS_TEXT.wrong), { bowls: bowlList(item.accept) })}
                  </b>
                </p>
                <p>{l(item.why)}</p>
                <button type="button" className="btn btn-primary" onClick={() => setReveal(false)}>
                  {answers.length === total ? l(BOWLS_TEXT.finish) : l(BOWLS_TEXT.next)} <Icon name="right" />
                </button>
              </div>
            )
          )}
        </section>
      )}

      {done && (
        <section className="ix-result" role="status">
          <p><b>{fill(l(BOWLS_TEXT.score), { n: score, total })}</b></p>
          <p>{l(BOWLS_TEXT.after)}</p>
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(BOWLS_TEXT.again)}
          </button>
        </section>
      )}

      <div className="bowls-columns">
        {GUNAS.map((g) => {
          const placed = answers.filter((a) => a.said === g);
          return (
            <section key={g} className={`bowl-col g-${g}`}>
              <h3 className="label"><span className="guna-dot" aria-hidden="true" /> {bowlName(g)}</h3>
              <p className="bowl-words">{l(THREE_BOWLS.bowls[g].words)}</p>
              <ul>
                {placed.map((a) => {
                  const it = ITEM_BY_ID[a.id]!;
                  return (
                    <li key={a.id} className={ok(a) ? undefined : 'missed'}>
                      {l(it.name)}
                      {it.disputed && <span className="bowl-disputed">{l(BOWLS_TEXT.disputed)}</span>}
                      {!ok(a) && <Icon name="cross" label={l(BOWLS_TEXT.missed)} />}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
