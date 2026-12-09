/**
 * 17.2 Clickable Spice Rack: a round spice tin of seven bowls, turmeric in the middle, and a shelf of six jars. Tap a
 * bowl, a jar or a name to open the spice's card: its names, energetics, effect on each dosha, everyday use and
 * cautions. Spices the learner keeps go into their kitchen pharmacy, saved on the device and printed on the cheat sheet.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { HERB_BY_ID, type HerbId } from '@/content/herbs';
import { CARD_TEXT, DABBA, HERB_COLOURS, RACK_TEXT, SHELF } from '@/content/visuals/m17';
import { useFocus, useL } from '@/app/hooks';
import { HerbDrawing } from '@/art/herbs';
import { Icon } from '@/ui/Icon';
import { EffectList, fill, HerbFacts, HerbNames, usePharmacy } from './shared';

const RAD = Math.PI / 180;
/** Bowls in the tin: the middle one, then six around it, clockwise from the top. */
const BOWLS = DABBA.map((id, k) => (k === 0 ? { id, x: 170, y: 116 } : { id, x: 170 + 68 * Math.cos((-90 + (k - 1) * 60) * RAD), y: 116 + 68 * Math.sin((-90 + (k - 1) * 60) * RAD) }));

export default function SpiceRack() {
  const l = useL();
  const uid = useId().replace(/:/g, '');
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const pharmacy = usePharmacy();
  const [open, setOpen] = useState<HerbId | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const herb = open ? HERB_BY_ID[open] : null;

  useEffect(() => {
    if (open) heading.current?.focus();
  }, [open]);

  const pick = (id: HerbId) => setOpen((o) => (o === id ? null : id));
  const name = (id: HerbId) => l(HERB_BY_ID[id].names.en);
  const chips = (ids: readonly HerbId[], label: string) => (
    <div className="rack-group">
      <p className="label">{label}</p>
      <ul className="chip-list">
        {ids.map((id) => (
          <li key={id}>
            <button type="button" id={`${uid}-${id}`} className="chip chip-btn" aria-pressed={open === id} aria-controls={`${uid}-panel`} onClick={() => pick(id)}>
              <span className="rack-dot" style={{ background: HERB_COLOURS[id] }} aria-hidden="true" />
              {name(id)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="rack-ix">
      <div className="rack-stage">
        <svg viewBox="0 0 340 330" role="img" aria-label={l(RACK_TEXT.figure)}>
          <circle cx="170" cy="116" r="112" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="170" cy="116" r="104" fill="var(--paper-sunk)" stroke="var(--ink)" strokeWidth="1" />
          {BOWLS.map(({ id, x, y }) => (
            <g key={id} className={`rack-bowl${open === id ? ' on' : ''}`} onClick={() => pick(id)}>
              <title>{name(id)}</title>
              <circle cx={x} cy={y} r="31" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
              <circle cx={x} cy={y} r="25" fill={HERB_COLOURS[id]} />
              <path d={`M${x - 12} ${y - 6}h.01M${x + 5} ${y - 11}h.01M${x + 10} ${y + 4}h.01M${x - 6} ${y + 9}h.01M${x - 1} ${y - 1}h.01`} stroke="var(--surface)" strokeOpacity=".55" strokeWidth="2.2" strokeLinecap="round" />
              {open === id && <circle cx={x} cy={y} r="35" fill="none" stroke="var(--indigo)" strokeWidth="3" />}
            </g>
          ))}
          <path d="M8 316H332" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
          {SHELF.map((id, k) => {
            const x = 16 + k * 53;
            return (
              <g key={id} className={`rack-bowl${open === id ? ' on' : ''}`} onClick={() => pick(id)}>
                <title>{name(id)}</title>
                <rect x={x + 4} y="252" width="38" height="10" rx="2" fill="var(--sandal-strong)" stroke="var(--ink)" strokeWidth="1.2" />
                <rect x={x} y="262" width="46" height="52" rx="7" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
                <rect x={x + 4} y="280" width="38" height="30" rx="4" fill={HERB_COLOURS[id]} />
                {open === id && <rect x={x - 4} y="248" width="54" height="70" rx="9" fill="none" stroke="var(--indigo)" strokeWidth="3" />}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="hint">{l(RACK_TEXT.pick)}</p>
      {chips(DABBA, l(RACK_TEXT.tin))}
      {chips(SHELF, l(RACK_TEXT.shelf))}
      <div id={`${uid}-panel`}>
        {herb && (
          <section className="ix-panel herb-detail" aria-labelledby={`${uid}-title`}>
            <div className="herb-detail-head">
              <HerbDrawing id={herb.id} className="herb-detail-art" />
              <div>
                <h3 className="ix-panel-title" id={`${uid}-title`} ref={heading} tabIndex={-1}>{l(herb.names.en)}</h3>
                <HerbNames herb={herb} />
              </div>
            </div>
            <HerbFacts herb={herb} />
            <h4 className="label">{l(CARD_TEXT.effects)}</h4>
            <EffectList effects={herb.effects} mine={mine} />
            {herb.kitchen && (
              <>
                <h4 className="label">{l(CARD_TEXT.kitchen)}</h4>
                <p>{l(herb.kitchen)}</p>
              </>
            )}
            <h4 className="label">{l(CARD_TEXT.uses)}</h4>
            <p>{l(herb.uses)}</p>
            <h4 className="label">{l(CARD_TEXT.cautions)}</h4>
            <ul className="herb-cautions">
              {herb.cautions.map((c, k) => <li key={k}>{l(c)}</li>)}
            </ul>
            <p><strong>{l(CARD_TEXT.pregnancy)}:</strong> {l(CARD_TEXT.pregnancyText[herb.pregnancy])}</p>
            <p className="herb-kept" role="status">{pharmacy.has(herb.id) && <><Icon name="check" /> {l(RACK_TEXT.added)}</>}</p>
            <div className="herb-detail-actions">
              <button type="button" className={`btn ${pharmacy.has(herb.id) ? 'btn-secondary' : 'btn-primary'}`} onClick={() => pharmacy.toggle(herb.id)}>
                <Icon name={pharmacy.has(herb.id) ? 'cross' : 'plus'} /> {l(pharmacy.has(herb.id) ? RACK_TEXT.remove : RACK_TEXT.add)}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  const id = herb.id;
                  setOpen(null);
                  document.getElementById(`${uid}-${id}`)?.focus();
                }}
              >
                {l(RACK_TEXT.close)}
              </button>
            </div>
          </section>
        )}
      </div>
      <section className="rack-mine" aria-labelledby={`${uid}-mine`}>
        <h3 className="label" id={`${uid}-mine`}>{fill(l(RACK_TEXT.mine), { n: pharmacy.mine.length })}</h3>
        {pharmacy.mine.length ? (
          <ul className="chip-list">
            {pharmacy.mine.map((id) => (
              <li key={id} className="chip">
                <span className="rack-dot" style={{ background: HERB_COLOURS[id] ?? 'var(--neem)' }} aria-hidden="true" />
                {name(id)}
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">{l(RACK_TEXT.empty)}</p>
        )}
        <p className="hint">{l(RACK_TEXT.saved)}</p>
      </section>
      <p className="hint">{l(RACK_TEXT.tadka)}</p>
    </div>
  );
}
