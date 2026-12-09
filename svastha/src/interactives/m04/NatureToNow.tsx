/**
 * 4.2 From Nature to Now: three example learners. Move through a year of their lives and watch the Vikriti ring
 * drift away from, and back toward, the Prakriti dot, with the reason for each move.
 */
import { useState } from 'react';
import { LEARNERS, NATURE_TEXT } from '@/content/visuals/m04';
import { useL } from '@/app/hooks';
import { TriangleChart, TriangleKey } from '@/ui/TriangleChart';
import { fill } from './profile';
import { useDoshaNames } from './ResultView';
import { withStop } from '@/i18n/hindi';

export default function NatureToNow() {
  const l = useL();
  const names = useDoshaNames();
  const [who, setWho] = useState(LEARNERS[0]!.id);
  const [step, setStep] = useState(0);
  const learner = LEARNERS.find((x) => x.id === who)!;
  const at = Math.min(step, learner.steps.length - 1);
  const s = learner.steps[at]!;
  const distance = Math.max(...(['vata', 'pitta', 'kapha'] as const).map((d) => Math.abs(s.now[d] - learner.nature[d])));
  const name = l(learner.name);
  const reading = fill(l(NATURE_TEXT.reading), {
    name, when: l(s.when), v: s.now.vata, p: s.now.pitta, k: s.now.kapha, nv: learner.nature.vata, np: learner.nature.pitta, nk: learner.nature.kapha,
  });
  return (
    <div className="nature-now">
      <div className="chip-row" role="group" aria-label={l(NATURE_TEXT.who)}>
        {LEARNERS.map((x) => (
          <button key={x.id} type="button" className="chip chip-btn" aria-pressed={x.id === who} onClick={() => { setWho(x.id); setStep(0); }}>
            {l(x.name)}
          </button>
        ))}
      </div>
      <p className="muted">{l(learner.about)}</p>
      <figure className="tri-figure">
        <TriangleChart
          title={`${withStop(fill(l(NATURE_TEXT.chart), { name }))} ${reading}`}
          names={names}
          markers={[{ percent: learner.nature, kind: 'dot' }, { percent: s.now, kind: 'ring' }]}
          trail={learner.steps.slice(0, at).map((x) => x.now)}
          regionLabels={false}
        />
        <figcaption>
          <TriangleKey items={[{ kind: 'dot', text: l(NATURE_TEXT.nature) }, { kind: 'ring', text: l(NATURE_TEXT.now) }]} />
          {at > 0 && <p className="hint">{l(NATURE_TEXT.trail)}</p>}
        </figcaption>
      </figure>
      <div className="field">
        <label htmlFor="nature-when">{l(NATURE_TEXT.when)}: <strong>{l(s.when)}</strong></label>
        <input
          id="nature-when"
          type="range"
          min={0}
          max={learner.steps.length - 1}
          step={1}
          value={at}
          aria-valuetext={`${l(s.when)}: ${l(s.event)}`}
          onChange={(e) => setStep(Number(e.target.value))}
        />
        <div className="range-ends small muted" aria-hidden="true">
          <span>{l(learner.steps[0]!.when)}</span>
          <span>{l(learner.steps[learner.steps.length - 1]!.when)}</span>
        </div>
      </div>
      <section className="ix-panel" aria-live="polite">
        <h3 className="ix-panel-title">{l(s.when)}: {l(s.event)}</h3>
        <p>{l(s.why)}</p>
        <p className="small muted">{reading}</p>
        <p className="small"><strong>{distance >= 10 ? l(NATURE_TEXT.drift) : l(NATURE_TEXT.close)}</strong></p>
      </section>
      <p className="hint">{l(NATURE_TEXT.lesson)}</p>
    </div>
  );
}
