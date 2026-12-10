/**
 * 13.1 Guna Dial: turn through eight everyday scenes and watch the dot move in the triangle of the three qualities,
 * with how each scene shows in thought, speech and action, and what helps. The mixes are illustrations to think
 * with (visuals/m13.ts), not measurements.
 */
import { useState } from 'react';
import { GUNA_DIAL_TEXT, GUNA_INFO, GUNA_SCENES, GUNAS } from '@/content/visuals/m13';
import { GunaTriangleArt, leadingGuna, TRI_VIEW } from '@/diagrams/m13';
import { useL, useSanskrit } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';

export default function GunaDial() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const [i, setI] = useState(0);
  const total = GUNA_SCENES.length;
  const scene = GUNA_SCENES[i]!;
  const title = l(scene.title);
  const lead = leadingGuna(scene.mix);
  const figure = fill(l(GUNA_DIAL_TEXT.figure), { scene: title, s: scene.mix.sattva, r: scene.mix.rajas, t: scene.mix.tamas });

  return (
    <div className="gd-ix">
      <div className="gd-controls">
        <button type="button" className="icon-btn" disabled={i === 0} aria-label={l(GUNA_DIAL_TEXT.prev)} onClick={() => setI(i - 1)}>
          <Icon name="left" />
        </button>
        <label className="gd-slider">
          <span className="label">{fill(l(GUNA_DIAL_TEXT.of), { n: i + 1, total })}</span>
          <input
            type="range" min={0} max={total - 1} step={1} value={i}
            aria-label={l(GUNA_DIAL_TEXT.scene)} aria-valuetext={title}
            onChange={(e) => setI(Number(e.target.value))}
          />
        </label>
        <button type="button" className="icon-btn" disabled={i === total - 1} aria-label={l(GUNA_DIAL_TEXT.next)} onClick={() => setI(i + 1)}>
          <Icon name="right" />
        </button>
      </div>
      <h3 className="gd-title" aria-live="polite">{title}</h3>
      <div className="gd-body">
        <svg viewBox={`0 0 ${TRI_VIEW.w} ${TRI_VIEW.h}`} role="img" aria-label={figure}>
          <GunaTriangleArt mix={scene.mix} />
        </svg>
        <div>
          <p className="label">{l(GUNA_DIAL_TEXT.mix)}</p>
          <ul className="guna-bars">
            {GUNAS.map((g) => (
              <li key={g} className={`g-${g}`}>
                <span className="guna-bar-name"><span lang={lang} className={saClass}>{sa(GUNA_INFO[g])}</span> {l(GUNA_INFO[g].gist)}</span>
                <span className="guna-bar" aria-hidden="true"><span style={{ width: `${scene.mix[g]}%` }} /></span>
                <b>{scene.mix[g]}%</b>
              </li>
            ))}
          </ul>
          {lead && <p className={`gd-lead g-${lead}`}><b>{fill(l(GUNA_DIAL_TEXT.leads), { guna: l(GUNA_INFO[lead].name) })}</b></p>}
          <dl className="gd-shows">
            <div><dt>{l(GUNA_DIAL_TEXT.thought)}</dt><dd>{l(scene.thought)}</dd></div>
            <div><dt>{l(GUNA_DIAL_TEXT.speech)}</dt><dd>{l(scene.speech)}</dd></div>
            <div><dt>{l(GUNA_DIAL_TEXT.action)}</dt><dd>{l(scene.action)}</dd></div>
          </dl>
          <p className="gd-nudge"><Icon name="sprout" className="icon-sm" /> <b>{l(GUNA_DIAL_TEXT.nudge)}:</b> {l(scene.nudge)}</p>
        </div>
      </div>
      <p className="hint">{l(GUNA_DIAL_TEXT.note)}</p>
    </div>
  );
}
