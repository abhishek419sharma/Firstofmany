/** Hook illustrations for Module 4, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** A standing figure: shoulders s, waist w, hips h, head radius r, centred on x. */
function Person({ x, s, w, h, r, fill }: { x: number; s: number; w: number; h: number; r: number; fill: string }) {
  const top = 78 - r;
  return (
    <g>
      <circle cx={x} cy={top - r + 4} r={r} {...ink} fill="var(--surface)" />
      <path d={`M${x - s / 2} ${top + 10} Q${x} ${top + 2} ${x + s / 2} ${top + 10} L${x + w / 2} ${top + 40} L${x + h / 2} ${top + 62} L${x - h / 2} ${top + 62} L${x - w / 2} ${top + 40} Z`} {...ink} fill={fill} />
      <path d={`M${x - h / 4} ${top + 62} L${x - h / 4 - 1} 156 M${x + h / 4} ${top + 62} L${x + h / 4 + 1} 156`} {...ink} />
      <path d={`M${x - s / 2} ${top + 12} L${x - s / 2 - 6} ${top + 50} M${x + s / 2} ${top + 12} L${x + s / 2 + 6} ${top + 50}`} {...ink} />
    </g>
  );
}

/** 4.1 Three siblings at a family wedding: one wiry, one medium, one broad, under a marigold garland. */
export function ThreeSiblings() {
  const flowers = Array.from({ length: 9 }, (_, i) => {
    const x = 20 + i * 22.5;
    const y = 22 + Math.sin((i / 8) * Math.PI) * 14;
    return { x, y };
  });
  return (
    <>
      <path d="M10 156H210" {...ink} />
      <path d={`M10 20 ${flowers.map((f) => `L${f.x} ${f.y}`).join(' ')} L210 20`} fill="none" stroke="var(--neem)" strokeWidth="1.4" />
      {flowers.map((f, i) => (
        <g key={i}>
          <path d={`M${f.x} ${f.y}v10`} stroke="var(--neem)" strokeWidth="1.2" />
          <circle cx={f.x} cy={f.y + 14} r="5" fill={i % 2 ? 'var(--turmeric)' : 'var(--kumkum-tint)'} stroke="var(--ink)" strokeWidth="1.1" />
        </g>
      ))}
      <Person x={52} s={20} w={16} h={18} r={9} fill="var(--vata-tint)" />
      <Person x={110} s={30} w={24} h={30} r={10} fill="var(--pitta-tint)" />
      <Person x={168} s={40} w={40} h={44} r={11.5} fill="var(--kapha-tint)" />
      <path d="M22 70c6-4 12 0 18-4M24 80c5-3 10 0 14-3" fill="none" stroke="var(--vata)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M134 56c-3-4 3-6 0-10" fill="none" stroke="var(--pitta)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M196 60h7l-7 7h7" fill="none" stroke="var(--kapha)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** 4.2 The village river: the flood line on the gauge post, the river back in its bed. */
export function RiverFlood() {
  return (
    <>
      <circle cx="186" cy="30" r="13" {...ink} fill="var(--turmeric-tint)" />
      <path d="M10 86C50 76 84 96 120 88S180 76 210 84V110C176 102 140 116 106 112S44 102 10 110Z" fill="var(--vata-tint)" stroke="none" />
      <path d="M10 64C52 56 90 74 126 66S182 56 210 62" fill="none" stroke="var(--vata)" strokeWidth="1.3" strokeDasharray="4 4" />
      <path d="M10 86C50 76 84 96 120 88S180 76 210 84" {...ink} />
      <path d="M10 110C44 102 72 116 106 112S176 102 210 110" {...ink} />
      <path d="M40 98c8-3 14 2 22-1M130 99c8-3 14 2 22-1" fill="none" stroke="var(--vata)" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M62 60V128" {...ink} strokeWidth="2.2" />
      <path d="M62 66h8M62 76h6M62 86h8M62 96h6M62 106h8" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M58 64h10" stroke="var(--kumkum)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M150 128l12-14 12 14Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M152 128v14h20v-14M160 142v-8h4v8M148 142h28" {...ink} />
      <path d="M10 142h120M24 150l4-6M40 150l4-6M56 150l4-6M72 150l4-6M88 150l4-6M104 150l4-6" stroke="var(--neem)" strokeWidth="1.4" strokeLinecap="round" />
    </>
  );
}

/** 4.3 The tailor's table: a kurta on a hanger, the tape, the scissors and the notebook of measurements. */
export function TailorTape() {
  return (
    <>
      <path d="M10 150H210" {...ink} />
      <path d="M56 22v-6M56 16c0-6 9-6 9 0" {...ink} />
      <path d="M30 34l26-12 26 12" {...ink} />
      <path d="M36 36l-14 22 12 6 6-10v76h44V54l6 10 12-6-14-22-14-4c-2 8-8 12-14 12s-12-4-14-12Z" {...ink} fill="var(--pitta-tint)" />
      <path d="M56 46v34M52 56h8M52 66h8" stroke="var(--pitta)" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M112 122h80v24h-80Z" {...ink} fill="var(--surface)" />
      <path d="M120 130h40M120 138h56" stroke="var(--line-strong)" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M100 98c20-24 60-24 80-4 8 8 4 20-8 18" fill="none" stroke="var(--turmeric-strong)" strokeWidth="7" strokeLinecap="round" />
      <path d="M108 90l2 4M118 84l2 4M128 80l1 4M138 78l1 4M148 78v4M158 80l-1 4M168 84l-1 4M176 90l-2 3" stroke="var(--ink)" strokeWidth="1.1" />
      <circle cx="150" cy="40" r="7" {...ink} fill="var(--surface)" />
      <circle cx="170" cy="46" r="7" {...ink} fill="var(--surface)" />
      <path d="M155 45l28 26M165 50l-24 22" {...ink} strokeWidth="2" />
    </>
  );
}

/** 4.4 A small boat in a fresh wind, its sail trimmed. */
export function Sailboat() {
  return (
    <>
      <path d="M18 40c10-4 18 2 28-2M12 56c14-5 24 2 38-2M24 72c8-3 14 1 22-1" fill="none" stroke="var(--ink-muted)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M150 28l6 4 6-4M172 40l5 3 5-3" fill="none" stroke="var(--ink)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M112 30V118" {...ink} strokeWidth="2.2" />
      <path d="M114 34C140 58 154 86 156 112H114Z" {...ink} fill="var(--surface)" />
      <path d="M108 44C92 66 84 90 84 112H108Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M64 118h104l-14 20H80Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M10 140c16-8 28 8 44 0s28-8 44 0 28 8 44 0 28-8 44 0 20 6 24 2" fill="none" stroke="var(--vata)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 154c16-8 28 8 44 0s28-8 44 0 28 8 44 0 28-8 44 0 20 6 24 2" fill="none" stroke="var(--vata)" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    </>
  );
}
