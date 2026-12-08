/**
 * Module 9 diagrams: the Vata, Pitta and Kapha plates, the common ground of the dual types, and your own plate.
 * Labels come from content (visuals/m09.ts). The personal plate reads the learner's focus, diet and season and
 * uses the food database, which loads with this chunk and the Module 9 interactives, never at start-up.
 */
import { useTranslation } from 'react-i18next';
import { useL, useList } from '@/app/hooks';
import { useFoodTarget } from '@/app/food-target';
import type { DietPref, Dosha } from '@/content/schema';
import { FOOD_BY_ID, suits } from '@/content/foods';
import {
  MY_PLATE_DIAGRAM, PLATE_DIAGRAMS, PLATE_PICKS, PLATE_SECTION_INFO, PLATE_SECTIONS, PLATE_SHARES, PLATE_TEXT, VENN_DIAGRAM,
  type PlateSection,
} from '@/content/visuals/m09';
import { verdict } from '@/engine/food';
import { useProfile } from '@/store/profile';
import type { DiagramProps } from './registry';
import { INK, label, note, wrap } from './kit';
import { TastePills } from './pills';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const body = { fontFamily: 'var(--f-body)', fill: 'var(--ink-muted)' } as const;
const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));
const f = (n: number) => n.toFixed(1);
/** A food name inside a list: first letter small, the rest as written ("amla (Indian gooseberry)"). */
const lowerFirst = (s: string, lang: string) => s.charAt(0).toLocaleLowerCase(lang) + s.slice(1);
const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
};

/** A numbered marker. */
function Badge({ n, x, y }: { n: number | string; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="9" fill="var(--surface)" stroke={INK} strokeWidth="1.1" />
      <text x={x} y={y + 4} textAnchor="middle" style={{ ...label, fontSize: 11 }}>{n}</text>
    </g>
  );
}

/** Wavy steam rising from (x, y). */
const Steam = ({ xs, y }: { xs: number[]; y: number }) => (
  <path d={xs.map((x) => `M${x} ${y}c-5-6 5-10 0-16s5-10 0-16`).join('')} fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
);

/** A katori, a small bowl seen from above, with its food. */
const Katori = ({ x, y, r, food }: { x: number; y: number; r: number; food: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="var(--surface)" stroke={INK} strokeWidth="1.4" />
    <circle cx={x} cy={y} r={r - 6} fill={food} stroke="var(--line-strong)" strokeWidth=".8" />
  </g>
);

/** A mound of rice with a few grains. */
const Rice = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={s === 1 ? undefined : `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
    <path d={`M${x - 32} ${y + 14}c4-38 60-38 64 0Z`} fill="var(--surface)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    {[[-16, 2], [-6, -6], [6, -2], [16, 6], [-4, 8], [10, -10], [-20, 10], [22, 11]].map(([dx, dy], k) => (
      <path key={k} d={`M${x + dx!} ${y + dy!}l3 -1.4`} stroke="var(--line-strong)" strokeWidth="1.2" strokeLinecap="round" />
    ))}
  </g>
);

const PLATE = { cx: 180, cy: 136, r: 96 };

function VataFood() {
  return (
    <>
      <Rice x={148} y={142} s={1.15} />
      {/* Soupy dal with a swirl of ghee, steaming */}
      <Katori x={214} y={110} r={31} food="var(--turmeric-tint)" />
      <path d="M204 106c4-7 15-5 15 2s-9 9-13 4" fill="none" stroke="var(--sandal-strong)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="221" cy="118" r="4" fill="var(--sandal)" stroke="var(--sandal-strong)" strokeWidth=".8" />
      <Steam xs={[204, 216, 228]} y={76} />
      {/* Cooked pumpkin cubes and carrot coins */}
      {[[188, 186], [204, 192], [196, 202], [214, 180]].map(([x, y], k) => (
        <rect key={k} x={x! - 6} y={y! - 6} width="12" height="12" rx="3" fill="var(--turmeric)" stroke={INK} strokeWidth="1" transform={`rotate(${k * 17 - 20} ${x} ${y})`} />
      ))}
      {[[226, 196], [180, 200], [216, 206]].map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="6" fill="var(--pitta-tint)" stroke="var(--pitta)" strokeWidth="1.2" />
          <circle cx={x} cy={y} r="2" fill="var(--pitta)" opacity=".6" />
        </g>
      ))}
      {/* Soaked almonds and dates */}
      {[[122, 188, 20], [134, 196, -10], [118, 202, 40], [146, 204, 5]].map(([x, y, a], k) => (
        <ellipse key={k} cx={x} cy={y} rx="6.5" ry="3.6" transform={`rotate(${a} ${x} ${y})`} fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1.1" />
      ))}
      {[[136, 182, -30], [152, 192, 20]].map(([x, y, a], k) => (
        <ellipse key={k} cx={x} cy={y} rx="8" ry="4" transform={`rotate(${a} ${x} ${y})`} fill="var(--sandal-strong)" stroke={INK} strokeWidth="1" />
      ))}
      <Badge n={1} x={120} y={136} />
      <Badge n={2} x={250} y={84} />
      <Badge n={3} x={240} y={214} />
      <Badge n={4} x={110} y={214} />
    </>
  );
}

function PittaFood() {
  return (
    <>
      <Rice x={146} y={128} s={1.2} />
      {/* Mung dal */}
      <Katori x={216} y={108} r={30} food="var(--neem-tint)" />
      <path d="M206 104c5-4 13-3 16 2" fill="none" stroke="var(--neem)" strokeWidth="1.4" strokeLinecap="round" />
      {/* A green gourd vegetable */}
      {[[198, 178], [216, 186], [232, 172], [212, 164], [222, 200], [196, 198]].map(([x, y], k) => (
        <rect key={k} x={x! - 7} y={y! - 6} width="14" height="12" rx="3.5" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1.2" transform={`rotate(${k * 23} ${x} ${y})`} />
      ))}
      {/* Cucumber slices and coriander */}
      {[[124, 170], [144, 180], [128, 192]].map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="10" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1.4" />
          <circle cx={x} cy={y} r="5" fill="none" stroke="var(--neem)" strokeWidth=".7" strokeDasharray="1.5 1.5" />
        </g>
      ))}
      {[[162, 166], [164, 198]].map(([x, y], k) => (
        <g key={k} fill="var(--neem)">
          <circle cx={x! - 3} cy={y} r="2.6" /><circle cx={x! + 3} cy={y} r="2.6" /><circle cx={x} cy={y! - 4} r="2.6" />
          <path d={`M${x} ${y! + 2}v6`} stroke="var(--neem)" strokeWidth="1" />
        </g>
      ))}
      {/* Melon slices beside the plate */}
      {[[36, 112, -12], [50, 136, 10]].map(([x, y, a], k) => (
        <g key={k} transform={`rotate(${a} ${x} ${y})`}>
          <path d={`M${x! - 18} ${y}a18 18 0 0 0 36 0Z`} fill="var(--kumkum-tint)" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
          <path d={`M${x! - 18} ${y}a18 18 0 0 0 36 0`} fill="none" stroke="var(--neem)" strokeWidth="3" />
          <circle cx={x! - 5} cy={y! + 6} r="1.3" fill={INK} /><circle cx={x! + 5} cy={y! + 7} r="1.3" fill={INK} />
        </g>
      ))}
      {/* A glass of coconut water */}
      <path d="M302 120h30l-4 56h-22Z" fill="var(--surface)" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M304 134h26l-3 40h-20Z" fill="var(--indigo-tint)" />
      <path d="M322 112l-6 44" stroke="var(--sandal-strong)" strokeWidth="2" strokeLinecap="round" />
      <Badge n={1} x={110} y={116} />
      <Badge n={2} x={252} y={82} />
      <Badge n={3} x={246} y={210} />
      <Badge n={4} x={106} y={208} />
      <Badge n={5} x={40} y={92} />
      <Badge n={6} x={317} y={192} />
    </>
  );
}

function KaphaFood() {
  const { cx, cy } = PLATE;
  return (
    <>
      {/* Half the plate: cooked greens and vegetables */}
      <path d={`M${cx} ${cy - 86}A86 86 0 0 0 ${cx} ${cy + 86}Z`} fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1" />
      {[[120, 100, 20], [140, 132, -30], [112, 150, 60], [146, 176, 10], [126, 196, -50], [158, 86, 40], [104, 124, -10]].map(([x, y, a], k) => (
        <path key={k} d={`M${x! - 10} ${y}q10 -9 20 0q-10 9 -20 0Z`} transform={`rotate(${a} ${x} ${y})`} fill="var(--neem)" stroke={INK} strokeWidth=".9" />
      ))}
      {[[160, 120], [130, 166], [162, 200], [106, 178]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="4.5" fill="var(--pitta-tint)" stroke="var(--pitta)" strokeWidth="1" />
      ))}
      {[[150, 150, 30], [118, 82, -20]].map(([x, y, a], k) => (
        <rect key={k} x={x! - 9} y={y! - 2.5} width="18" height="5" rx="2.5" fill="var(--neem)" stroke={INK} strokeWidth=".8" transform={`rotate(${a} ${x} ${y})`} />
      ))}
      {/* A quarter: millet roti */}
      <circle cx="222" cy="100" r="30" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1.3" />
      {[[212, 92], [226, 88], [232, 104], [216, 110], [224, 98], [208, 104]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.6" fill="var(--sandal-strong)" />)}
      {/* A quarter: spiced lentils */}
      <Katori x={222} y={172} r={30} food="var(--turmeric-tint)" />
      {[[214, 166], [228, 164], [220, 178], [232, 180], [210, 180]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.5" fill={k % 2 ? 'var(--kumkum)' : INK} />)}
      {/* Ginger tea, steaming, with a small spoon of honey */}
      <path d="M298 118h34v26a12 12 0 0 1-12 12h-10a12 12 0 0 1-12-12Z" fill="var(--surface)" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M332 124c10 0 10 16 0 16" fill="none" stroke={INK} strokeWidth="1.4" />
      <path d="M301 124h28" stroke="var(--turmeric)" strokeWidth="3" />
      <Steam xs={[308, 320]} y={110} />
      <path d="M296 184l26-8" stroke="var(--sandal-strong)" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="292" cy="186" rx="7" ry="4.5" transform="rotate(-16 292 186)" fill="var(--turmeric)" stroke={INK} strokeWidth="1" />
      <Badge n={1} x={120} y={60} />
      <Badge n={2} x={258} y={74} />
      <Badge n={3} x={258} y={206} />
      <Badge n={4} x={318} y={168} />
    </>
  );
}

const FOOD: Record<Dosha, () => React.JSX.Element> = { vata: VataFood, pitta: PittaFood, kapha: KaphaFood };

function DoshaPlate({ dosha, alt }: { dosha: Dosha; alt: string }) {
  const l = useL();
  const d = PLATE_DIAGRAMS[dosha];
  const Food = FOOD[dosha];
  const words = d.words.map((w) => l(w)).join('  ·  ');
  let y = 262;
  const key = d.items.map((it, i) => {
    const lines = wrap(l(it), 44);
    const row = { i, lines, y };
    y += 6 + lines.length * 16;
    return row;
  });
  const favourY = y + 18;
  const goEasy = wrap(l(d.goEasy), 46);
  const goEasyY = favourY + 26;
  const height = goEasyY + goEasy.length * 16 + 8;
  return (
    <svg viewBox={`0 0 360 ${height}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <text x="180" y="22" textAnchor="middle" style={{ ...note, fontSize: 15, fill: INK }}>{words}</text>
      <circle cx={PLATE.cx} cy={PLATE.cy} r={PLATE.r} fill="var(--paper-sunk)" stroke={INK} strokeWidth="1.6" />
      <circle cx={PLATE.cx} cy={PLATE.cy} r={PLATE.r - 9} fill="none" stroke="var(--line-strong)" strokeWidth="1" />
      <Food />
      {key.map(({ i, lines, y: ky }) => (
        <g key={i}>
          <Badge n={i + 1} x={18} y={ky - 4} />
          {lines.map((ln, k) => <text key={k} x="34" y={ky + k * 16} style={{ ...label, fontSize: 13 }}>{ln}</text>)}
        </g>
      ))}
      <text x="8" y={favourY} style={{ ...label, fontSize: 13 }}>{l(PLATE_TEXT.favour)}</text>
      <TastePills tastes={d.tastes} x={84} y={favourY - 1} />
      <text x="8" y={goEasyY} style={{ ...label, fontSize: 13 }}>{l(PLATE_TEXT.goEasy)}</text>
      {goEasy.map((ln, k) => <text key={k} x="84" y={goEasyY + k * 16} style={{ ...body, fontSize: 13 }}>{ln}</text>)}
    </svg>
  );
}

// ── 9.1–9.3 The three plates ──────────────────────────────────────────
export const VataPlate = ({ alt }: DiagramProps) => <DoshaPlate dosha="vata" alt={alt} />;
export const PittaPlate = ({ alt }: DiagramProps) => <DoshaPlate dosha="pitta" alt={alt} />;
export const KaphaPlate = ({ alt }: DiagramProps) => <DoshaPlate dosha="kapha" alt={alt} />;

// ── 9.4 Common ground for the dual types ──────────────────────────────
const VENN_CIRCLE: Record<Dosha, { x: number; y: number; lx: number; ly: number; anchor: 'start' | 'middle' | 'end' }> = {
  vata: { x: 130, y: 112, lx: 18, ly: 40, anchor: 'start' },
  pitta: { x: 230, y: 112, lx: 342, ly: 40, anchor: 'end' },
  kapha: { x: 180, y: 199, lx: 180, ly: 304, anchor: 'middle' },
};
const VENN_MARK: Record<string, [number, number]> = { VP: [180, 82], PK: [232, 172], VK: [128, 172], VPK: [180, 141] };

export function DualVenn({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  let y = 334;
  const rows = VENN_DIAGRAM.regions.map((r, i) => {
    const foods = wrap(r.foods.map((x) => l(x.name)).join(', '), 46);
    const row = { r, i, foods, y };
    y += 22 + foods.length * 16 + 8;
    return row;
  });
  return (
    <svg viewBox={`0 0 360 ${y - 4}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {DOSHAS.map((d) => {
        const c = VENN_CIRCLE[d];
        return <circle key={d} cx={c.x} cy={c.y} r="82" fill={`var(--${d}-tint)`} fillOpacity=".55" stroke={`var(--${d})`} strokeWidth="1.6" />;
      })}
      {DOSHAS.map((d) => {
        const c = VENN_CIRCLE[d];
        return <text key={d} x={c.lx} y={c.ly} textAnchor={c.anchor} style={{ ...label, fontSize: 15, fill: `var(--${d}-text)` }}>{t(`dosha.${d}`)}</text>;
      })}
      {VENN_DIAGRAM.regions.map((r, i) => {
        const [x, ycoord] = VENN_MARK[r.id]!;
        return <Badge key={r.id} n={i + 1} x={x} y={ycoord} />;
      })}
      <text x="180" y="160" textAnchor="middle" style={{ ...note, fontSize: 11.5, fill: INK }}>{l(VENN_DIAGRAM.centre)}</text>
      {rows.map(({ r, i, foods, y: ry }) => (
        <g key={r.id}>
          <Badge n={i + 1} x={18} y={ry - 4} />
          <text x="34" y={ry} style={{ ...label, fontSize: 13 }}>{l(r.title)}</text>
          {foods.map((ln, k) => <text key={k} x="34" y={ry + 18 + k * 16} style={{ ...body, fontSize: 13 }}>{ln}</text>)}
        </g>
      ))}
    </svg>
  );
}

// ── 9.5 Your plate ────────────────────────────────────────────────────
/** The plate's shares for the doshas it is built for: the average of each dosha's shares, summing to 100. */
export function plateShares(target: readonly Dosha[]): Record<PlateSection, number> {
  const ds = target.length ? target : DOSHAS;
  const out = {} as Record<PlateSection, number>;
  for (const s of PLATE_SECTIONS) out[s] = Math.round(ds.reduce((sum, d) => sum + PLATE_SHARES[d][s], 0) / ds.length);
  const total = PLATE_SECTIONS.reduce((sum, s) => sum + out[s], 0);
  out.vegetables += 100 - total;
  return out;
}

/** The first three foods of each section's picks that the plate favours and the diet allows. */
export function platePicks(target: readonly Dosha[], season: Dosha | null, diet: DietPref | null, n = 3): Record<PlateSection, string[]> {
  const out = {} as Record<PlateSection, string[]>;
  for (const s of PLATE_SECTIONS) {
    out[s] = PLATE_PICKS[s].filter((id) => {
      const food = FOOD_BY_ID[id];
      return !!food && suits(food, diet) && verdict(food.effects, target, season) === 'favour';
    }).slice(0, n);
  }
  return out;
}

const SECTION_FILL: Record<PlateSection, string> = {
  grains: 'var(--sandal-tint)', vegetables: 'var(--neem-tint)', protein: 'var(--turmeric-tint)', extras: 'var(--kumkum-tint)',
};

/** A plate divided by the shares for `target`, with the foods to favour in each section listed below it. */
export function PersonalPlate({ target, season, seasonName, diet, alt }: { target: readonly Dosha[]; season: Dosha | null; seasonName: string; diet: DietPref | null; alt?: string }) {
  const { t, i18n } = useTranslation();
  const l = useL();
  const shares = plateShares(target);
  const picks = platePicks(target, season, diet);
  const list = useList();
  const doshas = list(target.map((d) => t(`dosha.${d}`)));
  const title = target.length ? fill(l(MY_PLATE_DIAGRAM.builtFor), { doshas }) : l(MY_PLATE_DIAGRAM.balanced);
  const foodsOf = (s: PlateSection) =>
    picks[s].length ? picks[s].map((id) => lowerFirst(l(FOOD_BY_ID[id]!.name), i18n.language)).join(', ') : l(MY_PLATE_DIAGRAM.noneSuit);
  const { cx, cy, r } = { cx: 180, cy: 132, r: 92 };
  let a = -90;
  const sectors = PLATE_SECTIONS.map((s, i) => {
    const sweep = (shares[s] / 100) * 360;
    const [x0, y0] = polar(cx, cy, r, a);
    const [x1, y1] = polar(cx, cy, r, a + sweep);
    const [mx, my] = polar(cx, cy, r * 0.58, a + sweep / 2);
    const d = `M${cx} ${cy}L${f(x0)} ${f(y0)}A${r} ${r} 0 ${sweep > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}Z`;
    a += sweep;
    return { s, i, d, mx, my };
  });
  let y = 276;
  const rows = PLATE_SECTIONS.map((s, i) => {
    const foods = wrap(foodsOf(s), 46);
    const row = { s, i, foods, y };
    y += 20 + foods.length * 16 + 8;
    return row;
  });
  const describe = fill(l(MY_PLATE_DIAGRAM.plateAlt), {
    title,
    parts: PLATE_SECTIONS.map((s) => fill(l(MY_PLATE_DIAGRAM.partAlt), { section: l(PLATE_SECTION_INFO[s].name), n: shares[s], foods: foodsOf(s) })).join(' '),
  });
  return (
    <svg viewBox={`0 0 360 ${y - 6}`} role="img" aria-label={alt ? `${alt} ${describe}` : describe} style={{ maxWidth: 460, margin: '0 auto' }}>
      <text x="180" y="22" textAnchor="middle" style={{ ...note, fontSize: 15, fill: INK }}>{title}</text>
      <circle cx={cx} cy={cy} r={r + 10} fill="var(--paper-sunk)" stroke={INK} strokeWidth="1.6" />
      {sectors.map(({ s, d }) => <path key={s} d={d} fill={SECTION_FILL[s]} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />)}
      {sectors.map(({ s, i, mx, my }) => (
        <g key={s}>
          <Badge n={i + 1} x={mx} y={my - 7} />
          <text x={mx} y={my + 16} textAnchor="middle" style={{ ...label, fontSize: 12 }}>{fill(l(MY_PLATE_DIAGRAM.share), { n: shares[s] })}</text>
        </g>
      ))}
      <text x="180" y="256" textAnchor="middle" style={{ ...note, fontSize: 13 }}>{fill(l(MY_PLATE_DIAGRAM.season), { season: seasonName })}</text>
      {rows.map(({ s, i, foods, y: ry }) => (
        <g key={s}>
          <Badge n={i + 1} x={18} y={ry - 4} />
          <text x="34" y={ry} style={{ ...label, fontSize: 13 }}>{`${l(PLATE_SECTION_INFO[s].name)} · ${fill(l(MY_PLATE_DIAGRAM.share), { n: shares[s] })}`}</text>
          {foods.map((ln, k) => <text key={k} x="34" y={ry + 18 + k * 16} style={{ ...body, fontSize: 13 }}>{ln}</text>)}
        </g>
      ))}
    </svg>
  );
}

export function MyPlateSvg({ alt }: DiagramProps) {
  const l = useL();
  const { target, season, seasonName } = useFoodTarget();
  const diet = useProfile((s) => s.diet);
  return <PersonalPlate target={target} season={season} seasonName={l(seasonName)} diet={diet} alt={alt} />;
}
