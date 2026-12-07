/**
 * 6.4 Ojas meter: choose what a day held, from the builders and the drainers, and watch a jar of honey fill or
 * drain, with the reason for every change. A teaching picture, not a measurement (engine/ojas.ts).
 */
import { useState } from 'react';
import { OJAS_HABITS, OJAS_TEXT, type OjasHabit } from '@/content/visuals/m06';
import { ojasBand, ojasLevel } from '@/engine/ojas';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');
const JAR = { top: 34, bottom: 150 };

export default function OjasMeter() {
  const l = useL();
  const [chosen, setChosen] = useState<string[]>([]);
  const habits = OJAS_HABITS.filter((h) => chosen.includes(h.id));
  const level = ojasLevel(habits.map((h) => h.effect));
  const band = ojasBand(level);
  const surface = JAR.bottom - ((JAR.bottom - JAR.top) * level) / 100;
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
          <svg viewBox="0 0 120 160" aria-hidden="true" className="ojas-jar">
            <defs>
              <clipPath id="ojas-jar-clip">
                <path d="M26 34h68c6 0 10 6 10 12v92c0 8-6 12-12 12H28c-6 0-12-4-12-12V46c0-6 4-12 10-12Z" />
              </clipPath>
            </defs>
            <path d="M26 34h68c6 0 10 6 10 12v92c0 8-6 12-12 12H28c-6 0-12-4-12-12V46c0-6 4-12 10-12Z" fill="var(--surface)" />
            <g clipPath="url(#ojas-jar-clip)">
              <rect className="ojas-honey" x="0" y={surface.toFixed(1)} width="120" height={(160 - surface).toFixed(1)} fill="var(--turmeric)" />
              <path className="ojas-honey" d={`M0 ${surface.toFixed(1)}q15 -5 30 0t30 0t30 0t30 0`} fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.5" />
            </g>
            <path d="M26 34h68c6 0 10 6 10 12v92c0 8-6 12-12 12H28c-6 0-12-4-12-12V46c0-6 4-12 10-12Z" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinejoin="round" />
            <rect x="30" y="18" width="60" height="16" rx="3" fill="var(--sandal)" stroke="var(--ink)" strokeWidth="1.5" />
            <path d="M24 70h6M24 104h6" stroke="var(--line-strong)" strokeWidth="1.3" />
          </svg>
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
                <span><strong>{l(h.label)}.</strong> {l(h.why)}</span>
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
      <p className="hint">{l(OJAS_TEXT.note)} {l(OJAS_TEXT.source)}.</p>
    </div>
  );
}
