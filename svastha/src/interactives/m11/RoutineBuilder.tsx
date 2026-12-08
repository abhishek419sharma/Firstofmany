/**
 * 11.4 Routine builder: a suggested day of practices for the learner's dosha, timed from their wake and sleep times
 * (engine/routine.ts), which they change to fit their real day: include or leave out each practice, move its time,
 * star up to three to start with. Saved to the profile for the Module 11 cheat sheet and My Ayurveda; the three
 * starred go into the habit tracker. Also the practice tool of the same name.
 */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { PRACTICE_TEXT, ROUTINE_TEXT, ROUTINE_TIMELINE } from '@/content/visuals/m11';
import { formatClock, formatDate, parseHM, toHM } from '@/engine/dates';
import {
  isFixed, MAX_FOCUS, PRACTICES, practiceTimes, sortRoutine, suggestRoutine, type DayPart, type PracticeId, type RoutineEntry,
} from '@/engine/routine';
import { RoutineTimelineView } from '@/diagrams/m11';
import { useL, useNow } from '@/app/hooks';
import { toast } from '@/app/notify';
import { useHabits } from '@/store/habits';
import { useProfile } from '@/store/profile';
import { useSun } from '@/ui/DoshaClock';
import { Icon } from '@/ui/Icon';
import { doshaClass, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';
import { fromSaved, toSaved, useRoutine } from './useRoutine';

type Who = Dosha | 'general';
const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const PARTS: DayPart[] = ['morning', 'day', 'evening'];
const MORNING = new Set(PRACTICES.filter((p) => p.part === 'morning').map((p) => p.id));
const EVENING_LATE = new Set<PracticeId>(['wind-down', 'foot-massage']);

/** Times after midnight but before waking belong to the same night, so a 00:30 sleep is 1470. */
const lateOf = (wake: number) => (m: number) => (m < wake ? m + 1440 : m);
const habitId = (id: PracticeId) => `routine-${id}`;

export default function RoutineBuilder() {
  const { t } = useTranslation();
  const l = useL();
  const uid = useId();
  const start = useRoutine();
  const savedRoutine = useProfile((s) => s.routine);
  const update = useProfile((s) => s.update);
  const habits = useHabits((s) => s.list);
  const addHabit = useHabits((s) => s.add);
  const { today } = useNow();
  const sun = useSun(today);

  const [who, setWho] = useState<Who>(start.dosha ?? 'general');
  const [items, setItems] = useState<RoutineEntry[]>(() => {
    const w = start.items.find((x) => x.id === 'wake')?.at ?? 390;
    return start.items.map((x) => ({ ...x, at: lateOf(w)(x.at) }));
  });
  const [focus, setFocus] = useState<PracticeId[]>(start.focus);
  const [status, setStatus] = useState<'' | 'suggested' | 'saved'>('');
  const [added, setAdded] = useState<number | null>(null);

  const timeOf = (id: PracticeId) => items.find((x) => x.id === id)?.at;
  const wake = timeOf('wake') ?? 390;
  const sleep = timeOf('sleep') ?? 1350;
  const late = lateOf(wake);
  const dosha = who === 'general' ? null : who;
  const sorted = sortRoutine(items);
  const included = new Set(items.map((x) => x.id));
  const name = (id: PracticeId) => l(PRACTICE_TEXT[id].name);
  /** Each slider spans its part of the day, so a small move is a few minutes, and always reaches the current time. */
  const range = (id: PracticeId, at: number): [number, number] => {
    const span: Record<DayPart, [number, number]> = {
      morning: [wake, Math.max(wake + 180, 720)],
      day: [Math.max(wake, 420), Math.max(wake + 360, 1200)],
      evening: [Math.max(wake, 1020), sleep],
    };
    const [lo, hi] = span[PRACTICES.find((p) => p.id === id)!.part];
    return [Math.min(lo, sleep, at), Math.min(sleep, Math.max(hi, at))];
  };

  const edit = (next: RoutineEntry[], nextFocus = focus) => {
    setItems(next);
    setFocus(nextFocus.filter((f) => next.some((x) => x.id === f)));
    setStatus('');
    setAdded(null);
  };
  /** Moving wake or sleep carries the morning, or the late evening, along with it. */
  const setWake = (hm: string) => {
    const m = parseHM(hm);
    if (m === null) return;
    const by = m - wake;
    update({ wake: hm });
    edit(items.map((x) => (x.id === 'wake' ? { ...x, at: m } : MORNING.has(x.id) ? { ...x, at: x.at + by } : x)).map((x) => ({ ...x, at: lateOf(m)(x.at % 1440) })));
  };
  const setSleep = (hm: string) => {
    const m = parseHM(hm);
    if (m === null) return;
    const to = late(m);
    const by = to - sleep;
    update({ sleep: hm });
    edit(items.map((x) => (x.id === 'sleep' ? { ...x, at: to } : EVENING_LATE.has(x.id) ? { ...x, at: x.at + by } : x)));
  };
  const suggest = () => {
    const s = suggestRoutine(wake % 1440, sleep % 1440, dosha, sun.sunrise, sun.sunset);
    const w = s.items.find((x) => x.id === 'wake')!.at;
    edit(s.items.map((x) => ({ ...x, at: lateOf(w)(x.at) })), s.focus);
    setStatus('suggested');
  };
  const include = (id: PracticeId, on: boolean) => {
    if (!on) return edit(items.filter((x) => x.id !== id));
    const at = practiceTimes([...included, id], wake % 1440, sleep % 1440, dosha, sun.sunrise, sun.sunset)[id] ?? wake;
    edit([...items, { id, at: Math.min(sleep, Math.max(wake, late(at))) }]);
  };
  const toggleFocus = (id: PracticeId) => {
    const next = focus.includes(id) ? focus.filter((f) => f !== id) : focus.length < MAX_FOCUS ? [...focus, id] : focus;
    setFocus(next);
    setStatus('');
    setAdded(null);
  };

  const current = toSaved(sorted, focus, '');
  const savedNow = fromSaved(savedRoutine);
  const unchanged = !!savedNow && JSON.stringify(toSaved(savedNow.items, savedNow.focus, '')) === JSON.stringify(current);
  const save = () => {
    update({ routine: toSaved(sorted, focus, today) });
    setStatus('saved');
  };
  const missing = focus.filter((f) => !habits.some((h) => h.id === habitId(f) && !h.archived));
  const addThree = () => {
    for (const f of missing) {
      addHabit({ id: habitId(f), label: fill(l(ROUTINE_TEXT.habitLabel), { practice: name(f), time: formatClock(timeOf(f) ?? wake) }), fromLesson: '11.4' });
    }
    toast({ text: `${t('lesson.habitAdded')}: ${missing.map(name).join(', ')}`, icon: 'sprout' });
    setAdded(missing.length);
  };

  const timelineText = sorted.map((e) => `${formatClock(e.at)} ${name(e.id)}${focus.includes(e.id) ? ` (${l(ROUTINE_TIMELINE.focus)})` : ''}`).join(', ');

  return (
    <div className="rb-ix">
      <div className="planner-inputs">
        <label className="food-field">
          <span className="label">{l(ROUTINE_TEXT.wake)}</span>
          <input className="input" type="time" value={toHM(wake)} onChange={(e) => setWake(e.target.value)} />
        </label>
        <label className="food-field">
          <span className="label">{l(ROUTINE_TEXT.sleep)}</span>
          <input className="input" type="time" value={toHM(sleep)} onChange={(e) => setSleep(e.target.value)} />
        </label>
      </div>
      <div className="rb-suggest">
        <Segmented<Who>
          label={l(ROUTINE_TEXT.suggestFor)}
          value={who}
          onChange={(v) => { setWho(v); setStatus(''); }}
          options={[{ value: 'general', label: l(ROUTINE_TEXT.general) }, ...DOSHAS.map((d) => ({ value: d, label: t(`dosha.${d}`) }))]}
        />
        <button type="button" className="btn btn-secondary" onClick={suggest}>
          <Icon name="undo" /> {l(ROUTINE_TEXT.suggest)}
        </button>
      </div>
      <p className="hint" role="status">{status === 'suggested' ? l(ROUTINE_TEXT.suggestDone) : ''}</p>

      <h3 className="label">{l(ROUTINE_TEXT.timeline)}</h3>
      <RoutineTimelineView
        items={sorted}
        focus={focus}
        list={false}
        label={fill(l(ROUTINE_TIMELINE.label), { wake: formatClock(wake), sleep: formatClock(sleep), items: timelineText })}
      />
      <p className="rb-count">
        <b>{fill(l(ROUTINE_TEXT.count), { n: items.length })}</b>
        {' · '}
        <span aria-live="polite">{fill(l(ROUTINE_TEXT.focusCount), { n: focus.length })}</span>
      </p>
      <p className="hint">{l(focus.length >= MAX_FOCUS ? ROUTINE_TEXT.focusFull : ROUTINE_TEXT.focusHint)}</p>

      {PARTS.map((part) => (
        <section key={part} className="rb-part" aria-labelledby={`${uid}-${part}`}>
          <h3 id={`${uid}-${part}`} className="rb-part-head">{l(ROUTINE_TEXT.parts[part])}</h3>
          <ul className="rb-list">
            {PRACTICES.filter((p) => p.part === part).map(({ id }) => {
              const p = PRACTICE_TEXT[id];
              const on = included.has(id);
              const fixed = isFixed(id);
              const at = timeOf(id);
              const starred = focus.includes(id);
              const note = dosha ? p.dosha?.[dosha] : undefined;
              return (
                <li key={id} className={on ? 'on' : ''}>
                  <div className="rb-row">
                    {fixed ? (
                      <span className="rb-name"><b>{name(id)}</b></span>
                    ) : (
                      <label className="check rb-name">
                        <input type="checkbox" checked={on} onChange={(e) => include(id, e.target.checked)} aria-label={fill(l(ROUTINE_TEXT.include), { practice: name(id) })} />
                        <span><b>{name(id)}</b></span>
                      </label>
                    )}
                    <span className={`rb-tag t-${p.tag}`}>{l(ROUTINE_TEXT[p.tag])}</span>
                    {on && (
                      <button
                        type="button"
                        className="icon-btn rb-star"
                        aria-pressed={starred}
                        disabled={!starred && focus.length >= MAX_FOCUS}
                        aria-label={`${l(ROUTINE_TEXT.focus)}: ${name(id)}`}
                        onClick={() => toggleFocus(id)}
                      >
                        <Icon name="star" />
                      </button>
                    )}
                  </div>
                  {on && at !== undefined && (fixed ? (
                    <p className="rb-time"><b>{formatClock(at)}</b> <span className="muted">· {l(ROUTINE_TEXT.fixed)}</span></p>
                  ) : (
                    <div className="rb-time">
                      <input
                        type="range"
                        min={range(id, at)[0]}
                        max={range(id, at)[1]}
                        step={5}
                        value={Math.min(sleep, Math.max(wake, at))}
                        aria-label={fill(l(ROUTINE_TEXT.time), { practice: name(id) })}
                        aria-valuetext={formatClock(at)}
                        onChange={(e) => edit(items.map((x) => (x.id === id ? { ...x, at: Number(e.target.value) } : x)))}
                      />
                      <output>{formatClock(at)}</output>
                    </div>
                  ))}
                  {on && <p className="rb-how">{l(p.how)}</p>}
                  {note && (
                    <p className={`rb-dosha ${doshaClass(dosha)}`}>
                      <Icon name={dosha!} className="icon-sm" /> <span><b>{fill(l(ROUTINE_TEXT.forYou), { dosha: t(`dosha.${dosha!}`) })}</b> {l(note)}</span>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <div className="mindful-actions">
        <button type="button" className="btn btn-primary" disabled={unchanged} onClick={save}>
          <Icon name="check" /> {l(ROUTINE_TEXT.save)}
        </button>
        {focus.length > 0 && missing.length > 0 && (
          <button type="button" className="btn btn-secondary" onClick={addThree}>
            <Icon name="plus" /> {l(ROUTINE_TEXT.addHabits)}
          </button>
        )}
      </div>
      <p className="hint" role="status">
        {status === 'saved' ? l(ROUTINE_TEXT.saved)
          : unchanged && savedRoutine ? fill(l(ROUTINE_TEXT.savedOn), { date: formatDate(savedRoutine.savedAt) })
            : savedNow ? l(ROUTINE_TEXT.changed) : l(ROUTINE_TEXT.unsaved)}
        {added !== null ? ` ${fill(l(ROUTINE_TEXT.habitsAdded), { n: added })}` : focus.length > 0 && missing.length === 0 ? ` ${l(ROUTINE_TEXT.habitsHave)}` : ''}
      </p>
      <p className="hint">{l(ROUTINE_TEXT.season)}</p>
      <p className="hint">{l(ROUTINE_TEXT.note)}</p>
    </div>
  );
}
