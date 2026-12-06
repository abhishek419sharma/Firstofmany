/**
 * 2.4 Element Combiner: put two elements in the mixing bowl. The three dosha pairs reveal Vata, Pitta and Kapha;
 * three other pairs make tastes, a hint of Module 8.
 */
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { COMBINER_TEXT, ELEMENT_BY_ID, ELEMENTS, type ElementId } from '@/content/visuals/m02';
import type { Dosha } from '@/content/schema';
import { useL } from '@/app/hooks';
import { announce } from '@/app/notify';
import { DoshaMark, Yantra, YantraIcon } from '@/art/symbols';
import { Icon } from '@/ui/Icon';
import { combine } from './logic';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

export default function ElementCombiner() {
  const { t } = useTranslation();
  const l = useL();
  const [bowl, setBowl] = useState<ElementId[]>([]);
  const [found, setFound] = useState<ReadonlySet<Dosha>>(() => new Set());
  const result = bowl.length === 2 ? combine(bowl[0]!, bowl[1]!) : undefined;
  const allFound = found.size === DOSHAS.length;

  useEffect(() => {
    if (allFound) announce(l(COMBINER_TEXT.allFound));
  }, [allFound, l]);

  const add = (id: ElementId) => {
    const next = bowl.includes(id) ? bowl.filter((x) => x !== id) : bowl.length >= 2 ? [id] : [...bowl, id];
    setBowl(next);
    if (next.length === 2) {
      const c = combine(next[0]!, next[1]!);
      if (c?.dosha && !found.has(c.dosha)) setFound(new Set(found).add(c.dosha));
    }
  };
  const names = bowl.map((e) => l(ELEMENT_BY_ID[e].name)).join(' + ');

  return (
    <div className="combiner-ix">
      <ul className="element-row" aria-label={l(COMBINER_TEXT.elements)}>
        {ELEMENTS.map((e) => (
          <li key={e.id}>
            <button type="button" className="element-btn" aria-pressed={bowl.includes(e.id)} aria-controls="combiner-result" onClick={() => add(e.id)}>
              <YantraIcon id={e.id} className="yantra-lg" />
              <span>{l(e.name)}</span>
            </button>
          </li>
        ))}
      </ul>

      <svg className="bowl-svg" viewBox="0 0 240 124" role="img" aria-label={`${l(COMBINER_TEXT.bowl)}: ${names || '—'}`}>
        <path d="M24 56a96 62 0 0 0 192 0Z" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
        <ellipse cx="120" cy="56" rx="96" ry="13" fill="var(--paper-sunk)" stroke="var(--ink)" strokeWidth="1.6" />
        {[0, 1].map((k) => {
          const id = bowl[k];
          const cx = k === 0 ? 92 : 148;
          return id ? (
            <g key={k} className="bowl-token"><Yantra id={id} cx={cx} cy={50} r={18} /></g>
          ) : (
            <circle key={k} cx={cx} cy={50} r="16" fill="none" stroke="var(--line-strong)" strokeWidth="1.3" strokeDasharray="3 4" />
          );
        })}
        <path d="M114 50h12M120 44v12" stroke="var(--ink-muted)" strokeWidth="1.6" strokeLinecap="round" />
        {result?.dosha && <DoshaMark dosha={result.dosha} cx={120} cy={98} r={16} />}
      </svg>

      <div id="combiner-result" className="ix-panel" aria-live="polite">
        {bowl.length < 2 ? (
          <p className="muted">{l(bowl.length ? COMBINER_TEXT.pickOne : COMBINER_TEXT.pick)}</p>
        ) : (
          <>
            <h2 className="ix-panel-title">
              {names}
              {result?.dosha && <> {l(COMBINER_TEXT.makes)} <span className={`d-${result.dosha} dosha-word`}>{t(`dosha.${result.dosha}`)}</span></>}
            </h2>
            {result && <p>{l(result.text)}</p>}
            {result?.taste && <p>{l(COMBINER_TEXT.taste).replace('{{taste}}', l(result.taste))}</p>}
            {result?.dosha === 'pitta' && <p className="muted">{l(COMBINER_TEXT.pittaNote)}</p>}
            {!result?.dosha && !allFound && <p className="muted">{l(COMBINER_TEXT.tryAgain)}</p>}
          </>
        )}
      </div>

      <div className="found-row">
        <span className="label">{l(COMBINER_TEXT.found)}</span>
        <ul className="chip-list">
          {DOSHAS.map((d) => (
            <li key={d} className={`chip d-${d}${found.has(d) ? ' chip-found' : ' chip-pending'}`}>
              {found.has(d) ? <Icon name="check" className="icon-sm" label={l(COMBINER_TEXT.found)} /> : <span className="chip-blank" aria-hidden="true" />}
              {t(`dosha.${d}`)}
            </li>
          ))}
        </ul>
      </div>
      {allFound && <p className="ix-done"><Icon name="check" className="icon-md" /> {l(COMBINER_TEXT.allFound)}</p>}
      <div className="btn-row ix-tools">
        <button type="button" className="btn btn-quiet" onClick={() => setBowl([])} disabled={!bowl.length}>{l(COMBINER_TEXT.empty)}</button>
      </div>
    </div>
  );
}
