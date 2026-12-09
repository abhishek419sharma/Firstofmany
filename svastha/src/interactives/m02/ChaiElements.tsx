/** 2.1 Elements in a cup of chai: tap each step of making chai to find the element at work, then match each element to its sense. */
import { useEffect, useMemo, useState } from 'react';
import { CHAI_STEPS, CHAI_TEXT, ELEMENT_BY_ID, ELEMENTS, type ChaiStep, type ElementId } from '@/content/visuals/m02';
import { useL } from '@/app/hooks';
import { announce } from '@/app/notify';
import { YantraIcon } from '@/art/symbols';
import { Icon } from '@/ui/Icon';
import { Sanskrit } from '@/ui/Rich';

export default function ChaiElements() {
  const l = useL();
  const [open, setOpen] = useState<ChaiStep['id'] | null>(null);
  const [explored, setExplored] = useState<ReadonlySet<string>>(() => new Set());
  const [senses, setSenses] = useState<Partial<Record<ElementId, ElementId>>>({});
  const step = CHAI_STEPS.find((s) => s.id === open);
  const element = step ? ELEMENT_BY_ID[step.element] : undefined;
  // The senses are offered in alphabetical order, so the list gives nothing away.
  const options = useMemo(() => [...ELEMENTS].sort((a, b) => l(a.sense).localeCompare(l(b.sense))), [l]);
  const allRight = ELEMENTS.every((e) => senses[e.id] === e.id);

  useEffect(() => {
    if (allRight) announce(l(CHAI_TEXT.allRight));
  }, [allRight, l]);

  const choose = (id: ChaiStep['id']) => {
    setOpen(id);
    if (!explored.has(id)) setExplored(new Set(explored).add(id));
  };

  return (
    <div className="chai-ix">
      <ol className="step-list" aria-label={l(CHAI_TEXT.steps)}>
        {CHAI_STEPS.map((s, i) => (
          <li key={s.id}>
            <button type="button" className="step-btn" aria-pressed={open === s.id} aria-controls="chai-detail" onClick={() => choose(s.id)}>
              <span className="step-num" aria-hidden="true">{i + 1}</span>
              <span className="step-text">{l(s.step)}</span>
              {explored.has(s.id) && (
                <span className="step-found">
                  <YantraIcon id={s.element} /> {l(ELEMENT_BY_ID[s.element].name)}
                </span>
              )}
            </button>
          </li>
        ))}
      </ol>
      <p className="muted ix-count" aria-hidden="true">
        {l(CHAI_TEXT.explored).replace('{{n}}', String(explored.size)).replace('{{total}}', String(CHAI_STEPS.length))}
      </p>
      <div id="chai-detail" className="ix-panel" aria-live="polite">
        {step && element ? (
          <>
            <h2 className="ix-panel-title ix-title-row">
              <YantraIcon id={element.id} className="yantra-lg" />
              <span>{l(element.name)} <Sanskrit x={element.sa} beside={l(element.name)} className="ix-sa" /></span>
            </h2>
            <p>{l(step.text)}</p>
          </>
        ) : (
          <p className="muted">{l(CHAI_TEXT.start)}</p>
        )}
      </div>

      <fieldset className="match-set">
        <legend>{l(CHAI_TEXT.matchTitle)}</legend>
        {ELEMENTS.map((e) => {
          const pick = senses[e.id];
          return (
            <div className="match-row" key={e.id}>
              <label htmlFor={`sense-${e.id}`}>
                <YantraIcon id={e.id} /> {l(e.name)}
              </label>
              <select className="select"
                id={`sense-${e.id}`}
                value={pick ?? ''}
                onChange={(ev) => setSenses({ ...senses, [e.id]: (ev.target.value || undefined) as ElementId | undefined })}
              >
                <option value="">{l(CHAI_TEXT.choose)}</option>
                {options.map((o) => <option key={o.id} value={o.id}>{l(o.sense)}</option>)}
              </select>
              <span className="match-mark">
                {pick && (pick === e.id
                  ? <Icon name="check" className="icon-md match-ok" label={l(CHAI_TEXT.right)} />
                  : <Icon name="cross" className="icon-md match-no" label={l(CHAI_TEXT.notYet)} />)}
              </span>
            </div>
          );
        })}
      </fieldset>
      {allRight && <p className="ix-done"><Icon name="check" className="icon-md" /> {l(CHAI_TEXT.allRight)}</p>}
    </div>
  );
}
