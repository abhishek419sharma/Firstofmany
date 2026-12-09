/** Hook illustrations for Module 14, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** 14.1 A music room in Pune: a singer sits with a tanpura, the breath rising from her belly into a long note. */
export function SingerBreath() {
  return (
    <>
      <path d="M8 154H212" {...ink} />
      {/* an arched window */}
      <path d="M150 74V22a24 24 0 0 1 48 0V74Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M174 -2V74M150 40H198" {...ink} strokeWidth="1.2" />
      {/* the rug */}
      <path d="M22 150L34 138H160L172 150Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M40 144H154" stroke="var(--kumkum)" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* the tanpura, upright beside her */}
      <path d="M34 54L42 112" {...ink} strokeWidth="3" stroke="var(--sandal-strong)" />
      <ellipse cx="46" cy="124" rx="18" ry="15" {...ink} fill="var(--sandal)" />
      <path d="M33 50h6M35 58h6" {...ink} strokeWidth="1.5" />
      {/* the singer, seated cross-legged, in profile, facing right */}
      <path d="M78 140C70 140 66 132 70 124C74 115 84 112 90 110C86 100 86 88 92 80C96 76 104 76 108 80C113 88 113 100 110 110C118 112 130 116 134 124C138 132 132 140 124 140Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M92 82C100 90 104 98 110 104" stroke="var(--turmeric-strong)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <circle cx="100" cy="64" r="12" {...ink} fill="var(--sandal-tint)" />
      <path d="M88 62C88 50 100 46 108 52C104 53 99 55 97 60C93 57 90 58 88 62Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="86" cy="62" r="5" fill="var(--ink)" />
      <ellipse cx="111" cy="68" rx="1.8" ry="2.4" fill="var(--ink)" />
      <path d="M94 90C80 92 62 88 46 80" {...ink} />
      {/* the breath, rising from the belly to the throat like water in a well */}
      <path d="M100 130V86" stroke="var(--indigo)" strokeWidth="2" strokeDasharray="2 4" strokeLinecap="round" />
      <path d="M95 91l5-7 5 7" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* the note, held */}
      <path d="M116 66C126 62 134 64 142 60" stroke="var(--turmeric-strong)" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M134 50V30l10-3v20" {...ink} />
      <ellipse cx="131" cy="50" rx="4" ry="3" fill="var(--ink)" />
      <ellipse cx="141" cy="47" rx="4" ry="3" fill="var(--ink)" />
      {/* a stopwatch at twenty seconds */}
      <circle cx="186" cy="114" r="16" {...ink} fill="var(--surface)" />
      <path d="M186 98V94M182 92h8M186 114l7-11" {...ink} />
      <path d="M186 98a16 16 0 0 1 11 4.6" stroke="var(--neem)" strokeWidth="3" fill="none" />
    </>
  );
}

/** A face seen from the front with one nostril shaded: the blocked side. */
function NoseFace({ x, blocked }: { x: number; blocked: 'left' | 'right' }) {
  const lx = x - 5;
  const rx = x + 5;
  return (
    <>
      <ellipse cx={x} cy="104" rx="26" ry="31" {...ink} fill="var(--sandal-tint)" />
      <path d={`M${x - 14} 96q4-3 8 0M${x + 6} 96q4-3 8 0M${x} 98v14`} {...ink} strokeWidth="1.3" />
      <ellipse cx={lx} cy="115" rx="3.2" ry="2.2" {...ink} strokeWidth="1.2" fill={blocked === 'left' ? 'var(--ink)' : 'var(--surface)'} />
      <ellipse cx={rx} cy="115" rx="3.2" ry="2.2" {...ink} strokeWidth="1.2" fill={blocked === 'right' ? 'var(--ink)' : 'var(--surface)'} />
      {/* air flowing through the open side */}
      <path d={blocked === 'left' ? `M${x + 30} 110q4-3 8 0t8 0M${x + 30} 117q4-3 8 0t8 0` : `M${x - 30} 110q-4-3-8 0t-8 0M${x - 30} 117q-4-3-8 0t-8 0`} stroke="var(--indigo)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d={`M${x - 10} 124q10 5 20 0`} {...ink} strokeWidth="1.3" />
      <path d={`M${x - 26} 98C${x - 28} 72 ${x - 14} 66 ${x} 66S${x + 28} 72 ${x + 26} 98C${x + 20} 82 ${x + 10} 80 ${x} 80S${x - 20} 82 ${x - 26} 98Z`} {...ink} fill="var(--sandal-strong)" />
    </>
  );
}

/** 14.2 A winter day in Toronto: blocked on one side in the morning, the other side by lunchtime. */
export function BlockedNostril() {
  return (
    <>
      <path d="M8 160H212" {...ink} />
      {/* snow falling past the window */}
      <rect x="12" y="10" width="196" height="40" rx="4" {...ink} fill="var(--indigo-tint)" />
      <path d="M12 38L40 30L58 36L84 26L110 34L140 28L170 36L208 30" stroke="var(--ink-subtle)" strokeWidth="1.2" fill="none" />
      {([[30, 18], [62, 24], [96, 16], [126, 22], [158, 16], [188, 22], [74, 42], [148, 42]] as const).map(([cx, cy], k) => (
        <path key={k} d={`M${cx - 3} ${cy}h6M${cx} ${cy - 3}v6M${cx - 2} ${cy - 2}l4 4M${cx + 2} ${cy - 2}l-4 4`} stroke="var(--surface)" strokeWidth="1.2" strokeLinecap="round" />
      ))}
      {/* morning, then lunchtime */}
      <NoseFace x={56} blocked="left" />
      <NoseFace x={164} blocked="right" />
      <path d="M92 92C104 80 116 80 128 92" {...ink} />
      <path d="M122 92h7v-7" {...ink} />
      <path d="M128 116C116 128 104 128 92 116" {...ink} />
      <path d="M98 116h-7v7" {...ink} />
      {/* small clocks: early morning and midday */}
      <circle cx="56" cy="148" r="8" {...ink} fill="var(--surface)" />
      <path d="M56 148V142M56 148l-4 2" {...ink} strokeWidth="1.3" />
      <circle cx="164" cy="148" r="8" {...ink} fill="var(--surface)" />
      <path d="M164 148V141" {...ink} strokeWidth="1.3" />
    </>
  );
}

/** 14.3 An anatomy hall in Varanasi: a chart of the body dotted with red circles, and a pointer at the temple. */
export function MarmaChart() {
  const dots: [number, number][] = [[92, 34], [104, 46], [96, 62], [104, 78], [88, 84], [120, 84], [104, 100], [80, 104], [128, 104], [96, 128], [112, 128], [94, 146], [114, 146]];
  return (
    <>
      <path d="M8 162H212" {...ink} />
      {/* the easel */}
      <path d="M62 162L76 136M146 162L132 136M104 136V162" {...ink} strokeWidth="2" stroke="var(--sandal-strong)" />
      <rect x="54" y="8" width="100" height="148" rx="3" {...ink} fill="var(--surface)" />
      {/* the figure on the chart */}
      <circle cx="104" cy="36" r="12" stroke="var(--ink-muted)" strokeWidth="1.3" fill="var(--sandal-tint)" />
      <path d="M100 48V54H108V48M86 58H122L126 108H116L114 150H106L104 112L102 150H94L92 108H82Z" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinejoin="round" fill="var(--sandal-tint)" />
      <path d="M86 60L74 104M122 60L134 104" stroke="var(--ink-muted)" strokeWidth="5" strokeLinecap="round" />
      {dots.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.6" fill="var(--kumkum-tint)" stroke="var(--kumkum)" strokeWidth="1.2" />)}
      {/* the temple point, lit, and the teacher's pointer */}
      <circle cx="94" cy="34" r="5.5" fill="none" stroke="var(--kumkum)" strokeWidth="1.6" />
      <path d="M12 6L90 32" {...ink} strokeWidth="2.2" stroke="var(--sandal-strong)" />
      {/* a book on the floor */}
      <path d="M160 160V146L184 142L208 146V160L184 156Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M184 142V156" {...ink} strokeWidth="1.2" />
    </>
  );
}

/** An open hand, palm up, fingers pointing away, thumb to the left (or to the right when flipped). 60 wide, 75 tall. */
function OpenHand({ x, flip = false }: { x: number; flip?: boolean }) {
  return (
    <g transform={flip ? `translate(${x} 82) scale(-.5 .5)` : `translate(${x} 82) scale(.5)`}>
      <rect x="32.5" y="62" width="15" height="56" rx="7.5" transform="rotate(-35 40 116)" {...ink} strokeWidth="3" fill="var(--sandal-tint)" />
      <rect x="38" y="22" width="14" height="56" rx="7" {...ink} strokeWidth="3" fill="var(--sandal-tint)" />
      <rect x="54" y="12" width="14" height="66" rx="7" {...ink} strokeWidth="3" fill="var(--sandal-tint)" />
      <rect x="70" y="18" width="14" height="60" rx="7" {...ink} strokeWidth="3" fill="var(--sandal-tint)" />
      <rect x="86" y="32" width="12" height="48" rx="6" {...ink} strokeWidth="3" fill="var(--sandal-tint)" />
      <path d="M38 66H98C101 66 102 72 102 80C102 106 98 126 92 146H46C42 128 38 112 36 94C35 82 35 72 38 66Z" {...ink} strokeWidth="3" fill="var(--sandal-tint)" />
    </g>
  );
}

/** 14.4 After a night shift in Manchester: sesame oil, open palms and tired feet, with dawn at the window. */
export function OilPalms() {
  return (
    <>
      <path d="M8 160H212" {...ink} />
      {/* dawn at the window */}
      <rect x="152" y="10" width="52" height="46" rx="3" {...ink} fill="var(--turmeric-tint)" />
      <path d="M164 56a14 14 0 0 1 28 0Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
      <path d="M178 10V56M152 33H204" {...ink} strokeWidth="1.2" />
      {/* the bottle of oil, tipped, with a drop falling */}
      <path d="M58 12h10v8c6 3 8 8 8 14v22H50V34c0-6 2-11 8-14Z" transform="translate(24 4) rotate(135 63 34)" {...ink} fill="var(--turmeric-tint)" />
      <path d="M50 44h26" transform="translate(24 4) rotate(135 63 34)" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
      <path d="M104 66c-3 5-4 7-4 9a4 4 0 0 0 8 0c0-2-1-4-4-9Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
      {/* two open hands, palms up, thumbs outward, glistening with oil */}
      <OpenHand x={30} />
      <OpenHand x={170} flip />
      <circle cx="61" cy="133" r="3" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
      <circle cx="139" cy="133" r="3" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
      {/* a nurse's fob watch */}
      <path d="M180 66V82" {...ink} strokeWidth="1.3" />
      <circle cx="180" cy="92" r="10" {...ink} fill="var(--surface)" />
      <path d="M180 92V86M180 92l4 3" {...ink} strokeWidth="1.3" />
    </>
  );
}
