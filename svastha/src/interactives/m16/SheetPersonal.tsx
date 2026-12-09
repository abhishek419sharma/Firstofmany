/**
 * The personal block of the Module 16 cheat sheet: the learner's sequence with its timings, their Sun Salutation pace,
 * the breathing practices and meditation styles suggested for their dosha. Without a dosha, the practices that suit
 * everyone.
 */
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BREATH_BY_DOSHA, BREATHS, FLOW_NAMES, MEDITATION_STYLES, POSE_NAMES, SEQUENCES, SHEET_TEXT, SIDE_TEXT, STYLE_ORDER, SURYA_PACE_ORDER,
  SURYA_PACES, type SequenceStep,
} from '@/content/visuals/m16';
import { mmss, sideKind } from '@/diagrams/m16';
import { useFocus, useL } from '@/app/hooks';
import { doshaClass } from '@/ui/kit';
import { fill } from '../m08/shared';

export default function SheetPersonal() {
  const { t } = useTranslation();
  const l = useL();
  const headingId = useId();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;

  if (!mine) {
    return (
      <section className="sheet-personal" aria-labelledby={headingId}>
        <div>
          <h2 id={headingId}>{l(SHEET_TEXT.heading)}</h2>
          <p>{l(SHEET_TEXT.none)}</p>
          <p>{l(SHEET_TEXT.everyone)}</p>
        </div>
      </section>
    );
  }

  const seq = SEQUENCES[mine];
  const pace = SURYA_PACE_ORDER.find((p) => SURYA_PACES[p].dosha === mine) ?? 'moderate';
  const name = (s: SequenceStep) => {
    const n = s.pose === 'cat-cow' || s.pose === 'arm-raise' || s.pose === 'sun' ? FLOW_NAMES[s.pose].name : POSE_NAMES[s.pose].name;
    return s.side ? `${l(n)}, ${l(SIDE_TEXT[sideKind(s.pose)][s.side])}` : l(n);
  };
  const styles = STYLE_ORDER.filter((id) => MEDITATION_STYLES[id].fit[mine] === 'good');

  return (
    <section className="sheet-personal sheet-practice" aria-labelledby={headingId}>
      <div className={doshaClass(mine)}>
        <h2 id={headingId}>{l(SHEET_TEXT.heading)}: {t(`dosha.${mine}`)}</h2>
        <p className="label">{fill(l(SHEET_TEXT.sequence), { title: l(seq.title) })}</p>
        <p className="muted">{l(seq.aim)}</p>
        <ol>
          {seq.steps.map((s, i) => (
            <li key={i}>{name(s)} <span className="muted">{mmss(s.seconds)}</span></li>
          ))}
        </ol>
      </div>
      <div>
        <p>{fill(l(SHEET_TEXT.sun), { pace: `${l(SURYA_PACES[pace].label)}, ${SURYA_PACES[pace].seconds} s` })}</p>
        <p className="label">{l(SHEET_TEXT.breath)}</p>
        <ul>{BREATH_BY_DOSHA[mine].map((id) => <li key={id}>{l(BREATHS[id].name)}</li>)}</ul>
        <p className="label">{l(SHEET_TEXT.meditation)}</p>
        <ul>{styles.map((id) => <li key={id}>{l(MEDITATION_STYLES[id].name)}</li>)}</ul>
      </div>
    </section>
  );
}
