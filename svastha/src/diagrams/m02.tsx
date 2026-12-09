/**
 * Module 2 diagrams: the elements on their yantras, the ten pairs of qualities, the see-saw of like and opposite,
 * and the map from elements to doshas. Every label comes from content (visuals/m02.ts).
 */
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useL, useSanskrit } from '@/app/hooks';
import type { Dosha } from '@/content/schema';
import { ELEMENT_DOSHA_MAP, ELEMENTS, GUNA_PAIRS, SEESAW, YANTRA_DIAGRAM, type ElementId } from '@/content/visuals/m02';
import { DoshaMark, Yantra } from '@/art/symbols';
import { Sanskrit } from '@/ui/Rich';
import type { DiagramProps } from './registry';
import { head, iast, INK, label, note, wrap } from './kit';

// ── 2.1 The five elements on their yantras ────────────────────────────
export function ElementYantras({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const y = (i: number) => 52 + i * 54;
  return (
    <svg viewBox="0 0 340 300" role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="222" y="18" style={head}>{l(YANTRA_DIAGRAM.sense).toLocaleUpperCase()}</text>
      <text x="284" y="18" style={head}>{l(YANTRA_DIAGRAM.organ).toLocaleUpperCase()}</text>
      {ELEMENTS.map((e, i) => (
        <g key={e.id}>
          {i > 0 && <path d={`M8 ${y(i) - 27}H332`} stroke="var(--line)" strokeWidth="1" strokeDasharray="2 4" />}
          <Yantra id={e.id} cx={32} cy={y(i)} r={19} />
          <text x="66" y={y(i) - 2} style={{ ...label, fontSize: 15 }}>{l(e.name)}</text>
          <text x="66" y={y(i) + 15} lang={lang} style={{ ...iast, fontSize: 12.5 }}>{sa(e.sa, l(e.name))}</text>
          <text x="222" y={y(i) + 5} style={{ ...label, fontWeight: 500, fontSize: 13.5 }}>{l(e.sense)}</text>
          <text x="284" y={y(i) + 5} style={{ ...label, fontWeight: 500, fontSize: 13.5 }}>{l(e.organ)}</text>
        </g>
      ))}
    </svg>
  );
}

// ── 2.2 Ten pairs of opposite qualities ───────────────────────────────
function Beam() {
  return (
    <svg className="gb-beam" viewBox="0 0 64 30" aria-hidden="true" focusable="false">
      <path d="M32 14 24 28h16Z" fill="var(--sandal)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M5 12h54" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="5" cy="12" r="3.2" fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.2" />
      <circle cx="59" cy="12" r="3.2" fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.2" />
    </svg>
  );
}

export function GunaBeams({ alt }: DiagramProps) {
  const l = useL();
  return (
    <ol className="guna-beams" aria-label={alt}>
      {GUNA_PAIRS.map((p) => (
        <li key={p.left.id}>
          <span className="gb-side">
            <b>{l(p.left.name)}</b> <Sanskrit x={p.left.sa} beside={l(p.left.name)} />
            <span className="gb-eg">{l(p.left.example)}</span>
          </span>
          <Beam />
          <span className="gb-side gb-right">
            <b>{l(p.right.name)}</b> <Sanskrit x={p.right.sa} beside={l(p.right.name)} />
            <span className="gb-eg">{l(p.right.example)}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

// ── 2.3 The see-saw of like and opposite ──────────────────────────────
function Weight({ x, y, text, hot }: { x: number; y: number; text: string; hot?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width="48" height="22" rx="4" fill={hot ? 'var(--kumkum-tint)' : 'var(--indigo-tint)'} stroke={INK} strokeWidth="1.4" />
      <text x={x + 24} y={y + 15} textAnchor="middle" style={{ ...label, fontSize: 11.5 }}>{text}</text>
    </g>
  );
}

function SeeSaw({ top, tilt, children }: { top: number; tilt: number; children: ReactNode }) {
  const pivotY = top + 82;
  return (
    <g>
      <path d={`M60 ${pivotY + 24}H280`} stroke="var(--line-strong)" strokeWidth="1.5" />
      <path d={`M170 ${pivotY + 2} 155 ${pivotY + 24}h30Z`} fill="var(--sandal)" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <g transform={`rotate(${tilt} 170 ${pivotY})`}>
        <rect x="68" y={pivotY - 4} width="204" height="7" rx="3" fill="var(--sandal-strong)" stroke={INK} strokeWidth="1.4" />
        {children}
      </g>
    </g>
  );
}

export function LikeAndOpposite({ alt }: DiagramProps) {
  const l = useL();
  const cold = l(SEESAW.cold), hot = l(SEESAW.hot);
  return (
    <svg viewBox="0 0 340 304" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <text x="170" y="22" textAnchor="middle" style={{ ...label, fontSize: 14.5 }}>{l(SEESAW.like)}</text>
      <SeeSaw top={0} tilt={-11}>
        <Weight x={74} y={56} text={cold} />
        <Weight x={74} y={32} text={cold} />
      </SeeSaw>
      <path d="M142 52l-16 0m5-5-5 5 5 5" stroke="var(--kumkum)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="170" y="140" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(SEESAW.likeNote)}</text>
      <path d="M20 156H320" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 4" />
      <text x="170" y="180" textAnchor="middle" style={{ ...label, fontSize: 14.5 }}>{l(SEESAW.opposite)}</text>
      <SeeSaw top={158} tilt={0}>
        <Weight x={74} y={214} text={cold} />
        <Weight x={218} y={214} text={hot} hot />
      </SeeSaw>
      <text x="170" y="296" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(SEESAW.oppositeNote)}</text>
    </svg>
  );
}

// ── 2.4 From elements to doshas ───────────────────────────────────────
const LINKS: { from: ElementId; to: Dosha; lead?: boolean; helper?: boolean }[] = [
  { from: 'space', to: 'vata' },
  { from: 'air', to: 'vata' },
  { from: 'fire', to: 'pitta', lead: true },
  { from: 'water', to: 'pitta', helper: true },
  { from: 'water', to: 'kapha' },
  { from: 'earth', to: 'kapha' },
];

export function ElementsToDoshas({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const ey = (i: number) => 44 + i * 52;
  const dy: Record<Dosha, number> = { vata: 70, pitta: 162, kapha: 226 };
  const index = Object.fromEntries(ELEMENTS.map((e, i) => [e.id, i])) as Record<ElementId, number>;
  const noteLines = wrap(l(ELEMENT_DOSHA_MAP.pittaNote), 34);
  return (
    <svg viewBox="0 0 340 300" role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="14" y="16" style={head}>{l(ELEMENT_DOSHA_MAP.elements).toLocaleUpperCase()}</text>
      <text x="262" y="16" textAnchor="middle" style={head}>{l(ELEMENT_DOSHA_MAP.doshas).toLocaleUpperCase()}</text>
      {LINKS.map((k) => {
        const y1 = ey(index[k.from]), y2 = dy[k.to];
        return (
          <path
            key={`${k.from}-${k.to}`}
            d={`M112 ${y1}C176 ${y1} 180 ${y2} 240 ${y2}`}
            fill="none"
            stroke={`var(--${k.to})`}
            strokeWidth={k.lead ? 3.4 : 2}
            strokeDasharray={k.helper ? '5 4' : undefined}
            strokeLinecap="round"
          />
        );
      })}
      {ELEMENTS.map((e, i) => (
        <g key={e.id}>
          <Yantra id={e.id} cx={30} cy={ey(i)} r={14} sw={1.4} />
          <text x="54" y={ey(i) + 5} style={{ ...label, fontSize: 13.5 }}>{l(e.name)}</text>
        </g>
      ))}
      {(Object.keys(dy) as Dosha[]).map((d) => (
        <g key={d}>
          <DoshaMark dosha={d} cx={262} cy={dy[d]} r={19} />
          <text x="288" y={dy[d] + 5} style={{ ...label, fontSize: 14 }}>{t(`dosha.${d}`)}</text>
        </g>
      ))}
      <path d="M40 286h26" stroke="var(--pitta)" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" />
      <text x="74" y={290 - (noteLines.length - 1) * 14} style={{ ...note, fontSize: 12 }}>
        {noteLines.map((ln, j) => <tspan key={j} x="74" dy={j === 0 ? 0 : 14}>{ln}</tspan>)}
      </text>
    </svg>
  );
}
