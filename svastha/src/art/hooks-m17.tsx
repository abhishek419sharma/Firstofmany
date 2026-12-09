/** Hook illustrations for Module 17, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** 17.1 Birmingham: a jar bought online, its label under a magnifying glass, and a notepad of ticks and red flags. */
export function LabelCheck() {
  return (
    <>
      <path d="M6 152H214" {...ink} />
      {/* the jar */}
      <rect x="30" y="42" width="66" height="110" rx="10" {...ink} fill="var(--turmeric-tint)" />
      <rect x="38" y="24" width="50" height="20" rx="3" {...ink} fill="var(--kumkum-tint)" />
      <path d="M38 31h50M38 37h50" {...ink} strokeWidth="1" />
      <rect x="36" y="62" width="54" height="72" rx="3" {...ink} fill="var(--surface)" />
      <path d="M43 73h40" stroke="var(--turmeric-strong)" strokeWidth="5" strokeLinecap="round" />
      <path d="M43 86h34M43 94h40M43 102h28M43 110h36M43 118h22M43 126h30" {...ink} strokeWidth="1" stroke="var(--ink-muted)" />
      {/* the glass, over the small print */}
      <circle cx="84" cy="104" r="21" {...ink} strokeWidth="2.2" fill="var(--indigo-tint)" fillOpacity=".5" />
      <path d="M71 98h22M71 108h18M71 116h24" {...ink} strokeWidth="1.6" stroke="var(--ink-muted)" />
      <path d="M99 119l22 22" stroke="var(--ink)" strokeWidth="8" strokeLinecap="round" />
      <path d="M99 119l22 22" stroke="var(--sandal)" strokeWidth="5" strokeLinecap="round" />
      {/* the notepad: three ticks and three red flags */}
      <path d="M140 34h66v104h-66Z" {...ink} fill="var(--surface)" />
      <path d="M140 34h66v10h-66Z" {...ink} fill="var(--sandal-tint)" />
      {[54, 70, 86, 102, 118, 132].map((y, k) => (
        <g key={y}>
          {k % 2 === 0 ? (
            <path d={`M148 ${y + 2}l3 3 5-6`} {...ink} strokeWidth="1.4" stroke="var(--neem)" />
          ) : (
            <path d={`M149 ${y + 6}V${y - 4}l8 3-8 3`} {...ink} strokeWidth="1.3" fill="var(--kumkum)" />
          )}
          <path d={`M164 ${y + 1}h${k % 3 === 1 ? 28 : 34}`} {...ink} strokeWidth="1" stroke="var(--ink-muted)" />
        </g>
      ))}
      <path d="M196 140l10-30 4 2-10 30-5 2Z" {...ink} strokeWidth="1.3" fill="var(--indigo-tint)" />
    </>
  );
}

/** 17.2 Toronto in January: Meera's round spice tin open on the counter, its lid beside it, snow at the window. */
export function MasalaDabba() {
  const ring = [0, 60, 120, 180, 240, 300].map((a) => {
    const r = (a * Math.PI) / 180;
    return { x: 112 + 42 * Math.cos(r), y: 116 + 20 * Math.sin(r) };
  });
  const spice = ['#8a6a43', '#c9a96e', '#a7b36b', '#c98f2c', '#9b8a6a', '#3b332c'];
  return (
    <>
      {/* the window and the snow */}
      <rect x="14" y="12" width="64" height="48" rx="2" {...ink} fill="var(--indigo-tint)" />
      <path d="M46 12v48M14 36h64" {...ink} strokeWidth="1.2" />
      {[[24, 22], [36, 28], [58, 20], [68, 30], [26, 46], [40, 50], [56, 44], [70, 52]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="1.6" fill="var(--surface)" stroke="var(--ink)" strokeWidth=".8" />
      ))}
      <path d="M4 150H216" {...ink} />
      {/* the lid, leaning */}
      <ellipse cx="190" cy="104" rx="16" ry="42" {...ink} fill="var(--surface)" />
      <ellipse cx="190" cy="104" rx="11" ry="34" {...ink} strokeWidth="1.1" />
      {/* the tin */}
      <path d="M44 116v14a68 30 0 0 0 136 0v-14" {...ink} fill="var(--surface)" />
      <ellipse cx="112" cy="116" rx="68" ry="30" {...ink} fill="var(--surface)" />
      <ellipse cx="112" cy="116" rx="62" ry="26" {...ink} strokeWidth="1.1" fill="var(--paper-sunk)" />
      {ring.map((p, k) => (
        <g key={k}>
          <ellipse cx={p.x} cy={p.y} rx="14" ry="7.5" {...ink} strokeWidth="1.2" fill="var(--surface)" />
          <ellipse cx={p.x} cy={p.y + 0.5} rx="11" ry="5.5" fill={spice[k]} />
        </g>
      ))}
      <ellipse cx="112" cy="116" rx="14" ry="7.5" {...ink} strokeWidth="1.2" fill="var(--surface)" />
      <ellipse cx="112" cy="116.5" rx="11" ry="5.5" fill="#e2a31f" />
      {/* the little spoon */}
      <path d="M150 90l26-18" {...ink} strokeWidth="2" />
      <ellipse cx="146" cy="93" rx="5" ry="3" transform="rotate(-34 146 93)" {...ink} strokeWidth="1.3" fill="#e2a31f" />
    </>
  );
}

/** 17.3 São Paulo: a jar of gummies from an advert beside Lucas's weekly pill box and a glass of water. */
export function AshwagandhaGummies() {
  return (
    <>
      <path d="M6 150H214" {...ink} />
      {/* the gummies jar */}
      <rect x="22" y="58" width="62" height="92" rx="12" {...ink} fill="var(--surface)" />
      <rect x="26" y="44" width="54" height="16" rx="4" {...ink} fill="var(--neem-tint)" />
      {[[36, 78, 'var(--kumkum-tint)'], [54, 84, 'var(--turmeric-tint)'], [70, 76, 'var(--neem-tint)'], [40, 100, 'var(--turmeric-tint)'], [60, 106, 'var(--kumkum-tint)'], [44, 124, 'var(--neem-tint)'], [66, 128, 'var(--turmeric-tint)'], [52, 140, 'var(--kumkum-tint)']].map(([x, y, c], k) => (
        <rect key={k} x={(x as number) - 7} y={(y as number) - 6} width="14" height="12" rx="5" {...ink} strokeWidth="1.1" fill={c as string} />
      ))}
      {/* the weekly pill box, one tablet in each day */}
      <path d="M96 128h112v22H96Z" {...ink} fill="var(--indigo-tint)" />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <g key={k}>
          <path d={`M${96 + k * 16} 128v22`} {...ink} strokeWidth="1" />
          <circle cx={104 + k * 16} cy="139" r="3.2" {...ink} strokeWidth="1" fill="var(--surface)" />
        </g>
      ))}
      <path d="M96 128l4-8h108l-4 8" {...ink} fill="var(--surface)" />
      {/* the glass of water */}
      <path d="M150 54h30l-4 58h-22Z" {...ink} fill="var(--surface)" />
      <path d="M152.5 72h25l-2.8 38h-19.4Z" fill="var(--kapha-tint)" />
      <path d="M156 80v20" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      {/* a question mark between them */}
      <path d="M110 64c0-10 18-10 18 0 0 7-9 7-9 15" {...ink} strokeWidth="2.2" stroke="var(--kumkum)" />
      <circle cx="119" cy="88" r="1.8" fill="var(--kumkum)" />
    </>
  );
}

/** 17.4 Accra: Ama's pharmacy counter, three dried fruits on a cloth, a mortar, and the shelves behind. */
export function ThreeFruits() {
  return (
    <>
      {/* the shelves of bottles behind the counter */}
      <path d="M10 44H210M10 82H210" {...ink} strokeWidth="1.3" />
      {[18, 40, 62, 84, 128, 150, 172, 194].map((x, k) => (
        <g key={x}>
          <rect x={x} y={k % 2 ? 24 : 28} width="14" height={k % 2 ? 20 : 16} rx="2" {...ink} strokeWidth="1.1" fill={k % 3 === 0 ? 'var(--kumkum-tint)' : k % 3 === 1 ? 'var(--indigo-tint)' : 'var(--neem-tint)'} />
          <rect x={x + 6} y={k % 2 ? 64 : 62} width="12" height={k % 2 ? 18 : 20} rx="2" {...ink} strokeWidth="1.1" fill="var(--surface)" />
        </g>
      ))}
      {/* the counter and its cloth */}
      <path d="M4 112H216V154H4Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M20 112l6 14h86l6-14" {...ink} fill="var(--kumkum-tint)" />
      <path d="M30 118h80" stroke="var(--kumkum)" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* haritaki, bibhitaki, amalaki */}
      <ellipse cx="42" cy="104" rx="9" ry="12" transform="rotate(-14 42 104)" {...ink} fill="var(--turmeric-tint)" />
      <path d="M40 92c-5 6-5 18 0 24M44 92c5 6 5 18 0 24" {...ink} strokeWidth=".9" />
      <ellipse cx="70" cy="106" rx="10" ry="10.5" {...ink} fill="var(--sandal-tint)" />
      <path d="M66 102h.01M72 100h.01M75 107h.01M67 110h.01M71 111h.01" stroke="var(--ink)" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="98" cy="105" r="10" {...ink} fill="var(--neem-tint)" />
      <path d="M98 95c-5 3-5 17 0 20M98 95c5 3 5 17 0 20" {...ink} strokeWidth=".9" />
      {/* the mortar and pestle */}
      <path d="M144 96h44c0 14-10 20-22 20s-22-6-22-20Z" {...ink} fill="var(--surface)" />
      <path d="M144 96h44" {...ink} />
      <path d="M178 66l-12 34" stroke="var(--ink)" strokeWidth="8" strokeLinecap="round" />
      <path d="M178 66l-12 34" stroke="var(--sandal)" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

/** 17.5 Two cups of golden milk: a café latte in Melbourne, and a steel tumbler poured from a pan in Lucknow. */
export function GoldenMilk() {
  return (
    <>
      <path d="M110 10V160" {...ink} strokeWidth="1.2" strokeDasharray="4 5" />
      <path d="M6 150H104M116 150H214" {...ink} />
      {/* the café: saucer, cup and a leaf of froth */}
      <ellipse cx="56" cy="140" rx="40" ry="8" {...ink} fill="var(--surface)" />
      <path d="M28 96h56l-4 30a10 10 0 0 1-10 8H42a10 10 0 0 1-10-8Z" {...ink} fill="var(--surface)" />
      <ellipse cx="56" cy="96" rx="28" ry="7" {...ink} fill="#e9c46a" />
      <path d="M48 96c4-4 12-4 16 0-4 3-12 3-16 0ZM56 93v6" {...ink} strokeWidth="1.1" stroke="var(--surface)" />
      <path d="M84 104c10 0 10 14 0 14" {...ink} />
      <path d="M40 84c-2-3 2-6 0-9M56 82c-2-3 2-6 0-9M72 84c-2-3 2-6 0-9" {...ink} strokeWidth="1.2" stroke="var(--ink-muted)" />
      <path d="M18 30h36v26H18Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M24 38h24M24 46h16" {...ink} strokeWidth="1" />
      {/* the kitchen: a pan on the flame, and a steel tumbler */}
      <path d="M126 102h54v14a8 8 0 0 1-8 8h-38a8 8 0 0 1-8-8Z" {...ink} fill="var(--sandal)" />
      <path d="M180 106h24" {...ink} strokeWidth="3" />
      <ellipse cx="153" cy="102" rx="27" ry="5" {...ink} fill="#e9c46a" />
      <path d="M140 140c-6-6 0-10 4-14 0 6 6 6 6 14M156 140c-4-6 2-10 4-14 0 6 4 6 4 14" {...ink} strokeWidth="1.3" fill="var(--turmeric)" />
      <path d="M128 140h52" {...ink} strokeWidth="2.4" />
      <path d="M186 118h22l-3 32h-16Z" {...ink} fill="var(--surface)" />
      <path d="M187.6 124h18.8" stroke="#e9c46a" strokeWidth="5" />
      <path d="M150 92c-2-3 2-6 0-9M160 90c-2-3 2-6 0-9" {...ink} strokeWidth="1.2" stroke="var(--ink-muted)" />
    </>
  );
}
