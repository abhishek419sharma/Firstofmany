/**
 * 7.3 Consultation walk-through: the eight examinations of the Yogaratnakara, one card at a time (what the
 * practitioner looks for, why it matters, and a modern note), then a last card on what a visit is like today and the
 * questions worth asking. The card number buttons jump straight to any card.
 */
import { useState } from 'react';
import { EXAMS, WALK_TEXT } from '@/content/visuals/m07';
import { ExamIcon } from '@/art/exams';
import { useL, useSanskrit } from '@/app/hooks';
import { Icon } from '@/ui/Icon';

const TOTAL = EXAMS.length + 1;
const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');

/** The visit card's picture: two speech bubbles, a conversation. */
function VisitIcon() {
  const ink = { stroke: 'var(--ink)', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <g>
      <path d="M-30 -22h34a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-20l-9 8v-8h-5a6 6 0 0 1-6-6v-14a6 6 0 0 1 6-6Z" fill="var(--indigo-tint)" {...ink} />
      <path d="M-24 -13h26M-24 -6h18" stroke="var(--indigo)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M2 2h28a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6h-4v8l-9-8h-15a6 6 0 0 1-6-6v-12a6 6 0 0 1 6-6Z" fill="var(--turmeric-tint)" {...ink} />
      <path d="M8 11h22M8 18h14" stroke="var(--turmeric-strong)" strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}

export default function ConsultationWalkthrough() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const [i, setI] = useState(0);
  const exam = EXAMS[i];
  const name = (k: number) => (k < EXAMS.length ? l(EXAMS[k]!.name) : l(WALK_TEXT.visitName));
  const go = (k: number) => setI(Math.max(0, Math.min(TOTAL - 1, k)));

  return (
    <div className="walk-ix">
      <div className="walk-jump" role="group" aria-label={l(WALK_TEXT.cards)}>
        {Array.from({ length: TOTAL }, (_, k) => (
          <button
            key={k}
            type="button"
            aria-label={fill(l(WALK_TEXT.jump), { n: String(k + 1), name: name(k) })}
            aria-current={k === i ? 'step' : undefined}
            className={k < i ? 'seen' : undefined}
            onClick={() => go(k)}
          >
            {k + 1}
          </button>
        ))}
      </div>

      <section className="walk-card">
        <div className="walk-head">
          <svg className="walk-icon" viewBox="-36 -32 72 64" aria-hidden="true">
            {exam ? <ExamIcon id={exam.id} /> : <VisitIcon />}
          </svg>
          <div aria-live="polite" aria-atomic="true">
            <p className="label">{fill(l(WALK_TEXT.card), { n: String(i + 1), total: String(TOTAL) })}</p>
            <h3 className="walk-title">
              {exam ? (
                <>
                  {l(exam.name)} <i className={saClass} lang={lang}>{sa(exam.sa, l(exam.name))}</i>
                </>
              ) : (
                l(WALK_TEXT.visitTitle)
              )}
            </h3>
          </div>
        </div>
        {exam ? (
          <dl className="fire-facts">
            <dt>{l(WALK_TEXT.looks)}</dt>
            <dd>{l(exam.looks)}</dd>
            <dt>{l(WALK_TEXT.why)}</dt>
            <dd>{l(exam.why)}</dd>
            <dt>{l(WALK_TEXT.modern)}</dt>
            <dd>{l(exam.modern)}</dd>
          </dl>
        ) : (
          <>
            <ol className="walk-steps">
              {WALK_TEXT.visit.map((v, k) => <li key={k}>{l(v)}</li>)}
            </ol>
            <h4 className="label walk-ask">{l(WALK_TEXT.ask)}</h4>
            <ul className="walk-questions">
              {WALK_TEXT.questions.map((q, k) => <li key={k}>{l(q)}</li>)}
            </ul>
          </>
        )}
      </section>

      <div className="btn-row walk-nav">
        <button type="button" className="btn btn-secondary" aria-disabled={i === 0} onClick={() => go(i - 1)}>
          <Icon name="left" /> {l(WALK_TEXT.prev)}
        </button>
        <button type="button" className="btn btn-secondary" aria-disabled={i === TOTAL - 1} onClick={() => go(i + 1)}>
          {l(WALK_TEXT.next)} <Icon name="right" />
        </button>
      </div>
      <p className="hint">{l(WALK_TEXT.source)}</p>
    </div>
  );
}
