/**
 * 6.2 Natural urges: Charaka's thirteen urges, one at a time. For each, choose what he says follows when it is held
 * back; the answer shows his text and, where research has something to add, a modern note. At the end, all
 * thirteen in one list, with the urges he says should be held back.
 */
import { useEffect, useRef, useState } from 'react';
import { URGES, URGES_TEXT } from '@/content/visuals/m06';
import { useL, useSanskrit } from '@/app/hooks';
import { announce } from '@/app/notify';
import { Icon } from '@/ui/Icon';
import { urgeChoices } from './urges';
import { withStop } from '@/i18n/hindi';

const BY_ID = Object.fromEntries(URGES.map((u) => [u.id, u]));

export default function NaturalUrges() {
  const l = useL();
  const { hi, sa, lang, className: saClass } = useSanskrit();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [review, setReview] = useState(false);
  const urge = URGES[idx]!;
  const choices = urgeChoices(idx);
  const picked = answers[urge.id];
  const answered = picked !== undefined;
  const right = answered && picked === urge.id;
  const total = URGES.length;
  const score = URGES.filter((u) => answers[u.id] === u.id).length;
  const fill = (text: string, n: number) => text.replace('{{n}}', String(n)).replace('{{total}}', String(total));

  // Focus follows the buttons as they come and go: to Next after an answer, to the first choice on a new urge,
  // and to the summary at the end. Never on first render.
  const moved = useRef(false);
  const firstChoice = useRef<HTMLButtonElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!moved.current) return;
    if (review) summary.current?.focus();
    else (answered ? nextBtn.current : firstChoice.current)?.focus();
  }, [idx, answered, review]);

  const choose = (from: string) => {
    if (answered) return;
    moved.current = true;
    setAnswers({ ...answers, [urge.id]: from });
  };
  const next = () => {
    moved.current = true;
    if (idx < total - 1) setIdx(idx + 1);
    else {
      setReview(true);
      announce(fill(l(URGES_TEXT.score), score));
    }
  };
  const again = () => {
    moved.current = true;
    setAnswers({});
    setIdx(0);
    setReview(false);
  };

  if (review) {
    return (
      <div className="urges-ix">
        <h3 ref={summary} tabIndex={-1} className="urges-summary">{fill(l(URGES_TEXT.score), score)}</h3>
        <h4 className="label">{l(URGES_TEXT.all)}</h4>
        <ol className="urges-list">
          {URGES.map((u) => (
            <li key={u.id}>
              <Icon name={answers[u.id] === u.id ? 'check' : 'cross'} className={`icon-sm ${answers[u.id] === u.id ? 'match-ok' : 'match-no'}`} label={l(answers[u.id] === u.id ? URGES_TEXT.right : URGES_TEXT.wrong)} />
              <span><strong>{l(u.name)}</strong> <i className={saClass} lang={lang}>{sa(u.sa, l(u.name))}</i>: {l(u.held)}</span>
            </li>
          ))}
        </ol>
        <section className="urges-hold">
          <h4>{l(URGES_TEXT.holdTitle)}</h4>
          <p>{l(URGES_TEXT.hold)}</p>
        </section>
        <p className="hint">{l(URGES_TEXT.why)} {withStop(l(URGES_TEXT.source))}</p>
        <div className="btn-row ix-tools">
          <button type="button" className="btn btn-secondary" onClick={again}><Icon name="undo" /> {l(URGES_TEXT.again)}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="urges-ix">
      <div className="urge-card">
        <p className="label">{fill(l(URGES_TEXT.progress), idx + 1)}</p>
        <h3 className="urge-name">
          {l(urge.name)} {hi ? <span className="deva" lang="sa">{sa(urge.sa, l(urge.name))}</span> : <><i className="iast" lang="sa-Latn">{urge.sa.iast}</i> <span className="deva" lang="sa">{urge.sa.deva}</span></>}
        </h3>
        <p className="hint">{l(URGES_TEXT.ask)}</p>
        <ul className="urge-choices">
          {choices.map((c, k) => {
            const state = !answered ? '' : c.correct ? ' is-right' : c.from === picked ? ' is-wrong' : ' is-other';
            return (
              <li key={c.from}>
                <button
                  ref={k === 0 ? firstChoice : undefined}
                  type="button"
                  className={`urge-choice${state}`}
                  aria-disabled={answered || undefined}
                  onClick={() => choose(c.from)}
                >
                  {answered && (c.correct || c.from === picked) && <Icon name={c.correct ? 'check' : 'cross'} className="icon-sm" />}
                  <span>{l(BY_ID[c.from]!.held)}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div aria-live="polite">
          {answered && (
            <>
              <p className={`quiz-feedback ${right ? 'good' : 'bad'}`}>
                <Icon name={right ? 'check' : 'cross'} className="icon-sm" />
                <span><strong>{l(right ? URGES_TEXT.right : URGES_TEXT.wrong)}</strong></span>
              </p>
              {urge.modern && (
                <p className="urge-modern"><span className="label">{l(URGES_TEXT.modern)}</span> {l(urge.modern)}</p>
              )}
            </>
          )}
        </div>
        {answered && (
          <div className="btn-row">
            <button ref={nextBtn} type="button" className="btn btn-primary" onClick={next}>
              {l(idx < total - 1 ? URGES_TEXT.next : URGES_TEXT.finish)} <Icon name="right" />
            </button>
          </div>
        )}
      </div>
      <p className="hint">{withStop(l(URGES_TEXT.source))}</p>
    </div>
  );
}
