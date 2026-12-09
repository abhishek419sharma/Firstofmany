/**
 * Module 19 diagrams: the course as a tree, what to do first, how the personal plan fits together, a habit changed a
 * quarter at a time, and the parts of the certificate. Every label comes from content (visuals/m19).
 */
import { CERT_DIAGRAM, FIRST_DIAGRAM, PLAN_DIAGRAM, QUARTER_DIAGRAM, TREE_DIAGRAM } from '@/content/visuals/m19';
import { certificateSerial } from '@/engine/exam';
import { useL, useNow } from '@/app/hooks';
import { CertificateArt } from '@/interactives/m19/CertificateArt';
import type { DiagramProps } from './registry';
import { INK, head, label, note, wrap } from './kit';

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

// ── 19.1 The course as a tree ─────────────────────────────────────────
export function CourseTree({ alt }: DiagramProps) {
  const l = useL();
  const T = TREE_DIAGRAM;
  const GROUND = 286;
  const clusters = [
    { x: 58, y: 150 },
    { x: 132, y: 112 },
    { x: 228, y: 112 },
    { x: 302, y: 150 },
  ];
  return (
    <svg viewBox="0 0 360 398" role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      {/* soil */}
      <rect x="8" y={GROUND} width="344" height="104" rx="10" fill="var(--paper-sunk)" />
      <path d={`M8 ${GROUND}H352`} stroke="var(--sandal-strong)" strokeWidth="1.6" />
      {/* roots */}
      <g fill="none" stroke="var(--sandal-strong)" strokeWidth="2.2" strokeLinecap="round">
        <path d={`M172 ${GROUND}C160 304 120 314 96 340`} />
        <path d={`M176 ${GROUND}C172 314 160 330 150 356`} />
        <path d={`M184 ${GROUND}C188 314 200 330 210 356`} />
        <path d={`M188 ${GROUND}C200 304 240 314 264 340`} />
      </g>
      <text x="22" y={GROUND + 22} style={{ ...label, fontSize: 12.5 }}>{l(T.roots)}</text>
      <Lines lines={wrap(l(T.rootsWhat), 22)} x={22} y={GROUND + 37} dy={13} style={{ ...note, fontSize: 11 }} />
      <rect x="112" y={GROUND + 76} width="136" height="22" rx="11" fill="var(--surface)" stroke="var(--neem)" strokeWidth="1.3" />
      <text x="180" y={GROUND + 91} textAnchor="middle" style={{ ...label, fontSize: 11.5 }}>{l(T.ground)}</text>
      {/* branches */}
      <g fill="none" stroke="var(--sandal-strong)" strokeWidth="3" strokeLinecap="round">
        <path d="M174 204C150 190 90 186 66 168" />
        <path d="M177 196C168 170 146 150 138 132" />
        <path d="M183 196C192 170 214 150 222 132" />
        <path d="M186 204C210 190 270 186 294 168" />
      </g>
      {/* trunk */}
      <path d={`M160 ${GROUND}C166 260 168 226 170 196H190C192 226 194 260 200 ${GROUND}Z`} fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1.6" />
      <text x="212" y="244" style={{ ...label, fontSize: 12.5 }}>{l(T.trunk)}</text>
      <Lines lines={wrap(l(T.trunkWhat), 20)} x={212} y={259} dy={13} style={{ ...note, fontSize: 11 }} />
      {/* leaves */}
      {clusters.map((c, k) => {
        const lines = wrap(l(T.branches[k]!), 11);
        return (
          <g key={k}>
            <ellipse cx={c.x} cy={c.y} rx="46" ry="30" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1.4" />
            <Lines lines={lines} x={c.x} y={c.y + 4 - ((lines.length - 1) * 13) / 2} dy={13} anchor="middle" style={{ ...label, fontSize: 11.5 }} />
          </g>
        );
      })}
      {/* fruit */}
      <path d="M180 64V78" stroke="var(--neem)" strokeWidth="2" />
      <circle cx="180" cy="46" r="20" fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" strokeWidth="1.8" />
      <path d="M180 26c6-8 14-8 18-4c-6 6-12 6-18 4Z" fill="var(--neem)" />
      <rect x="128" y="74" width="104" height="22" rx="11" fill="var(--surface)" stroke="var(--turmeric-strong)" strokeWidth="1.3" />
      <text x="180" y="89" textAnchor="middle" style={{ ...label, fontSize: 12 }}>{l(T.fruit)}</text>
    </svg>
  );
}

// ── 19.1 First things first ───────────────────────────────────────────
const TIER_FILL = ['var(--kumkum-tint)', 'var(--indigo-tint)', 'var(--turmeric-tint)', 'var(--neem-tint)'];
const TIER_LINE = ['var(--kumkum)', 'var(--indigo)', 'var(--turmeric-strong)', 'var(--neem)'];

export function FirstThingsFirst({ alt }: DiagramProps) {
  const l = useL();
  const D = FIRST_DIAGRAM;
  const top = 34;
  const H = 50;
  const GAP = 8;
  return (
    <svg viewBox={`0 0 360 ${top + D.tiers.length * (H + GAP) + 4}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="180" y="18" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(D.title)}</text>
      {D.tiers.map((tier, k) => {
        const w = 210 + k * 44;
        const x = (360 - w) / 2;
        const y = top + k * (H + GAP);
        return (
          <g key={k}>
            <rect x={x} y={y} width={w} height={H} rx="10" fill={TIER_FILL[k]} stroke={TIER_LINE[k]} strokeWidth={k === D.tiers.length - 1 ? 2.2 : 1.3} />
            <text x="180" y={y + 18} textAnchor="middle" style={{ ...head }}>{l(tier.label).toLocaleUpperCase('en')}</text>
            <text x="180" y={y + 37} textAnchor="middle" style={{ ...label, fontSize: 12.5 }}>{tier.items.map((it) => l(it)).join(' · ')}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 19.2 How the plan fits together ───────────────────────────────────
export function PlanParts({ alt }: DiagramProps) {
  const l = useL();
  const D = PLAN_DIAGRAM;
  const TOP = 40;
  const ROW = 42;
  const W = 116;
  const cy = TOP + (ROW * 5) / 2 - 4;
  const box = (x: number, y: number, text: string, fillC: string, lineC: string) => {
    const lines = wrap(text, 17);
    return (
      <g>
        <rect x={x} y={y} width={W} height="34" rx="8" fill={fillC} stroke={lineC} strokeWidth="1.2" />
        <Lines lines={lines} x={x + W / 2} y={y + (lines.length > 1 ? 14 : 21)} dy={12} anchor="middle" style={{ ...body, fontSize: 10.5 }} />
      </g>
    );
  };
  return (
    <svg viewBox={`0 0 360 ${TOP + ROW * 5 + 44}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x={8 + W / 2} y="22" textAnchor="middle" style={{ ...head }}>{l(D.inputs).toLocaleUpperCase('en')}</text>
      <text x={352 - W / 2} y="22" textAnchor="middle" style={{ ...head }}>{l(D.outputs).toLocaleUpperCase('en')}</text>
      <g fill="none" stroke="var(--line-strong)" strokeWidth="1.2">
        {D.inputItems.map((_, k) => <path key={`i${k}`} d={`M${8 + W} ${TOP + k * ROW + 17}C150 ${TOP + k * ROW + 17} 140 ${cy} 146 ${cy}`} />)}
        {D.outputItems.map((_, k) => <path key={`o${k}`} d={`M214 ${cy}C220 ${cy} 210 ${TOP + k * ROW + 17} ${352 - W} ${TOP + k * ROW + 17}`} />)}
      </g>
      {D.inputItems.map((it, k) => <g key={`ib${k}`}>{box(8, TOP + k * ROW, l(it), 'var(--surface)', 'var(--line-strong)')}</g>)}
      {D.outputItems.map((it, k) => (
        <g key={`ob${k}`}>
          {box(352 - W, TOP + k * ROW, l(it), 'var(--neem-tint)', 'var(--neem)')}
          <path d={`M${352 - W - 6} ${TOP + k * ROW + 13}l6 4-6 4`} fill="none" stroke="var(--line-strong)" strokeWidth="1.2" />
        </g>
      ))}
      <circle cx="180" cy={cy} r="34" fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" strokeWidth="2" />
      <Lines lines={wrap(l(D.centre), 9)} x={180} y={cy + 4} dy={13} anchor="middle" style={{ ...label, fontSize: 12.5 }} />
      <text x="180" y={TOP + ROW * 5 + 26} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{l(D.after)}</text>
    </svg>
  );
}

// ── 19.3 A quarter at a time ──────────────────────────────────────────
export function QuarterLadder({ alt }: DiagramProps) {
  const l = useL();
  const D = QUARTER_DIAGRAM;
  const COL = 68;
  const BAR = 58;
  const base = 168;
  return (
    <svg viewBox="0 0 360 294" role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <g>
        <rect x="70" y="10" width="14" height="12" rx="2" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1" />
        <text x="90" y="20" style={{ ...body, fontSize: 11.5 }}>{l(D.old)}</text>
        <rect x="200" y="10" width="14" height="12" rx="2" fill="var(--neem)" />
        <text x="220" y="20" style={{ ...body, fontSize: 11.5 }}>{l(D.next)}</text>
      </g>
      {D.steps.map((step, k) => {
        const x = 12 + k * COL;
        const y = base - k * 24;
        const share = k / 4;
        const lines = wrap(l(step), 10);
        return (
          <g key={k}>
            <path d={`M${x} ${y + 18}H${x + BAR}`} stroke="var(--line-strong)" strokeWidth="1.2" />
            {k > 0 && <path d={`M${x - 10 + 2} ${y + 42}L${x - 2} ${y + 18}`} stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="3 3" />}
            <rect x={x} y={y} width={BAR} height="16" rx="3" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1" />
            {share > 0 && <rect x={x + BAR * (1 - share)} y={y} width={BAR * share} height="16" rx="3" fill="var(--neem)" />}
            <Lines lines={lines} x={x + BAR / 2} y={y + 32} dy={12} anchor="middle" style={{ ...label, fontSize: 10.5 }} />
          </g>
        );
      })}
      <path d="M8 214H352" stroke="var(--line)" strokeWidth="1" />
      <text x="180" y="234" textAnchor="middle" style={{ ...head }}>{l(D.example).toLocaleUpperCase('en')}</text>
      {D.times.map((tm, k) => (
        <g key={tm}>
          <rect x={12 + k * COL} y="244" width={BAR} height="22" rx="11" fill={k === 4 ? 'var(--neem-tint)' : 'var(--surface)'} stroke={k === 4 ? 'var(--neem)' : 'var(--line-strong)'} strokeWidth="1.1" />
          <text x={12 + k * COL + BAR / 2} y="259" textAnchor="middle" style={{ ...label, fontSize: 11.5 }}>{tm}</text>
        </g>
      ))}
      <text x="180" y="286" textAnchor="middle" style={{ ...note, fontSize: 11.5 }}>{l(D.hold)}</text>
    </svg>
  );
}

// ── 19.4 The parts of the certificate ─────────────────────────────────
export function CertificateParts({ alt }: DiagramProps) {
  const l = useL();
  const { today } = useNow();
  const D = CERT_DIAGRAM;
  const S = 340 / 1123;
  const at = (x: number, y: number) => ({ x: 10 + x * S, y: 8 + y * S });
  const marks: { text: string; x: number; y: number }[] = [
    { text: l(D.title), ...at(262, 225) },
    { text: l(D.name), ...at(300, 385) },
    { text: l(D.what), ...at(232, 460) },
    { text: l(D.date), ...at(100, 640) },
    { text: l(D.serial), ...at(1023, 640) },
    { text: l(D.seal), ...at(640, 78) },
    { text: l(D.line), ...at(250, 716) },
  ];
  const sample = l(D.sample);
  return (
    <svg viewBox="0 0 360 386" role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      <CertificateArt name={sample} issuedAt={today} serial={certificateSerial(today, sample, 0)} frame={{ x: 10, y: 8, width: 340 }} />
      <rect x="10" y="8" width="340" height={794 * S} fill="none" stroke="var(--line-strong)" strokeWidth="1" />
      {marks.map((m, k) => (
        <g key={k}>
          <circle cx={m.x} cy={m.y} r="8.5" fill="var(--indigo)" stroke="var(--surface)" strokeWidth="1.5" />
          <text x={m.x} y={m.y + 3.6} textAnchor="middle" style={{ ...label, fontSize: 10, fill: 'var(--on-solid)' }}>{k + 1}</text>
        </g>
      ))}
      {marks.map((m, k) => (
        <g key={`k${k}`}>
          <circle cx="22" cy={270 + k * 16} r="7" fill="var(--indigo)" />
          <text x="22" y={273.4 + k * 16} textAnchor="middle" style={{ ...label, fontSize: 9, fill: 'var(--on-solid)' }}>{k + 1}</text>
          <text x="36" y={274 + k * 16} style={{ ...body, fontSize: 11.5 }}>{m.text}</text>
        </g>
      ))}
    </svg>
  );
}
