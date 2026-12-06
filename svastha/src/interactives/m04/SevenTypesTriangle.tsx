/**
 * 4.1 Seven-Types Triangle: a triangle chart with seven regions. Choose a region, or the type's button, to see
 * that type's portrait: body, mind, strengths and watch-outs, with a fine-line figure. A learner with a result
 * sees it as a dot.
 */
import { useState } from 'react';
import type { ConstitutionType } from '@/content/schema';
import { SEVEN_TYPES_TEXT, TYPE_PORTRAITS } from '@/content/visuals/m04';
import { typeDoshas } from '@/engine/ternary';
import { useL } from '@/app/hooks';
import { announce } from '@/app/notify';
import { useProfile } from '@/store/profile';
import { TriangleChart } from '@/ui/TriangleChart';
import { BuildFigure } from './BuildFigure';
import { useDoshaNames } from './ResultView';

const ORDER: ConstitutionType[] = ['V', 'P', 'K', 'VP', 'PK', 'VK', 'VPK'];

export default function SevenTypesTriangle() {
  const l = useL();
  const names = useDoshaNames();
  const results = useProfile((s) => s.results);
  const mine = results.prakriti ?? results.quick;
  const [type, setType] = useState<ConstitutionType | null>(null);
  const choose = (t: ConstitutionType) => {
    setType(t);
    announce(`${l(TYPE_PORTRAITS[t].name)}: ${l(TYPE_PORTRAITS[t].tagline)}`);
  };
  const p = type ? TYPE_PORTRAITS[type] : null;
  return (
    <div className="seven-types">
      <div className="seven-chart">
        <TriangleChart
          title={l(SEVEN_TYPES_TEXT.chart)}
          names={names}
          selected={type}
          onSelect={choose}
          markers={mine ? [{ percent: mine.percent, kind: 'dot' }] : []}
        />
        {mine && <p className="hint center">{l(SEVEN_TYPES_TEXT.you)}</p>}
      </div>
      <div className="chip-row" role="group" aria-label={l(SEVEN_TYPES_TEXT.pick)}>
        {ORDER.map((t) => (
          <button key={t} type="button" className="chip chip-btn" aria-pressed={type === t} onClick={() => choose(t)}>
            {l(TYPE_PORTRAITS[t].name)}
          </button>
        ))}
      </div>
      {p && type ? (
        <section className="ix-panel portrait" aria-labelledby="portrait-name">
          <div className="portrait-head">
            <BuildFigure build={p.build} doshas={typeDoshas(type)} className="portrait-figure" />
            <div>
              <h3 id="portrait-name" className="ix-panel-title">{l(p.name)}</h3>
              <p className="lede">{l(p.tagline)}</p>
            </div>
          </div>
          <dl className="portrait-list">
            <dt className="label">{l(SEVEN_TYPES_TEXT.body)}</dt>
            <dd>{l(p.body)}</dd>
            <dt className="label">{l(SEVEN_TYPES_TEXT.mind)}</dt>
            <dd>{l(p.mind)}</dd>
            <dt className="label">{l(SEVEN_TYPES_TEXT.strengths)}</dt>
            <dd>{l(p.strengths)}</dd>
            <dt className="label">{l(SEVEN_TYPES_TEXT.watch)}</dt>
            <dd>{l(p.watch)}</dd>
            <dt className="label">{l(SEVEN_TYPES_TEXT.steady)}</dt>
            <dd>{l(p.steady)}</dd>
          </dl>
        </section>
      ) : (
        <p className="muted">{l(SEVEN_TYPES_TEXT.start)}</p>
      )}
      <p className="hint">{l(SEVEN_TYPES_TEXT.note)}</p>
    </div>
  );
}
