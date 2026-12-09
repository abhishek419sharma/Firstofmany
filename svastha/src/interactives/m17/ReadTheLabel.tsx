/**
 * 17.1 Read the Label: a made-up herbal product's label in nine parts. The learner taps each part they think is a red
 * flag; each tap says whether it is, and why. Six are red flags: a disease claim, "no side effects", a proprietary blend
 * hiding metal preparations, no dose, a vague "lab tested", and no maker, batch or expiry. Then the checklist of what a
 * trustworthy label shows.
 */
import { useId, useState } from 'react';
import { LABEL_CHECKLIST, LABEL_PARTS, LABEL_PRODUCT, LABEL_TEXT } from '@/content/visuals/m17';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { fill } from './shared';
import { withStop } from '@/i18n/hindi';

const FLAGS = LABEL_PARTS.filter((p) => p.flag).length;

export default function ReadTheLabel() {
  const l = useL();
  const titleId = useId();
  const [tapped, setTapped] = useState<string[]>([]);
  const found = LABEL_PARTS.filter((p) => p.flag && tapped.includes(p.id)).length;
  const tap = (id: string) => setTapped((t) => (t.includes(id) ? t : [...t, id]));

  return (
    <div className="label-ix">
      <div className="product-label">
        <p className="product-made-up">{l(LABEL_TEXT.madeUp)}</p>
        <p className="product-name">{l(LABEL_PRODUCT.name)}</p>
        <p className="product-sub">{l(LABEL_PRODUCT.sub)}</p>
        <ul className="product-parts">
          {LABEL_PARTS.map((p) => {
            const on = tapped.includes(p.id);
            return (
              <li key={p.id} className={on ? (p.flag ? 'is-flag' : 'is-fine') : undefined}>
                <button type="button" className={`product-part part-${p.id}`} aria-pressed={on} onClick={() => tap(p.id)}>
                  {l(p.text)}
                </button>
                {on && (
                  <p className="product-why">
                    <strong>
                      <Icon name={p.flag ? 'alert' : 'check'} /> {withStop(l(p.flag ? LABEL_TEXT.flag : LABEL_TEXT.fine))}
                    </strong>{' '}
                    {l(p.why)}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <p className="label-tally" role="status" aria-live="polite">
        {found === FLAGS ? l(LABEL_TEXT.allFound) : fill(l(LABEL_TEXT.found), { n: found, total: FLAGS })}
      </p>
      <div className="label-actions">
        {found < FLAGS && (
          <button type="button" className="btn btn-secondary" onClick={() => setTapped((t) => [...new Set([...t, ...LABEL_PARTS.filter((p) => p.flag).map((p) => p.id)])])}>
            {l(LABEL_TEXT.reveal)}
          </button>
        )}
        {tapped.length > 0 && (
          <button type="button" className="btn btn-secondary" onClick={() => setTapped([])}>
            <Icon name="undo" /> {l(LABEL_TEXT.reset)}
          </button>
        )}
      </div>
      <section className="ix-panel label-checklist" aria-labelledby={titleId}>
        <h3 className="ix-panel-title" id={titleId}>{l(LABEL_TEXT.checklist)}</h3>
        <ul>
          {LABEL_CHECKLIST.map((c, k) => <li key={k}>{l(c)}</li>)}
        </ul>
      </section>
    </div>
  );
}
