/** Hook illustrations for Module 10, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** A wall clock reading h:m. */
function Clock({ cx, cy, r, h, m }: { cx: number; cy: number; r: number; h: number; m: number }) {
  const hand = (turns: number, len: number) => {
    const a = turns * 2 * Math.PI - Math.PI / 2;
    return `M${cx} ${cy}L${(cx + len * Math.cos(a)).toFixed(1)} ${(cy + len * Math.sin(a)).toFixed(1)}`;
  };
  return (
    <>
      <circle cx={cx} cy={cy} r={r} {...ink} fill="var(--surface)" />
      {[0, 3, 6, 9].map((k) => {
        const a = (k / 12) * 2 * Math.PI - Math.PI / 2;
        return <circle key={k} cx={cx + (r - 3.5) * Math.cos(a)} cy={cy + (r - 3.5) * Math.sin(a)} r="1.1" fill="var(--ink)" />;
      })}
      <path d={hand(((h % 12) + m / 60) / 12, r * 0.5)} {...ink} strokeWidth="2" />
      <path d={hand(m / 60, r * 0.75)} {...ink} strokeWidth="1.4" />
    </>
  );
}

/** 10.1 Three in the morning: a game on a glowing monitor, a big late dinner, an owl on the screen and the moon outside. */
export function NightOwl() {
  return (
    <>
      <path d="M196 18a13 13 0 1 0 11 21 10 10 0 0 1-11-21Z" {...ink} fill="var(--indigo-tint)" />
      <circle cx="172" cy="26" r="1.4" fill="var(--sandal-strong)" /><circle cx="208" cy="58" r="1.2" fill="var(--sandal-strong)" /><circle cx="150" cy="14" r="1.2" fill="var(--sandal-strong)" />
      <Clock cx={30} cy={34} r={16} h={2} m={55} />
      <path d="M8 150H212" {...ink} />
      {/* Monitor with a game on it, glowing */}
      <path d="M60 64h100v60H60Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M66 112l18-20 12 12 14-18 22 26Z" fill="var(--vata-tint)" stroke="var(--vata)" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="124" y="74" width="8" height="8" fill="var(--turmeric)" />
      <path d="M104 124v14M88 140h32" {...ink} />
      {/* An owl perched on the monitor */}
      <path d="M140 64c-8 0-10-12-6-18l4 4h4l4-4c4 6 2 18-6 18Z" {...ink} fill="var(--sandal-tint)" />
      <circle cx="137" cy="52" r="2.6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1" /><circle cx="143" cy="52" r="2.6" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="137" cy="52" r="1" fill="var(--ink)" /><circle cx="143" cy="52" r="1" fill="var(--ink)" />
      {/* Game controller */}
      <path d="M24 136c0-8 6-10 12-10h16c6 0 12 2 12 10 0 6-4 8-7 8-4 0-5-5-9-5h-8c-4 0-5 5-9 5-3 0-7-2-7-8Z" {...ink} fill="var(--surface)" />
      <path d="M34 133v6M31 136h6" {...ink} strokeWidth="1.3" />
      <circle cx="53" cy="134" r="1.6" fill="var(--kumkum)" /><circle cx="57" cy="138" r="1.6" fill="var(--neem)" />
      {/* A big plate of dinner at eleven */}
      <ellipse cx="180" cy="144" rx="30" ry="7" {...ink} fill="var(--surface)" />
      <path d="M158 140c4-12 40-12 44 0" {...ink} fill="var(--turmeric-tint)" />
      {[[168, 136], [178, 133], [188, 135], [174, 138], [192, 139]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx="2.6" ry="1.2" fill="var(--surface)" stroke="var(--sandal-strong)" strokeWidth=".8" />)}
    </>
  );
}

/** 10.2 Nine at night in Manchester: a big bowl of pasta in front of the television, rain on the window. */
export function LateDinner() {
  return (
    <>
      {/* Window with rain */}
      <path d="M150 16h56v50h-56Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M178 16v50M150 41h56" {...ink} strokeWidth="1.2" />
      <path d="M158 22l-3 8M168 30l-3 8M186 22l-3 8M198 32l-3 8M162 48l-3 8M192 50l-3 8" stroke="var(--kapha)" strokeWidth="1.3" strokeLinecap="round" />
      <Clock cx={112} cy={32} r={15} h={9} m={0} />
      <path d="M8 152H212" {...ink} />
      {/* Television */}
      <path d="M16 62h76v50H16Z" {...ink} fill="var(--paper-sunk)" />
      <path d="M22 68h64v38H22Z" fill="var(--vata-tint)" stroke="var(--vata)" strokeWidth="1" />
      <path d="M30 98c8-10 14-4 20-12s14 4 28-8" fill="none" stroke="var(--vata)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M44 112l-6 8M64 112l6 8" {...ink} />
      {/* Low table and a big bowl of pasta */}
      <path d="M96 128h104M104 128v24M192 128v24" {...ink} />
      <path d="M112 106h76a38 20 0 0 1-76 0Z" {...ink} fill="var(--surface)" />
      <path d="M118 106c4-8 10-2 14-8s10 4 14-4 10 4 14-2 10 6 14-2 8 4 10 2" fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M120 104c6 4 12-2 18 2s12-2 18 2 12-2 18 2" fill="none" stroke="var(--kumkum)" strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
      <path d="M176 88l14 26" {...ink} strokeWidth="2" />
      {/* Gym bag on the floor */}
      <path d="M20 150v-14c0-6 4-8 10-8h24c6 0 10 2 10 8v14Z" {...ink} fill="var(--kapha-tint)" />
      <path d="M32 128c0-8 20-8 20 0" {...ink} />
    </>
  );
}

/** 10.3 One in the morning in a hostel: last night's biryani from the fridge, sweet lassi and a pile of notes under a desk lamp. */
export function MidnightBiryani() {
  return (
    <>
      <path d="M182 16a12 12 0 1 0 10 19 9.5 9.5 0 0 1-10-19Z" {...ink} fill="var(--indigo-tint)" />
      <Clock cx={150} cy={34} r={14} h={1} m={0} />
      <path d="M8 150H212" {...ink} />
      {/* Desk lamp with its cone of light */}
      <path d="M26 148h24M38 148l8-50 22-14" {...ink} />
      <path d="M62 78l20-6 8 18-24 6Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M80 94l-24 52h80l-40-58" fill="var(--turmeric-tint)" opacity=".55" />
      {/* Notes and books */}
      <path d="M70 140h56v8H70ZM74 132h50v8H74Z" {...ink} fill="var(--surface)" />
      <path d="M82 136h30M80 144h36" stroke="var(--ink-muted)" strokeWidth="1" />
      {/* The handi of biryani, straight from the fridge */}
      <path d="M138 112h44v18a10 10 0 0 1-10 10h-24a10 10 0 0 1-10-10Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M134 112h52" {...ink} />
      <path d="M142 112c4-10 32-10 36 0" {...ink} fill="var(--turmeric-tint)" />
      {[[150, 106], [158, 104], [166, 105], [173, 108], [154, 109], [168, 109]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx="2.4" ry="1.1" fill="var(--surface)" stroke="var(--sandal-strong)" strokeWidth=".8" />)}
      {/* Frost: it came out of the fridge */}
      <path d="M144 122l4 4M148 122l-4 4M172 124l4 4M176 124l-4 4" stroke="var(--kapha)" strokeWidth="1.2" strokeLinecap="round" />
      {/* A tall glass of sweet lassi */}
      <path d="M194 104h16l-2 44h-12Z" {...ink} fill="var(--surface)" />
      <path d="M195 112h14l-1.6 34h-10.8Z" fill="var(--paper-sunk)" />
      <path d="M204 104l6-14" {...ink} stroke="var(--kumkum)" strokeWidth="2" />
    </>
  );
}

/** 10.4 A smoothie in a blender: banana, strawberries, yogurt and milk, with a friend's alarmed speech bubble. */
export function SmoothieClash() {
  return (
    <>
      <path d="M8 152H212" {...ink} />
      {/* Blender */}
      <path d="M86 40h48l-6 72h-36Z" {...ink} fill="var(--surface)" />
      <path d="M89 66h42l-4 44h-34Z" fill="var(--kumkum-tint)" />
      <path d="M86 40h48l-6 72h-36Z" {...ink} />
      <path d="M134 52h8v40h-10" {...ink} />
      <path d="M84 34h52v6H84Z" {...ink} fill="var(--paper-sunk)" />
      <path d="M82 112h56v36H82Z" {...ink} fill="var(--paper-sunk)" />
      <circle cx="110" cy="130" r="6" {...ink} fill="var(--surface)" />
      {/* Banana */}
      <path d="M14 140c6 10 30 12 40 2-12 4-30 2-40-2Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M14 140l-2-4" {...ink} />
      {/* Strawberries */}
      {([[60, 140], [72, 144]] as const).map(([x, y], k) => (
        <g key={k}>
          <path d={`M${x} ${y + 8}c-6-4-8-10-6-14h12c2 4 0 10-6 14Z`} {...ink} fill="var(--kumkum-tint)" strokeWidth="1.3" />
          <path d={`M${x - 5} ${y - 6}l5 3 5-3`} stroke="var(--neem)" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </g>
      ))}
      {/* Yogurt pot */}
      <path d="M150 120h26l-3 30h-20Z" {...ink} fill="var(--surface)" />
      <path d="M148 116h30v4h-30Z" {...ink} fill="var(--kapha-tint)" />
      {/* Milk carton */}
      <path d="M184 104h22v46h-22Z" {...ink} fill="var(--surface)" />
      <path d="M184 104l4-10h14l4 10" {...ink} fill="var(--surface)" />
      <path d="M188 116h14v12h-14Z" fill="var(--kapha-tint)" stroke="var(--kapha)" strokeWidth="1" />
      {/* A friend's speech bubble */}
      <path d="M150 20h52a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-36l-10 10v-10h-6a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8Z" {...ink} fill="var(--surface)" />
      <text x="176" y="46" textAnchor="middle" style={{ font: '700 20px var(--f-body)', fill: 'var(--kumkum)' }}>?!</text>
    </>
  );
}

/** 10.5 An office fasting challenge: black coffee, a crossed-out plate on the poster, and a headache at eleven. */
export function FastingChallenge() {
  return (
    <>
      <Clock cx={30} cy={32} r={16} h={11} m={0} />
      {/* The challenge poster: a coffee cup, and a plate crossed out */}
      <path d="M140 12h64v52h-64Z" {...ink} fill="var(--surface)" />
      <path d="M152 30h14v10a7 7 0 0 1-14 0Z" {...ink} fill="var(--ink-muted)" />
      <path d="M166 32c5 0 5 6 0 6" {...ink} strokeWidth="1.2" />
      <ellipse cx="188" cy="38" rx="10" ry="6" {...ink} fill="var(--sandal-tint)" />
      <path d="M178 28l20 20" stroke="var(--kumkum)" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 150H212" {...ink} />
      {/* Desk and laptop */}
      <path d="M30 128h160" {...ink} />
      <path d="M44 128l6-34h52l6 34" {...ink} fill="var(--paper-sunk)" />
      <path d="M56 100h40v20H56Z" fill="var(--indigo-tint)" />
      {/* Two mugs of black coffee */}
      {([[132, 104], [164, 108]] as const).map(([x, y], k) => (
        <g key={k}>
          <path d={`M${x} ${y}h20v18a5 5 0 0 1-5 5h-10a5 5 0 0 1-5-5Z`} {...ink} fill="var(--surface)" />
          <ellipse cx={x + 10} cy={y + 1.5} rx="8.5" ry="2" fill="var(--ink)" />
          <path d={`M${x + 20} ${y + 6}c6 0 6 9 0 9`} {...ink} strokeWidth="1.3" />
          <path d={`M${x + 6} ${y - 4}c-3-4 3-6 0-10M${x + 14} ${y - 4}c-3-4 3-6 0-10`} fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      ))}
      {/* A headache: zigzags */}
      <path d="M112 58l6 6-6 6 6 6M100 64l-6 4 6 4" fill="none" stroke="var(--pitta)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 128v22M184 128v22" {...ink} />
    </>
  );
}
