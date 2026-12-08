/**
 * 12.4 Seasons of a Life: slide an age from birth to 100 and see the stage each classic gives it (Sushruta,
 * Sutrasthana ch. 35; Charaka, Vimanasthana ch. 8), the dosha that leads (or the turn from one to the next, where
 * the classics' lines differ), and daily energy use for body size, simplified from Pontzer and colleagues (2021).
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { LIFE_TEXT } from '@/content/visuals/m12';
import { LIFE_HEIGHT, LifeArcArt } from '@/diagrams/m12';
import { energyRatio, lifeStage } from '@/engine/year';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { doshaClass } from '@/ui/kit';
import { fill } from '../m08/shared';

const ORDER: Dosha[] = ['kapha', 'pitta', 'vata'];

export default function LifeStageSlider() {
  const { t } = useTranslation();
  const l = useL();
  const [age, setAge] = useState(35);
  const st = lifeStage(age);
  const agree = st.doshas.sushruta === st.doshas.charaka;
  const [from, to] = [st.doshas.sushruta, st.doshas.charaka].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)) as [Dosha, Dosha];
  const ageText = age === 0 ? l(LIFE_TEXT.birth) : fill(l(LIFE_TEXT.years), { n: age });
  const sushruta = `${l(LIFE_TEXT.stages[st.sushruta])} (${l(LIFE_TEXT.ranges.sushruta[st.sushruta])})`;
  const charaka = `${l(LIFE_TEXT.stages[st.charaka])} (${l(LIFE_TEXT.ranges.charaka[st.charaka])})`;
  const ratio = energyRatio(age);
  const label = fill(l(LIFE_TEXT.figure), { age: ageText, stage: `${l(LIFE_TEXT.sushruta)}, ${sushruta}; ${l(LIFE_TEXT.charaka)}, ${charaka}` });

  return (
    <div className="life-ix">
      <svg viewBox={`0 0 360 ${LIFE_HEIGHT}`} role="img" aria-label={label}>
        <LifeArcArt age={age} />
      </svg>
      <label className="life-slider">
        <span className="label">{l(LIFE_TEXT.age)}: <b>{ageText}</b></span>
        <input type="range" min={0} max={100} step={1} value={age} aria-valuetext={ageText} onChange={(e) => setAge(Number(e.target.value))} />
      </label>
      <dl className="life-facts">
        <div><dt>{l(LIFE_TEXT.sushruta)}</dt><dd>{sushruta}</dd></div>
        <div><dt>{l(LIFE_TEXT.charaka)}</dt><dd>{charaka}</dd></div>
      </dl>
      <div className="life-dosha" aria-live="polite">
        {agree ? (
          <p className={doshaClass(from)}><Icon name={from} className="icon-sm" /> <b>{fill(l(LIFE_TEXT.leads), { dosha: t(`dosha.${from}`) })}</b></p>
        ) : (
          <p><b>{fill(l(LIFE_TEXT.turning), { from: t(`dosha.${from}`), to: t(`dosha.${to}`) })}</b></p>
        )}
        <ul>
          {(agree ? [from] : [from, to]).map((d) => (
            <li key={d} className={doshaClass(d)}><b>{t(`dosha.${d}`)}:</b> {l(LIFE_TEXT.readings[d])}</li>
          ))}
        </ul>
        <p className="hint">{l(LIFE_TEXT.readingsNote)}</p>
      </div>
      <div className="life-energy">
        {ratio === null ? (
          <p>{l(LIFE_TEXT.energyBeyond)}</p>
        ) : (
          <>
            <p>{fill(l(LIFE_TEXT.energy), { pct: Math.round((ratio * 100) / 5) * 5 })}</p>
            <div className="life-meter" aria-hidden="true">
              <span style={{ width: `${Math.min(100, (ratio / 1.5) * 100)}%` }} />
              <i style={{ left: `${100 / 1.5}%` }} />
            </div>
          </>
        )}
        <p className="hint">{l(LIFE_TEXT.energySource)}</p>
      </div>
    </div>
  );
}
