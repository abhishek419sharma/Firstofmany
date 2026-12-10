/**
 * Module 5 diagrams: the thirteen fires from a meal to the tissues, the four states of agni as four flames, how
 * ama forms, and kitchen spices for each kind of fire. Every label comes from content (visuals/m05.ts).
 */
import { useL, useSanskrit } from '@/app/hooks';
import { AGNI_CASCADE, AGNI_STATES, AMA_FORMS, FOUR_FLAMES, SPICE_AGNI, type SpiceRow } from '@/content/visuals/m05';
import { TENDENCIES, type AgniState } from '@/engine/agni';
import { AGNI_FLAME, Flame } from '@/art/flame';
import type { DiagramProps } from './registry';
import { head, iast, INK, label, note, wrap } from './kit';

/** A short downward arrow. */
function Down({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g stroke="var(--ink-muted)" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x} ${y1}V${y2}`} />
      <path d={`M${x - 4} ${y2 - 5}L${x} ${y2}L${x + 4} ${y2 - 5}`} />
    </g>
  );
}

const big = { fontFamily: 'var(--f-display)', fontWeight: 600, fontSize: 30, fill: 'var(--turmeric-text)' } as const;

// ── 5.1 From a meal to the tissues ────────────────────────────────────
export function AgniCascade({ alt }: DiagramProps) {
  const l = useL();
  const five = [104, 142, 180, 218, 256];
  const seven = [60, 100, 140, 180, 220, 260, 300];
  return (
    <svg viewBox="0 0 360 436" role="img" aria-label={alt} style={{ maxWidth: 440, margin: '0 auto' }}>
      <text x="180" y="16" textAnchor="middle" style={head}>{l(AGNI_CASCADE.meal).toUpperCase()}</text>
      <path d="M162 24h36c0 10-8 16-18 16s-18-6-18-16Z" fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      <Down x={180} y1={44} y2={60} />

      <Flame x={180} y={112} height={1.3} width={1.3} />
      <text x="122" y="102" textAnchor="middle" style={big}>1</text>
      <text x="214" y="84" style={{ ...label, fontSize: 14 }}>{l(AGNI_CASCADE.digestive)}</text>
      <text x="214" y="100" style={{ ...note, fontSize: 12.5 }}>{l(AGNI_CASCADE.digestiveNote)}</text>
      <g stroke="var(--ink-muted)" strokeWidth="1.3" fill="none" strokeLinecap="round">
        <path d="M200 108L258 124" strokeDasharray="3 3" />
        <path d="M252 119l6 5-8 2" />
      </g>
      <text x="264" y="130" style={{ ...label, fontWeight: 500, fontSize: 12.5, fill: 'var(--ink-muted)' }}>{l(AGNI_CASCADE.waste)}</text>
      <Down x={180} y1={118} y2={136} />
      <text x="180" y="152" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(AGNI_CASCADE.essence)}</text>
      <Down x={180} y1={160} y2={180} />

      {five.map((x) => <Flame key={x} x={x} y={222} height={0.62} width={0.62} outer="var(--sandal)" inner="var(--turmeric-tint)" />)}
      <text x="58" y="218" textAnchor="middle" style={big}>5</text>
      <text x="180" y="242" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(AGNI_CASCADE.elemental)}</text>
      <text x="180" y="258" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(AGNI_CASCADE.elementalNote)}</text>
      <Down x={180} y1={264} y2={282} />

      <path d="M52 326H306" stroke="var(--line-strong)" strokeWidth="1" />
      <path d="M301 322l6 4-6 4" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
      {seven.map((x) => <Flame key={x} x={x} y={322} height={0.55} width={0.55} outer="var(--kumkum-tint)" inner="var(--turmeric-tint)" />)}
      <text x="24" y="318" textAnchor="middle" style={big}>7</text>
      {AGNI_CASCADE.tissues.map((t, i) => (
        <text key={i} x={seven[i]} y={i % 2 ? 358 : 343} textAnchor="middle" style={{ ...label, fontWeight: 500, fontSize: 12 }}>{l(t)}</text>
      ))}
      <text x="180" y="383" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(AGNI_CASCADE.tissue)}</text>
      <text x="180" y="399" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(AGNI_CASCADE.tissueNote)}</text>
      <text x="180" y="428" textAnchor="middle" style={{ ...label, fontSize: 15, fill: 'var(--turmeric-text)' }}>{l(AGNI_CASCADE.total)}</text>
    </svg>
  );
}

// ── 5.2 The four flames ───────────────────────────────────────────────

export function FourFlames({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const states: AgniState[] = ['sama', ...TENDENCIES];
  return (
    <svg viewBox="0 0 360 384" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {states.map((s, i) => {
        const cx = i % 2 ? 270 : 90;
        const top = i < 2 ? 0 : 192;
        const base = top + 80;
        const shape = AGNI_FLAME[s];
        const info = AGNI_STATES[s];
        const meal = wrap(l(FOUR_FLAMES.meal[s]), 22);
        return (
          <g key={s}>
            <path d={`M${cx - 40} ${base + 1}H${cx + 40}`} stroke="var(--line-strong)" strokeWidth="1.2" />
            <g transform={shape.skew ? `translate(${cx} ${base}) skewX(${shape.skew}) translate(${-cx} ${-base})` : undefined}>
              <Flame x={cx} y={base} height={shape.height} width={shape.width} outer={shape.outer} />
            </g>
            {s === 'vishama' && (
              <>
                <Flame x={cx + 22} y={base - 4} height={0.4} width={0.4} outer="var(--vata-tint)" />
                <Flame x={cx - 24} y={base - 2} height={0.28} width={0.3} outer="var(--vata-tint)" />
              </>
            )}
            {s === 'manda' && <path d={`M${cx - 10} ${base - 30}c-6-6 6-10 0-16M${cx + 8} ${base - 28}c-6-6 6-10 0-16`} fill="none" stroke="var(--ink-subtle)" strokeWidth="1.2" strokeLinecap="round" />}
            <text x={cx} y={base + 22} textAnchor="middle" style={{ ...label, fontSize: 15.5 }}>{l(info.name)}</text>
            <text x={cx} y={base + 39} textAnchor="middle" lang={lang} style={{ ...iast, fontSize: 13.5 }}>{sa(info.sa, l(info.name))}</text>
            {info.dosha && <text x={cx} y={base + 55} textAnchor="middle" style={{ ...note, fontSize: 13 }}>{l(info.dosha)}</text>}
            {meal.map((line, j) => (
              <text key={j} x={cx} y={base + (info.dosha ? 73 : 58) + j * 15.5} textAnchor="middle" style={{ ...label, fontWeight: 400, fontSize: 13 }}>{line}</text>
            ))}
          </g>
        );
      })}
      <path d="M180 10V370M14 186H346" stroke="var(--line)" strokeWidth="1" />
    </svg>
  );
}

// ── 5.3 How ama forms ─────────────────────────────────────────────────
export function AmaForms({ alt }: DiagramProps) {
  const l = useL();
  let y = 40;
  const causes = AMA_FORMS.causes.map((c) => {
    const lines = wrap(l(c), 40);
    const at = y;
    y += lines.length * 16 + 5;
    return { lines, at };
  });
  const fireY = y + 34;
  const amaY = fireY + 74;
  const amaNote = wrap(l(AMA_FORMS.amaNote), 26);
  const signsY = amaY + 50 + amaNote.length * 15;
  const signs = AMA_FORMS.signs.map((s) => l(s));
  return (
    <svg viewBox={`0 0 360 ${signsY + 100}`} role="img" aria-label={alt} style={{ maxWidth: 440, margin: '0 auto' }}>
      <text x="12" y="20" style={head}>{l(AMA_FORMS.causesHead).toUpperCase()}</text>
      {causes.map(({ lines, at }, i) => (
        <text key={i} x="24" y={at} style={{ ...label, fontWeight: 500, fontSize: 13.5 }}>
          <tspan x="12">·</tspan>
          {lines.map((ln, j) => <tspan key={j} x="24" dy={j === 0 ? 0 : 16}>{ln}</tspan>)}
        </text>
      ))}
      <Down x={180} y1={y - 6} y2={y + 12} />
      <Flame x={130} y={fireY + 12} height={0.62} width={0.9} outer="var(--sandal)" inner="var(--paper-sunk)" />
      <path d={`M124 ${fireY - 22}c-5-5 5-8 0-13`} fill="none" stroke="var(--ink-subtle)" strokeWidth="1.2" />
      <text x="156" y={fireY + 4} style={{ ...label, fontSize: 14.5 }}>{l(AMA_FORMS.fire)}</text>
      <Down x={180} y1={fireY + 20} y2={fireY + 38} />
      <path
        d={`M98 ${amaY - 4}c-8-14 10-26 26-20 10-10 30-6 32 8 14 2 16 22 2 26-4 12-22 12-30 4-10 8-28 4-30-18Z`}
        fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round"
      />
      <path d={`M110 ${amaY + 12}c0 6-2 10 0 14M144 ${amaY + 14}c0 5 2 8 0 12`} fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      <text x="176" y={amaY - 2} style={{ ...label, fontSize: 17 }}>{l(AMA_FORMS.ama)}</text>
      {amaNote.map((ln, j) => <text key={j} x="176" y={amaY + 16 + j * 15} style={{ ...note, fontSize: 13 }}>{ln}</text>)}
      <Down x={180} y1={amaY + 24 + amaNote.length * 15} y2={amaY + 40 + amaNote.length * 15} />
      <text x="12" y={signsY + 4} style={head}>{l(AMA_FORMS.signsHead).toUpperCase()}</text>
      {signs.map((s, i) => {
        const x = i % 2 ? 186 : 12;
        const top = signsY + 16 + Math.floor(i / 2) * 40;
        return (
          <g key={i}>
            <rect x={x} y={top} width="162" height="32" rx="16" fill="var(--paper-sunk)" stroke="var(--line-strong)" strokeWidth="1" />
            <text x={x + 81} y={top + 20.5} textAnchor="middle" style={{ ...label, fontWeight: 500, fontSize: 12.5 }}>{s}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 5.4 Spices for each kind of fire ──────────────────────────────────
function Mark({ x, y, score }: { x: number; y: number; score: 0 | 1 | 2 }) {
  if (score === 2) return <circle cx={x} cy={y} r="8" fill="var(--neem)" stroke={INK} strokeWidth="1" />;
  if (score === 1) {
    return (
      <g>
        <path d={`M${x} ${y - 8}A8 8 0 0 0 ${x} ${y + 8}Z`} fill="var(--neem)" />
        <circle cx={x} cy={y} r="8" fill="none" stroke={INK} strokeWidth="1" />
      </g>
    );
  }
  return <circle cx={x} cy={y} r="7.5" fill="var(--surface)" stroke="var(--ink-subtle)" strokeWidth="1.3" />;
}

export function SpiceAgni({ alt }: DiagramProps) {
  const l = useL();
  const cols: (keyof Pick<SpiceRow, 'irregular' | 'sharp' | 'slow'>)[] = ['irregular', 'sharp', 'slow'];
  const cx = [196, 260, 324];
  const y0 = 46, row = 28;
  const end = y0 + SPICE_AGNI.rows.length * row;
  const noteLines = wrap(l(SPICE_AGNI.note), 54);
  const colHead = { ...head, fontSize: 11.5 };
  return (
    <svg viewBox={`0 0 360 ${end + 60 + noteLines.length * 16}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <text x="12" y="30" style={colHead}>{l(SPICE_AGNI.spice).toUpperCase()}</text>
      {cols.map((c, i) => <text key={c} x={cx[i]} y="30" textAnchor="middle" style={colHead}>{l(SPICE_AGNI.heads[c]).toUpperCase()}</text>)}
      {SPICE_AGNI.rows.map((r, i) => {
        const y = y0 + i * row;
        return (
          <g key={r.id}>
            {i % 2 === 0 && <rect x="4" y={y} width="352" height={row} rx="4" fill="var(--paper-sunk)" />}
            <text x="12" y={y + 19} style={{ ...label, fontWeight: 500, fontSize: 13.5 }}>{l(r.name)}</text>
            {cols.map((c, j) => <Mark key={c} x={cx[j]!} y={y + row / 2} score={r[c]} />)}
          </g>
        );
      })}
      {([2, 1, 0] as const).map((s, i) => {
        const x = [18, 140, 256][i]!;
        return (
          <g key={s}>
            <Mark x={x} y={end + 24} score={s} />
            <text x={x + 14} y={end + 28} style={{ ...label, fontWeight: 500, fontSize: 12 }}>{l(SPICE_AGNI.legend[s]!)}</text>
          </g>
        );
      })}
      {noteLines.map((ln, i) => <text key={i} x="12" y={end + 56 + i * 16} style={{ ...note, fontSize: 12.5 }}>{ln}</text>)}
    </svg>
  );
}
