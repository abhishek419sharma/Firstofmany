/**
 * 7.4 Tongue map: a modern zone map of the tongue (back, middle and front, with the region and dosha each is
 * linked with), and four common looks of the tongue, each with what Ayurveda teachers say and the everyday causes,
 * plus the signs that mean see a dentist or doctor. An illustration, not a self-test.
 */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { COATINGS, TONGUE_TEXT, TONGUE_ZONES, type CoatingId, type ZoneId } from '@/content/visuals/m07';
import { TONGUE_PATH, TongueOutline, ZONE_BANDS, ZONE_ORDER } from '@/art/tongue';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';

type View = 'zones' | 'coatings';
const COATS: CoatingId[] = ['clear', 'white', 'yellow', 'dry'];
/** Real-world colours for the coatings picture, the same in light and dark themes. */
const PINK = '#E9A3A0';
const PALE = '#F0C2BC';
const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');

/** A coating over the back and middle of the tongue, thinning towards the tip. */
const COAT = 'M30 30C30 18 52 12 80 12S130 18 130 30L132 118C132 150 110 168 80 168S28 150 28 118Z';

function Coating({ id }: { id: CoatingId }) {
  if (id === 'clear') return <path d={COAT} fill="#FFFFFF" opacity=".22" />;
  if (id === 'white' || id === 'yellow') {
    const c = id === 'white' ? '#F7F4EE' : '#E7C35A';
    return (
      <g>
        <path d={COAT} fill={c} opacity=".88" />
        {[[52, 50, 14], [104, 64, 12], [70, 104, 16], [110, 124, 10], [46, 132, 9]].map(([x, y, r], k) => (
          <circle key={k} cx={x} cy={y} r={r} fill={c} opacity=".9" />
        ))}
        <path d="M30 150C46 172 62 180 80 180S114 172 130 150" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" opacity=".45" />
      </g>
    );
  }
  // Dry: cracks branching from the centre groove, and a rough surface.
  return (
    <g fill="none" stroke="#8E3B3B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M80 40l-14 12-6 16M80 70l16 10 8 18M80 100l-18 8-4 16M80 128l14 10 4 16M80 154l-10 12" />
      <path d="M66 52l-12-2M96 80l14-4M62 108l-12 6M94 138l12 2" />
      {[[44, 40], [116, 46], [38, 90], [122, 100], [50, 160], [112, 170], [60, 200], [100, 206]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="1.6" fill="#8E3B3B" stroke="none" />
      ))}
    </g>
  );
}

export default function TongueMap() {
  const { t } = useTranslation();
  const l = useL();
  const clip = useId().replace(/:/g, '');
  const [view, setView] = useState<View>('zones');
  const [zone, setZone] = useState<ZoneId>('middle');
  const [coat, setCoat] = useState<CoatingId>('clear');
  const z = TONGUE_ZONES[zone];
  const c = COATINGS[coat];
  const alt = view === 'zones' ? fill(l(TONGUE_TEXT.zoneAlt), { zone: l(z.name), region: l(z.region) }) : fill(l(TONGUE_TEXT.tongueAlt), { coating: l(c.name) });

  return (
    <div className="tongue-ix">
      <Segmented
        label={l(TONGUE_TEXT.view)}
        value={view}
        options={[{ value: 'zones', label: l(TONGUE_TEXT.zones) }, { value: 'coatings', label: l(TONGUE_TEXT.coatings) }]}
        onChange={setView}
      />
      <div className="tongue-body">
        <svg className="tongue-svg" viewBox="0 0 200 252" role="img" aria-label={alt}>
          <defs>
            <clipPath id={`${clip}-t`}><path d={TONGUE_PATH} /></clipPath>
          </defs>
          <g transform="translate(20 6)">
            {view === 'zones' ? (
              <>
                <TongueOutline />
                <g clipPath={`url(#${clip}-t)`}>
                  {ZONE_ORDER.map((id) => {
                    const b = ZONE_BANDS[id];
                    const on = id === zone;
                    return (
                      <rect
                        key={id}
                        className="tongue-zone"
                        x="0"
                        y={b.y}
                        width="160"
                        height={b.h}
                        fill={`var(--${b.dosha}-tint)`}
                        opacity={on ? 1 : 0.4}
                        onClick={() => setZone(id)}
                      />
                    );
                  })}
                  <path d={`M0 ${ZONE_BANDS.middle.y}H160M0 ${ZONE_BANDS.front.y}H160`} stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="4 3" pointerEvents="none" />
                  <rect x="1.5" y={ZONE_BANDS[zone].y + 1.5} width="157" height={ZONE_BANDS[zone].h - 3} fill="none" stroke={`var(--${ZONE_BANDS[zone].dosha})`} strokeWidth="3" pointerEvents="none" />
                </g>
                <TongueOutline fill="none" />
                {ZONE_ORDER.map((id) => {
                  const b = ZONE_BANDS[id];
                  return (
                    <text key={id} x="80" y={b.y + b.h / 2 + 5} textAnchor="middle" className={`tongue-zone-name${id === zone ? ' on' : ''}`} pointerEvents="none">
                      {l(TONGUE_ZONES[id].name)}
                    </text>
                  );
                })}
              </>
            ) : (
              <>
                <TongueOutline fill={coat === 'dry' ? PALE : PINK} />
                <g clipPath={`url(#${clip}-t)`}><Coating id={coat} /></g>
                <TongueOutline fill="none" />
              </>
            )}
          </g>
        </svg>

        <div className="tongue-side">
          {view === 'zones' ? (
            <>
              <p className="hint">{l(TONGUE_TEXT.zoneHint)}</p>
              <Segmented label={l(TONGUE_TEXT.zones)} value={zone} options={ZONE_ORDER.map((id) => ({ value: id, label: l(TONGUE_ZONES[id].name) }))} onChange={setZone} />
              <section className={`fire-panel tongue-panel d-${z.dosha}`}>
                <p className="label tongue-tag">{l(TONGUE_TEXT.modernMap)}</p>
                <h3 className="fire-title">{l(z.name)}</h3>
                <dl className="fire-facts">
                  <dt>{l(TONGUE_TEXT.region)}</dt>
                  <dd>{l(z.region)}</dd>
                  <dt>{l(TONGUE_TEXT.dosha)}</dt>
                  <dd><span className="dosha-word">{t(`dosha.${z.dosha}`)}</span></dd>
                </dl>
              </section>
              <p className="hint">{l(TONGUE_TEXT.mapNote)}</p>
            </>
          ) : (
            <>
              <fieldset className="tongue-coats">
                <legend className="label">{l(TONGUE_TEXT.coating)}</legend>
                {COATS.map((id) => (
                  <label key={id} className="check">
                    <input type="radio" name={`${clip}-coat`} checked={coat === id} onChange={() => setCoat(id)} />
                    <span>{l(COATINGS[id].name)}</span>
                  </label>
                ))}
              </fieldset>
              <section className="fire-panel tongue-panel">
                <h3 className="fire-title">{l(c.name)}</h3>
                <dl className="fire-facts">
                  <dt>{l(TONGUE_TEXT.teachers)}</dt>
                  <dd>{l(c.teachers)}</dd>
                  <dt>{l(TONGUE_TEXT.everyday)}</dt>
                  <dd>{l(c.everyday)}</dd>
                </dl>
              </section>
            </>
          )}
        </div>
      </div>
      <aside className="safety tongue-doctor">
        <Icon name="alert" />
        <div>
          <h4>{l(TONGUE_TEXT.doctorTitle)}</h4>
          <p>{l(TONGUE_TEXT.doctor)}</p>
        </div>
      </aside>
    </div>
  );
}
