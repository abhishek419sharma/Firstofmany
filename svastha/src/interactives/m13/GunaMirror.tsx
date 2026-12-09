/**
 * 13.2 Guna Mirror: twelve statements about the past two weeks, rated rarely, sometimes or often, shown as a point in
 * the triangle of the three qualities, with prompts for a journal and the learner's row of the dosha and guna grid.
 * A reflection, not a test or a diagnosis: answers live in component state and are never saved. Loss of interest
 * rated often, or a heavy tamas score, brings up the advice to see a doctor (engine/mind.ts).
 */
import { useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DOSHA_GUNA, GUNA_INFO, GUNAS, MIRROR_STATEMENTS, MIRROR_TEXT, type Guna, type Rating } from '@/content/visuals/m13';
import { GunaTriangleArt, TRI_VIEW } from '@/diagrams/m13';
import { mirrorComplete, mirrorLead, mirrorMix, mirrorNeedsCare, mirrorScores, type MirrorAnswers } from '@/engine/mind';
import { useFocus, useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { Safety } from '@/ui/kit';
import { fill } from '../m08/shared';
import { withStop } from '@/i18n/hindi';

const RATINGS: Rating[] = ['rarely', 'sometimes', 'often'];

export default function GunaMirror() {
  const { t } = useTranslation();
  const l = useL();
  const uid = useId();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const [answers, setAnswers] = useState<MirrorAnswers>({});
  const [shown, setShown] = useState(false);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const count = MIRROR_STATEMENTS.filter((s) => answers[s.id]).length;
  const complete = mirrorComplete(answers);
  const scores = mirrorScores(answers);
  const mix = mirrorMix(scores);
  const lead = mirrorLead(scores);
  const care = mirrorNeedsCare(answers, scores);
  const prompts: Guna[] = lead ? [lead] : GUNAS;

  const show = () => {
    setShown(true);
    requestAnimationFrame(() => resultRef.current?.focus());
  };
  const restart = () => {
    setAnswers({});
    setShown(false);
  };

  return (
    <div className="mirror-ix">
      <p><b>{l(MIRROR_TEXT.intro)}</b></p>
      <ol className="mirror-list">
        {MIRROR_STATEMENTS.map((s) => (
          <li key={s.id}>
            <fieldset>
              <legend>{l(s.text)}</legend>
              <div className="mirror-scale">
                {RATINGS.map((r) => (
                  <label key={r} className={answers[s.id] === r ? 'on' : undefined}>
                    <input
                      type="radio" name={`${uid}-${s.id}`} value={r} checked={answers[s.id] === r}
                      onChange={() => { setAnswers({ ...answers, [s.id]: r }); setShown(false); }}
                    />
                    <span>{l(MIRROR_TEXT.ratings[r])}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      <div className="btn-row mirror-actions">
        <button type="button" className="btn btn-primary" disabled={!complete} onClick={show}>
          <Icon name="mirror" /> {l(MIRROR_TEXT.show)}
        </button>
        <span className="muted">{complete ? fill(l(MIRROR_TEXT.progress), { n: count }) : `${withStop(fill(l(MIRROR_TEXT.progress), { n: count }))} ${l(MIRROR_TEXT.missing)}`}</span>
      </div>
      <p className="hint">{l(MIRROR_TEXT.notSaved)}</p>

      {shown && complete && (
        <section className="mirror-result" aria-labelledby={`${uid}-result`}>
          <h3 id={`${uid}-result`} ref={resultRef} tabIndex={-1}>{l(MIRROR_TEXT.heading)}</h3>
          <div className="mirror-body">
            <svg viewBox={`0 0 ${TRI_VIEW.w} ${TRI_VIEW.h}`} role="img" aria-label={fill(l(MIRROR_TEXT.figure), { s: mix.sattva, r: mix.rajas, t: mix.tamas })}>
              <GunaTriangleArt mix={mix} />
            </svg>
            <div>
              <p className={lead ? `mirror-lead g-${lead}` : 'mirror-lead'}><b>{l(lead ? MIRROR_TEXT.leads[lead] : MIRROR_TEXT.even)}</b></p>
              <p className="muted">{fill(l(MIRROR_TEXT.scores), { s: scores.sattva, r: scores.rajas, t: scores.tamas })}</p>
              <p>
                {mine
                  ? fill(l(MIRROR_TEXT.row), { dosha: t(`dosha.${mine}`), guna: l(GUNA_INFO[lead ?? 'sattva'].name), words: l(DOSHA_GUNA[mine][lead ?? 'sattva']) })
                  : l(MIRROR_TEXT.rowNone)}
              </p>
              <p className="label">{l(MIRROR_TEXT.journal)}</p>
              <ul className="mirror-prompts">
                {prompts.flatMap((g) => MIRROR_TEXT.prompts[g].slice(0, lead ? 2 : 1).map((p, i) => <li key={`${g}${i}`}>{l(p)}</li>))}
              </ul>
            </div>
          </div>
          {care && <Safety title={MIRROR_TEXT.safetyTitle} text={MIRROR_TEXT.safety} />}
          <button type="button" className="btn btn-secondary" onClick={restart}>
            <Icon name="undo" /> {l(MIRROR_TEXT.again)}
          </button>
        </section>
      )}
    </div>
  );
}
