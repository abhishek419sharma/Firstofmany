/**
 * Module 18 diagrams: the tree of treatments, from nourishing and lightening down to purifying (in a clinic) and
 * pacifying (at home); the three phases of a course of panchakarma; what goes into a pot of kitchari; and the
 * rasayana wheel, with ojas at its hub. Every label comes from content (visuals/m18).
 */
import { BOWL_DIAGRAM, PHASES, PHASES_DIAGRAM, SPOKES, SPOKES_DIAGRAM, TWO_PATHS } from '@/content/visuals/m18';
import { useL, useSanskrit } from '@/app/hooks';
import type { DiagramProps } from './registry';
import { INK, head, iast, label, note, wrap } from './kit';

const body = { fontFamily: 'var(--f-body)', fill: INK } as const;

/** Lines of text, one under another, from (x, y). */
function Lines({ lines, x, y, dy, style, anchor = 'start' }: { lines: string[]; x: number; y: number; dy: number; style: object; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} textAnchor={anchor} style={style}>
      {lines.map((ln, k) => (
        <tspan key={k} x={x} dy={k ? dy : 0}>{ln}</tspan>
      ))}
    </text>
  );
}

const arrowDown = (x: number, y0: number, y1: number) => `M${x} ${y0}V${y1}M${x - 5} ${y1 - 6}l5 6 5-6`;

// ── 18.1 Two ways to restore balance ──────────────────────────────────
export function TwoPaths({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const T = TWO_PATHS;
  const node = (x: number, y: number, w: number, n: typeof T.nourishing, fill: string) => (
    <g>
      <rect x={x} y={y} width={w} height="54" rx="10" fill={fill} stroke="var(--line-strong)" strokeWidth="1.2" />
      <text x={x + w / 2} y={y + 18} textAnchor="middle" style={{ ...label, fontSize: 12.5 }}>{l(n.name)}</text>
      <text x={x + w / 2} y={y + 32} textAnchor="middle" lang={lang} style={{ ...iast, fontSize: 11.5 }}>{sa(n, l(n.name))}</text>
      <text x={x + w / 2} y={y + 46} textAnchor="middle" style={{ ...note, fontSize: 10.5 }}>{l(n.text)}</text>
    </g>
  );
  const COL = 168;
  const TOP = 168;
  const ROW = 15;
  const plus = wrap(l(T.plus), 26);
  const listTop = TOP + 76;
  const bottom = listTop + T.seven.length * ROW + plus.length * 13 + 44;
  const column = (x: number, n: typeof T.purifying, items: typeof T.five, tag: string, tint: string, extra: string[]) => (
    <g>
      <rect x={x} y={TOP} width={COL} height={bottom - TOP} rx="12" fill={tint} stroke="var(--line-strong)" strokeWidth="1.2" />
      <text x={x + 14} y={TOP + 22} style={{ ...label, fontSize: 13 }}>{l(n.name)}</text>
      <text x={x + 14} y={TOP + 38} lang={lang} style={{ ...iast, fontSize: 12 }}>{sa(n, l(n.name))}</text>
      <text x={x + 14} y={TOP + 54} style={{ ...note, fontSize: 11 }}>{l(n.text)}</text>
      <path d={`M${x + 12} ${TOP + 62}H${x + COL - 12}`} stroke="var(--line-strong)" strokeWidth="1" />
      {items.map((it, k) => (
        <g key={it.en}>
          <circle cx={x + 18} cy={listTop + k * ROW - 4} r="2.2" fill={INK} />
          <text x={x + 26} y={listTop + k * ROW} style={{ ...body, fontSize: 11 }}>{l(it)}</text>
        </g>
      ))}
      {extra.length > 0 && <Lines lines={extra} x={x + 14} y={listTop + items.length * ROW + 4} dy={13} style={{ ...note, fontSize: 10.5 }} />}
      <rect x={x + 10} y={bottom - 32} width={COL - 20} height="22" rx="11" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
      <text x={x + COL / 2} y={bottom - 17} textAnchor="middle" style={{ ...label, fontSize: 11 }}>{tag}</text>
    </g>
  );
  return (
    <svg viewBox={`0 0 360 ${bottom + 8}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="180" y="18" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(T.title)}</text>
      <rect x="125" y="30" width="110" height="26" rx="13" fill="var(--surface)" stroke={INK} strokeWidth="1.3" />
      <text x="180" y="47" textAnchor="middle" style={{ ...label, fontSize: 12.5 }}>{l(T.treatment)}</text>
      <path d="M180 56V68H83V82" fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.6" />
      <path d="M180 68H277V82" fill="none" stroke="var(--indigo)" strokeWidth="1.6" />
      {node(8, 82, 150, T.nourishing, 'var(--turmeric-tint)')}
      {node(202, 82, 150, T.lightening, 'var(--indigo-tint)')}
      <path d="M277 136V150H92V168M277 150H268V168" fill="none" stroke="var(--indigo)" strokeWidth="1.6" />
      {column(8, T.purifying, T.five, l(T.clinic), 'var(--kumkum-tint)', [])}
      {column(184, T.pacifying, T.seven, l(T.home), 'var(--neem-tint)', plus)}
    </svg>
  );
}

// ── 18.2 The three phases of panchakarma ──────────────────────────────
export function PanchakarmaPhases({ alt }: DiagramProps) {
  const l = useL();
  const { hi, sa, lang } = useSanskrit();
  // In Hindi the closing step usually already names rasayana (रसायन), so the Sanskrit is not repeated after it.
  const rasayana = hi && l(PHASES_DIAGRAM.then).includes(sa(PHASES_DIAGRAM.rasayana)) ? '' : sa(PHASES_DIAGRAM.rasayana);
  const D = PHASES_DIAGRAM;
  const [pre, main, post] = PHASES;
  const panel = (y: number, h: number, p: typeof pre, fill: string, side?: string) => (
    <g>
      <rect x="8" y={y} width="344" height={h} rx="12" fill={fill} stroke="var(--line-strong)" strokeWidth="1.2" />
      <text x="22" y={y + 21} style={{ ...label, fontSize: 13 }}>{l(p!.name)}</text>
      <text x="22" y={y + 36} lang={lang} style={{ ...iast, fontSize: 11.5 }}>{sa(p!, l(p!.name))}</text>
      {side && <text x="338" y={y + 21} textAnchor="end" style={{ ...note, fontSize: 10.5 }}>{side}</text>}
    </g>
  );
  const grid = (y: number, items: typeof D.pre, numbered: boolean) =>
    items.map((it, k) => {
      const cx = k % 2 === 0 ? 30 : 190;
      const cy = y + Math.floor(k / 2) * 20;
      return (
        <g key={it.en}>
          {numbered ? (
            <>
              <circle cx={cx} cy={cy - 4} r="7.5" fill="var(--surface)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
              <text x={cx} y={cy} textAnchor="middle" style={{ ...label, fontSize: 9.5 }}>{k + 1}</text>
            </>
          ) : (
            <circle cx={cx} cy={cy - 4} r="2.4" fill={INK} />
          )}
          <text x={cx + 13} y={cy} style={{ ...body, fontSize: 11 }}>{l(it)}</text>
        </g>
      );
    });
  const y1 = 30;
  const h1 = 92;
  const y2 = y1 + h1 + 22;
  const h2 = 112;
  const y3 = y2 + h2 + 22;
  const h3 = 116;
  const y4 = y3 + h3 + 22;
  const stairs = D.post.map((it, k) => {
    const w = 76;
    const x = 22 + k * (w + 6);
    const h = 26 + k * 8;
    const base = y3 + h3 - 12;
    const lines = wrap(l(it), 10);
    return (
      <g key={it.en}>
        <rect x={x} y={base - h} width={w} height={h} rx="5" fill="var(--surface)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
        <Lines lines={lines} x={x + w / 2} y={base - h / 2 + 4 - ((lines.length - 1) * 12) / 2} dy={12} anchor="middle" style={{ ...body, fontSize: 10.5 }} />
      </g>
    );
  });
  return (
    <svg viewBox={`0 0 360 ${y4 + 40}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="180" y="18" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(D.title)}</text>
      {panel(y1, h1, pre, 'var(--sandal-tint)')}
      {grid(y1 + 60, D.pre, true)}
      <path d={arrowDown(180, y1 + h1 + 2, y2 - 2)} fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {panel(y2, h2, main, 'var(--indigo-tint)', l(D.mainNote))}
      {grid(y2 + 60, D.main, false)}
      <path d={arrowDown(180, y2 + h2 + 2, y3 - 2)} fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {panel(y3, h3, post, 'var(--neem-tint)', l(D.postNote))}
      {stairs}
      <path d={arrowDown(180, y3 + h3 + 2, y4 - 2)} fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="90" y={y4} width="180" height="30" rx="15" fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.3" />
      <text x="180" y={y4 + 19} textAnchor="middle" style={{ ...label, fontSize: 12 }}>
        {l(D.then)}{rasayana && <tspan lang={lang} style={{ ...iast, fontSize: 11.5 }}> ({rasayana})</tspan>}
      </text>
    </svg>
  );
}

// ── 18.3 What goes into kitchari ──────────────────────────────────────
export function KitchariBowl({ alt }: DiagramProps) {
  const l = useL();
  const B = BOWL_DIAGRAM;
  const L = 16;
  const R = 194;
  const top = 172;
  const ratio = wrap(l(B.ratio), 27);
  const water = wrap(l(B.water), 27);
  const fatNote = wrap(l(B.fatNote), 26);
  const spiceTop = top + 30 + 18 + fatNote.length * 13 + 16;
  const SPICE_FILL = ['var(--sandal-strong)', 'var(--ink-subtle)', 'var(--turmeric)', 'var(--sandal)'];
  const baseEnd = top + 56 + ratio.length * 13 + water.length * 13;
  const thenTop = Math.max(baseEnd, spiceTop + 18 + B.spiceNames.length * 16) + 14;
  const then = [
    { text: l(B.veg), fill: 'var(--neem)' },
    { text: l(B.salt), fill: 'var(--surface)' },
    { text: l(B.finish), fill: 'var(--neem-tint)' },
  ];
  const noteLines = wrap(l(B.note), 56);
  const end = thenTop + 18 + then.length * 17 + 10 + noteLines.length * 14;
  return (
    <svg viewBox={`0 0 360 ${end + 6}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="180" y="18" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(B.title)}</text>
      {/* steam */}
      {[150, 180, 210].map((x) => (
        <path key={x} d={`M${x} 64c-6-8 6-14 0-22s6-14 0-20`} fill="none" stroke="var(--ink-subtle)" strokeWidth="1.4" strokeLinecap="round" />
      ))}
      {/* the bowl and the kitchari in it */}
      <path d="M94 78h172c0 40-38 66-86 66s-86-26-86-66Z" fill="var(--surface)" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <ellipse cx="180" cy="78" rx="86" ry="11" fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.5" />
      <path d="M110 80q20-8 40 0t40 0t40 0" fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
      {[[128, 76, 'var(--neem)'], [150, 82, 'var(--kumkum)'], [176, 74, 'var(--neem)'], [198, 82, 'var(--kumkum)'], [222, 76, 'var(--neem)'], [240, 80, 'var(--neem)']].map(([x, y, c]) => (
        <circle key={`${x}-${y}`} cx={x as number} cy={y as number} r="2.6" fill={c as string} />
      ))}
      <path d="M160 144h40l-5 10h-30Z" fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M88 76c-10 4-10 12 0 14M272 76c10 4 10 12 0 14" fill="none" stroke="var(--line-strong)" strokeWidth="1.2" />

      {/* the base */}
      <text x={L} y={top} style={head}>{l(B.base).toLocaleUpperCase()}</text>
      <ellipse cx={L + 5} cy={top + 18} rx="4.5" ry="3.2" fill="var(--turmeric)" stroke={INK} strokeWidth=".9" />
      <ellipse cx={L + 13} cy={top + 20} rx="4.5" ry="3.2" fill="var(--turmeric)" stroke={INK} strokeWidth=".9" />
      <text x={L + 24} y={top + 22} style={{ ...body, fontSize: 11.5 }}>{l(B.dal)}</text>
      <path d={`M${L + 1} ${top + 39}l8-4M${L + 9} ${top + 41}l8-4`} stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <path d={`M${L + 1} ${top + 39}l8-4M${L + 9} ${top + 41}l8-4`} stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      <text x={L + 24} y={top + 42} style={{ ...body, fontSize: 11.5 }}>{l(B.rice)}</text>
      <Lines lines={ratio} x={L} y={top + 62} dy={13} style={{ ...note, fontSize: 10.5 }} />
      <Lines lines={water} x={L} y={top + 62 + ratio.length * 13} dy={13} style={{ ...note, fontSize: 10.5 }} />

      {/* the fat, and the spices sizzled first */}
      <text x={R} y={top} style={head}>{l(B.fatHead).toLocaleUpperCase()}</text>
      <path d={`M${R + 7} ${top + 10}c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z`} fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1" />
      <text x={R + 20} y={top + 22} style={{ ...body, fontSize: 11.5 }}>{l(B.fat)}</text>
      <Lines lines={fatNote} x={R} y={top + 40} dy={13} style={{ ...note, fontSize: 10.5 }} />
      <text x={R} y={spiceTop} style={head}>{l(B.spices).toLocaleUpperCase()}</text>
      {B.spiceNames.map((s, k) => (
        <g key={s.en}>
          <circle cx={R + 5} cy={spiceTop + 14 + k * 16} r="4" fill={SPICE_FILL[k]} stroke={INK} strokeWidth=".9" />
          <text x={R + 16} y={spiceTop + 18 + k * 16} style={{ ...body, fontSize: 11.5 }}>{l(s)}</text>
        </g>
      ))}

      {/* then */}
      <path d={`M${L} ${thenTop - 12}H344`} stroke="var(--line)" strokeWidth="1" />
      <text x={L} y={thenTop + 4} style={head}>{l(B.vegHead).toLocaleUpperCase()}</text>
      {then.map((t, k) => (
        <g key={t.text}>
          <circle cx={L + 5} cy={thenTop + 18 + k * 17} r="4" fill={t.fill} stroke={INK} strokeWidth=".9" />
          <text x={L + 16} y={thenTop + 22 + k * 17} style={{ ...body, fontSize: 11.5 }}>{t.text}</text>
        </g>
      ))}
      <Lines lines={noteLines} x={L} y={thenTop + 30 + then.length * 17} dy={14} style={{ ...note, fontSize: 11 }} />
    </svg>
  );
}

// ── 18.4 The rasayana wheel ───────────────────────────────────────────
export function RasayanaSpokes({ alt }: DiagramProps) {
  const l = useL();
  const D = SPOKES_DIAGRAM;
  const cx = 180;
  const cy = 156;
  const HUB = 26;
  const RIM = 64;
  const rad = (k: number) => (k * Math.PI) / 3;
  const at = (r: number, k: number) => ({ x: cx + r * Math.sin(rad(k)), y: cy - r * Math.cos(rad(k)) });
  const rim = wrap(l(D.rim), 56);
  const weekY = cy + RIM + 92;
  return (
    <svg viewBox={`0 0 360 ${weekY + 22 + rim.length * 14}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="180" y="18" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(D.title)}</text>
      <circle cx={cx} cy={cy} r={RIM} fill="var(--paper-sunk)" stroke="var(--line-strong)" strokeWidth="2" />
      {SPOKES.map((s, k) => {
        const a = at(HUB, k);
        const b = at(RIM, k);
        const side = k === 0 || k === 3 ? 'middle' : k < 3 ? 'start' : 'end';
        const lines = wrap(l(D.examples[s.id]), side === 'middle' ? 26 : 19);
        const p = at(RIM + 12, k);
        const blockH = (lines.length + 1) * 12.5;
        const x = side === 'start' ? p.x + 2 : side === 'end' ? p.x - 2 : p.x;
        const y = k === 0 ? p.y - blockH + 4 : k === 3 ? p.y + 12 : p.y - blockH / 2 + 10;
        return (
          <g key={s.id}>
            <path d={`M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`} stroke={s.colour} strokeWidth="4" strokeLinecap="round" />
            <circle cx={b.x} cy={b.y} r="6" fill={s.colour} stroke={INK} strokeWidth="1.2" />
            <text x={x} y={y} textAnchor={side} style={{ ...label, fontSize: 12 }}>{l(s.name)}</text>
            <Lines lines={lines} x={x} y={y + 13} dy={12.5} anchor={side} style={{ ...note, fontSize: 10.5 }} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={HUB} fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.4" />
      <path d={`M${cx} ${cy - 19}c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14Z`} fill="var(--turmeric)" stroke={INK} strokeWidth="1.1" />
      <text x={cx} y={cy + 16} textAnchor="middle" style={{ ...label, fontSize: 11 }}>{l(D.hub)}</text>
      {Array.from({ length: 7 }, (_, k) => (
        <circle key={k} cx={cx - 66 + k * 22} cy={weekY} r="7" fill={k < 5 ? 'var(--turmeric-tint)' : 'var(--surface)'} stroke="var(--line-strong)" strokeWidth="1.2" />
      ))}
      <Lines lines={rim} x={cx} y={weekY + 26} dy={14} anchor="middle" style={{ ...note, fontSize: 11 }} />
    </svg>
  );
}
