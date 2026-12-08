/** Hook illustrations for Module 12, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** A wall calendar page with its two rings and a coloured header band. */
function CalendarPage({ x, y, w, h, band }: { x: number; y: number; w: number; h: number; band: string }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx="5" {...ink} fill="var(--surface)" />
      <path d={`M${x} ${y + 18}V${y + 5}a5 5 0 0 1 5-5h${w - 10}a5 5 0 0 1 5 5V${y + 18}Z`} fill={band} stroke="var(--ink)" strokeWidth="1.3" />
      <path d={`M${x + w * 0.3} ${y - 6}v12M${x + w * 0.7} ${y - 6}v12`} {...ink} strokeWidth="2" />
    </>
  );
}

function Sun({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5;
        return <path key={i} d={`M${(cx + (r + 4) * Math.cos(a)).toFixed(1)} ${(cy + (r + 4) * Math.sin(a)).toFixed(1)}L${(cx + (r + 10) * Math.cos(a)).toFixed(1)} ${(cy + (r + 10) * Math.sin(a)).toFixed(1)}`} stroke="var(--turmeric-strong)" strokeWidth="1.8" strokeLinecap="round" />;
      })}
      <circle cx={cx} cy={cy} r={r} fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.3" />
    </>
  );
}

/** A thermometer with its column filled to `level` (0–1). */
function Thermometer({ x, top, bottom, level, colour }: { x: number; top: number; bottom: number; level: number; colour: string }) {
  const fillTop = bottom - (bottom - top) * level;
  return (
    <>
      <path d={`M${x - 5} ${bottom}V${top + 5}a5 5 0 0 1 10 0V${bottom}`} {...ink} fill="var(--surface)" />
      <circle cx={x} cy={bottom + 6} r="9" fill={colour} stroke="var(--ink)" strokeWidth="1.5" />
      <path d={`M${x} ${bottom}V${fillTop}`} stroke={colour} strokeWidth="4.5" strokeLinecap="round" />
      {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M${x + 7} ${bottom - (bottom - top) * k}h5`} stroke="var(--ink-muted)" strokeWidth="1" />)}
    </>
  );
}

/** 12.1 Two Januaries: a Pune calendar with a Sankranti kite, a Melbourne one with a blazing sun, the thermometer high, and a plate of sesame sweets. */
export function TwoCalendars() {
  return (
    <>
      <path d="M8 152H212" {...ink} />
      {/* Pune: a kite for Makar Sankranti */}
      <CalendarPage x={12} y={20} w={78} h={92} band="var(--indigo-tint)" />
      <path d="M51 46l16 18-16 18-16-18Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M51 46V82M35 64h32" stroke="var(--kumkum)" strokeWidth="1.2" />
      <path d="M51 82c-4 6 4 9 0 14s4 8 0 12" {...ink} strokeWidth="1.3" />
      <path d="M47 92l-5 3M55 100l5 2" stroke="var(--kumkum)" strokeWidth="1.6" strokeLinecap="round" />
      {/* Melbourne: the same month, a blazing sun */}
      <CalendarPage x={102} y={20} w={78} h={92} band="var(--turmeric-tint)" />
      <Sun cx={141} cy={66} r={13} />
      <path d="M112 102c8-4 16-4 24 0s16 4 24 0 12-3 16-1" stroke="var(--turmeric-strong)" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <Thermometer x={200} top={24} bottom={112} level={0.88} colour="var(--kumkum)" />
      {/* Grandmother's til-gur laddus on a plate */}
      <ellipse cx="66" cy="146" rx="46" ry="8" {...ink} fill="var(--sandal-tint)" />
      {([[44, 136], [62, 134], [80, 136], [53, 128], [71, 128]] as const).map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="8" fill="var(--sandal)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx={x - 3} cy={y - 2} r=".9" fill="var(--surface)" /><circle cx={x + 2} cy={y + 1} r=".9" fill="var(--surface)" /><circle cx={x + 3} cy={y - 3} r=".9" fill="var(--surface)" />
        </g>
      ))}
      {/* A short pair of shorts on the chair, for the heat */}
      <path d="M128 132h30l2 18h-12l-3-9-3 9h-12Z" {...ink} fill="var(--neem-tint)" />
    </>
  );
}

/** 12.2 Spring in Osaka: a cherry branch in blossom, pollen in the air, a box of tissues and a few used ones. */
export function SpringSniffles() {
  const blossoms: [number, number][] = [[46, 34], [74, 22], [102, 40], [132, 26], [160, 44], [186, 30], [118, 58]];
  return (
    <>
      <path d="M8 152H212" {...ink} />
      {/* The branch */}
      <path d="M2 30c30 6 60 12 92 14s64-4 116-20M94 44c8 6 16 12 26 14M150 36c8 4 18 6 30 6" {...ink} stroke="var(--sandal-strong)" strokeWidth="2.6" />
      {blossoms.map(([x, y], k) => (
        <g key={k}>
          {Array.from({ length: 5 }, (_, i) => {
            const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
            return <circle key={i} cx={(x + 5 * Math.cos(a)).toFixed(1)} cy={(y + 5 * Math.sin(a)).toFixed(1)} r="4" fill="var(--kumkum-tint)" stroke="var(--kumkum)" strokeWidth=".9" />;
          })}
          <circle cx={x} cy={y} r="2" fill="var(--turmeric)" />
        </g>
      ))}
      {/* Pollen drifting down */}
      {[[60, 70], [84, 84], [140, 78], [170, 90], [108, 96], [196, 70], [38, 92], [150, 104]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="1.8" fill="var(--turmeric-strong)" opacity=".8" />
      ))}
      {/* A box of tissues */}
      <path d="M26 118h64v32H26Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M44 118c2-6 6-8 8-14 4 6 10 8 12 14" {...ink} fill="var(--surface)" />
      <path d="M38 132h40" stroke="var(--indigo)" strokeWidth="1.2" />
      {/* Used tissues */}
      <path d="M112 146c-4-8 2-14 8-12 4-6 12-4 12 3 6 1 6 9 0 10Z" {...ink} fill="var(--surface)" />
      <path d="M142 148c-2-6 2-10 7-9 3-4 9-2 9 3 4 1 4 7-1 7Z" {...ink} fill="var(--surface)" />
      {/* A chef's knife on its board */}
      <rect x="168" y="139" width="46" height="9" rx="2" {...ink} fill="var(--sandal-tint)" />
      <path d="M180 132h16c5 0 9-1 12-3-1 6-6 10-12 10h-16Z" {...ink} fill="var(--surface)" />
      <rect x="166" y="132.5" width="14" height="6" rx="2.5" {...ink} fill="var(--sandal-strong)" />
    </>
  );
}

/** 12.3 The first downpour in Mumbai: rain on the window, a plate of pakoras, two glasses of cutting chai and a phone pinging. */
export function MonsoonPakoras() {
  return (
    <>
      <path d="M8 152H212" {...ink} />
      {/* The window, with rain and a heavy cloud */}
      <rect x="18" y="12" width="120" height="92" rx="4" {...ink} fill="var(--indigo-tint)" />
      <path d="M78 12V104M18 58H138" {...ink} strokeWidth="1.4" />
      <path d="M30 34c0-8 10-12 16-6 4-8 18-8 20 2 8-2 12 8 6 12H34c-4 0-6-4-4-8Z" {...ink} fill="var(--surface)" />
      {[[36, 50], [50, 46], [64, 50], [92, 28], [106, 36], [120, 26], [96, 70], [112, 78], [126, 68], [34, 74], [52, 84], [66, 72]].map(([x, y], k) => (
        <path key={k} d={`M${x} ${y}l-4 9`} stroke="var(--indigo)" strokeWidth="1.5" strokeLinecap="round" />
      ))}
      <path d="M12 104H144" {...ink} strokeWidth="2.4" />
      {/* Pakoras, hot from the pan */}
      <ellipse cx="62" cy="142" rx="40" ry="9" {...ink} fill="var(--surface)" />
      {([[42, 134], [58, 131], [74, 133], [50, 126], [67, 124]] as const).map(([x, y], k) => (
        <path key={k} d={`M${x - 8} ${y}c0-6 4-8 8-7 3-3 9-1 9 4 2 3 0 6-4 7h-10c-2 0-3-2-3-4Z`} fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
      ))}
      <path d="M52 116c-3-4 3-6 0-10M66 114c-3-4 3-6 0-10" stroke="var(--ink-muted)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Two glasses of cutting chai */}
      {[112, 134].map((x) => (
        <g key={x}>
          <path d={`M${x} 124h16l-2 24h-12Z`} {...ink} fill="var(--surface)" />
          <path d={`M${x + 1} 130h14l-1.6 17h-10.8Z`} fill="var(--sandal)" />
        </g>
      ))}
      {/* A phone lighting up with a message */}
      <rect x="166" y="96" width="34" height="56" rx="6" {...ink} fill="var(--surface)" />
      <path d="M172 106h22v26h-22Z" fill="var(--kumkum-tint)" />
      <path d="M176 114h14M176 120h10" stroke="var(--kumkum)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M160 80l6-4M206 80l-6-4M183 72v-6" stroke="var(--kumkum)" strokeWidth="1.6" strokeLinecap="round" />
    </>
  );
}

/** 12.4 The first hot day in Manchester, then the week after: sun and ice cream, then grey skies, a hot drink and tissues. */
export function FirstHotDay() {
  return (
    <>
      <path d="M8 152H212" {...ink} />
      <path d="M110 10V146" stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="4 4" />
      {/* Saturday: sun and an ice cream */}
      <Sun cx={40} cy={36} r={14} />
      <path d="M68 92h24l-12 44Z" {...ink} fill="var(--sandal)" />
      <path d="M72 100l14 10M76 116l8-8" stroke="var(--sandal-strong)" strokeWidth="1" />
      <circle cx="74" cy="84" r="10" fill="var(--kumkum-tint)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="88" cy="84" r="10" fill="var(--neem-tint)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="81" cy="72" r="10" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M22 132h26l2 16H38l-3-8-3 8H20Z" {...ink} fill="var(--indigo-tint)" />
      {/* A few days later: cloud and wind, a hot drink, tissues and a low thermometer */}
      <path d="M128 40c0-10 12-14 18-8 4-10 22-10 24 2 10-2 14 10 8 14h-44c-4 0-7-4-6-8Z" {...ink} fill="var(--surface)" />
      <path d="M124 60h30M134 68h34M128 76h22" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M130 112h28v24a8 8 0 0 1-8 8h-12a8 8 0 0 1-8-8Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M158 118c8 0 8 14 0 14" {...ink} />
      <path d="M138 104c-3-4 3-6 0-10M148 104c-3-4 3-6 0-10" stroke="var(--ink-muted)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M170 132h22v16h-22Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M176 132c1-4 4-5 5-9 3 4 6 5 7 9" {...ink} fill="var(--surface)" />
      <Thermometer x={204} top={22} bottom={100} level={0.25} colour="var(--kapha)" />
    </>
  );
}
