/**
 * 18.1 Which path?: twelve practices to sort into pacifying, safe at home, and purifying, only with a doctor. Each
 * choice is marked right or not and explained at once; the first answer to each counts for the tally. Answers shown
 * with "Show every answer" are explained but never counted as the learner's own. Then the rule of thumb.
 */
import { useState } from 'react';
import { WHICH_ITEMS, WHICH_TEXT, type PathId } from '@/content/visuals/m18';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { withStop } from '@/i18n/hindi';

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));
const PATHS: PathId[] = ['home', 'clinic'];

export default function WhichPath() {
  const l = useL();
  /** The first answer given for each practice, which is the one that counts, or the right one, shown on request. */
  const [answers, setAnswers] = useState<Record<string, { p: PathId; shown?: true }>>({});
  const done = WHICH_ITEMS.filter((it) => answers[it.id]);
  const mine = done.filter((it) => !answers[it.id]!.shown);
  const right = mine.filter((it) => answers[it.id]!.p === it.path).length;
  const shown = done.length - mine.length;
  const choose = (id: string, p: PathId) => setAnswers((a) => (a[id] ? a : { ...a, [id]: { p } }));
  const reveal = () => setAnswers((a) => ({ ...Object.fromEntries(WHICH_ITEMS.map((it) => [it.id, { p: it.path, shown: true as const }])), ...a }));
  const tally = (() => {
    if (!done.length) return fill(l(WHICH_TEXT.start), { total: WHICH_ITEMS.length });
    if (done.length < WHICH_ITEMS.length) return fill(l(WHICH_TEXT.tally), { right, done: done.length, left: WHICH_ITEMS.length - done.length });
    if (!shown) return fill(l(WHICH_TEXT.done), { total: WHICH_ITEMS.length, right });
    return mine.length ? fill(l(WHICH_TEXT.someShown), { right, mine: mine.length, shown }) : l(WHICH_TEXT.allShown);
  })();

  return (
    <div className="which-ix">
      <ol className="which-list">
        {WHICH_ITEMS.map((it) => {
          const a = answers[it.id]?.p;
          const isShown = !!answers[it.id]?.shown;
          const ok = a === it.path;
          return (
            <li key={it.id} className={`which-item${a ? (isShown ? ' is-shown' : ok ? ' is-right' : ' is-wrong') : ''}`}>
              <p className="which-text">{l(it.text)}</p>
              <div className="which-choices" role="group" aria-label={`${l(it.text)}: ${l(WHICH_TEXT.question)}`}>
                {PATHS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`chip chip-btn which-${p}`}
                    aria-pressed={a === p}
                    disabled={!!a && a !== p}
                    onClick={() => choose(it.id, p)}
                  >
                    <Icon name={p === 'home' ? 'sprout' : 'alert'} /> {l(WHICH_TEXT[p])}
                  </button>
                ))}
              </div>
              {a && (
                <p className="which-why" role="status">
                  {!isShown && (
                    <>
                      <strong>
                        <Icon name={ok ? 'check' : 'cross'} /> {withStop(l(ok ? WHICH_TEXT.right : WHICH_TEXT.wrong))}
                      </strong>{' '}
                    </>
                  )}
                  {(isShown || !ok) && <>{fill(l(WHICH_TEXT.belongs), { path: l(it.path === 'home' ? WHICH_TEXT.homeLong : WHICH_TEXT.clinicLong) })} </>}
                  {l(it.why)}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <p className="which-tally" role="status" aria-live="polite">{tally}</p>
      <div className="btn-row ix-tools">
        {done.length < WHICH_ITEMS.length && (
          <button type="button" className="btn btn-secondary" onClick={reveal}>
            {l(WHICH_TEXT.reveal)}
          </button>
        )}
        {done.length > 0 && (
          <button type="button" className="btn btn-secondary" onClick={() => setAnswers({})}>
            <Icon name="undo" /> {l(WHICH_TEXT.reset)}
          </button>
        )}
      </div>
      {done.length === WHICH_ITEMS.length && <p className="ix-panel which-rule">{l(WHICH_TEXT.rule)}</p>}
    </div>
  );
}
