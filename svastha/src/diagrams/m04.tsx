/**
 * Module 4 diagrams: how to read a triangle chart, nature and state (a triangle and a river), how the assessment
 * score is calculated, and the learner's own triangle. Every label comes from content (visuals/m04.ts).
 */
import { useTranslation } from 'react-i18next';
import { useL } from '@/app/hooks';
import type { Dosha, DoshaVector } from '@/content/schema';
import { PRAKRITI_QUESTIONS } from '@/content/assessment/prakriti';
import { VIKRITI_QUESTIONS } from '@/content/assessment/vikriti';
import { DOMAIN_NAMES, NATURE_DIAGRAM, SCORE_WEIGHTS, TRIANGLE_READING, YOUR_TRIANGLE } from '@/content/visuals/m04';
import { DOMAIN_WEIGHT, type Domain } from '@/engine/scoring';
import { toPoint, TRI_HEIGHT } from '@/engine/ternary';
import { useProfile } from '@/store/profile';
import { TriangleChart, TriangleKey, type Marker } from '@/ui/TriangleChart';
import type { DiagramProps } from './registry';
import { withStop } from '@/i18n/hindi';
import { head, label, note, wrap } from './kit';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

// ── 4.1 Reading a triangle chart ──────────────────────────────────────
export function TriangleReading({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const side = 250, ox = 55, oy = 40;
  const at = (v: DoshaVector) => {
    const p = toPoint(v);
    return { x: ox + p.x * side, y: oy + p.y * side };
  };
  const e = TRIANGLE_READING.example;
  const pt = at(e);
  // From the point, along a line of equal share, to the edge where that dosha's scale runs.
  const ends: Record<Dosha, DoshaVector> = {
    vata: { vata: e.vata, pitta: 100 - e.vata, kapha: 0 },
    pitta: { vata: 0, pitta: e.pitta, kapha: 100 - e.pitta },
    kapha: { vata: 100 - e.kapha, pitta: 0, kapha: e.kapha },
  };
  const corners: Record<Dosha, DoshaVector> = { vata: { vata: 100, pitta: 0, kapha: 0 }, pitta: { vata: 0, pitta: 100, kapha: 0 }, kapha: { vata: 0, pitta: 0, kapha: 100 } };
  const tri = DOSHAS.map((d) => at(corners[d]));
  const grid: string[] = [];
  for (const s of [20, 40, 60, 80]) {
    const r = 100 - s;
    for (const [a, b] of [
      [{ vata: s, pitta: r, kapha: 0 }, { vata: s, pitta: 0, kapha: r }],
      [{ vata: r, pitta: s, kapha: 0 }, { vata: 0, pitta: s, kapha: r }],
      [{ vata: r, pitta: 0, kapha: s }, { vata: 0, pitta: r, kapha: s }],
    ] as [DoshaVector, DoshaVector][]) {
      const p = at(a), q = at(b);
      grid.push(`M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${q.x.toFixed(1)} ${q.y.toFixed(1)}`);
    }
  }
  const endLabel: Record<Dosha, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
    vata: { dx: 8, dy: 4, anchor: 'start' },
    pitta: { dx: 0, dy: 18, anchor: 'middle' },
    kapha: { dx: -8, dy: 4, anchor: 'end' },
  };
  const bottom = oy + side * TRI_HEIGHT;
  return (
    <svg viewBox="0 0 360 400" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <path d={`M${tri.map((p) => `${p.x} ${p.y}`).join('L')}Z`} fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.2" />
      <path d={grid.join('')} fill="none" stroke="var(--line-strong)" strokeWidth="0.6" strokeDasharray="2 3" opacity="0.7" />
      <text x={ox + side / 2} y={oy - 14} textAnchor="middle" style={{ ...label, fontSize: 13, fill: 'var(--vata-text)' }}>{t('dosha.vata')} 100%</text>
      <text x={ox - 4} y={bottom + 34} textAnchor="start" style={{ ...label, fontSize: 13, fill: 'var(--kapha-text)' }}>{t('dosha.kapha')} 100%</text>
      <text x={ox + side + 4} y={bottom + 34} textAnchor="end" style={{ ...label, fontSize: 13, fill: 'var(--pitta-text)' }}>{t('dosha.pitta')} 100%</text>
      {DOSHAS.map((d) => {
        const q = at(ends[d]);
        const lb = endLabel[d];
        return (
          <g key={d}>
            <path d={`M${pt.x} ${pt.y}L${q.x} ${q.y}`} stroke={`var(--${d})`} strokeWidth="2" strokeDasharray="5 3" />
            <circle cx={q.x} cy={q.y} r="3" fill={`var(--${d})`} />
            <text x={q.x + lb.dx} y={q.y + lb.dy} textAnchor={lb.anchor} style={{ ...label, fontSize: 12.5, fill: `var(--${d}-text)` }}>
              {t(`dosha.${d}`)} {e[d]}%
            </text>
          </g>
        );
      })}
      <circle cx={pt.x} cy={pt.y} r="7" fill="var(--ink)" stroke="var(--surface)" strokeWidth="2" />
      <text x={pt.x + 10} y={pt.y - 10} style={{ ...note, fontSize: 13 }}>{l(TRIANGLE_READING.point)}</text>
      {TRIANGLE_READING.steps.map((s, i) => (
        <text key={i} x="18" y={bottom + 64 + i * 19} style={{ ...label, fontWeight: 400, fontSize: 12.5 }}>
          <tspan style={{ fontWeight: 700 }}>{i + 1}. </tspan>
          {l(s)}
        </text>
      ))}
    </svg>
  );
}

// ── 4.2 Nature and now ────────────────────────────────────────────────
function River({ x, y, flood, title, sub }: { x: number; y: number; flood: boolean; title: string; sub: string }) {
  const w = 160, h = 120;
  const water = flood
    ? `M${x} ${y + 30} C${x + 40} ${y + 18} ${x + 70} ${y + 40} ${x + 100} ${y + 26} S${x + 150} ${y + 20} ${x + w} ${y + 30} L${x + w} ${y + 100} C${x + 120} ${y + 108} ${x + 80} ${y + 92} ${x + 40} ${y + 104} S${x + 10} ${y + 98} ${x} ${y + 102} Z`
    : `M${x} ${y + 52} C${x + 40} ${y + 40} ${x + 70} ${y + 70} ${x + 100} ${y + 56} S${x + 150} ${y + 48} ${x + w} ${y + 56} L${x + w} ${y + 74} C${x + 120} ${y + 66} ${x + 80} ${y + 88} ${x + 40} ${y + 76} S${x + 10} ${y + 70} ${x} ${y + 74} Z`;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="var(--kapha-tint)" opacity="0.35" />
      {/* banks */}
      <path d={`M${x} ${y + 44} C${x + 40} ${y + 32} ${x + 70} ${y + 62} ${x + 100} ${y + 48} S${x + 150} ${y + 40} ${x + w} ${y + 48}`} fill="none" stroke="var(--sandal-strong)" strokeWidth="1.6" />
      <path d={`M${x} ${y + 82} C${x + 40} ${y + 70} ${x + 70} ${y + 96} ${x + 100} ${y + 82} S${x + 150} ${y + 74} ${x + w} ${y + 82}`} fill="none" stroke="var(--sandal-strong)" strokeWidth="1.6" />
      <path d={water} fill="var(--vata)" opacity={flood ? 0.45 : 0.35} />
      {flood && (
        <g stroke="var(--ink-muted)" strokeWidth="1.2" fill="none" strokeLinecap="round">
          <path d={`M${x + 30} ${y + 20} q6 -5 12 0 t12 0`} />
          <path d={`M${x + 110} ${y + 104} q6 -5 12 0 t12 0`} />
        </g>
      )}
      <text x={x + w / 2} y={y + h + 18} textAnchor="middle" style={{ ...label, fontSize: 12.5 }}>{title}</text>
      <text x={x + w / 2} y={y + h + 34} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{sub}</text>
    </g>
  );
}

export function NatureAndNow({ alt }: DiagramProps) {
  const l = useL();
  const { t } = useTranslation();
  const names = { vata: t('dosha.vata'), pitta: t('dosha.pitta'), kapha: t('dosha.kapha') };
  return (
    <div role="img" aria-label={alt} className="nature-diagram">
      <div aria-hidden="true">
        <TriangleChart
          title={l(NATURE_DIAGRAM.nature)}
          names={names}
          markers={[{ percent: NATURE_DIAGRAM.example.nature, kind: 'dot' }, { percent: NATURE_DIAGRAM.example.now, kind: 'ring' }]}
          regionLabels={false}
        />
        <TriangleKey items={[{ kind: 'dot', text: l(NATURE_DIAGRAM.nature) }, { kind: 'ring', text: l(NATURE_DIAGRAM.now) }]} />
        <svg viewBox="0 0 360 180" style={{ marginTop: 10 }}>
          <River x={12} y={6} flood={false} title={l(NATURE_DIAGRAM.course)} sub={l(NATURE_DIAGRAM.courseNote)} />
          <River x={188} y={6} flood title={l(NATURE_DIAGRAM.flood)} sub={l(NATURE_DIAGRAM.floodNote)} />
        </svg>
      </div>
    </div>
  );
}

// ── 4.3 How your score is calculated ──────────────────────────────────
const BODY: Domain[] = ['frame', 'skin-hair', 'appetite-digestion', 'elimination', 'sleep', 'temperature', 'energy-activity'];
const MIND: Domain[] = ['mind', 'emotions', 'speech-memory'];

export function ScoreWeights({ alt }: DiagramProps) {
  const l = useL();
  const count = (d: Domain) => ({ p: PRAKRITI_QUESTIONS.filter((q) => q.domain === d).length, v: VIKRITI_QUESTIONS.filter((q) => q.domain === d).length });
  const row = 24;
  const x0 = 150, barMax = 120;
  let y = 46;
  const rows: { d: Domain; y: number; group?: string }[] = [];
  for (const [title, ds] of [[l(SCORE_WEIGHTS.body), BODY], [l(SCORE_WEIGHTS.mindGroup), MIND]] as [string, Domain[]][]) {
    rows.push({ d: ds[0]!, y, group: title });
    y += 20;
    for (const d of ds) {
      rows.push({ d, y });
      y += row;
    }
    y += 6;
  }
  const formula = wrap(l(SCORE_WEIGHTS.formula), 52);
  return (
    <svg viewBox={`0 0 360 ${y + 44 + formula.length * 17 + SCORE_WEIGHTS.rules.length * 18}`} role="img" aria-label={alt} style={{ maxWidth: 480, margin: '0 auto' }}>
      <text x="12" y="22" style={head}>{l(SCORE_WEIGHTS.title).toUpperCase()}</text>
      <text x={x0} y="40" style={{ ...note, fontSize: 11.5 }}>{l(SCORE_WEIGHTS.weight)}</text>
      <text x="348" y="40" textAnchor="end" style={{ ...note, fontSize: 11.5 }}>{l(SCORE_WEIGHTS.questions)}</text>
      {rows.map((r, i) =>
        r.group ? (
          <text key={`g${i}`} x="12" y={r.y + 12} style={{ ...head, fontSize: 10 }}>{r.group.toUpperCase()}</text>
        ) : (
          <g key={r.d}>
            <text x="12" y={r.y + 14} style={{ ...label, fontWeight: 500, fontSize: 12.5 }}>{l(DOMAIN_NAMES[r.d])}</text>
            <rect x={x0} y={r.y + 4} width={(DOMAIN_WEIGHT[r.d] / 1.5) * barMax} height="13" rx="3" fill={DOMAIN_WEIGHT[r.d] > 1 ? 'var(--sandal)' : DOMAIN_WEIGHT[r.d] < 1 ? 'var(--vata)' : 'var(--kapha)'} opacity="0.75" />
            <text x={x0 + (DOMAIN_WEIGHT[r.d] / 1.5) * barMax + 6} y={r.y + 15} style={{ ...label, fontSize: 12 }}>× {DOMAIN_WEIGHT[r.d]}</text>
            <text x="348" y={r.y + 15} textAnchor="end" style={{ ...label, fontWeight: 500, fontSize: 12 }}>{count(r.d).p} + {count(r.d).v}</text>
          </g>
        ),
      )}
      {formula.map((line, i) => (
        <text key={i} x="12" y={y + 14 + i * 17} style={{ ...label, fontWeight: 400, fontSize: 12.5 }}>{line}</text>
      ))}
      {SCORE_WEIGHTS.rules.map((r, i) => (
        <text key={i} x="12" y={y + 22 + formula.length * 17 + i * 18} style={{ ...label, fontSize: 12.5 }}>· {l(r)}</text>
      ))}
      <text x="12" y={y + 30 + formula.length * 17 + SCORE_WEIGHTS.rules.length * 18} style={{ ...note, fontSize: 11.5 }}>{l(SCORE_WEIGHTS.countNote)}</text>
    </svg>
  );
}

// ── 4.4 Your triangle ─────────────────────────────────────────────────
export function YourTriangle({ alt }: DiagramProps) {
  const l = useL();
  const { t } = useTranslation();
  const names = { vata: t('dosha.vata'), pitta: t('dosha.pitta'), kapha: t('dosha.kapha') };
  const results = useProfile((s) => s.results);
  const base = results.prakriti ?? results.quick;
  const now = results.vikriti && !results.vikriti.steady ? results.vikriti : undefined;
  const mine = !!(base || now);
  const markers: Marker[] = mine
    ? [...(base ? [{ percent: base.percent, kind: 'dot' as const }] : []), ...(now ? [{ percent: now.percent, kind: 'ring' as const }] : [])]
    : [{ percent: YOUR_TRIANGLE.example.nature, kind: 'dot' }, { percent: YOUR_TRIANGLE.example.now, kind: 'ring' }];
  const describe = (p: DoshaVector) => `${names.vata} ${p.vata}%, ${names.pitta} ${p.pitta}%, ${names.kapha} ${p.kapha}%`;
  const detail = markers.map((m) => `${l(m.kind === 'dot' ? NATURE_DIAGRAM.nature : NATURE_DIAGRAM.now)}: ${describe(m.percent)}`).map(withStop).join(' ');
  return (
    <div>
      <p className="label center" style={{ margin: '0 0 4px' }}>{l(mine ? YOUR_TRIANGLE.yours : YOUR_TRIANGLE.sample)}</p>
      <TriangleChart title={`${alt} ${withStop(l(mine ? YOUR_TRIANGLE.yours : YOUR_TRIANGLE.sample))} ${detail}`} names={names} markers={markers} selected={base?.type ?? null} />
      <TriangleKey items={markers.map((m) => ({ kind: m.kind, text: l(m.kind === 'dot' ? NATURE_DIAGRAM.nature : NATURE_DIAGRAM.now) }))} />
    </div>
  );
}
