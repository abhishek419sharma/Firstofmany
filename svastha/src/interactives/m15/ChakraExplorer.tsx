/**
 * 15.1–15.3 Chakra Explorer: the seven chakras on a seated figure, chosen on the figure or from the buttons. The
 * Traditional view gives what the Shat-chakra-nirupana says of each (Avalon's translation): its meaning, place,
 * element, petals and their colour, the shape at its centre, its seed sound (with a Listen button where the browser
 * can speak) and what else the text places there. The Modern view gives the twentieth-century Western name, rainbow
 * colour and theme, labelled as such. Below, the chosen chakra is drawn large, petal by petal (at once when motion is
 * reduced). The `range` prop narrows the choice to the lower three (15.2) or the upper four (15.3).
 */
import { useId, useState } from 'react';
import { CHAKRA_ELEMENTS, CHAKRA_ORDER, CHAKRA_RANGES, CHAKRAS, EXPLORER_TEXT, type ChakraId, type ChakraRange } from '@/content/visuals/m15';
import {
  CHAKRA_FIGURE, CHAKRA_PAINT, ChakraFigureArt, centreRadius, glyphOf, lotusPetals, wheelRings, type WheelMode,
} from '@/diagrams/m15';
import { useL, useReducedMotion, useSanskrit } from '@/app/hooks';
import { Yantra } from '@/art/symbols';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';
import { ListenButton } from '@/ui/Rich';
import { fill } from '../m08/shared';

export default function ChakraExplorer({ range = 'all' }: { range?: ChakraRange }) {
  const l = useL();
  const { lang } = useSanskrit();
  const panelId = useId();
  const headId = useId();
  const reduced = useReducedMotion();
  const ids: readonly ChakraId[] = CHAKRA_RANGES[range];
  const [view, setView] = useState<WheelMode>('traditional');
  const [active, setActive] = useState<ChakraId>(ids[0]!);
  const [round, setRound] = useState(0);
  const c = CHAKRAS[active];
  const n = CHAKRA_ORDER.indexOf(active) + 1;
  const paint = CHAKRA_PAINT[active];
  const modern = view === 'modern';
  const inRange = (id: ChakraId) => ids.includes(id);
  const pick = (id: ChakraId) => { if (inRange(id)) setActive(id); };
  const viewLabel = l(modern ? EXPLORER_TEXT.modern : EXPLORER_TEXT.traditional);
  const figure = fill(l(EXPLORER_TEXT.figure), { view: viewLabel, name: l(c.name), place: l(c.place) });
  const petals = c.petals >= 1000 ? l(EXPLORER_TEXT.thousand) : String(c.petals);
  const dot = (id: ChakraId) => (modern ? CHAKRA_PAINT[id].rainbow : CHAKRA_PAINT[id].petal);

  return (
    <div className="chakra-ix">
      <Segmented
        label={l(EXPLORER_TEXT.view)}
        value={view}
        options={[{ value: 'traditional', label: l(EXPLORER_TEXT.traditional) }, { value: 'modern', label: l(EXPLORER_TEXT.modern) }]}
        onChange={setView}
      />
      <div className="chakra-stage">
        <svg viewBox={`0 0 ${CHAKRA_FIGURE.w} ${CHAKRA_FIGURE.h}`} className="chakra-svg" role="img" aria-label={figure}>
          <ChakraFigureArt mode={view} active={active} faded={(id) => !inRange(id)} onPick={pick} numbers />
        </svg>
        <div className="chakra-side">
          <h3 className="label" id={headId}>{l(EXPLORER_TEXT.chakras)}</h3>
          <ul className="place-list" aria-labelledby={headId}>
            {ids.map((id) => (
              <li key={id}>
                <button type="button" className="chip chip-btn" aria-pressed={id === active} aria-controls={panelId} onClick={() => setActive(id)}>
                  <span className="chakra-dot" style={{ background: dot(id) }} aria-hidden="true" />
                  {CHAKRA_ORDER.indexOf(id) + 1} {l(CHAKRAS[id].name)}
                </button>
              </li>
            ))}
          </ul>
          <section id={panelId} className="ix-panel chakra-panel" style={{ borderTopColor: modern ? paint.rainbow : paint.petal }} aria-live="polite">
            <p className="label">{fill(l(EXPLORER_TEXT.number), { n })}</p>
            <h3 className="ix-panel-title">
              {lang === 'sa-Latn' && <><span className="iast" lang="sa-Latn">{c.iast}</span> </>}<span lang="sa-Deva">{c.deva}</span>
            </h3>
            {modern ? (
              <dl className="fire-facts">
                <dt>{l(EXPLORER_TEXT.modernName)}</dt>
                <dd>{l(c.modern.name)}</dd>
                <dt>{l(EXPLORER_TEXT.colour)}</dt>
                <dd>{l(c.modern.colour)}</dd>
                <dt>{l(EXPLORER_TEXT.theme)}</dt>
                <dd>{l(c.modern.theme)}</dd>
                <dt>{l(EXPLORER_TEXT.place)}</dt>
                <dd>{l(c.place)}</dd>
              </dl>
            ) : (
              <dl className="fire-facts">
                <dt>{l(EXPLORER_TEXT.meaning)}</dt>
                <dd>{l(c.meaning)}</dd>
                <dt>{l(EXPLORER_TEXT.place)}</dt>
                <dd>{l(c.place)}</dd>
                <dt>{l(EXPLORER_TEXT.element)}</dt>
                <dd>{l(CHAKRA_ELEMENTS[c.element])}</dd>
                <dt>{l(EXPLORER_TEXT.petals)}</dt>
                <dd>{petals}</dd>
                <dt>{l(EXPLORER_TEXT.petalColour)}</dt>
                <dd>{l(c.petalColour)}</dd>
                <dt>{l(EXPLORER_TEXT.shape)}</dt>
                <dd>{l(c.shapeText)}</dd>
                {c.bija && (
                  <>
                    <dt>{l(EXPLORER_TEXT.bija)}</dt>
                    <dd className="chakra-bija">
                      <span>
                        {lang === 'sa-Latn' && <><span className="iast" lang="sa-Latn">{c.bija.iast}</span> </>}<span lang="sa-Deva">{c.bija.deva}</span>{' '}
                        {/* An English respelling of the sound: no help to a Hindi reader, who reads the Devanagari. */}
                        {lang === 'sa-Latn' && <span className="muted">({fill(l(EXPLORER_TEXT.sounds), { say: c.bija.say })})</span>}
                      </span>
                      <ListenButton term={{ sa: { iast: c.bija.iast, deva: c.bija.deva }, say: c.bija.say }} />
                    </dd>
                  </>
                )}
                {c.imagery && (
                  <>
                    <dt>{l(EXPLORER_TEXT.imagery)}</dt>
                    <dd>{l(c.imagery)}</dd>
                  </>
                )}
              </dl>
            )}
            <p className="hint">{l(modern ? EXPLORER_TEXT.modernNote : EXPLORER_TEXT.traditionalNote)}</p>
          </section>
        </div>
      </div>
      <figure className="chakra-detail">
        <svg
          key={`${active}-${view}-${round}`}
          viewBox="0 0 220 220"
          className="chakra-big"
          role="img"
          aria-label={fill(l(EXPLORER_TEXT.yantra), { name: l(c.name), petals: c.petals })}
        >
          <YantraBuild id={active} mode={view} animate={!reduced} />
        </svg>
        {!reduced && (
          <button type="button" className="btn btn-secondary" onClick={() => setRound((r) => r + 1)}>
            <Icon name="nib" /> {l(EXPLORER_TEXT.draw)}
          </button>
        )}
      </figure>
      {range !== 'all' && <p className="hint">{l(range === 'lower' ? EXPLORER_TEXT.lower : EXPLORER_TEXT.upper)}</p>}
    </div>
  );
}

/** Seconds over which the petals are outlined, one after another; the colour, the centre and the shape follow. */
const DRAW = 1.6;

/**
 * The chosen chakra drawn large: each petal outlined in turn, then the colour washed in, then the centre and the
 * shape of its element. Without animation everything is drawn at once.
 */
function YantraBuild({ id, mode, animate }: { id: ChakraId; mode: WheelMode; animate: boolean }) {
  const cx = 110;
  const cy = 110;
  const R = CHAKRAS[id].shape === 'two-petals' ? 80 : 96;
  const p = CHAKRA_PAINT[id];
  const modern = mode === 'modern';
  const petals = wheelRings(id, R).flatMap(([a, b, n, rot, spread]) => lotusPetals(cx, cy, a, b, n, rot, spread));
  const step = DRAW / petals.length;
  const rc = centreRadius(id, R);
  const glyph = glyphOf(id);
  const line = { stroke: 'var(--ink)', strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  const later = (s: number) => (animate ? { className: 'yd-fade', style: { animationDelay: `${s}s` } } : {});
  return (
    <g>
      {petals.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          fill={modern ? p.rainbow : p.petal}
          {...line}
          strokeWidth={petals.length > 40 ? 1 : 1.4}
          className={animate ? 'yd-petal' : undefined}
          style={animate ? { animationDelay: `${(i * step).toFixed(3)}s, ${DRAW}s` } : undefined}
        />
      ))}
      <g {...later(DRAW + 0.3)}>
        <circle cx={cx} cy={cy} r={rc} fill={modern ? p.rainbow : 'var(--surface)'} {...line} />
        {modern && <circle cx={cx} cy={cy} r={rc * 0.45} fill="var(--surface)" opacity={0.6} />}
      </g>
      {!modern && glyph && (
        <g {...later(DRAW + 0.8)}>
          <Yantra id={glyph} cx={cx} cy={cy} r={rc * 0.74} wash={p.shape} sw={1.6} />
        </g>
      )}
    </g>
  );
}
