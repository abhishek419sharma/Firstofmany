/**
 * 8.1 Taste wheel: turn a wheel of the six tastes. The taste at the top opens its two elements, its qualities,
 * Indian and global examples, what it does, what too much of it does, and how to tell it on the tongue. Turn it with
 * the arrows, the taste buttons, or by tapping a segment; the wheel takes the short way round.
 */
import { useState } from 'react';
import { useL, useReducedMotion, useSanskrit } from '@/app/hooks';
import { ELEMENT_BY_ID } from '@/content/visuals/m02';
import { TASTE_CARDS, WHEEL_TEXT } from '@/content/visuals/m08';
import { Yantra } from '@/art/symbols';
import { TASTE_TONE, TasteGlyph } from '@/art/tastes';
import { Icon } from '@/ui/Icon';
import { fill } from './shared';

const CX = 120, CY = 130, R = 108, R0 = 30;
const f = (n: number) => n.toFixed(1);
const at = (r: number, deg: number) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)] as const;

function wedge(i: number) {
  const a = -120 + i * 60, b = a + 60;
  const [x0, y0] = at(R0, a), [x1, y1] = at(R, a), [x2, y2] = at(R, b), [x3, y3] = at(R0, b);
  return `M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}A${R} ${R} 0 0 1 ${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}A${R0} ${R0} 0 0 0 ${f(x0)} ${f(y0)}Z`;
}

export default function TasteWheel() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  /** The wheel's total turn in degrees, kept running so it always takes the short way round. */
  const [angle, setAngle] = useState(0);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));
  const card = TASTE_CARDS[i]!;
  const tone = TASTE_TONE[card.id];

  const go = (k: number) => {
    const next = (k + 6) % 6;
    const delta = ((next - i + 9) % 6) - 3;
    setAngle((a) => a - delta * 60);
    setI(next);
    setSeen((s) => new Set(s).add(next));
  };

  const ease = reduce ? 'none' : 'transform .55s var(--ease)';
  const [a, b] = card.elements.map((e) => l(ELEMENT_BY_ID[e].name));
  const alt = fill(l(WHEEL_TEXT.wheelAlt), { taste: l(card.name), a: a!, b: b! });

  return (
    <div className="wheel-ix">
      <div className="wheel-body">
        <div className="wheel-dial">
          <svg className="wheel-svg" viewBox="0 0 240 252" role="img" aria-label={alt}>
            <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${CX}px ${CY}px`, transition: ease }}>
                {TASTE_CARDS.map((t, k) => {
                  const [px, py] = at(70, -90 + k * 60);
                  return (
                    <g key={t.id} className="wheel-seg" onClick={() => go(k)}>
                      <path d={wedge(k)} fill={TASTE_TONE[t.id].fill} stroke="var(--ink)" strokeWidth={k === i ? 2.4 : 1.2} strokeLinejoin="round" />
                      <g style={{ transform: `rotate(${-angle}deg)`, transformOrigin: `${f(px)}px ${f(py)}px`, transition: ease }}>
                        <TasteGlyph taste={t.id} cx={px} cy={py - 9} r={9} />
                        <text x={px} y={py + 14} textAnchor="middle" className="wheel-name" style={{ fill: TASTE_TONE[t.id].text }}>{l(t.name)}</text>
                      </g>
                    </g>
                  );
                })}
                <circle cx={CX} cy={CY} r={R0 - 2} fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
            </g>
            <path d={`M${CX - 9} 2L${CX + 9} 2L${CX} 16Z`} fill="var(--ink)" />
            <Yantra id={card.elements[0]} cx={CX - 11} cy={CY} r={8} sw={1.1} />
            <Yantra id={card.elements[1]} cx={CX + 11} cy={CY} r={8} sw={1.1} />
          </svg>
          <div className="btn-row wheel-turn">
            <button type="button" className="btn btn-secondary" onClick={() => go(i - 1)} aria-label={l(WHEEL_TEXT.prev)}>
              <Icon name="left" />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => go(i + 1)} aria-label={l(WHEEL_TEXT.next)}>
              <Icon name="right" />
            </button>
          </div>
        </div>

        <div className="wheel-side">
          <div className="chip-row" role="group" aria-label={l(WHEEL_TEXT.pick)}>
            {TASTE_CARDS.map((t, k) => (
              <button key={t.id} type="button" className={`chip chip-btn t-${t.id}`} aria-pressed={k === i} onClick={() => go(k)}>
                {l(t.name)}
              </button>
            ))}
          </div>
          <section className={`ix-panel wheel-panel t-${card.id}`} aria-live="polite">
            <h3 className="ix-panel-title" style={{ color: tone.text }}>
              {l(card.name)} <i className={saClass} lang={lang}>{sa(card.sa, l(card.name))}</i>
            </h3>
            <dl className="wheel-facts">
              <dt>{l(WHEEL_TEXT.elements)}</dt>
              <dd>{a} {l(WHEEL_TEXT.and)} {b}</dd>
              <dt>{l(WHEEL_TEXT.qualities)}</dt>
              <dd>{l(card.qualities)}</dd>
              <dt>{l(WHEEL_TEXT.indian)}</dt>
              <dd>{l(card.indian)}</dd>
              <dt>{l(WHEEL_TEXT.global)}</dt>
              <dd>{l(card.global)}</dd>
              <dt>{l(WHEEL_TEXT.does)}</dt>
              <dd>{l(card.does)}</dd>
              <dt>{l(WHEEL_TEXT.tooMuch)}</dt>
              <dd>{l(card.tooMuch)}</dd>
              <dt>{l(WHEEL_TEXT.feel)}</dt>
              <dd>{l(card.feel)}</dd>
            </dl>
          </section>
          <p className="hint" role="status">
            {seen.size === TASTE_CARDS.length ? l(WHEEL_TEXT.allExplored) : fill(l(WHEEL_TEXT.explored), { n: seen.size, total: TASTE_CARDS.length })}
          </p>
        </div>
      </div>
    </div>
  );
}
