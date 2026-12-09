/**
 * 3.1–3.3 Signs Sort: one sign at a time, decide whether it shows a dosha in balance or out of balance. Each answer
 * names the qualities behind the sign, and the sign joins its column, so the same qualities end up on both sides.
 */
import { useEffect, useRef, useState } from 'react';
import type { Dosha } from '@/content/schema';
import { QUALITY_BY_ID } from '@/content/visuals/m02';
import { SIGNS, SIGNS_TEXT } from '@/content/visuals/m03';
import { useL } from '@/app/hooks';
import { announce } from '@/app/notify';
import { Icon } from '@/ui/Icon';
import { withStop } from '@/i18n/hindi';

export default function SignsSort({ dosha = 'vata' }: { dosha?: Dosha }) {
  const l = useL();
  const signs = SIGNS[dosha];
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [idx, setIdx] = useState(0);
  const sign = signs[idx]!;
  const answer = answers[sign.id];
  const answered = answer !== undefined;
  const sorted = signs.filter((s) => answers[s.id] !== undefined);
  const score = sorted.filter((s) => answers[s.id] === s.balanced).length;
  const done = sorted.length === signs.length;
  const fill = (text: string, n: number) => text.replace('{{n}}', String(n)).replace('{{total}}', String(signs.length));

  // Buttons come and go as you sort, so keyboard focus follows: to "Next sign" (or "Sort again") after an answer,
  // and to the first choice on a new sign. Never on first render.
  const moved = useRef(false);
  const firstChoice = useRef<HTMLButtonElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const againBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!moved.current) return;
    (answered ? (nextBtn.current ?? againBtn.current) : firstChoice.current)?.focus();
  }, [idx, answered]);

  const choose = (balanced: boolean) => {
    if (answered) return;
    moved.current = true;
    const next = { ...answers, [sign.id]: balanced };
    setAnswers(next);
    if (Object.keys(next).length === signs.length) {
      const n = signs.filter((s) => next[s.id] === s.balanced).length;
      announce(`${withStop(fill(l(SIGNS_TEXT.score), n))} ${l(SIGNS_TEXT.allDone)}`);
    }
  };
  const again = () => {
    moved.current = true;
    setAnswers({});
    setIdx(0);
  };

  const column = (balanced: boolean) => (
    <section className={`signs-col${balanced ? ' signs-col-in' : ' signs-col-out'}`} aria-labelledby={`signs-${dosha}-${balanced ? 'in' : 'out'}`}>
      <h2 id={`signs-${dosha}-${balanced ? 'in' : 'out'}`} className="label">{l(balanced ? SIGNS_TEXT.inBalance : SIGNS_TEXT.outOfBalance)}</h2>
      <ul>
        {sorted.filter((s) => s.balanced === balanced).map((s) => (
          <li key={s.id}>
            <Icon name={answers[s.id] === s.balanced ? 'check' : 'cross'} className={`icon-sm ${answers[s.id] === s.balanced ? 'match-ok' : 'match-no'}`} label={l(answers[s.id] === s.balanced ? SIGNS_TEXT.right : SIGNS_TEXT.notQuite)} />
            <span>{l(s.text)}</span>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <div className={`signs-ix d-${dosha}`}>
      <div className="sign-card">
        <p className="label">{fill(l(SIGNS_TEXT.progress), idx + 1)}</p>
        <p className="sign-text">{l(sign.text)}</p>
        {!answered ? (
          <>
            <p className="hint">{l(SIGNS_TEXT.question)}</p>
            <div className="btn-row sign-choices">
              <button ref={firstChoice} type="button" className="btn btn-secondary" onClick={() => choose(true)}>{l(SIGNS_TEXT.inBalance)}</button>
              <button type="button" className="btn btn-secondary" onClick={() => choose(false)}>{l(SIGNS_TEXT.outOfBalance)}</button>
            </div>
          </>
        ) : null}
        <div aria-live="polite">
          {answered && (
            <>
              <p className={`quiz-feedback ${answer === sign.balanced ? 'good' : 'bad'}`}>
                <Icon name={answer === sign.balanced ? 'check' : 'cross'} className="icon-sm" />
                <span><strong>{l(answer === sign.balanced ? SIGNS_TEXT.right : SIGNS_TEXT.notQuite)}</strong> {withStop(l(sign.balanced ? SIGNS_TEXT.inBalance : SIGNS_TEXT.outOfBalance))}</span>
              </p>
              <p>{l(sign.why)}</p>
              <p className="sign-qualities">
                <span className="label">{l(SIGNS_TEXT.qualities)}</span>
                {sign.qualities.map((q) => <span key={q} className="chip">{l(QUALITY_BY_ID[q].name)}</span>)}
              </p>
            </>
          )}
        </div>
        {answered && idx < signs.length - 1 && (
          <div className="btn-row">
            <button ref={nextBtn} type="button" className="btn btn-primary" onClick={() => { moved.current = true; setIdx(idx + 1); }}>{l(SIGNS_TEXT.next)} <Icon name="right" /></button>
          </div>
        )}
      </div>

      <div className="signs-cols">
        {column(true)}
        {column(false)}
      </div>

      {done && (
        <>
          <p className="ix-done"><Icon name="check" className="icon-md" /> <span><strong>{withStop(fill(l(SIGNS_TEXT.score), score))}</strong> {l(SIGNS_TEXT.allDone)}</span></p>
          <div className="btn-row ix-tools">
            <button ref={againBtn} type="button" className="btn btn-secondary" onClick={again}><Icon name="undo" /> {l(SIGNS_TEXT.again)}</button>
          </div>
        </>
      )}
    </div>
  );
}
