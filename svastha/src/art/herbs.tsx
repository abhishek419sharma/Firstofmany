/**
 * Fine-line drawings of the twenty-five herbs and spices of Module 17, each in a 64 × 64 box: the part that is used
 * (root, rhizome, seed, fruit, bark, leaf or resin), with a sprig or flower where it helps to tell the plant. Ink line
 * with a light wash, like the rest of the course's art. Decorative: names and descriptions always sit beside them.
 * They are drawings, not photographs: the herb cards add a frame for a licensed photo, for identification.
 */
import type { ReactNode } from 'react';
import type { HerbId } from '@/content/herbs/types';

const pen = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const fine = { ...pen, strokeWidth: 0.75 } as const;

const LEAF = 'var(--neem-tint)';
const GREEN = 'var(--neem)';
const ROOT = 'var(--sandal-tint)';
const BROWN = 'var(--sandal)';
const DEEP = 'var(--sandal-strong)';
const RED = 'var(--kumkum)';
const PINK = 'var(--kumkum-tint)';
const YELLOW = 'var(--turmeric)';
const CREAM = 'var(--turmeric-tint)';
const DARK = 'var(--ink-muted)';
const LIGHT = 'var(--surface)';

/** A simple leaf from its base at (x, y), pointing at `a` degrees (0 is to the right). */
function Leaf({ x, y, a, len, w, fill = LEAF, vein = true }: { x: number; y: number; a: number; len: number; w: number; fill?: string; vein?: boolean }) {
  const d = `M0 0C${len * 0.25} ${-w} ${len * 0.7} ${-w} ${len} 0C${len * 0.7} ${w} ${len * 0.25} ${w} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d={d} {...pen} fill={fill} />
      {vein && <path d={`M${len * 0.12} 0H${len * 0.82}`} {...fine} />}
    </g>
  );
}

/** A heart-shaped leaf hanging from its stalk at (x, y), turned by `a` degrees. */
function HeartLeaf({ x, y, a = 0, s = 1 }: { x: number; y: number; a?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 0C-3-2-9-1-9 5C-9 11-3 15 0 19C3 15 9 11 9 5C9-1 3-2 0 0Z" {...pen} fill={LEAF} />
      <path d="M0 1.5V15M0 6l-4 3M0 6l4 3M0 10l-3 2.5M0 10l3 2.5" {...fine} />
    </g>
  );
}

/** A seed centred at (x, y), `len` long and `w` wide, turned by `a`, with one ridge or three. */
function Seed({ x, y, a, len, w, fill, ridges = 1 }: { x: number; y: number; a: number; len: number; w: number; fill: string; ridges?: 0 | 1 | 3 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <ellipse rx={len / 2} ry={w / 2} {...pen} strokeWidth={1} fill={fill} />
      {ridges > 0 && <path d={`M${-len * 0.36} 0H${len * 0.36}`} {...fine} />}
      {ridges > 1 && (
        <path d={`M${-len * 0.32} ${-w * 0.22}Q0 ${-w * 0.32} ${len * 0.32} ${-w * 0.22}M${-len * 0.32} ${w * 0.22}Q0 ${w * 0.32} ${len * 0.32} ${w * 0.22}`} {...fine} />
      )}
    </g>
  );
}

/** A thick stem or root drawn as an inked band: an ink edge with `fill` inside. */
function Band({ d, w, fill }: { d: string; w: number; fill: string }) {
  return (
    <>
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth={w + 2.4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** A table line under objects that lie on it. */
const Ground = ({ y = 58, x0 = 6, x1 = 58 }: { y?: number; x0?: number; x1?: number }) => <path d={`M${x0} ${y}H${x1}`} {...fine} />;

const SEEDS_7: [number, number, number][] = [[16, 30, -20], [30, 24, 15], [44, 30, -35], [22, 42, 40], [38, 42, -5], [52, 44, 25], [28, 54, -15]];

function drawing(id: HerbId): ReactNode {
  switch (id) {
    // ── The spice box ────────────────────────────────────────────────
    case 'turmeric':
      return (
        <>
          <path d="M22 36c-1-6 1-11 5-13 3 0 4 3 3 6l-2 7M36 35c1-5 5-9 9-9 3 1 3 4 1 7l-4 4" {...pen} fill={ROOT} />
          <path d="M8 41c0-4 5-6 12-6h26c4 0 6 2 6 6s-2 6-6 6H20c-7 0-12-2-12-6Z" {...pen} fill={ROOT} />
          <path d="M17 35.5q-1.5 5.5 0 11M27 35q-1.5 6 0 12M37 35q-1.5 6 0 12" {...fine} />
          <ellipse cx="50.5" cy="41" rx="3" ry="5.5" {...pen} fill={YELLOW} />
          <path d="M12 57c3-6 15-6 18 0Z" {...pen} fill={YELLOW} />
          <Ground />
        </>
      );
    case 'dry-ginger':
      return (
        <>
          <path d="M8 40c-1-5 3-8 8-7 1-6 7-9 11-6 3-5 9-5 11-1 4-3 10-1 11 3 5 1 8 6 5 10-2 3-7 3-10 2-6 3-15 4-22 3-6 2-13 1-14-4Z" {...pen} fill={ROOT} />
          <path d="M17 39q4-2 8 0M28 36q4-2 9 1M40 39q3-1 6 1M20 44q6 1 11-1" {...fine} />
          <circle cx="20" cy="54" r="4.5" {...pen} fill={CREAM} />
          <circle cx="33" cy="55" r="3.6" {...pen} fill={CREAM} />
          <path d="M18.5 53h.01M21 55.5h.01M21.5 52.5h.01M32 54.5h.01M34 56h.01" stroke="var(--ink)" strokeWidth="1.1" strokeLinecap="round" />
          <Ground />
        </>
      );
    case 'cumin':
      return (
        <>
          {SEEDS_7.map(([x, y, a], k) => (
            <g key={k}>
              <Seed x={x} y={y} a={a} len={12} w={3.6} fill={BROWN} ridges={3} />
              <path d={`M${x + 6 * Math.cos((a * Math.PI) / 180)} ${y + 6 * Math.sin((a * Math.PI) / 180)}l${1.8 * Math.cos((a * Math.PI) / 180)} ${1.8 * Math.sin((a * Math.PI) / 180)}`} {...fine} />
            </g>
          ))}
        </>
      );
    case 'coriander':
      return (
        <>
          {[[18, 26], [32, 22], [46, 28], [24, 40], [40, 40], [52, 44], [30, 53]].map(([x, y], k) => (
            <g key={k}>
              <circle cx={x} cy={y} r="4.6" {...pen} fill={ROOT} />
              <path d={`M${x! - 1.5} ${y! - 4.3}q-1.6 4.3 0 8.6M${x! + 1.6} ${y! - 4.3}q1.6 4.3 0 8.6`} {...fine} />
            </g>
          ))}
          <path d="M8 56q4-6 8-2 3-5 7 0" {...pen} fill={LEAF} />
        </>
      );
    case 'fennel':
      return (
        <>
          <path d="M46 58V30M46 34l-7-6M46 38l7-6M46 42l-6-4M46 46l6-4M46 30l-3-8M46 30l3-8M46 30v-9M39 28l-3-3M53 32l3-4" {...pen} stroke={GREEN} />
          {[[12, 26, -30], [24, 22, 10], [16, 40, 30], [30, 36, -15], [22, 52, 5], [34, 50, -40]].map(([x, y, a], k) => (
            <Seed key={k} x={x!} y={y!} a={a!} len={12} w={3.8} fill={LEAF} ridges={3} />
          ))}
        </>
      );
    case 'cardamom':
      return (
        <>
          {[[10, 24, 10], [30, 18, -20], [14, 44, -25]].map(([x, y, a], k) => (
            <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
              <path d="M0 0C4-7 16-7 21 0C16 7 4 7 0 0Z" {...pen} fill={LEAF} />
              <path d="M3 0H18M4-2.5Q10.5-4.5 17-2.5M4 2.5Q10.5 4.5 17 2.5" {...fine} />
              <path d="M21 0l2 0" {...pen} />
            </g>
          ))}
          <g transform="translate(36 44) rotate(-10)">
            <path d="M0 0C4-8 16-8 21 0" {...pen} fill={LEAF} />
            <path d="M0 0C4 8 16 8 21 0" {...pen} fill={LEAF} />
            {[[5, -1], [8.5, 1.5], [12, -1], [15.5, 1.5], [10, 3.5]].map(([x, y], k) => (
              <circle key={k} cx={x} cy={y} r="1.4" fill={DARK} />
            ))}
          </g>
        </>
      );
    case 'black-pepper':
      return (
        <>
          {[[18, 28], [30, 24], [42, 28], [14, 41], [26, 38], [38, 41], [50, 40], [22, 52], [34, 53], [46, 52]].map(([x, y], k) => (
            <g key={k}>
              <circle cx={x} cy={y} r="5" {...pen} fill={DARK} />
              <path d={`M${x! - 2.6} ${y! - 1}q1.4 1.6 3 .2M${x! + 0.4} ${y! + 2.4}q1.2-1.6 2.6-.2M${x! - 1} ${y! - 3.2}q1 1 2 0`} fill="none" stroke={LIGHT} strokeWidth=".8" strokeLinecap="round" />
            </g>
          ))}
          <Ground />
        </>
      );
    case 'long-pepper':
      return (
        <>
          {[[20, 12, 12], [36, 10, -6], [48, 18, -22]].map(([x, y, a], k) => (
            <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
              <path d="M0 0V-6" {...pen} />
              <rect x="-4.2" y="0" width="8.4" height="36" rx="4.2" {...pen} fill={DEEP} />
              {[6, 11, 16, 21, 26, 31].map((yy) => (
                <path key={yy} d={`M-3.4 ${yy}q1.7-2 3.4 0q1.7-2 3.4 0`} fill="none" stroke={LIGHT} strokeWidth=".8" strokeLinecap="round" />
              ))}
            </g>
          ))}
        </>
      );
    case 'cinnamon':
      return (
        <>
          {[[32, 26, -14], [32, 42, 8]].map(([x, y, a], k) => (
            <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
              <path d="M-24-5H22a5 5 0 0 1 0 10H-24" {...pen} fill={BROWN} />
              <ellipse cx="-24" cy="0" rx="3" ry="5" {...pen} fill={DEEP} />
              <path d="M-24-2.4a2.2 2.2 0 1 1-1.4 3.6" {...fine} />
              <path d="M-14-2H16M-8 2H20" {...fine} />
            </g>
          ))}
          <Ground y={56} />
        </>
      );
    case 'clove':
      return (
        <>
          {[[16, 52, -24], [32, 54, 4], [48, 52, 28]].map(([x, y, a], k) => (
            <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
              <path d="M-1.8 0L-1.1-24H1.1L1.8 0Z" {...pen} fill={DEEP} />
              <path d="M-1.1-24L-5.5-28.5M1.1-24L5.5-28.5M-1-24.5L-2.5-30M1-24.5L2.5-30" {...pen} />
              <circle cx="0" cy="-30" r="3.6" {...pen} fill={DARK} />
            </g>
          ))}
        </>
      );
    case 'fenugreek':
      return (
        <>
          <path d="M44 34V14" {...pen} stroke={GREEN} />
          <Leaf x={44} y={14} a={-90} len={11} w={4.4} />
          <Leaf x={44} y={16} a={-150} len={10} w={4} />
          <Leaf x={44} y={16} a={-30} len={10} w={4} />
          {[[12, 30, 20], [22, 26, -15], [18, 38, 50], [30, 36, 5], [26, 47, -30], [38, 46, 15], [14, 50, 70], [46, 52, -10], [34, 56, 35]].map(([x, y, a], k) => (
            <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
              <rect x="-3" y="-2.2" width="6" height="4.4" rx="1.3" {...pen} strokeWidth={1} fill={YELLOW} />
              <path d="M-1.6-1.4L.8 1.2" {...fine} />
            </g>
          ))}
        </>
      );
    case 'ajwain':
      return (
        <>
          <path d="M46 58V26M46 26l-9-8M46 26l-4-11M46 26l4-11M46 26l9-8" {...pen} stroke={GREEN} />
          {[[37, 18], [42, 15], [50, 15], [55, 18]].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r="2" {...pen} strokeWidth={1} fill={LIGHT} />
          ))}
          <path d="M8 56c4-12 24-12 28 0Z" {...pen} fill={ROOT} />
          {[[14, 51, 20], [20, 48, -20], [26, 51, 30], [17, 54.5, -10], [29, 55, 15], [23, 54, 60], [31, 51, -30]].map(([x, y, a], k) => (
            <Seed key={k} x={x!} y={y!} a={a!} len={6} w={3} fill={BROWN} ridges={1} />
          ))}
          <Ground />
        </>
      );
    case 'hing':
      return (
        <>
          <path d="M8 46c-2-8 6-13 13-11 5-5 15-3 16 5 5 3 3 11-4 12-8 2-21 2-25-6Z" {...pen} fill={BROWN} />
          <path d="M14 44q5-3 10 0M24 40q4-2 8 1M18 49q6 1 12-1" {...fine} />
          <path d="M42 34h14v20a2 2 0 0 1-2 2H44a2 2 0 0 1-2-2Z" {...pen} fill={LIGHT} />
          <path d="M41 30h16v4H41Z" {...pen} fill={DEEP} />
          <path d="M44 42h10" {...pen} stroke={RED} />
          <Ground />
        </>
      );

    // ── Rejuvenators and calmers ─────────────────────────────────────
    case 'ashwagandha':
      return (
        <>
          <path d="M22 8c4-1 7 0 8 1-1 10-1 22 0 32 1 6 0 12-3 17-1-6-2-12-3-18-2-10-3-20-2-32Z" {...pen} fill={ROOT} />
          <path d="M24.5 22c-5 4-9 9-11 15M28.5 28c4 3 7 8 8 14M25 36c-3 3-5 7-5 11" {...pen} />
          <path d="M24 14q3 1 5 0M24.5 26q3 1 4.5 0" {...fine} />
          <Leaf x={40} y={52} a={-50} len={18} w={6} />
          <path d="M48 10c-6 2-7 11-2 14M48 10c6 2 7 11 2 14" {...pen} fill={CREAM} />
          <circle cx="48" cy="19" r="3.6" {...pen} fill={RED} />
          <path d="M48 10V6" {...pen} />
        </>
      );
    case 'shatavari':
      return (
        <>
          <path d="M32 18V4M32 8l-5-3M32 8l5-3M32 12l-6-2M32 12l6-2M32 5l-3-3M32 5l3-3" {...pen} stroke={GREEN} />
          {[[-40, 30], [-20, 34], [0, 36], [20, 33], [40, 28]].map(([a, len], k) => (
            <g key={k} transform={`translate(32 18) rotate(${a})`}>
              <path d={`M0 0C3.4 ${len! * 0.25} 3.4 ${len! * 0.75} 0 ${len}C-3.4 ${len! * 0.75} -3.4 ${len! * 0.25} 0 0Z`} {...pen} fill={ROOT} />
            </g>
          ))}
          <ellipse cx="32" cy="18" rx="5" ry="2.6" {...pen} fill={BROWN} />
        </>
      );
    case 'brahmi':
      return (
        <>
          <path d="M4 48c10-4 20-2 28-6s16-7 26-5" {...pen} stroke={GREEN} />
          {[[10, 46.5], [20, 45.5], [30, 43], [40, 39.5], [50, 37]].map(([x, y], k) => (
            <g key={k}>
              <ellipse cx={x} cy={y! - 5} rx="2.6" ry="3.6" {...pen} fill={LEAF} />
              <ellipse cx={x} cy={y! + 5} rx="2.6" ry="3.6" {...pen} fill={LEAF} />
            </g>
          ))}
          <path d="M44 38l2-8" {...pen} stroke={GREEN} />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="46" cy="27" rx="1.6" ry="2.6" transform={`rotate(${a} 46 30)`} {...fine} strokeWidth={0.9} fill={LIGHT} />
          ))}
          <circle cx="46" cy="30" r="0.9" fill={YELLOW} />
          <path d="M4 56c10-2 20 0 30-2" {...fine} />
        </>
      );
    case 'tulsi':
      return (
        <>
          <path d="M32 60V12" {...pen} stroke={GREEN} />
          <Leaf x={32} y={50} a={-150} len={16} w={6.5} />
          <Leaf x={32} y={50} a={-30} len={16} w={6.5} />
          <Leaf x={32} y={38} a={-145} len={13} w={5.5} />
          <Leaf x={32} y={38} a={-35} len={13} w={5.5} />
          <Leaf x={32} y={28} a={-140} len={10} w={4.4} />
          <Leaf x={32} y={28} a={-40} len={10} w={4.4} />
          {[20, 16, 12, 8].map((y) => (
            <path key={y} d={`M28.6 ${y}q3.4-2.4 6.8 0`} {...pen} stroke="var(--indigo)" />
          ))}
          <path d="M32 12V5" {...pen} stroke="var(--indigo)" />
        </>
      );
    case 'guduchi':
      return (
        <>
          <Band d="M4 54C14 44 20 56 30 44S46 32 60 22" w={4.4} fill={BROWN} />
          <path d="M10 49l2 2M22 48.5l1.5 2.5M33 40l2 2M46 31l1.6 2.4" {...fine} />
          <path d="M18 47c0-6-2-10-4-12M38 37c1-5 4-8 7-9" {...pen} stroke={GREEN} />
          <HeartLeaf x={14} y={35} a={40} s={0.9} />
          <HeartLeaf x={45} y={28} a={-120} s={0.95} />
          <path d="M52 26c2-4 1-8-1-10" {...pen} stroke={GREEN} />
          <HeartLeaf x={51} y={16} a={160} s={0.7} />
        </>
      );
    case 'amalaki':
      return (
        <>
          <path d="M34 8L60 20" {...pen} stroke={GREEN} />
          {[38, 43, 48, 53].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={(x - 34) * 0.46 + 8 - 3.2} rx="1.3" ry="2.6" transform={`rotate(-30 ${x} ${(x - 34) * 0.46 + 8})`} {...fine} strokeWidth={0.9} fill={LEAF} />
              <ellipse cx={x + 1} cy={(x - 34) * 0.46 + 8 + 3.4} rx="1.3" ry="2.6" transform={`rotate(-30 ${x + 1} ${(x - 34) * 0.46 + 8})`} {...fine} strokeWidth={0.9} fill={LEAF} />
            </g>
          ))}
          {[[22, 40, 11], [44, 46, 9]].map(([x, y, r], k) => (
            <g key={k}>
              <circle cx={x} cy={y} r={r} {...pen} fill={LEAF} />
              <path d={`M${x} ${y! - r!}c${-r! * 0.55} ${r! * 0.3} ${-r! * 0.55} ${r! * 1.7} 0 ${r! * 2}M${x} ${y! - r!}c${r! * 0.55} ${r! * 0.3} ${r! * 0.55} ${r! * 1.7} 0 ${r! * 2}M${x} ${y! - r!}v${r! * 2}`} {...fine} />
              <path d={`M${x! - r! * 0.5} ${y! - r! * 0.45}a${r! * 0.4} ${r! * 0.3} 0 0 1 ${r! * 0.4} -${r! * 0.2}`} fill="none" stroke={LIGHT} strokeWidth="1.2" strokeLinecap="round" />
            </g>
          ))}
          <Ground />
        </>
      );
    case 'yashtimadhu':
      return (
        <>
          {[[32, 22, -10], [32, 36, 6], [32, 50, -4]].map(([x, y, a], k) => (
            <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
              <path d="M-24-3.6H24V3.6H-24Z" {...pen} fill={BROWN} />
              <path d="M-18-1.2H14M-12 1.4H20" {...fine} />
              <ellipse cx="24" cy="0" rx="1.8" ry="3.6" {...pen} fill={YELLOW} />
            </g>
          ))}
        </>
      );

    // ── Cleansers and supporters ─────────────────────────────────────
    case 'haritaki':
      return (
        <>
          {[[22, 34, -12, 10, 14], [44, 40, 18, 8.5, 12]].map(([x, y, a, rx, ry], k) => (
            <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
              <ellipse rx={rx} ry={ry} {...pen} fill={CREAM} />
              <path d={`M0 ${-ry!}c${-rx! * 0.7} ${ry! * 0.5} ${-rx! * 0.7} ${ry! * 1.5} 0 ${ry! * 2}M0 ${-ry!}c${rx! * 0.7} ${ry! * 0.5} ${rx! * 0.7} ${ry! * 1.5} 0 ${ry! * 2}M${-rx! * 0.85} ${-ry! * 0.4}c${-rx! * 0.2} ${ry! * 0.4} ${-rx! * 0.2} ${ry! * 0.6} 0 ${ry! * 0.9}M${rx! * 0.85} ${-ry! * 0.4}c${rx! * 0.2} ${ry! * 0.4} ${rx! * 0.2} ${ry! * 0.6} 0 ${ry! * 0.9}`} {...fine} />
              <path d={`M0 ${-ry!}v-3`} {...pen} />
            </g>
          ))}
          <Ground />
        </>
      );
    case 'bibhitaki':
      return (
        <>
          {[[22, 38, 11, 12], [45, 42, 9, 10]].map(([x, y, rx, ry], k) => (
            <g key={k}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} {...pen} fill={ROOT} />
              <path d={`M${x} ${y! - ry!}v-4`} {...pen} />
              {[[-0.4, -0.4], [0.3, -0.5], [-0.5, 0.1], [0.1, -0.1], [0.5, 0.2], [-0.2, 0.4], [0.3, 0.55], [-0.6, 0.55], [0.6, -0.2]].map(([dx, dy], j) => (
                <circle key={j} cx={x! + dx! * rx!} cy={y! + dy! * ry!} r=".55" fill="var(--ink)" />
              ))}
            </g>
          ))}
          <Ground />
        </>
      );
    case 'neem':
      return (
        <>
          <path d="M8 58C22 44 36 28 56 8" {...pen} stroke={GREEN} />
          {[0.18, 0.32, 0.46, 0.6, 0.74].map((t, k) => {
            const x = 8 + 48 * t;
            const y = 58 - 50 * t;
            return (
              <g key={k}>
                <Leaf x={x} y={y} a={-95} len={12 - k} w={2.8} />
                <Leaf x={x} y={y} a={5} len={12 - k} w={2.8} />
              </g>
            );
          })}
          <Leaf x={56} y={8} a={-45} len={8} w={2.6} />
        </>
      );
    case 'manjishtha':
      return (
        <>
          <Band d="M6 46C18 42 30 44 44 40" w={4} fill={RED} />
          <Band d="M10 54C22 52 34 54 50 50" w={3.4} fill={RED} />
          <circle cx="44" cy="40" r="2.6" {...pen} fill={PINK} />
          <circle cx="50" cy="50" r="2.2" {...pen} fill={PINK} />
          <path d="M40 30V6" {...pen} stroke={GREEN} />
          <Leaf x={40} y={14} a={-160} len={12} w={3.6} />
          <Leaf x={40} y={14} a={-20} len={12} w={3.6} />
          <Leaf x={40} y={14} a={-120} len={9} w={3} />
          <Leaf x={40} y={14} a={-60} len={9} w={3} />
          <Leaf x={40} y={26} a={-170} len={10} w={3.2} />
          <Leaf x={40} y={26} a={-10} len={10} w={3.2} />
        </>
      );
    case 'arjuna':
      return (
        <>
          <path d="M6 40c14-7 36-7 52 0l-2 10c-15-6-33-6-48 0Z" {...pen} fill={PINK} />
          <path d="M6 40c14-7 36-7 52 0" fill="none" stroke={LIGHT} strokeWidth="2.4" />
          <path d="M6 40c14-7 36-7 52 0" {...pen} />
          <path d="M16 42.5q6-2 12-2M34 40.5q6 .5 12 2" {...fine} />
          <path d="M8 50h48" {...fine} />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="40" cy="12" rx="2.4" ry="6.2" transform={`rotate(${a} 40 18)`} {...pen} strokeWidth={1} fill={ROOT} />
          ))}
          <circle cx="40" cy="18" r="1.6" fill={DEEP} />
        </>
      );
  }
}

/** The drawing alone, to place inside another SVG: its 64 × 64 box at (x, y), scaled by `s`. */
export function HerbArt({ id, x = 0, y = 0, s = 1 }: { id: HerbId; x?: number; y?: number; s?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{drawing(id)}</g>;
}

/** The drawing in its own small SVG, for cards and lists. */
export function HerbDrawing({ id, className }: { id: HerbId; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {drawing(id)}
    </svg>
  );
}
