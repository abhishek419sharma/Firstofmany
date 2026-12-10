/**
 * 15.4 Correspondences Matrix: the seven chakras against the element and sense the tradition gives them and two
 * modern maps, to the doshas and to the vayus. Switch the dosha map between the chakras' elements and the body zones
 * of the Ashtanga Hridayam (vata below the navel, pitta from navel to heart, kapha above the heart) and watch the
 * dosha column change: the two agree only at the navel. Choose a row to light that chakra and its vayus on the
 * figure; turn the chakras, vayus and doshas on the figure on or off.
 */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { VAYU_ORDER, VAYUS, type VayuId } from '@/content/visuals/m14';
import { CHAKRA_ELEMENTS, CHAKRA_ORDER, CHAKRAS, CORRESPONDENCES, MATRIX_TEXT, type ChakraId, type DoshaMap } from '@/content/visuals/m15';
import { VAYU_COLOUR } from '@/diagrams/m14';
import { CHAKRA_FIGURE, CHAKRA_X, CHAKRA_Y, ChakraBody, ChakraChannel, ChakraWheel } from '@/diagrams/m15';
import { useL, useSanskrit } from '@/app/hooks';
import { Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

type Layer = 'chakras' | 'vayus' | 'doshas';
const LAYERS: Layer[] = ['chakras', 'vayus', 'doshas'];
const DOSHAS: Dosha[] = ['kapha', 'pitta', 'vata'];
/** The wheels' radius on the figure, and the chosen one's. */
const WHEEL = 9;
const WHEEL_ON = 12;

/** The vayus' seats on the figure (Lesson 14.1): prana in the head down to apana low in the pelvis. */
const VAYU_SEAT: Record<VayuId, number> = { prana: 70, udana: 118, vyana: 160, samana: 205, apana: 242 };
/** The body zones of the Ashtanga Hridayam on the figure: above the heart, heart to navel, below the navel. */
const ZONES: Record<Dosha, [number, number]> = {
  kapha: [0, CHAKRA_Y.anahata],
  pitta: [CHAKRA_Y.anahata, CHAKRA_Y.manipura],
  vata: [CHAKRA_Y.manipura, CHAKRA_FIGURE.h],
};

export default function CorrespondencesMatrix() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const { t } = useTranslation();
  const layersId = useId();
  const mapId = useId();
  const [active, setActive] = useState<ChakraId>('muladhara');
  const [map, setMap] = useState<DoshaMap>('element');
  const [shown, setShown] = useState<Record<Layer, boolean>>({ chakras: true, vayus: true, doshas: true });
  const doshaOf = (id: ChakraId) => (map === 'element' ? CORRESPONDENCES[id].byElement : CORRESPONDENCES[id].byZone);
  const activeVayus = CORRESPONDENCES[active].vayus;
  const none = l(MATRIX_TEXT.none);

  return (
    <div className="matrix-ix">
      <div className="matrix-controls">
        <p className="label" id={mapId}>{l(MATRIX_TEXT.map)}</p>
        <Segmented
          label={l(MATRIX_TEXT.map)}
          value={map}
          options={[{ value: 'element', label: l(MATRIX_TEXT.byElement) }, { value: 'zone', label: l(MATRIX_TEXT.byZone) }]}
          onChange={setMap}
        />
        <p className="hint" aria-live="polite">{l(map === 'element' ? MATRIX_TEXT.elementNote : MATRIX_TEXT.zoneNote)}</p>
        <p className="label" id={layersId}>{l(MATRIX_TEXT.layers)}</p>
        <ul className="place-list" aria-labelledby={layersId}>
          {LAYERS.map((k) => (
            <li key={k}>
              <button type="button" className="chip chip-btn" aria-pressed={shown[k]} onClick={() => setShown((s) => ({ ...s, [k]: !s[k] }))}>
                {l(MATRIX_TEXT[k])}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="matrix-stage">
        <svg
          viewBox={`0 0 ${CHAKRA_FIGURE.w} ${CHAKRA_FIGURE.h}`}
          className="chakra-svg"
          role="img"
          aria-label={fill(l(MATRIX_TEXT.figure), { name: l(CHAKRAS[active].name) })}
        >
          {shown.doshas && map === 'zone' && DOSHAS.map((d) => {
            const [y0, y1] = ZONES[d];
            return (
              <g key={d}>
                <rect x="0" y={y0} width={CHAKRA_FIGURE.w} height={y1 - y0} fill={`var(--${d}-tint)`} />
                <text x="8" y={(y0 + y1) / 2 + 4} style={{ fontFamily: 'var(--f-body)', fontWeight: 700, fontSize: 12, fill: `var(--${d}-text)` }}>{t(`dosha.${d}`)}</text>
              </g>
            );
          })}
          {shown.doshas && map === 'zone' && [CHAKRA_Y.anahata, CHAKRA_Y.manipura].map((y) => (
            <path key={y} d={`M0 ${y}H${CHAKRA_FIGURE.w}`} stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="4 4" />
          ))}
          <ChakraBody />
          <ChakraChannel />
          {shown.chakras && <circle cx={CHAKRA_X} cy={CHAKRA_Y[active]} r={WHEEL_ON + 9} fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" strokeWidth="1.5" />}
          {shown.doshas && map === 'element' && CHAKRA_ORDER.map((id) => {
            const d = CORRESPONDENCES[id].byElement;
            return d ? <circle key={id} cx={CHAKRA_X} cy={CHAKRA_Y[id]} r={(id === active ? WHEEL_ON : WHEEL) + 4} fill="none" stroke={`var(--${d})`} strokeWidth="3" /> : null;
          })}
          {shown.chakras && CHAKRA_ORDER.map((id) => (
            <g key={id} onClick={() => setActive(id)} style={{ cursor: 'pointer' }}>
              <ChakraWheel id={id} cx={CHAKRA_X} cy={CHAKRA_Y[id]} r={id === active ? WHEEL_ON : WHEEL} />
              <circle cx={CHAKRA_X} cy={CHAKRA_Y[id]} r="13" fill="transparent" />
            </g>
          ))}
          {shown.vayus && VAYU_ORDER.map((v) => {
            const y = VAYU_SEAT[v];
            const on = activeVayus.includes(v);
            const c = VAYU_COLOUR[v];
            return (
              <g key={v} opacity={on || activeVayus.length === 0 ? 1 : 0.55}>
                <path d={`M210 ${y}H266`} stroke="var(--ink-subtle)" strokeWidth="1" strokeDasharray="2 3" />
                <circle cx="206" cy={y} r={on ? 6 : 4.5} fill={c.c} stroke="var(--surface)" strokeWidth="1.5" />
                <text x="270" y={y + 4} lang={lang} style={{ fontFamily: 'var(--f-display)', fontStyle: 'italic', fontWeight: on ? 700 : 500, fontSize: 13, fill: c.text }}>
                  {sa(VAYUS[v])}
                </text>
              </g>
            );
          })}
        </svg>
        {shown.doshas && (
          <ul className="matrix-legend">
            {DOSHAS.map((d) => (
              <li key={d}>
                <span className={`matrix-swatch${map === 'element' ? ' ring' : ''}`} style={{ ['--sw' as string]: `var(--${d})`, ['--sw-tint' as string]: `var(--${d}-tint)` }} aria-hidden="true" />
                {map === 'zone' ? l(MATRIX_TEXT.zones[d]) : t(`dosha.${d}`)}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="table-wrap">
        <table className="table matrix-table">
          <caption className="hint">{l(MATRIX_TEXT.caption)}</caption>
          <colgroup><col /><col /></colgroup>
          <colgroup span={2} className="matrix-modern" />
          <thead>
            <tr className="matrix-band">
              <td colSpan={2} />
              <th scope="colgroup" colSpan={2}><span className="matrix-tag">{l(MATRIX_TEXT.modernMark)}</span></th>
            </tr>
            <tr>
              <th scope="col">{l(MATRIX_TEXT.chakra)}</th>
              <th scope="col">{l(MATRIX_TEXT.element)} · {l(MATRIX_TEXT.sense)}</th>
              <th scope="col">{l(MATRIX_TEXT.dosha)}</th>
              <th scope="col">{l(MATRIX_TEXT.vayu)}</th>
            </tr>
          </thead>
          <tbody>
            {CHAKRA_ORDER.map((id, i) => {
              const m = CORRESPONDENCES[id];
              const d = doshaOf(id);
              return (
                <tr key={id} className={id === active ? 'on' : undefined}>
                  <th scope="row">
                    <button type="button" className="chip chip-btn" aria-pressed={id === active} onClick={() => setActive(id)}>
                      {i + 1} {l(CHAKRAS[id].name)}
                    </button>
                  </th>
                  <td>
                    {l(CHAKRA_ELEMENTS[CHAKRAS[id].element])}
                    <span className="matrix-sense">{m.sense ? l(m.sense) : none}</span>
                  </td>
                  <td>{d ? <b style={{ color: `var(--${d}-text)` }}>{t(`dosha.${d}`)}</b> : <span className="muted">{none}</span>}</td>
                  <td>
                    {m.vayus.length ? (
                      m.vayus.map((v, k) => (
                        <span key={v}>
                          <span className={saClass} lang={lang}>{sa(VAYUS[v])}</span>
                          {k < m.vayus.length - 1 ? ', ' : ''}
                        </span>
                      ))
                    ) : (
                      <span className="muted">{none}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="hint">{l(MATRIX_TEXT.agree)}</p>
      <p className="hint">{l(MATRIX_TEXT.vayuNote)}</p>
    </div>
  );
}
