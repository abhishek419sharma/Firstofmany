/**
 * 10.5 Fasting by dosha: a guide that opens only after a safety check. Anyone in a group that should not fast is told
 * so, with what they can do instead; anyone with a long-term illness or daily medicines is sent to their doctor
 * first. Otherwise the guide shows the gentlest ways to lighten for each dosha, when to stop and how to break a fast.
 * Nothing in it goes beyond a light day or an early dinner (the fasting-safety note).
 */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { FASTING_BY_DOSHA, FASTING_CHECKS, FASTING_TEXT } from '@/content/visuals/m10';
import { useFocus, useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { doshaClass, Safety, Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

export default function FastingGuide() {
  const { t } = useTranslation();
  const l = useL();
  const legendId = useId();
  const focus = useFocus();
  const [ticked, setTicked] = useState<string[]>([]);
  const [none, setNone] = useState(false);
  const [open, setOpen] = useState(false);
  const [dosha, setDosha] = useState<Dosha>(focus.focus ?? 'kapha');

  const toggle = (id: string, on: boolean) => {
    setNone(false);
    setTicked((x) => (on ? [...x, id] : x.filter((y) => y !== id)));
  };
  const stop = ticked.some((id) => !FASTING_CHECKS.find((c) => c.id === id)?.ask);
  const ask = !stop && ticked.length > 0;

  if (!open) {
    return (
      <div className="fasting-ix">
        <fieldset className="fasting-checks" aria-describedby={legendId}>
          <legend className="label">{l(FASTING_TEXT.checks)}</legend>
          <p id={legendId}>{l(FASTING_TEXT.check)}</p>
          {FASTING_CHECKS.map((c) => (
            <label key={c.id} className="check">
              <input type="checkbox" checked={ticked.includes(c.id)} onChange={(e) => toggle(c.id, e.target.checked)} />
              <span>{l(c.text)}</span>
            </label>
          ))}
          <label className="check check-none">
            <input type="checkbox" checked={none} onChange={(e) => { setNone(e.target.checked); if (e.target.checked) setTicked([]); }} />
            <span>{l(FASTING_TEXT.noneApply)}</span>
          </label>
        </fieldset>
        <button type="button" className="btn btn-primary" disabled={!none && ticked.length === 0} onClick={() => setOpen(true)}>
          <Icon name="right" /> {l(FASTING_TEXT.continue)}
        </button>
      </div>
    );
  }

  const again = (
    <button type="button" className="btn btn-secondary" onClick={() => setOpen(false)}>
      <Icon name="undo" /> {l(FASTING_TEXT.again)}
    </button>
  );

  if (stop || ask) {
    return (
      <div className="fasting-ix">
        <Safety title={stop ? FASTING_TEXT.stopTitle : FASTING_TEXT.askTitle} text={stop ? FASTING_TEXT.stopText : FASTING_TEXT.askText} />
        {again}
      </div>
    );
  }

  const g = FASTING_BY_DOSHA[dosha];
  return (
    <div className="fasting-ix">
      <Segmented<Dosha> label={l(FASTING_TEXT.forDosha)} value={dosha} onChange={setDosha} options={DOSHAS.map((d) => ({ value: d, label: t(`dosha.${d}`) }))} />
      <section className={`ix-panel fasting-guide ${doshaClass(dosha)}`} aria-label={fill(l(FASTING_TEXT.fit), { dosha: t(`dosha.${dosha}`) })}>
        <h3 className="d-text"><Icon name={dosha} /> {l(g.fit)}</h3>
        <p className="label">{l(FASTING_TEXT.how)}</p>
        <ul>
          {g.how.map((h, i) => <li key={i}>{l(h)}</li>)}
        </ul>
        <p><b>{l(FASTING_TEXT.stop)}</b> {l(FASTING_TEXT.stopSigns)}</p>
        <p><b>{l(FASTING_TEXT.breakWith)}</b> {l(g.breakWith)}</p>
      </section>
      <p className="hint">{l(FASTING_TEXT.note)}</p>
      {again}
    </div>
  );
}
