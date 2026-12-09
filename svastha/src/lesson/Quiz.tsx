/**
 * One quiz question per folio: single choice, multiple choice, true or false, put in order, or match.
 * Every option has an explanation, shown once the learner checks their answer.
 */
import { useEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { QuizQuestion } from '@/content/schema';
import { useL, useSanskrit } from '@/app/hooks';
import { Rich } from '@/ui/Rich';
import { Icon } from '@/ui/Icon';
import { displayOrder, isCorrect, isPartly, type Answer } from './quiz-logic';
import { toPlain } from '@/engine/richtext';
import { TERMS } from '@/content/library';

type Props = {
  q: QuizQuestion;
  attempt: number;
  saved?: Answer;
  onCheck: (a: Answer, correct: boolean) => void;
  headingProps?: HTMLAttributes<HTMLHeadingElement> & { 'data-announce'?: string };
  /** The question's heading: h1 on a quiz folio; lower where it sits inside a page, as in the final exam. */
  as?: 'h1' | 'h2' | 'h3';
  /** The final exam's button ("Next question") in place of Check; the exam shows no feedback until the end. */
  submitLabel?: string;
  /** An answer to start from, when the learner comes back to an exam question. */
  initial?: Answer;
};

function initialDraft(q: QuizQuestion, order: number[]): Answer | null {
  if (q.kind === 'order') return { kind: 'order', order };
  if (q.kind === 'match') return { kind: 'match', picks: q.pairs.map(() => -1) };
  return null;
}

export function QuizQuestionView({ q, attempt, saved, onCheck, headingProps, as: Heading = 'h1', submitLabel, initial }: Props) {
  const { t } = useTranslation();
  const l = useL();
  const { sa } = useSanskrit();
  const order = useMemo(() => displayOrder(q, attempt), [q, attempt]);
  const [draft, setDraft] = useState<Answer | null>(() => initial ?? initialDraft(q, order));
  const feedback = useRef<HTMLDivElement>(null);
  const justChecked = useRef(false);
  const checked = !!saved;
  const answer = saved ?? draft;

  useEffect(() => {
    if (checked && justChecked.current) {
      justChecked.current = false;
      feedback.current?.focus();
    }
  }, [checked]);

  const ready = (() => {
    if (!draft) return false;
    if (draft.kind === 'multi') return draft.chosen.length > 0;
    if (draft.kind === 'match') return draft.picks.every((p) => p >= 0);
    return true;
  })();

  const check = () => {
    if (!draft || !ready) return;
    justChecked.current = true;
    onCheck(draft, isCorrect(q, draft));
  };

  const correct = saved ? isCorrect(q, saved) : false;
  const partly = saved ? isPartly(q, saved) : false;
  const plain = (s: { en: string }) => toPlain(l(s), (id) => (TERMS[id] ? sa(TERMS[id].sa) : id));

  let body: ReactNode = null;
  if (q.kind === 'single' || q.kind === 'multi') {
    const chosen = answer?.kind === 'single' ? [answer.chosen] : answer?.kind === 'multi' ? answer.chosen : [];
    const square = q.kind === 'multi';
    body = (
      <ul className="opts">
        {order.map((i) => {
          const o = q.options[i]!;
          const isChosen = chosen.includes(i);
          if (!checked) {
            return (
              <li key={i}>
                <button
                  type="button"
                  className="opt"
                  aria-pressed={isChosen}
                  onClick={() => {
                    if (q.kind === 'single') setDraft({ kind: 'single', chosen: i });
                    else setDraft({ kind: 'multi', chosen: isChosen ? chosen.filter((x) => x !== i) : [...chosen, i] });
                  }}
                >
                  <span className={`mark${square ? ' square' : ''}`} aria-hidden="true">{isChosen && <Icon name="check" />}</span>
                  <span><Rich text={o.text} /></span>
                </button>
              </li>
            );
          }
          const cls = o.correct ? (isChosen || !square ? 'is-correct' : 'is-missed') : isChosen ? 'is-wrong' : '';
          const status = o.correct && isChosen ? `${t('quiz.yourAnswer')}, ${t('quiz.correctLower')}` : o.correct ? t('quiz.correctAnswer') : isChosen ? `${t('quiz.yourAnswer')}, ${t('quiz.incorrectLower')}` : '';
          return (
            <li key={i}>
              <div className={`opt ${cls}`}>
                <span className={`mark${square ? ' square' : ''}`} aria-hidden="true">
                  {o.correct && (isChosen || !square) && <Icon name="check" />}
                  {!o.correct && isChosen && <Icon name="cross" />}
                </span>
                <span>
                  <Rich text={o.text} />
                  {status && <span className="sr-only"> ({status})</span>}
                </span>
                <span className="why"><Rich text={o.why} /></span>
              </div>
            </li>
          );
        })}
      </ul>
    );
  } else if (q.kind === 'true-false') {
    const chosen = answer?.kind === 'true-false' ? answer.chosen : null;
    body = (
      <ul className="opts tf">
        {[true, false].map((v) => {
          const label = v ? t('quiz.true') : t('quiz.false');
          if (!checked) {
            return (
              <li key={String(v)}>
                <button type="button" className="opt" aria-pressed={chosen === v} onClick={() => setDraft({ kind: 'true-false', chosen: v })}>
                  <span className="mark" aria-hidden="true">{chosen === v && <Icon name="check" />}</span>
                  <span>{label}</span>
                </button>
              </li>
            );
          }
          const isAnswer = q.answer === v;
          const cls = isAnswer ? 'is-correct' : chosen === v ? 'is-wrong' : '';
          return (
            <li key={String(v)}>
              <div className={`opt ${cls}`}>
                <span className="mark" aria-hidden="true">{isAnswer ? <Icon name="check" /> : chosen === v ? <Icon name="cross" /> : null}</span>
                <span>
                  {label}
                  {isAnswer && <span className="sr-only"> ({t('quiz.correctAnswer')})</span>}
                  {chosen === v && !isAnswer && <span className="sr-only"> ({t('quiz.yourAnswer')})</span>}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    );
  } else if (q.kind === 'order') {
    const cur = answer?.kind === 'order' ? answer.order : order;
    const move = (pos: number, d: -1 | 1) => {
      const next = [...cur];
      const j = pos + d;
      if (j < 0 || j >= next.length) return;
      [next[pos], next[j]] = [next[j]!, next[pos]!];
      setDraft({ kind: 'order', order: next });
    };
    body = (
      <>
        {!checked && <p className="hint">{t('quiz.orderHint')}</p>}
        <ol className="order-list">
          {cur.map((orig, pos) => {
            const item = q.items[orig]!;
            const ok = orig === pos;
            return (
              <li key={orig} className={`order-item${checked ? (ok ? ' is-correct' : ' is-wrong') : ''}`}>
                <span className="num" aria-hidden="true">{pos + 1}</span>
                <span>
                  <Rich text={item.text} />
                  {checked && (
                    <>
                      <span className="sr-only"> ({ok ? t('quiz.correctLower') : t('quiz.incorrectLower')})</span>
                      {!ok && <small className="order-pos"> {t('quiz.yourOrder', { n: orig + 1 })}</small>}
                      <span className="why"><Rich text={item.why} /></span>
                    </>
                  )}
                </span>
                {!checked && (
                  <span className="moves">
                    <button type="button" className="icon-btn" disabled={pos === 0} aria-label={t('quiz.moveUp', { item: plain(item.text) })} onClick={() => move(pos, -1)}>
                      <Icon name="up" />
                    </button>
                    <button type="button" className="icon-btn" disabled={pos === cur.length - 1} aria-label={t('quiz.moveDown', { item: plain(item.text) })} onClick={() => move(pos, 1)}>
                      <Icon name="down" />
                    </button>
                  </span>
                )}
                {checked && <span aria-hidden="true">{ok ? <Icon name="check" className="icon-md" /> : <Icon name="cross" className="icon-md" />}</span>}
              </li>
            );
          })}
        </ol>
      </>
    );
  } else if (q.kind === 'match') {
    const picks = answer?.kind === 'match' ? answer.picks : q.pairs.map(() => -1);
    body = (
      <>
        {!checked && <p className="hint">{t('quiz.matchHint')}</p>}
        <div className="match">
          {q.pairs.map((p, row) => {
            const ok = picks[row] === row;
            const id = `${q.id}-m${row}`;
            return (
              <div key={row} className={`match-row${checked ? (ok ? ' is-correct' : ' is-wrong') : ''}`}>
                <label htmlFor={id} className="match-left"><Rich text={p.left} /></label>
                {!checked ? (
                  <select
                    id={id}
                    className="select"
                    value={picks[row]}
                    onChange={(e) => {
                      const next = [...picks];
                      next[row] = Number(e.target.value);
                      setDraft({ kind: 'match', picks: next });
                    }}
                  >
                    <option value={-1} disabled>{t('quiz.select')}</option>
                    {order.map((ri) => (
                      <option key={ri} value={ri}>{plain(q.pairs[ri]!.right)}</option>
                    ))}
                  </select>
                ) : (
                  <div className="match-result">
                    <p className="match-pick">
                      {ok ? <Icon name="check" className="icon-sm" /> : <Icon name="cross" className="icon-sm" />}
                      <span className="sr-only">{ok ? t('quiz.correctLower') : t('quiz.incorrectLower')}: </span>
                      {plain(q.pairs[picks[row]!]?.right ?? p.right)}
                    </p>
                    {!ok && <p className="match-correct">{t('quiz.correctAnswer')}: <Rich text={p.right} /></p>}
                    <p className="why"><Rich text={p.why} /></p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </>
    );
  }

  const hint = q.kind === 'multi' ? t('quiz.chooseAll') : q.kind === 'single' ? t('quiz.chooseOne') : null;

  return (
    <div className="quiz">
      <Heading className="quiz-q" {...headingProps}><Rich text={q.prompt} /></Heading>
      {hint && !checked && <p className="hint" style={{ marginTop: -6 }}>{hint}</p>}
      {body}
      {!checked && (
        <div className="btn-row" style={{ marginTop: 14 }}>
          <button type="button" className="btn btn-primary" disabled={!ready} onClick={check}>
            {submitLabel ?? t('quiz.check')}
          </button>
        </div>
      )}
      {checked && saved && (
        <div ref={feedback} tabIndex={-1} className="quiz-feedback-wrap">
          <p className={`quiz-feedback ${correct ? 'good' : 'bad'}`}>
            <Icon name={correct ? 'check' : 'cross'} className="icon-md" /> {correct ? t('quiz.correct') : partly ? t('quiz.partly') : t('quiz.incorrect')}
          </p>
          {q.kind === 'true-false' && saved.kind === 'true-false' && (
            <p><Rich text={saved.chosen ? q.whyTrue : q.whyFalse} /></p>
          )}
        </div>
      )}
    </div>
  );
}
