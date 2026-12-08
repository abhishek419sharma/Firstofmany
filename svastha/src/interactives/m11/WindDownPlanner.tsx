/**
 * 11.3 Evening wind-down planner: pick cards for the time before sleep, put them in order, and see when each starts,
 * counted back from the time you want to be asleep (windDown in engine/routine.ts). Flags say when the plan is too
 * short or too long, when screens go off too late, and when sleep falls late in the night. Saved to the profile for
 * the Module 11 cheat sheet and My Ayurveda.
 */
import { useState } from 'react';
import { WIND_DOWN_CARDS, WIND_DOWN_FLAGS, WIND_DOWN_SUGGESTED, WIND_DOWN_TEXT } from '@/content/visuals/m11';
import { formatClock, parseHM } from '@/engine/dates';
import { windDown } from '@/engine/routine';
import { useL } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';
import { CARD_BY_ID } from './useRoutine';

const same = (a: readonly string[], b: readonly string[] | undefined) => !!b && a.length === b.length && a.every((x, i) => x === b[i]);

export default function WindDownPlanner() {
  const l = useL();
  const wake = useProfile((s) => s.wake);
  const sleep = useProfile((s) => s.sleep);
  const saved = useProfile((s) => s.windDown);
  const update = useProfile((s) => s.update);
  const [ids, setIds] = useState<string[]>(() => {
    const known = (saved ?? []).filter((id) => CARD_BY_ID[id]);
    return known.length ? known : [...WIND_DOWN_SUGGESTED];
  });
  const [justSaved, setJustSaved] = useState(false);

  const cards = ids.map((id) => CARD_BY_ID[id]!);
  const plan = windDown(cards, parseHM(sleep) ?? 1350, parseHM(wake) ?? 390);
  const isSaved = same(ids, saved);
  const change = (next: string[]) => { setIds(next); setJustSaved(false); };
  const move = (i: number, by: -1 | 1) => {
    const next = [...ids];
    [next[i], next[i + by]] = [next[i + by]!, next[i]!];
    change(next);
  };
  const name = (id: string) => l(CARD_BY_ID[id]!.text);
  const steps = plan.starts.map((s) => `${formatClock(s.at)} ${name(s.id)}`).join(', ');
  const available = WIND_DOWN_CARDS.filter((c) => !ids.includes(c.id));

  return (
    <div className="wd-ix">
      <div className="planner-inputs">
        <label className="food-field">
          <span className="label">{l(WIND_DOWN_TEXT.sleep)}</span>
          <input className="input" type="time" value={sleep} onChange={(e) => e.target.value && update({ sleep: e.target.value })} />
        </label>
      </div>

      <h3 className="label">{l(WIND_DOWN_TEXT.yours)}</h3>
      {cards.length === 0 ? (
        <p className="hint">{l(WIND_DOWN_TEXT.empty)}</p>
      ) : (
        <>
          <WindDownBar plan={plan} name={name} label={fill(l(WIND_DOWN_TEXT.barLabel), { start: formatClock(plan.start), sleep: formatClock(plan.sleep), steps })} />
          <p className="wd-total" aria-live="polite">
            <b>{fill(l(WIND_DOWN_TEXT.total), { n: plan.total, start: formatClock(plan.start), sleep: formatClock(plan.sleep) })}</b>
          </p>
          <ol className="wd-list">
            {plan.starts.map((s, i) => {
              const c = CARD_BY_ID[s.id]!;
              return (
                <li key={s.id}>
                  <span className="wd-num" aria-hidden="true">{i + 1}</span>
                  <div className="wd-card">
                    <p className="wd-head">
                      <span className="wd-time">{formatClock(s.at)}</span>
                      <b>{l(c.text)}</b>
                      <span className="muted"> · {fill(l(WIND_DOWN_TEXT.minutes), { n: c.minutes })}</span>
                    </p>
                    <p className="muted">{l(c.note)}</p>
                  </div>
                  <div className="wd-tools">
                    <button type="button" className="icon-btn" disabled={i === 0} aria-label={fill(l(WIND_DOWN_TEXT.up), { card: l(c.text) })} onClick={() => move(i, -1)}>
                      <Icon name="up" />
                    </button>
                    <button type="button" className="icon-btn" disabled={i === ids.length - 1} aria-label={fill(l(WIND_DOWN_TEXT.down), { card: l(c.text) })} onClick={() => move(i, 1)}>
                      <Icon name="down" />
                    </button>
                    <button type="button" className="icon-btn" aria-label={fill(l(WIND_DOWN_TEXT.remove), { card: l(c.text) })} onClick={() => change(ids.filter((x) => x !== s.id))}>
                      <Icon name="trash" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </>
      )}
      {plan.flags.length > 0 ? (
        <ul className="planner-flags">
          {plan.flags.map((f) => <li key={f}><Icon name="alert" /> <span>{l(WIND_DOWN_FLAGS[f])}</span></li>)}
        </ul>
      ) : (
        <p className="wd-good"><Icon name="check" className="icon-sm" /> {l(WIND_DOWN_TEXT.good)}</p>
      )}

      <div className="mindful-actions">
        <button type="button" className="btn btn-primary" disabled={isSaved || ids.length === 0} onClick={() => { update({ windDown: [...ids] }); setJustSaved(true); }}>
          <Icon name="check" /> {l(WIND_DOWN_TEXT.save)}
        </button>
        <button type="button" className="btn btn-secondary" disabled={same(ids, WIND_DOWN_SUGGESTED)} onClick={() => change([...WIND_DOWN_SUGGESTED])}>
          <Icon name="undo" /> {l(WIND_DOWN_TEXT.reset)}
        </button>
      </div>
      <p className="hint" role="status">{justSaved ? l(WIND_DOWN_TEXT.saved) : isSaved ? l(WIND_DOWN_TEXT.isSaved) : ''}</p>

      <h3 className="label">{l(WIND_DOWN_TEXT.cards)}</h3>
      {available.length === 0 ? (
        <p className="hint">{l(WIND_DOWN_TEXT.allUsed)}</p>
      ) : (
        <ul className="wd-pool">
          {available.map((c) => (
            <li key={c.id}>
              <div className="wd-card">
                <p className="wd-head"><b>{l(c.text)}</b><span className="muted"> · {fill(l(WIND_DOWN_TEXT.minutes), { n: c.minutes })}</span></p>
                <p className="muted">{l(c.note)}</p>
              </div>
              <button type="button" className="icon-btn" aria-label={fill(l(WIND_DOWN_TEXT.add), { card: l(c.text) })} onClick={() => change([...ids, c.id])}>
                <Icon name="plus" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="hint">{l(WIND_DOWN_TEXT.note)}</p>
    </div>
  );
}

/** The wind-down as one bar from its start to sleep, a numbered piece for each card. */
function WindDownBar({ plan, name, label }: { plan: ReturnType<typeof windDown>; name: (id: string) => string; label: string }) {
  const X0 = 16, W = 328, Y = 12, H = 30;
  const x = (m: number) => X0 + ((m - plan.start) / Math.max(1, plan.total)) * W;
  return (
    <svg viewBox="0 0 360 74" className="wd-bar" role="img" aria-label={label}>
      {plan.starts.map((s, i) => {
        const x0 = x(s.at), x1 = x(s.at + CARD_BY_ID[s.id]!.minutes);
        return (
          <g key={s.id}>
            <rect x={x0} y={Y} width={Math.max(0, x1 - x0)} height={H} className={`wd-seg ${s.id === 'screens-off' ? 'screens' : i % 2 ? 'b' : 'a'}`}>
              <title>{name(s.id)}</title>
            </rect>
            {x1 - x0 >= 16 && (
              <text x={(x0 + x1) / 2} y={Y + H / 2} textAnchor="middle" dominantBaseline="central" className={`wd-seg-n ${s.id === 'screens-off' ? 'screens' : ''}`}>{i + 1}</text>
            )}
          </g>
        );
      })}
      <rect x={X0} y={Y} width={W} height={H} fill="none" stroke="var(--ink)" strokeWidth="1.2" rx="3" />
      <text x={X0} y={Y + H + 20} style={{ font: '600 11.5px var(--f-body)', fill: 'var(--ink-muted)' }}>{formatClock(plan.start)}</text>
      <text x={X0 + W} y={Y + H + 20} textAnchor="end" style={{ font: '600 11.5px var(--f-body)', fill: 'var(--ink-muted)' }}>{formatClock(plan.sleep)}</text>
      <path d={`M${X0 + W - 1} ${Y - 6}V${Y + H + 6}`} stroke="var(--indigo)" strokeWidth="2.4" />
    </svg>
  );
}
