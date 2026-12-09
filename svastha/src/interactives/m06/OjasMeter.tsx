/**
 * 6.4 Ojas meter: choose what a day held, from the builders and the drainers, and watch a jar of honey fill or
 * drain, with the reason for every change. A teaching picture, not a measurement (engine/ojas.ts).
 */
import { useState } from 'react';
import { OJAS_HABITS, OJAS_TEXT, type OjasHabit } from '@/content/visuals/m06';
import { ojasBand, ojasLevel } from '@/engine/ojas';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { OjasJar } from '@/ui/OjasJar';
import { withStop } from '@/i18n/hindi';

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');

export default function OjasMeter() {
  const l = useL();
  const [chosen, setChosen] = useState<string[]>([]);
  const habits = OJAS_HABITS.filter((h) => chosen.includes(h.id));
  const level = ojasLevel(habits.map((h) => h.effect));
  const band = ojasBand(level);
  const toggle = (id: string) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const group = (title: string, list: OjasHabit[]) => (
    <fieldset className="ojas-group">
      <legend className="label">{title}</legend>
      {list.map((h) => (
        <label key={h.id} className="check">
          <input type="checkbox" checked={chosen.includes(h.id)} onChange={() => toggle(h.id)} />
          <span>{l(h.label)}</span>
        </label>
      ))}
    </fieldset>
  );

  return (
    <div className="ojas-ix">
      <p className="hint">{l(OJAS_TEXT.start)}</p>
      <div className="ojas-body">
        <div className="ojas-meter">
          <OjasJar level={level} />
          <p className={`ojas-band ojas-${band}`} aria-live="polite">{fill(l(OJAS_TEXT.meter), { level: l(OJAS_TEXT.levels[band]) })}</p>
        </div>
        <div className="ojas-choices">
          {group(l(OJAS_TEXT.builders), OJAS_HABITS.filter((h) => h.effect > 0))}
          {group(l(OJAS_TEXT.drainers), OJAS_HABITS.filter((h) => h.effect < 0))}
        </div>
      </div>

      <section className="ojas-reasons">
        <h3 className="label">{l(OJAS_TEXT.reasons)}</h3>
        {habits.length === 0 ? (
          <p className="muted">{l(OJAS_TEXT.empty)}</p>
        ) : (
          <ul>
            {habits.map((h) => (
              <li key={h.id}>
                <span className={`ojas-sign ${h.effect > 0 ? 'up' : 'down'}`} aria-hidden="true">{h.effect > 0 ? '+' : '−'}</span>
                <span><strong>{withStop(l(h.label))}</strong> {l(h.why)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
      {chosen.length > 0 && (
        <div className="btn-row ix-tools">
          <button type="button" className="btn btn-secondary" onClick={() => setChosen([])}><Icon name="undo" /> {l(OJAS_TEXT.reset)}</button>
        </div>
      )}
      <p className="hint">{l(OJAS_TEXT.note)} {withStop(l(OJAS_TEXT.source))}</p>
    </div>
  );
}
