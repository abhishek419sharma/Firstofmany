/**
 * Module 15 diagrams: the seven chakras on a seated figure, the history of the idea, the yantras of the lower three
 * and the upper four, the correspondence table and the path of attention for the meditation. The figure and the
 * lotus wheels are also the pictures inside the Chakra Explorer, the Energy-Rising Animation, the Correspondences
 * Matrix and the Guided Chakra Meditation. Every label comes from content (visuals/m15.ts).
 */
import { useTranslation } from 'react-i18next';
import type { ElementId } from '@/content/visuals/m02';
import { VAYUS } from '@/content/visuals/m14';
import {
  ATTENTION_PATH, CHAKRA_ELEMENTS, CHAKRA_ORDER, CHAKRA_RANGES, CHAKRA_SPINE, CHAKRA_TIMELINE, CHAKRAS, CORRESPONDENCE_DIAGRAM,
  CORRESPONDENCES, MATRIX_TEXT, TIMELINE_TAGS, YANTRA_DIAGRAM, type ChakraElement, type ChakraId, type TimelineTag,
} from '@/content/visuals/m15';
import { useL, useSanskrit } from '@/app/hooks';
import { Yantra } from '@/art/symbols';
import type { DiagramProps } from './registry';
import { INK, head, iast, label, note, wrap } from './kit';

const body = { fontFamily: 'var(--f-body)', fill: INK } as const;
const deva = { fontFamily: 'var(--f-deva)', fontStyle: 'normal', fill: INK } as const;
const f = (n: number) => n.toFixed(1);
const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));
const polar = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;

// ── The wheels ───────────────────────────────────────────────────────
/**
 * Each chakra's paints: the petal colour the text gives (none for the crown, which stays uncoloured), the colour of
 * the shape at its centre, and its rainbow colour in the modern view. The colours are tokens with a light and a dark
 * value (src/styles/index.css).
 */
export const CHAKRA_PAINT: Record<ChakraId, { petal: string; shape: string; rainbow: string }> = {
  muladhara: { petal: 'var(--ck-crimson)', shape: 'var(--turmeric)', rainbow: 'var(--ck-red)' },
  svadhishthana: { petal: 'var(--ck-vermilion)', shape: 'var(--ck-white)', rainbow: 'var(--ck-orange)' },
  manipura: { petal: 'var(--ck-cloud)', shape: 'var(--kumkum)', rainbow: 'var(--ck-yellow)' },
  anahata: { petal: 'var(--ck-bandhuka)', shape: 'var(--ck-smoke)', rainbow: 'var(--ck-green)' },
  vishuddha: { petal: 'var(--ck-smoky-purple)', shape: 'var(--ck-white)', rainbow: 'var(--ck-blue)' },
  ajna: { petal: 'var(--ck-white)', shape: 'var(--ck-white)', rainbow: 'var(--ck-indigo)' },
  sahasrara: { petal: 'var(--surface)', shape: 'var(--surface)', rainbow: 'var(--ck-violet)' },
};

/** The five element chakras hold their element's shape, drawn as in Lesson 2.1; the brow and crown hold none. */
const ELEMENT_GLYPH: Partial<Record<ChakraElement, ElementId>> = { earth: 'earth', water: 'water', fire: 'fire', air: 'air', space: 'space' };

/**
 * The petals of a ring of n, one path each, every petal rising from the inner circle to a point. `rot` is the
 * direction of the first petal; `spread` below 1 narrows the petals and leaves gaps between them.
 */
export function lotusPetals(cx: number, cy: number, rIn: number, rOut: number, n: number, rot = -Math.PI / 2, spread = 1): string[] {
  const step = (2 * Math.PI) / n;
  const half = (step / 2) * spread;
  const rc = rIn + (rOut - rIn) * 0.7;
  return Array.from({ length: n }, (_, i) => {
    const a = rot + i * step;
    const [x0, y0] = polar(cx, cy, rIn, a - half);
    const [c0x, c0y] = polar(cx, cy, rc, a - half * 1.05);
    const [tx, ty] = polar(cx, cy, rOut, a);
    const [c1x, c1y] = polar(cx, cy, rc, a + half * 1.05);
    const [x1, y1] = polar(cx, cy, rIn, a + half);
    return `M${f(x0)} ${f(y0)}Q${f(c0x)} ${f(c0y)} ${f(tx)} ${f(ty)}Q${f(c1x)} ${f(c1y)} ${f(x1)} ${f(y1)}Z`;
  });
}
const lotusPath = (...args: Parameters<typeof lotusPetals>) => lotusPetals(...args).join('');

/**
 * The rings of petals a wheel of radius r is drawn with, as [inner radius, outer radius, petals, first petal's
 * direction, spread]: one ring for most, two wide petals for the brow, rings of many for the crown.
 */
export function wheelRings(id: ChakraId, r: number, big = r >= 20): [number, number, number, number, number][] {
  const c = CHAKRAS[id];
  const up = -Math.PI / 2;
  if (c.shape === 'thousand') {
    const rings: [number, number, number][] = big ? [[0.6, 1, 36], [0.4, 0.8, 24], [0.2, 0.58, 14]] : [[0.5, 1, 14], [0.2, 0.66, 8]];
    return rings.map(([a, b, n], k) => [r * a, r * b, n, up + (k % 2) * (Math.PI / n), 1]);
  }
  if (c.shape === 'two-petals') return [[r * 0.45, r * 1.12, 2, 0, 0.62]];
  return [[r * 0.6, r, c.petals, up, 1]];
}
/** The radius of a wheel's centre: the circle that holds its shape. */
export const centreRadius = (id: ChakraId, r: number) => r * (CHAKRAS[id].shape === 'thousand' ? 0.2 : CHAKRAS[id].shape === 'two-petals' ? 0.5 : 0.6);
/** The element shape at a chakra's centre, if it has one. */
export const glyphOf = (id: ChakraId) => ELEMENT_GLYPH[CHAKRAS[id].element];

export type WheelMode = 'traditional' | 'modern';

/**
 * A chakra drawn as a lotus: its petals (the real count, and rings of many for the crown) around a centre holding
 * the shape of its element. The traditional view uses the text's colours; the modern view paints the wheel in its
 * rainbow colour. Small wheels (r under 20) leave out the shape and fill the centre with its colour.
 */
export function ChakraWheel({ id, cx, cy, r, mode = 'traditional' }: { id: ChakraId; cx: number; cy: number; r: number; mode?: WheelMode }) {
  const p = CHAKRA_PAINT[id];
  const big = r >= 20;
  const modern = mode === 'modern';
  const line = { stroke: INK, strokeWidth: big ? 1.3 : 1, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  const many = CHAKRAS[id].shape === 'thousand';
  const glyph = glyphOf(id);
  const rc = centreRadius(id, r);
  const centre = modern ? p.rainbow : big || !glyph ? 'var(--surface)' : p.shape;
  return (
    <g>
      {wheelRings(id, r, big).map(([a, b, n, rot, spread], k) => (
        <path key={k} d={lotusPath(cx, cy, a, b, n, rot, spread)} fill={modern ? p.rainbow : p.petal} {...line} strokeWidth={many ? 0.9 : line.strokeWidth} />
      ))}
      <circle cx={cx} cy={cy} r={rc} fill={centre} {...line} />
      {big && !modern && glyph && <Yantra id={glyph} cx={cx} cy={cy} r={rc * 0.74} wash={p.shape} sw={1.2} />}
      {big && modern && !many && <circle cx={cx} cy={cy} r={rc * 0.45} fill="var(--surface)" opacity={0.6} />}
    </g>
  );
}

// ── The figure ───────────────────────────────────────────────────────
/** Where the chakras sit on the figure: on its midline, from the base of the spine to just above the crown. */
export const CHAKRA_X = 180;
export const CHAKRA_Y: Record<ChakraId, number> = {
  sahasrara: 28, ajna: 66, vishuddha: 111, anahata: 160, manipura: 205, svadhishthana: 230, muladhara: 255,
};
export const CHAKRA_FIGURE = { w: 360, h: 320 } as const;

/** A figure sitting cross-legged on a mat, facing you, eyes closed and hands on the knees: drawn quietly, so the chakras stand out. */
export function ChakraBody() {
  const pen = { fill: 'var(--surface)', stroke: 'var(--line-strong)', strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  return (
    <g>
      <ellipse cx="180" cy="306" rx="116" ry="9" fill="var(--paper-sunk)" stroke="var(--line)" strokeWidth="1" />
      <path d="M150 250C118 250 88 260 82 280C78 294 94 302 114 302H246C266 302 282 294 278 280C272 260 242 250 210 250Z" {...pen} />
      <path d="M108 293C136 283 168 283 204 295M252 293C224 283 192 283 156 295" {...pen} fill="none" strokeWidth="1.1" />
      <path d="M140 126C126 132 118 160 114 196C111 220 104 240 98 256L116 262C122 246 128 228 132 210C136 190 142 164 150 148Z" {...pen} />
      <path d="M220 126C234 132 242 160 246 196C249 220 256 240 262 256L244 262C238 246 232 228 228 210C224 190 218 164 210 148Z" {...pen} />
      <path d="M172 98V116C160 120 146 120 138 128C132 138 140 172 148 252H212C220 172 228 138 222 128C214 120 200 120 188 116V98Z" {...pen} />
      <ellipse cx="104" cy="262" rx="10" ry="6.5" {...pen} />
      <ellipse cx="256" cy="262" rx="10" ry="6.5" {...pen} />
      <ellipse cx="180" cy="74" rx="24" ry="28" {...pen} />
      <path d="M167 82q4 3 8 0M185 82q4 3 8 0" {...pen} fill="none" strokeWidth="1.1" />
    </g>
  );
}

/** The central channel: a soft band with a line, from the base of the spine to the crown. */
export function ChakraChannel() {
  const d = `M${CHAKRA_X} ${CHAKRA_Y.muladhara}V${CHAKRA_Y.sahasrara + 10}`;
  return (
    <g>
      <path d={d} stroke="var(--turmeric-tint)" strokeWidth="7" strokeLinecap="round" />
      <path d={d} stroke="var(--turmeric-strong)" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/**
 * The seated figure with its central channel and the seven chakras. `active` enlarges one wheel and rings it;
 * `faded` chakras are drawn faint; `onPick` makes each wheel clickable (the picture is hidden from screen readers, so
 * the interactives offer buttons as well); `numbers` writes each chakra's number beside it.
 */
export function ChakraFigureArt({ mode = 'traditional', active = null, faded, onPick, numbers = false, r = 11 }: {
  mode?: WheelMode; active?: ChakraId | null; faded?: (id: ChakraId) => boolean; onPick?: (id: ChakraId) => void; numbers?: boolean; r?: number;
}) {
  // the active wheel is drawn last, so it sits on top of its neighbours
  const order = [...CHAKRA_ORDER].sort((a, b) => Number(a === active) - Number(b === active));
  return (
    <g>
      <ChakraBody />
      <ChakraChannel />
      {order.map((id) => {
        const on = active === id;
        const y = CHAKRA_Y[id];
        const rr = on ? r * 1.4 : r;
        return (
          <g
            key={id}
            className={`chakra-g${on ? ' chakra-on' : ''}`}
            opacity={faded?.(id) ? 0.28 : 1}
            onClick={onPick ? () => onPick(id) : undefined}
            style={onPick ? { cursor: 'pointer' } : undefined}
          >
            {on && <circle cx={CHAKRA_X} cy={y} r={rr + 6} fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" strokeWidth="1.5" />}
            <ChakraWheel id={id} cx={CHAKRA_X} cy={y} r={rr} mode={mode} />
            {onPick && <circle cx={CHAKRA_X} cy={y} r={Math.max(rr + 4, 13)} fill="transparent" />}
            {numbers && (
              <text x={CHAKRA_X - rr - (on ? 14 : 8)} y={y + 4} textAnchor="end" style={{ ...label, fontSize: 12, fill: 'var(--ink-muted)' }}>
                {CHAKRA_ORDER.indexOf(id) + 1}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

// ── 15.1 The seven along the spine, and the history ───────────────────
export function ChakraSpine({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const dx = -58; // the figure sits on the left, the names on the right
  const cx = CHAKRA_X + dx;
  const LX = 246;
  const lines = wrap(l(CHAKRA_SPINE.note), 56);
  return (
    <svg viewBox={`0 0 380 ${336 + lines.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <g transform={`translate(${dx} 0)`}>
        <ChakraFigureArt />
      </g>
      {CHAKRA_ORDER.map((id, i) => {
        const row = 292 - i * 43.5;
        const y = CHAKRA_Y[id];
        return (
          <g key={id}>
            <path d={`M${cx + 15} ${y}L${LX - 8} ${f(row - 4)}`} stroke="var(--ink-subtle)" strokeWidth="1" strokeDasharray="2 3" fill="none" />
            <text x={LX} y={row}>
              <tspan style={{ ...label, fontSize: 13 }}>{i + 1}</tspan>
              <tspan dx="7" lang={lang} style={{ ...iast, fontWeight: 600, fontSize: 14, fill: INK }}>{sa(CHAKRAS[id])}</tspan>
            </text>
            <text x={LX} y={row + 15} style={{ ...note, fontSize: 12 }}>{l(CHAKRAS[id].short)}</text>
          </g>
        );
      })}
      {lines.map((ln, i) => (
        <text key={i} x="190" y={338 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

const TAG_PAINT: Record<TimelineTag, { c: string; text: string; tint: string }> = {
  tradition: { c: 'var(--sandal-strong)', text: 'var(--sandal-text)', tint: 'var(--sandal-tint)' },
  translation: { c: 'var(--indigo)', text: 'var(--indigo)', tint: 'var(--indigo-tint)' },
  modern: { c: 'var(--kumkum)', text: 'var(--kumkum)', tint: 'var(--kumkum-tint)' },
};

export function ChakraTimeline({ alt }: DiagramProps) {
  const l = useL();
  const X = 24;
  const TX = 42;
  let y = 12;
  const rows = CHAKRA_TIMELINE.map((e) => {
    const lines = wrap(l(e.what), 50);
    const top = y;
    const h = 30 + lines.length * 15 + 8;
    y += h;
    return { e, lines, top, h };
  });
  // consecutive entries with the same tag share one band
  const bands: { tag: TimelineTag; top: number; bottom: number }[] = [];
  for (const r of rows) {
    const last = bands.at(-1);
    if (last && last.tag === r.e.tag) last.bottom = r.top + r.h;
    else bands.push({ tag: r.e.tag, top: r.top, bottom: r.top + r.h });
  }
  const dotY = (top: number) => top + 18;
  return (
    <svg viewBox={`0 0 360 ${y + 8}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      {bands.map((b) => (
        <rect key={b.top} x="4" y={b.top + 2} width="352" height={b.bottom - b.top - 4} rx="10" fill={TAG_PAINT[b.tag].tint} />
      ))}
      <path d={`M${X} ${dotY(rows[0]!.top)}V${dotY(rows.at(-1)!.top)}`} stroke="var(--line-strong)" strokeWidth="1.5" />
      {rows.map(({ e, lines, top }) => (
        <g key={top}>
          <circle cx={X} cy={dotY(top)} r="6" fill={TAG_PAINT[e.tag].c} stroke="var(--surface)" strokeWidth="2" />
          <text x={TX} y={dotY(top) + 5} style={{ ...label, fontSize: 13.5 }}>{l(e.when)}</text>
          <text x="346" y={dotY(top) + 4} textAnchor="end" style={{ ...head, fontSize: 9.5, fill: TAG_PAINT[e.tag].text }}>
            {l(TIMELINE_TAGS[e.tag]).toLocaleUpperCase()}
          </text>
          {lines.map((ln, i) => (
            <text key={i} x={TX} y={top + 42 + i * 15} style={{ ...note, fontSize: 12.5 }}>{ln}</text>
          ))}
        </g>
      ))}
    </svg>
  );
}

// ── 15.2 and 15.3 The yantras ────────────────────────────────────────
/** One chakra drawn large, with its name, its element and petals, and its seed sound. */
function YantraCell({ id, cx, cy, R }: { id: ChakraId; cx: number; cy: number; R: number }) {
  const l = useL();
  const { sa, lang, hi } = useSanskrit();
  const c = CHAKRAS[id];
  const many = c.petals >= 1000;
  const petals = many ? l(YANTRA_DIAGRAM.thousand) : fill(l(YANTRA_DIAGRAM.petals), { n: c.petals });
  const ty = cy + R + 26;
  return (
    <g>
      <ChakraWheel id={id} cx={cx} cy={cy} r={R} />
      <text x={cx} y={ty} textAnchor="middle" lang={lang} style={{ ...iast, fontWeight: 600, fontSize: 15, fill: INK }}>{sa(c)}</text>
      <text x={cx} y={ty + 17} textAnchor="middle" style={{ ...body, fontSize: 12.5 }}>
        {many ? petals : `${l(CHAKRA_ELEMENTS[c.element])} · ${petals}`}
      </text>
      <text x={cx} y={ty + 33} textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>
        {c.bija ? fill(l(YANTRA_DIAGRAM.seed), { sound: hi ? c.bija.deva : c.bija.latin }) : l(YANTRA_DIAGRAM.noSeed)}
        {c.bija && !hi && <tspan dx="6" lang="sa-Deva" style={deva}>{c.bija.deva}</tspan>}
      </text>
    </g>
  );
}

export function LowerYantras({ alt }: DiagramProps) {
  const l = useL();
  const lines = wrap(l(YANTRA_DIAGRAM.lowerNote), 42);
  return (
    <svg viewBox={`0 0 360 ${212 + lines.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      {CHAKRA_RANGES.lower.map((id, i) => <YantraCell key={id} id={id} cx={62 + i * 118} cy={62} R={48} />)}
      {lines.map((ln, i) => (
        <text key={i} x="180" y={206 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

export function UpperYantras({ alt }: DiagramProps) {
  const l = useL();
  const lines = wrap(l(YANTRA_DIAGRAM.upperNote), 56);
  return (
    <svg viewBox={`0 0 360 ${400 + lines.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      {CHAKRA_RANGES.upper.map((id, i) => (
        <YantraCell key={id} id={id} cx={90 + (i % 2) * 180} cy={62 + Math.floor(i / 2) * 190} R={50} />
      ))}
      {lines.map((ln, i) => (
        <text key={i} x="180" y={394 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 15.4 The correspondences ─────────────────────────────────────────
export function ChakraCorrespondences({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang, hi } = useSanskrit();
  const { t } = useTranslation();
  const COL = { chakra: 12, element: 104, sense: 176, dosha: 242, vayu: 296 } as const;
  const MODERN = 234;
  const TOP = 52;
  const RH = 36;
  const rows = [...CHAKRA_ORDER].reverse(); // the crown at the top, as on the body
  const bottom = TOP + rows.length * RH;
  const lines = wrap(l(CORRESPONDENCE_DIAGRAM.note), 56);
  const dash = <tspan style={{ fill: 'var(--ink-subtle)' }}>–</tspan>;
  const colHead = { ...head, fontSize: 9.5 };
  return (
    <svg viewBox={`0 0 360 ${bottom + 22 + lines.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <rect x={MODERN} y="4" width={356 - MODERN} height={bottom} rx="8" fill="var(--indigo-tint)" />
      <text x={(MODERN + 356) / 2} y="20" textAnchor="middle" style={{ ...colHead, fill: 'var(--indigo)' }}>
        {l(CORRESPONDENCE_DIAGRAM.modern).toLocaleUpperCase()}
      </text>
      {(['chakra', 'element', 'sense', 'dosha', 'vayu'] as const).map((k) => (
        <text key={k} x={COL[k]} y="42" style={colHead}>{l(MATRIX_TEXT[k]).toLocaleUpperCase()}</text>
      ))}
      {rows.map((id, i) => {
        const y = TOP + i * RH;
        const c = CHAKRAS[id];
        const m = CORRESPONDENCES[id];
        const mid = y + RH / 2 + 4;
        const el = wrap(l(CHAKRA_ELEMENTS[c.element]), 11);
        const vayus = m.vayus.map((v) => sa(VAYUS[v]));
        return (
          <g key={id}>
            <path d={`M8 ${y}H352`} stroke="var(--line)" strokeWidth="1" />
            <text x={COL.chakra} y={mid} lang={lang} style={{ ...iast, fontWeight: 600, fontSize: 13, fill: INK }}>{sa(c)}</text>
            {el.map((ln, k) => (
              <text key={k} x={COL.element} y={mid + (k - (el.length - 1) / 2) * (hi ? 15 : 13)} style={{ ...body, fontSize: 12.5 }}>{ln}</text>
            ))}
            <text x={COL.sense} y={mid} style={{ ...body, fontSize: 12.5 }}>{m.sense ? l(m.sense) : dash}</text>
            <text x={COL.dosha} y={mid} style={{ ...body, fontWeight: 600, fontSize: 12.5, fill: m.byElement ? `var(--${m.byElement}-text)` : INK }}>
              {m.byElement ? t(`dosha.${m.byElement}`) : dash}
            </text>
            {vayus.length === 0 ? (
              <text x={COL.vayu} y={mid} style={{ ...body, fontSize: 12.5 }}>{dash}</text>
            ) : (
              vayus.map((v, k) => (
                <text key={v} x={COL.vayu} y={mid + (k - (vayus.length - 1) / 2) * (hi ? 15 : 13)} lang={lang} style={{ ...iast, fontSize: 13 }}>
                  {v}{k < vayus.length - 1 ? ',' : ''}
                </text>
              ))
            )}
          </g>
        );
      })}
      <path d={`M8 ${bottom}H352`} stroke="var(--line)" strokeWidth="1" />
      {lines.map((ln, i) => (
        <text key={i} x="180" y={bottom + 24 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 15.5 The path of attention ───────────────────────────────────────
export function AttentionPath({ alt }: DiagramProps) {
  const l = useL();
  const { hi } = useSanskrit();
  const dx = -50;
  const cx = CHAKRA_X + dx;
  const stages = [ATTENTION_PATH.settle, ATTENTION_PATH.rise, ATTENTION_PATH.rest, ATTENTION_PATH.back].map((s) => wrap(l(s), 16));
  let sy = 36;
  const blocks = stages.map((lines) => {
    const top = sy;
    sy += lines.length * 15 + 16;
    return { lines, top };
  });
  const notes = wrap(l(ATTENTION_PATH.note), 56);
  const path = `M${cx} ${CHAKRA_Y.muladhara}V${CHAKRA_Y.sahasrara + 12}`;
  return (
    <svg viewBox={`0 0 360 ${336 + notes.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <g transform={`translate(${dx} 0)`}>
        <ChakraBody />
      </g>
      <path d={path} stroke="var(--indigo)" strokeWidth="2.6" strokeDasharray="0.1 6" strokeLinecap="round" />
      <path d={`M${cx - 6} ${CHAKRA_Y.sahasrara + 20}l6-8 6 8`} fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {CHAKRA_ORDER.map((id) => {
        const y = CHAKRA_Y[id];
        const b = CHAKRAS[id].bija;
        return (
          <g key={id}>
            <ChakraWheel id={id} cx={cx} cy={y} r={7.5} />
            {b ? (
              <text x={cx + 14} y={y + 4} lang={hi ? 'sa' : undefined} style={{ ...label, fontSize: 12 }}>{hi ? b.deva : b.latin}</text>
            ) : (
              <text x={cx + 14} y={y + 4} style={{ ...note, fontSize: 12 }}>{l(ATTENTION_PATH.silence)}</text>
            )}
          </g>
        );
      })}
      {blocks.map(({ lines, top }, i) => (
        <g key={i}>
          <circle cx="252" cy={top - 4} r="9" fill="var(--indigo-tint)" stroke="var(--indigo)" strokeWidth="1.3" />
          <text x="252" y={top} textAnchor="middle" style={{ ...label, fontSize: 11, fill: 'var(--indigo)' }}>{i + 1}</text>
          {lines.map((ln, k) => (
            <text key={k} x="268" y={top + k * 15} style={{ ...note, fontSize: 12 }}>{ln}</text>
          ))}
        </g>
      ))}
      {notes.map((ln, i) => (
        <text key={i} x="180" y={340 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}
