/**
 * 16.1 Same Pose, Three Ways: Warrior II as vata, pitta and kapha might practise it. One figure glides between the three
 * stances; beside it, the cues for stance, breath, pace and hold, focus, and what to watch for. The learner's dosha is
 * chosen first. A second view sets the three stances side by side.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { POSE_NAMES, THREE_WAYS_TEXT, WARRIOR_WAYS } from '@/content/visuals/m16';
import { SaName, useHasSaName } from '@/ui/SaName';
import { useFocus, useL, useReducedMotion } from '@/app/hooks';
import { POSE_BOX, PoseFigure, usePoseGlide, WARRIOR_BY_DOSHA } from '@/art/poses';
import { doshaClass, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const CUES = ['stance', 'breath', 'hold', 'focus', 'watch'] as const;

export default function PoseThreeWays() {
  const { t } = useTranslation();
  const l = useL();
  const hasSa = useHasSaName();
  const still = useReducedMotion();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const [dosha, setDosha] = useState<Dosha>(mine ?? 'vata');
  const [compare, setCompare] = useState(false);
  const pose = usePoseGlide(WARRIOR_BY_DOSHA[dosha], 700, still);
  const way = WARRIOR_WAYS[dosha];
  const name = POSE_NAMES.virabhadrasana2;

  return (
    <div className="ptw-ix">
      <p className="label">{l(THREE_WAYS_TEXT.choose)}</p>
      <Segmented
        label={l(THREE_WAYS_TEXT.choose)}
        value={dosha}
        options={DOSHAS.map((d) => ({ value: d, label: d === mine ? `${t(`dosha.${d}`)} (${l(THREE_WAYS_TEXT.yours)})` : t(`dosha.${d}`) }))}
        onChange={setDosha}
      />
      <div className={`pose-top ${doshaClass(dosha)}`}>
        <div className="pose-stage">
          <svg
            viewBox={`0 0 ${POSE_BOX} ${POSE_BOX}`}
            role="img"
            aria-label={fill(l(THREE_WAYS_TEXT.figure), { dosha: t(`dosha.${dosha}`), aim: l(way.aim).toLocaleLowerCase() })}
          >
            <PoseFigure pose={pose} />
          </svg>
        </div>
        <div className="pose-now">
          <p className="label">
            {l(name.name)}{hasSa(name, l(name.name)) && <> · <SaName iast={name.iast} beside={l(name.name)} /></>}
          </p>
          <h3 aria-live="polite">{l(way.aim)}</h3>
          <dl className="ptw-cues">
            {CUES.map((k) => (
              <div key={k}>
                <dt>{l(THREE_WAYS_TEXT[k])}</dt>
                <dd>{l(way[k])}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="hint">{l(THREE_WAYS_TEXT.same)}</p>
      <button type="button" className="btn btn-secondary" aria-expanded={compare} onClick={() => setCompare((c) => !c)}>
        {l(THREE_WAYS_TEXT.compare)}
      </button>
      {compare && (
        <div className="pose-stage ptw-compare">
          <svg viewBox={`0 0 ${POSE_BOX * 3} ${POSE_BOX + 18}`} role="img" aria-label={l(THREE_WAYS_TEXT.compareFigure)}>
            {DOSHAS.map((d, i) => (
              <g key={d}>
                <PoseFigure pose={WARRIOR_BY_DOSHA[d]} x={i * POSE_BOX} tone={`var(--${d}-text)`} />
                <text x={i * POSE_BOX + POSE_BOX / 2} y={POSE_BOX + 13} textAnchor="middle" className="ptw-cap">{t(`dosha.${d}`)}</text>
              </g>
            ))}
          </svg>
        </div>
      )}
      <p className="hint">{l(THREE_WAYS_TEXT.note)}</p>
    </div>
  );
}
