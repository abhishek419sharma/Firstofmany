/**
 * Flashcard review with SM-2 (engine/srs.ts). Today's queue is fixed when the session starts: due cards first,
 * then new cards up to the daily limit. Keys 1–4 grade once the answer is showing.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { TERMS } from '@/content/library';
import { splitTakeaway, type Flashcard } from '@/content/flashcards';
import { newCard, preview, type Grade } from '@/engine/srs';
import { useL, useNow, useTitle } from '@/app/hooks';
import { useCardQueue } from '@/app/useCardPool';
import { lessonUrl } from '@/app/urls';
import { useCards } from '@/store/cards';
import { useProgress } from '@/store/progress';
import { Icon } from '@/ui/Icon';
import { Loading, PageHead } from '@/ui/kit';
import { ListenButton, Rich } from '@/ui/Rich';

const GRADES: Grade[] = ['again', 'hard', 'good', 'easy'];

export default function Cards() {
  const { t } = useTranslation();
  const { today, tz } = useNow();
  const { ready, pool, due, fresh } = useCardQueue(today);
  const states = useCards((s) => s.states);
  const grade = useCards((s) => s.grade);
  const touchDay = useProgress((s) => s.touchDay);
  const [session, setSession] = useState<{ ids: string[]; due: number; fresh: number } | null>(null);
  const [pos, setPos] = useState(0);
  const [shown, setShown] = useState(false);
  const front = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useTitle(t('cards.title'));

  useEffect(() => {
    if (ready && session === null) setSession({ ids: [...due, ...fresh], due: due.length, fresh: fresh.length });
  }, [ready, session, due, fresh]);

  const byId = useMemo(() => new Map(pool.map((c) => [c.id, c])), [pool]);
  const id = session?.ids[pos];
  const card = id ? byId.get(id) : undefined;
  const reviewedToday = Object.values(states).filter((s) => s.last === today).length;

  useEffect(() => {
    if (!moved.current) return;
    (shown ? back : front).current?.focus();
  }, [shown, pos]);

  const onGrade = (g: Grade) => {
    if (!id) return;
    grade(id, g, today);
    touchDay(tz);
    moved.current = true;
    setShown(false);
    setPos((p) => p + 1);
  };

  useEffect(() => {
    if (!shown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) return;
      const g = GRADES[Number(e.key) - 1];
      if (g) {
        e.preventDefault();
        onGrade(g);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!ready || !session) return <Loading />;

  const intervals = id ? preview(states[id] ?? newCard(id, today), today) : null;
  const finished = pos >= session.ids.length;

  return (
    <div className="page page-narrow">
      <PageHead title={t('cards.title')} lede={t('cards.lede')} />
      {pool.length === 0 ? (
        <div className="card">
          <p>{t('cards.empty')}</p>
          <Link className="btn btn-primary" to="/learn">{t('learn.title')}</Link>
        </div>
      ) : finished ? (
        <div className="card cards-done">
          <Icon name="check" className="icon-lg" />
          <h2>{t('cards.doneTitle')}</h2>
          <p>{t('cards.doneText')}</p>
          <p className="muted">{t('cards.reviewedToday', { count: reviewedToday })}</p>
          <Link className="btn btn-secondary" to="/">{t('nav.today')}</Link>
        </div>
      ) : card ? (
        <>
          <p className="muted cards-status">
            {t('cards.status', { due: session.due, fresh: session.fresh })} · {pos + 1}/{session.ids.length}
          </p>
          <div className="flashcard">
            <div ref={front} tabIndex={-1} className="flashcard-face" aria-label={t('cards.front')}>
              <CardFront card={card} />
            </div>
            {shown && (
              <div ref={back} tabIndex={-1} className="flashcard-face flashcard-back" aria-label={t('cards.back')}>
                <CardBack card={card} />
              </div>
            )}
          </div>
          {!shown ? (
            <div className="btn-row" style={{ marginTop: 14, justifyContent: 'center' }}>
              <button type="button" className="btn btn-primary" onClick={() => { moved.current = true; setShown(true); }}>{t('cards.show')}</button>
            </div>
          ) : (
            <div className="grade-row" role="group" aria-label={t('cards.gradeLabel')}>
              {GRADES.map((g, i) => (
                <button key={g} type="button" className={`btn ${g === 'again' ? 'btn-secondary' : g === 'good' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => onGrade(g)} aria-keyshortcuts={String(i + 1)}>
                  {t(`cards.${g}`)}
                  <small>{t('cards.days', { count: intervals![g] })}</small>
                </button>
              ))}
            </div>
          )}
          {shown && <p className="hint center">{t('cards.keys')}</p>}
        </>
      ) : (
        <Loading />
      )}
    </div>
  );
}

function CardFront({ card }: { card: Flashcard }) {
  const { t } = useTranslation();
  const l = useL();
  if (card.kind === 'term') {
    const term = TERMS[card.termId];
    if (!term) return null;
    return (
      <>
        <p className="label">{t('cards.termCard')}</p>
        <p className="deva" lang="sa">{term.sa.deva}</p>
        <p className="fc-iast iast" lang="sa-Latn">{term.sa.iast}</p>
        <p className="muted">{t('cards.recall')}</p>
      </>
    );
  }
  const { front } = splitTakeaway(l(card.text));
  return (
    <>
      <p className="label">{t('cards.takeaway', { id: card.lesson })}</p>
      <p className="fc-prompt"><Rich text={front} /></p>
      <p className="muted">{t('cards.recallTakeaway')}</p>
    </>
  );
}

function CardBack({ card }: { card: Flashcard }) {
  const { t, i18n } = useTranslation();
  const l = useL();
  if (card.kind === 'term') {
    const term = TERMS[card.termId];
    if (!term) return null;
    return (
      <>
        <p className="fc-answer">{l(term.meaning)}</p>
        {i18n.language !== 'hi' && <p className="muted">{t('term.say', { say: term.say })}</p>}
        {term.literal && <p className="muted">{t('term.literally', { literal: l(term.literal) })}</p>}
        <ListenButton term={term} />
      </>
    );
  }
  return (
    <>
      <p className="fc-answer"><Rich text={splitTakeaway(l(card.text)).back} /></p>
      <Link to={lessonUrl(card.lesson, 'takeaways')} className="hint">{t('cards.fromLesson', { id: card.lesson })}</Link>
    </>
  );
}
