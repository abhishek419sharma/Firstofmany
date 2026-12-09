/**
 * 19.3 Habit Tracker: every habit the learner keeps from across the course in one weekly grid, the same list and
 * ticks as the Today page. Each habit shows its streak, its best run, this week's count and a gentle nudge, and can
 * be tied to a cue ("After I…"), paused or, once paused, removed. Starter habits for agni, sleep, routine and mind,
 * with the same ids as their lessons, and the learner's own habits can be added. Earlier weeks can be looked at and
 * ticked; days still to come cannot.
 */
import { useId, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { HABIT_AREAS, HABIT_TEXT, STARTER_HABITS } from '@/content/visuals/m19';
import { addDays, formatDate, weekOf } from '@/engine/dates';
import { bestStreak, currentStreak, habitNudge, ticksIn } from '@/engine/habits';
import { useL, useNow } from '@/app/hooks';
import { useNotify } from '@/app/notify';
import { lessonUrl } from '@/app/urls';
import { MAX_ANCHOR, MAX_HABIT_LABEL, useHabits, type Habit } from '@/store/habits';
import { useProgress } from '@/store/progress';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';
import { localeTag } from '@/i18n/hindi';

const weekdayName = (d: string, style: 'short' | 'long') => formatDate(d, localeTag(), { weekday: style });
const shortDate = (d: string) => formatDate(d, localeTag(), { day: 'numeric', month: 'short' });

export default function HabitTracker() {
  const { t } = useTranslation();
  const l = useL();
  const ownId = useId();
  const { today, tz } = useNow();
  const list = useHabits((s) => s.list);
  const log = useHabits((s) => s.log);
  const add = useHabits((s) => s.add);
  const toggle = useHabits((s) => s.toggle);
  const archive = useHabits((s) => s.archive);
  const remove = useHabits((s) => s.remove);
  const touchDay = useProgress((s) => s.touchDay);
  const toast = useNotify((s) => s.push);
  const [back, setBack] = useState(0);
  const [own, setOwn] = useState('');

  const days = weekOf(addDays(today, -7 * back));
  const active = list.filter((h) => !h.archived);
  const paused = list.filter((h) => h.archived);
  const inList = (id: string) => active.some((h) => h.id === id);
  const hasFuture = days.some((d) => d > today);

  const tick = (h: Habit, day: string) => {
    const on = (log[day] ?? []).includes(h.id);
    if (!on && day === today) touchDay(tz);
    toggle(day, h.id);
  };
  const addOwn = () => {
    const label = own.trim().slice(0, MAX_HABIT_LABEL);
    if (!label) return;
    add({ id: `own-${Date.now().toString(36)}`, label });
    setOwn('');
  };
  const removeHabit = (h: Habit) => {
    remove(h.id);
    toast({ text: `${l(HABIT_TEXT.remove)}: ${l(h.label)}`, icon: 'trash', action: { label: t('me.undo'), run: () => useHabits.setState((s) => ({ list: [...s.list, h] })) } });
  };

  return (
    <div className="habit-ix">
      <p className="hint">{l(HABIT_TEXT.intro)}</p>

      <div className="habit-weeknav">
        <button type="button" className="btn btn-quiet" onClick={() => setBack(back + 1)}>
          <Icon name="left" /> <span className="sr-only">{l(HABIT_TEXT.prevWeek)}</span>
        </button>
        <h2 className="label habit-week" aria-live="polite">{fill(l(HABIT_TEXT.week), { from: shortDate(days[0]!), to: shortDate(days[6]!) })}</h2>
        <button type="button" className="btn btn-quiet" disabled={back === 0} onClick={() => setBack(back - 1)}>
          <span className="sr-only">{l(HABIT_TEXT.nextWeek)}</span> <Icon name="right" />
        </button>
      </div>
      {back > 0 && (
        <p className="habit-this-week">
          <button type="button" className="link-btn" onClick={() => setBack(0)}>{l(HABIT_TEXT.thisWeek)}</button>
        </p>
      )}

      {active.length === 0 ? (
        <p className="note-box">{l(HABIT_TEXT.empty)}</p>
      ) : (
        <ul className="habit-list">
          {active.map((h) => {
            const name = l(h.label);
            const created = h.createdAt.slice(0, 10);
            const streak = currentStreak(log, h.id, today, h.days);
            const best = bestStreak(log, h.id, h.days);
            return (
              <li key={h.id} className="habit-card">
                <p className="habit-name">{name}</p>
                {h.fromLesson && <Link className="hint" to={lessonUrl(h.fromLesson)}>{fill(l(HABIT_TEXT.fromLesson), { id: h.fromLesson })}</Link>}
                <AnchorField habit={h} />
                <div className="wheel-days habit-days" role="group" aria-label={name}>
                  {days.map((d) => (
                    <label key={d} className={`wheel-day${d === today ? ' is-today' : ''}`}>
                      <span aria-hidden="true">{weekdayName(d, 'short')}</span>
                      <input
                        type="checkbox"
                        checked={(log[d] ?? []).includes(h.id)}
                        disabled={d > today}
                        aria-label={fill(l(HABIT_TEXT.dayOf), { habit: name, day: weekdayName(d, 'long') })}
                        onChange={() => tick(h, d)}
                      />
                    </label>
                  ))}
                </div>
                <p className="habit-stats">
                  <strong>{streak === 0 ? l(HABIT_TEXT.streakNone) : streak === 1 ? l(HABIT_TEXT.streakOne) : fill(l(HABIT_TEXT.streak), { n: streak })}</strong>
                  {best > streak && <> · {fill(l(HABIT_TEXT.best), { n: best })}</>}
                  {back === 0 && <> · {fill(l(HABIT_TEXT.weekCount), { n: ticksIn(log, h.id, days) })}</>}
                </p>
                <p className="habit-nudge">{l(HABIT_TEXT.nudge[habitNudge(log, h.id, today, created, h.days)])}</p>
                <button type="button" className="btn btn-quiet habit-pause" aria-label={`${l(HABIT_TEXT.pause)}: ${name}`} onClick={() => archive(h.id, true)}>
                  {l(HABIT_TEXT.pause)}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {hasFuture && active.length > 0 && <p className="hint">{l(HABIT_TEXT.future)}</p>}

      <h2 className="label habit-sub">{l(HABIT_TEXT.starters)}</h2>
      <ul className="habit-starters">
        {STARTER_HABITS.map((s) => {
          const name = l(s.label);
          return (
            <li key={s.id}>
              <span className="habit-area">{l(HABIT_AREAS[s.area])}</span>
              <span className="habit-starter-name">
                {name} <Link className="hint" to={lessonUrl(s.lesson)}>{s.lesson}</Link>
              </span>
              {inList(s.id) ? (
                <span className="habit-in"><Icon name="check" /> {l(HABIT_TEXT.inList)}</span>
              ) : (
                <button type="button" className="btn btn-secondary habit-add" aria-label={fill(l(HABIT_TEXT.addThis), { habit: name })} onClick={() => add({ id: s.id, label: s.label, fromLesson: s.lesson })}>
                  <Icon name="plus" /> {l(HABIT_TEXT.add)}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <div className="habit-own">
        <label className="food-field" htmlFor={ownId}>
          <span className="label">{l(HABIT_TEXT.own)}</span>
        </label>
        <div className="habit-own-row">
          <input
            id={ownId}
            className="input"
            type="text"
            maxLength={MAX_HABIT_LABEL}
            value={own}
            aria-describedby={`${ownId}-hint`}
            onChange={(e) => setOwn(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addOwn();
              }
            }}
          />
          <button type="button" className="btn btn-primary" disabled={!own.trim()} onClick={addOwn}>
            <Icon name="plus" /> {l(HABIT_TEXT.addOwn)}
          </button>
        </div>
        <p id={`${ownId}-hint`} className="hint">{l(HABIT_TEXT.ownHint)}</p>
      </div>

      {paused.length > 0 && (
        <>
          <h2 className="label habit-sub">{l(HABIT_TEXT.paused)}</h2>
          <ul className="habit-paused">
            {paused.map((h) => {
              const name = l(h.label);
              return (
                <li key={h.id}>
                  <span>{name}</span>
                  <span className="btn-row">
                    <button type="button" className="btn btn-quiet" aria-label={`${l(HABIT_TEXT.resume)}: ${name}`} onClick={() => archive(h.id, false)}>
                      {l(HABIT_TEXT.resume)}
                    </button>
                    <button type="button" className="btn btn-quiet" aria-label={`${l(HABIT_TEXT.remove)}: ${name}`} onClick={() => removeHabit(h)}>
                      <Icon name="trash" /> {l(HABIT_TEXT.remove)}
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}
      <p className="hint">{l(HABIT_TEXT.note)}</p>
    </div>
  );
}

/** The cue a habit is tied to, saved when the field is left or Enter is pressed. */
function AnchorField({ habit }: { habit: Habit }) {
  const l = useL();
  const id = useId();
  const setAnchor = useHabits((s) => s.setAnchor);
  const [draft, setDraft] = useState(habit.anchor ?? '');
  const save = () => setAnchor(habit.id, draft);
  return (
    <details className="habit-anchor">
      <summary>{habit.anchor ? fill(l(HABIT_TEXT.anchorShown), { anchor: habit.anchor }) : l(HABIT_TEXT.anchor)}</summary>
      <label className="food-field" htmlFor={id}>
        <span className="label">{l(HABIT_TEXT.anchor)}</span>
      </label>
      <input
        id={id}
        className="input"
        type="text"
        maxLength={MAX_ANCHOR}
        value={draft}
        aria-describedby={`${id}-hint`}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            save();
          }
        }}
      />
      <p id={`${id}-hint`} className="hint">{l(HABIT_TEXT.anchorHint)}</p>
    </details>
  );
}
