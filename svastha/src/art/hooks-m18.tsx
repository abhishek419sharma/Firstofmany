/** Hook illustrations for Module 18, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

const steam = (xs: number[], y: number, h = 16) =>
  xs.map((x) => <path key={x} d={`M${x} ${y}c-5-${h / 3} 5-${(h * 2) / 3} 0-${h}s5-${h / 2} 0-${h - 2}`} fill="none" stroke="var(--ink-subtle)" strokeWidth="1.4" strokeLinecap="round" />);

/** 18.1 Maya's phone, full of "detox" videos; beside it, her grandmother's answer: a bowl of khichdi and an early night. */
export function DetoxFeed() {
  const cards = ['var(--kumkum-tint)', 'var(--indigo-tint)', 'var(--turmeric-tint)'];
  return (
    <>
      <path d="M6 154H214" {...ink} />
      {/* the phone and its feed */}
      <rect x="20" y="12" width="88" height="142" rx="12" {...ink} fill="var(--surface)" />
      <rect x="27" y="26" width="74" height="114" rx="4" {...ink} strokeWidth="1.2" fill="var(--paper-sunk)" />
      <path d="M55 19h18" {...ink} strokeWidth="1.4" />
      {[30, 66, 102].map((y, k) => (
        <g key={y}>
          <rect x="31" y={y} width="66" height="32" rx="4" {...ink} strokeWidth="1.1" fill={cards[k]} />
          <path d={`M62 ${y + 10}h28M62 ${y + 17}h20M62 ${y + 24}h24`} stroke="var(--ink-muted)" strokeWidth="1" strokeLinecap="round" />
        </g>
      ))}
      {/* a cup of senna tea, a glass of salt water, a kit in a box */}
      <path d="M36 40h16v6a8 8 0 0 1-16 0Z" {...ink} strokeWidth="1.2" fill="var(--surface)" />
      <path d="M52 42c4 0 4 6 0 6M34 56h20" {...ink} strokeWidth="1.1" />
      <path d="M39 72h14l-2 20h-10Z" {...ink} strokeWidth="1.2" fill="var(--surface)" />
      {[[43, 82], [47, 86], [45, 78], [49, 81]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill="var(--ink)" />
      ))}
      <rect x="36" y="110" width="20" height="16" rx="2" {...ink} strokeWidth="1.2" fill="var(--surface)" />
      <path d="M40 116c4-4 8 4 12 0M46 110v-4" {...ink} strokeWidth="1.1" />
      {/* the grandmother's answer */}
      <path d="M130 20h70a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8h-42l-12 11v-11h-16a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8Z" {...ink} fill="var(--neem-tint)" />
      <path d="M138 38h22c0 8-5 12-11 12s-11-4-11-12Z" {...ink} strokeWidth="1.2" fill="var(--surface)" />
      <ellipse cx="149" cy="38" rx="11" ry="2.5" fill="var(--turmeric-tint)" stroke="var(--ink)" strokeWidth="1" />
      <path d="M186 30a9 9 0 1 0 8 13a7 7 0 1 1-8-13Z" {...ink} strokeWidth="1.2" fill="var(--turmeric-tint)" />
      {steam([152, 168, 184], 106)}
      <path d="M130 114h76c0 22-17 34-38 34s-38-12-38-34Z" {...ink} fill="var(--surface)" />
      <ellipse cx="168" cy="114" rx="38" ry="7" {...ink} fill="var(--turmeric-tint)" />
      {[[150, 113, 'var(--neem)'], [164, 116, 'var(--kumkum)'], [178, 112, 'var(--neem)'], [190, 115, 'var(--neem)']].map(([x, y, c]) => (
        <circle key={`${x}`} cx={x as number} cy={y as number} r="2" fill={c as string} />
      ))}
      <path d="M158 148h20l-3 6h-14Z" {...ink} fill="var(--sandal-tint)" />
    </>
  );
}

/** 18.2 A treatment room in Thrissur: a palm at the window, the wooden table, the desk with Lena's form and her tablets. */
export function TreatmentRoom() {
  return (
    <>
      {/* the window, and a coconut palm outside it */}
      <rect x="14" y="12" width="74" height="56" rx="3" {...ink} fill="var(--indigo-tint)" />
      <path d="M30 68c1-14 6-30 14-42" fill="none" stroke="var(--sandal-strong)" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M44 26c-9-3-17 1-22 8M44 26c-2-8 3-13 9-15M44 26c9-4 17-1 22 5M44 26c7 2 11 8 11 15M44 26c-7 4-11 10-11 16" fill="none" stroke="var(--neem)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M51 12v56M14 40h74" {...ink} strokeWidth="1.2" />
      <rect x="14" y="12" width="74" height="56" rx="3" {...ink} />
      <path d="M6 152H214" {...ink} />
      {/* the wooden treatment table, with a folded towel */}
      <path d="M14 108h106c0 8-6 14-14 14H28c-8 0-14-6-14-14Z" {...ink} fill="var(--sandal)" />
      <path d="M20 108h94" {...ink} strokeWidth="1.1" stroke="var(--sandal-strong)" />
      <path d="M30 122v30M104 122v30" {...ink} strokeWidth="2.6" />
      <rect x="24" y="98" width="30" height="10" rx="3" {...ink} strokeWidth="1.2" fill="var(--surface)" />
      {/* a lamp of oil */}
      <path d="M64 108c0 4 6 6 10 6s10-2 10-6Z" {...ink} strokeWidth="1.2" fill="var(--sandal-strong)" />
      <path d="M74 106c-3-5 0-9 0-12 3 5 3 8 0 12Z" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
      {/* the desk: the form, the tablets, the stethoscope */}
      <path d="M128 104h84" {...ink} strokeWidth="2.4" />
      <path d="M136 104v48M204 104v48" {...ink} strokeWidth="2.2" />
      <rect x="140" y="60" width="38" height="44" rx="3" {...ink} fill="var(--surface)" />
      <rect x="152" y="56" width="14" height="8" rx="2" {...ink} strokeWidth="1.2" fill="var(--sandal-strong)" />
      <path d="M146 74h26M146 82h18M146 90h22M146 98h12" stroke="var(--ink-muted)" strokeWidth="1" strokeLinecap="round" />
      <rect x="182" y="88" width="26" height="16" rx="2" {...ink} strokeWidth="1.2" fill="var(--surface)" />
      {[0, 1, 2].map((i) => [0, 1].map((j) => (
        <circle key={`${i}-${j}`} cx={188 + i * 7} cy={93 + j * 6} r="2" fill="var(--kumkum-tint)" stroke="var(--ink)" strokeWidth=".8" />
      )))}
      <path d="M206 104c5 10 0 20-8 22" fill="none" stroke="var(--indigo)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="196" cy="127" r="4" {...ink} strokeWidth="1.3" fill="var(--surface)" />
    </>
  );
}

/** 18.3 The Sunday after Diwali: the pressure cooker on, a diya still on the floor, a box of sweets left over. */
export function KitchariPot() {
  const bulbs = [[14, 22], [40, 30], [66, 33], [92, 30], [118, 23], [144, 19], [170, 20], [196, 24]];
  return (
    <>
      {/* a string of lights */}
      <path d="M4 18c40 16 76 16 114 5s70-8 98 2" fill="none" stroke="var(--ink-muted)" strokeWidth="1.1" />
      {bulbs.map(([x, y], k) => (
        <circle key={x} cx={x} cy={(y as number) + 3} r="3.2" fill={k % 2 ? 'var(--kumkum-tint)' : 'var(--turmeric)'} stroke="var(--ink)" strokeWidth=".9" />
      ))}
      <path d="M6 152H214" {...ink} />
      {/* the stove and its flame */}
      <path d="M52 130h112v12H52Z" {...ink} fill="var(--paper-sunk)" />
      <path d="M60 142v10M156 142v10" {...ink} strokeWidth="2" />
      {[92, 108, 124].map((x) => (
        <path key={x} d={`M${x} 130c-3-5 2-8 0-13 5 4 5 9 0 13Z`} fill="var(--kumkum)" stroke="var(--ink)" strokeWidth=".9" />
      ))}
      {/* the pressure cooker, whistling */}
      <path d="M66 80h84v40a6 6 0 0 1-6 6H72a6 6 0 0 1-6-6Z" {...ink} fill="var(--surface)" />
      <path d="M70 92h76" stroke="var(--line-strong)" strokeWidth="1.2" />
      <path d="M62 80c0-8 20-13 46-13s46 5 46 13Z" {...ink} fill="var(--paper-sunk)" />
      <path d="M150 74h44a4 4 0 0 1 0 8h-42" {...ink} fill="var(--ink)" />
      <path d="M104 67v-7h8v7" {...ink} strokeWidth="1.4" fill="var(--ink-muted)" />
      <rect x="102" y="52" width="12" height="9" rx="2" {...ink} strokeWidth="1.4" fill="var(--ink)" />
      {steam([100, 112, 124], 48, 22)}
      {/* a diya and the sweets */}
      <path d="M16 140c0 6 8 10 16 10s16-4 16-10Z" {...ink} fill="var(--sandal-strong)" />
      <path d="M32 138c-4-6 0-12 0-17 4 6 4 11 0 17Z" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
      <path d="M170 128h40v24h-40Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M190 128v24" stroke="var(--turmeric-strong)" strokeWidth="1.6" />
      {[[178, 123], [190, 121], [202, 123]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" {...ink} strokeWidth="1.2" fill="var(--turmeric)" />
      ))}
    </>
  );
}

/** 18.4 Six in the morning in Mylapore: three old friends walking by the temple tank, the gopuram behind them. */
export function TempleWalk() {
  const tiers = [[140, 104, 60, 16], [146, 88, 48, 14], [151, 74, 38, 12], [155, 62, 30, 10]];
  const friends = [
    { x: 54, sari: 'var(--kumkum-tint)' },
    { x: 78, sari: 'var(--neem-tint)' },
    { x: 102, sari: 'var(--indigo-tint)' },
  ];
  return (
    <>
      {/* the morning sun */}
      <circle cx="40" cy="38" r="13" {...ink} fill="var(--turmeric-tint)" />
      <path d="M40 16v-6M40 66v-6M18 38h-6M68 38h-6M24 22l-4-4M60 54l4 4M56 22l4-4M24 54l-4 4" {...ink} strokeWidth="1.3" stroke="var(--turmeric-strong)" />
      {/* the gopuram */}
      {tiers.map(([x, y, w, h]) => (
        <path key={y} d={`M${x} ${y}h${w}l-6-${h}h-${(w as number) - 12}Z`} {...ink} fill="var(--sandal-tint)" />
      ))}
      <path d="M158 52h24c0-8-6-12-12-12s-12 4-12 12Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M164 40v-6M170 40v-9M176 40v-6" {...ink} strokeWidth="1.4" stroke="var(--turmeric-strong)" />
      <path d="M163 104v-9a7 7 0 0 1 14 0v9" {...ink} fill="var(--ink-subtle)" />
      {/* the tank: its edge, its steps, its water */}
      <path d="M6 112H214" {...ink} />
      <path d="M14 120H206M22 128H198M30 136H190" {...ink} strokeWidth="1.2" />
      <path d="M36 140h148v12H36Z" fill="var(--indigo-tint)" stroke="none" />
      <path d="M48 146q6-3 12 0t12 0M110 144q6-3 12 0t12 0M150 148q6-3 12 0t12 0" fill="none" stroke="var(--indigo)" strokeWidth="1" />
      <path d="M6 152H214" {...ink} />
      {/* three friends, walking and talking */}
      {friends.map(({ x, sari }, k) => (
        <g key={x}>
          <path d={`M${x} 90l-9 22h18Z`} {...ink} fill={sari} />
          <path d={`M${x - 4} 96l-6 8M${x + 4} 96l6 8`} {...ink} strokeWidth="1.3" />
          <circle cx={x} cy="84" r="5.5" {...ink} fill="var(--surface)" />
          <circle cx={x + (k === 2 ? 4 : -4)} cy="81" r="2.4" {...ink} strokeWidth="1.1" fill="var(--ink)" />
        </g>
      ))}
      <path d="M88 72c2-3 6-3 8 0M64 72c2-3 6-3 8 0" fill="none" stroke="var(--ink-muted)" strokeWidth="1.1" strokeLinecap="round" />
    </>
  );
}
