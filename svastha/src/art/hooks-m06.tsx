/** Hook illustrations for Module 6, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** A curved arrow from (x1, y1) to (x2, y2), bowed upward. */
function Hop({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 16;
  const a = Math.atan2(y2 - my, x2 - mx);
  const h = (d: number) => `${(x2 - 6 * Math.cos(a + d)).toFixed(1)} ${(y2 - 6 * Math.sin(a + d)).toFixed(1)}`;
  return (
    <g fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="3 3">
      <path d={`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`} />
      <path d={`M${h(0.5)}L${x2} ${y2}L${h(-0.5)}`} strokeDasharray="none" />
    </g>
  );
}

/** 6.1 Curd set overnight in a clay pot, churned into butter, melted into golden ghee. */
export function CurdPot() {
  return (
    <>
      <path d="M10 156H210" {...ink} />
      {/* The clay pot of curd, with the churning stick */}
      <path d="M26 92c0-16 14-26 34-26s34 10 34 26c0 30-14 64-34 64S26 122 26 92Z" {...ink} fill="var(--sandal)" />
      <path d="M30 106c18 6 42 6 60 0" stroke="var(--sandal-strong)" strokeWidth="1.4" fill="none" />
      <ellipse cx="60" cy="68" rx="22" ry="6" {...ink} fill="var(--surface)" />
      <path d="M66 18L62 66" {...ink} strokeWidth="3" />
      <path d="M58 30c6 2 10 6 12 10M57 38c6 2 10 6 12 10" stroke="var(--kumkum)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="66" cy="16" rx="4" ry="3" {...ink} fill="var(--sandal-strong)" />
      {/* A pat of butter on a leaf */}
      <path d="M96 140c10-10 34-12 44-2-10 8-34 10-44 2Z" {...ink} fill="var(--neem-tint)" />
      <path d="M104 132h22a3 3 0 0 1 3 3v3h-28v-3a3 3 0 0 1 3-3Z" {...ink} fill="var(--turmeric-tint)" />
      {/* A brass bowl of ghee, still warm */}
      <path d="M150 122h48c-2 18-12 30-24 30s-22-12-24-30Z" {...ink} fill="var(--turmeric-strong)" />
      <ellipse cx="174" cy="122" rx="24" ry="5" {...ink} fill="var(--turmeric)" />
      <path d="M166 110c-3-5 3-7 0-12M178 106c-3-5 3-7 0-12" fill="none" stroke="var(--ink-subtle)" strokeWidth="1.3" strokeLinecap="round" />
      <Hop x1={86} y1={92} x2={112} y2={126} />
      <Hop x1={132} y1={126} x2={156} y2={112} />
    </>
  );
}

/** 6.2 A classroom at the end of the day: the clock, the board, a pencil, and a water bottle still full. */
export function SchoolClock() {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `M${(56 + 22 * Math.sin(a)).toFixed(1)} ${(52 - 22 * Math.cos(a)).toFixed(1)}L${(56 + 25 * Math.sin(a)).toFixed(1)} ${(52 - 25 * Math.cos(a)).toFixed(1)}`;
  }).join('');
  return (
    <>
      {/* Wall clock at twenty to four */}
      <circle cx="56" cy="52" r="30" {...ink} fill="var(--surface)" />
      <circle cx="56" cy="52" r="30" fill="none" stroke="var(--sandal-strong)" strokeWidth="4" opacity=".55" />
      <path d={ticks} stroke="var(--ink)" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M56 52L66 58M56 52L39 40" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="56" cy="52" r="2.2" fill="var(--kumkum)" />
      {/* The board */}
      <rect x="104" y="20" width="100" height="62" rx="3" {...ink} fill="var(--neem)" />
      <path d="M114 36c6-4 10 4 16 0M140 36h20M114 50h44M114 64c8-4 14 4 22 0M146 64h12" stroke="var(--surface)" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M180 86h16" stroke="var(--surface)" strokeWidth="3" strokeLinecap="round" />
      {/* The desk */}
      <path d="M14 128H206" {...ink} strokeWidth="3" />
      <path d="M26 130V164M194 130V164" {...ink} strokeWidth="2.4" />
      {/* Exercise books and a full water bottle */}
      <path d="M40 120h56v8H40ZM44 112h50v8H44ZM42 104h52v8H42Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M44 108h48M46 116h46" stroke="var(--kumkum)" strokeWidth="1" />
      <rect x="140" y="86" width="20" height="42" rx="5" {...ink} fill="var(--indigo-tint)" />
      <rect x="143" y="78" width="14" height="9" rx="2" {...ink} fill="var(--indigo)" />
      <path d="M141 92h18" stroke="var(--indigo)" strokeWidth="1.2" />
      {/* A pencil left on the desk */}
      <path d="M168 121h24l7 3.5-7 3.5h-24Z" {...ink} strokeWidth="1.2" fill="var(--turmeric-tint)" />
      <path d="M192 121v7" stroke="var(--ink)" strokeWidth="1" />
    </>
  );
}

/** 6.3 A cascade of lakes linked by channels: one channel open, one built over, the last lake choked with weeds. */
export function LakeChannels() {
  return (
    <>
      {/* Lake one, with its open channel down to lake two */}
      <ellipse cx="46" cy="38" rx="34" ry="14" {...ink} fill="var(--kapha-tint)" />
      <path d="M30 36c6-3 12 3 18 0M52 42c6-3 12 3 18 0" stroke="var(--kapha)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M72 46c10 10 18 18 26 28" stroke="var(--kapha)" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M72 46c10 10 18 18 26 28" stroke="var(--ink)" strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" fill="none" />
      {/* Lake two, full, its channel to lake three built over */}
      <ellipse cx="116" cy="86" rx="38" ry="15" {...ink} fill="var(--kapha-tint)" />
      <path d="M96 84c6-3 12 3 18 0M120 90c6-3 12 3 18 0" stroke="var(--kapha)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M146 96c6 6 10 10 14 14" stroke="var(--kapha)" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M152 100h24v-20l12-9 12 9v20" {...ink} fill="var(--sandal-tint)" />
      <path d="M160 100v-10h8v10" {...ink} strokeWidth="1.3" />
      <path d="M150 112c-6 6-14 6-20 4M140 118c-6 4-14 4-18 0" stroke="var(--kapha)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M180 104c4 8 6 14 6 20" stroke="var(--line-strong)" strokeWidth="1.4" strokeDasharray="2 4" fill="none" strokeLinecap="round" />
      {/* Lake three, shrunk and weedy */}
      <ellipse cx="180" cy="144" rx="30" ry="12" {...ink} fill="var(--paper-sunk)" />
      <ellipse cx="180" cy="144" rx="16" ry="5" fill="var(--kapha-tint)" />
      <path d="M160 146c0-6 2-10 4-12M166 148c0-6 2-8 0-12M194 146c0-6 2-10 4-12M200 148c0-5-2-8 0-11" stroke="var(--neem)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Rain */}
      <path d="M18 84l-4 8M30 92l-4 8M20 110l-4 8M40 120l-4 8M62 108l-4 8" stroke="var(--indigo)" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    </>
  );
}

/** 6.4 A wild honeycomb under a rock ledge, with bees coming in from the flowers below. */
export function Honeycomb() {
  const cell = (x: number, y: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = ((60 * i - 90) * Math.PI) / 180;
      return `${i ? 'L' : 'M'}${(x + 7 * Math.cos(a)).toFixed(1)} ${(y + 7 * Math.sin(a)).toFixed(1)}`;
    }).join('') + 'Z';
  const cells: [number, number][] = [];
  for (let r = 0; r < 6; r++) {
    const y = 34 + r * 10.5;
    const n = [7, 6, 6, 5, 4, 2][r]!;
    const x0 = 110 - ((n - 1) * 12.1) / 2;
    for (let c = 0; c < n; c++) cells.push([x0 + c * 12.1, y]);
  }
  const bee = (x: number, y: number, rot: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx="-2" cy="-5" rx="3.5" ry="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth=".9" transform="rotate(-25)" />
      <ellipse cx="2" cy="-5" rx="3.5" ry="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth=".9" transform="rotate(25)" />
      <ellipse rx="6" ry="4" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1.1" />
      <path d="M-1.6-3.6V3.6M1.8-3.6V3.6" stroke="var(--ink)" strokeWidth="1.2" />
    </g>
  );
  return (
    <>
      {/* Rock ledge */}
      <path d="M10 28c20-10 50-14 80-12s70-4 120 8V8H10Z" {...ink} fill="var(--sandal-tint)" />
      {/* The comb */}
      <path d="M68 24c0 40 18 72 42 80 24-8 42-40 42-80Z" {...ink} fill="var(--turmeric)" />
      {cells.map(([x, y], i) => <path key={i} d={cell(x, y)} fill={i === 15 ? 'var(--surface)' : 'none'} stroke="var(--turmeric-strong)" strokeWidth="1" />)}
      <path d="M110 104c0 6-2 10-2 14" stroke="var(--turmeric-strong)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="108" cy="122" r="2.6" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
      {/* Flowers below and bees on their way up */}
      <path d="M10 158H210" {...ink} />
      {[30, 64, 156, 190].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 158V${140 - (i % 2) * 6}`} stroke="var(--neem)" strokeWidth="1.6" strokeLinecap="round" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={x} cy={134 - (i % 2) * 6} rx="3.5" ry="6" transform={`rotate(${a} ${x} ${140 - (i % 2) * 6})`} fill={i % 2 ? 'var(--kumkum-tint)' : 'var(--vata-tint)'} stroke="var(--ink)" strokeWidth="1" />
          ))}
          <circle cx={x} cy={140 - (i % 2) * 6} r="2.6" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
        </g>
      ))}
      <path d="M40 126c10-20 30-40 50-52M176 124c-8-18-24-36-44-46" fill="none" stroke="var(--ink-subtle)" strokeWidth="1.2" strokeDasharray="2 4" />
      {bee(58, 98, -40)}
      {bee(162, 94, -140)}
      {bee(178, 52, 160)}
    </>
  );
}
