/** Hook illustrations for Module 15, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

const f = (n: number) => n.toFixed(1);

/** A ring of n petals around a centre, each rising to a point: the chakra lotus, small. */
function lotus(cx: number, cy: number, rIn: number, rOut: number, n: number) {
  const step = (2 * Math.PI) / n;
  const rc = rIn + (rOut - rIn) * 0.7;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i * step;
    const at = (r: number, b: number) => `${f(cx + r * Math.cos(b))} ${f(cy + r * Math.sin(b))}`;
    d += `M${at(rIn, a - step / 2)}Q${at(rc, a - step * 0.52)} ${at(rOut, a)}Q${at(rc, a + step * 0.52)} ${at(rIn, a + step / 2)}Z`;
  }
  return d;
}

/** A figure sitting cross-legged, facing you, eyes closed. `base` is the floor under it; `s` its scale. */
function Sitter({ cx, base, s = 1, wash, bun }: { cx: number; base: number; s?: number; wash: string; bun?: string }) {
  return (
    <g transform={`translate(${cx} ${base}) scale(${s})`}>
      <path d="M-34 0C-36-12-18-16 0-14C18-16 36-12 34 0Z" {...ink} fill={wash} />
      <path d="M-13-14C-15-30-17-44-14-52Q0-58 14-52C17-44 15-30 13-14Z" {...ink} fill={wash} />
      <path d="M-14-50C-24-40-28-24-26-11M14-50C24-40 28-24 26-11" {...ink} />
      <circle cx="0" cy="-67" r="9.5" {...ink} fill="var(--sandal-tint)" />
      <path d="M-9.5-69C-9-77-3-79 0-79S9-77 9.5-69C6-73 2-74 0-74S-6-73-9.5-69Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
      {bun && <circle cx="0" cy="-80" r="4.5" fill={bun} stroke="var(--ink)" strokeWidth="1.2" />}
      <path d="M-5.5-66q2 1.6 4 0M1.5-66q2 1.6 4 0" {...ink} strokeWidth="1.1" />
    </g>
  );
}

/** Where the seven centres sit on a Sitter of scale s, from the base up. */
const CENTRES = [-8, -20, -31, -42, -55, -69, -84];
const centreY = (base: number, s: number) => CENTRES.map((y) => base + y * s);

/** 15.1 A rainbow poster in a Melbourne studio beside an old painting of the same centres, drawn as lotuses. */
export function RainbowPoster() {
  const rainbow = ['var(--ck-red)', 'var(--ck-orange)', 'var(--ck-yellow)', 'var(--ck-green)', 'var(--ck-blue)', 'var(--ck-indigo)', 'var(--ck-violet)'];
  const old: [string, number][] = [
    ['var(--ck-crimson)', 4], ['var(--ck-vermilion)', 6], ['var(--ck-cloud)', 10], ['var(--ck-bandhuka)', 12],
    ['var(--ck-smoky-purple)', 16], ['var(--ck-white)', 2], ['var(--surface)', 20],
  ];
  const ys = centreY(126, 0.9);
  return (
    <>
      <path d="M8 158H212" {...ink} />
      {/* the studio poster, pinned up */}
      <rect x="14" y="14" width="88" height="126" rx="2" {...ink} fill="var(--surface)" />
      <circle cx="21" cy="21" r="2.4" fill="var(--kumkum)" />
      <circle cx="95" cy="21" r="2.4" fill="var(--kumkum)" />
      <Sitter cx={52} base={126} s={0.9} wash="var(--indigo-tint)" />
      {ys.map((y, i) => (
        <g key={i}>
          <circle cx="52" cy={y} r="6.2" fill={rainbow[i]} opacity="0.3" />
          <circle cx="52" cy={y} r="3.4" fill={rainbow[i]} stroke="var(--ink)" strokeWidth="0.8" />
          <path d={`M${i % 2 ? 76 : 80} ${f(y)}h${i % 2 ? 16 : 12}`} stroke="var(--ink-subtle)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}
      {/* the museum painting, in a gilt frame, with its small label */}
      <rect x="118" y="10" width="90" height="132" rx="3" {...ink} fill="var(--sandal)" />
      <rect x="125" y="17" width="76" height="118" {...ink} strokeWidth="1.2" fill="var(--sandal-tint)" />
      <Sitter cx={163} base={126} s={0.9} wash="var(--kumkum-tint)" />
      {ys.map((y, i) => {
        const [c, n] = old[i]!;
        return <path key={i} d={lotus(163, y, 2.4, i === 5 ? 6.5 : 5.4, n)} fill={c} stroke="var(--ink)" strokeWidth="0.7" strokeLinejoin="round" />;
      })}
      <rect x="151" y="147" width="24" height="7" rx="1" {...ink} strokeWidth="1.2" fill="var(--surface)" />
    </>
  );
}

/** 15.2 A workshop in Pune: a sheet of old drawings, and Ananya feeling three syllables rise through her body. */
export function YantraSheet() {
  const ys = centreY(150, 1.05);
  return (
    <>
      <path d="M8 156H212" {...ink} />
      {/* the sheet: a square in four petals, a crescent in six, a triangle in ten */}
      <g transform="rotate(-5 70 84)">
        <rect x="24" y="14" width="92" height="138" rx="2" {...ink} fill="var(--surface)" />
        <path d={lotus(70, 128, 9, 18, 4)} fill="var(--ck-crimson)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
        <circle cx="70" cy="128" r="9" {...ink} strokeWidth="1.1" fill="var(--surface)" />
        <rect x="65" y="123" width="10" height="10" {...ink} strokeWidth="1" fill="var(--turmeric)" />
        <path d={lotus(70, 84, 9, 18, 6)} fill="var(--ck-vermilion)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
        <circle cx="70" cy="84" r="9" {...ink} strokeWidth="1.1" fill="var(--surface)" />
        <path d="M64 83a6 6 0 0 0 12 0a6 4 0 0 1-12 0Z" {...ink} strokeWidth="1" fill="var(--ck-white)" />
        <path d={lotus(70, 40, 9, 18, 10)} fill="var(--ck-cloud)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
        <circle cx="70" cy="40" r="9" {...ink} strokeWidth="1.1" fill="var(--surface)" />
        <path d="M70 34L76 44H64Z" {...ink} strokeWidth="1" fill="var(--kumkum)" />
      </g>
      {/* Ananya, chanting; the sound sits low first, then a little higher */}
      <Sitter cx={168} base={150} s={1.05} wash="var(--turmeric-tint)" bun="var(--ink)" />
      {ys.slice(0, 3).map((y, i) => (
        <g key={i}>
          <circle cx="168" cy={y} r="2.6" fill="var(--kumkum)" />
          <path d={`M${178 + i * 2} ${f(y - 5)}q5 5 0 10M${186 + i * 3} ${f(y - 8)}q8 8 0 16`} stroke="var(--indigo)" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity={0.5 + i * 0.25} />
        </g>
      ))}
    </>
  );
}

/** 15.3 An evening in Bengaluru: a grandmother's long OM, a lamp, an old print on the wall and a phone app beside it. */
export function EveningOm() {
  return (
    <>
      <path d="M8 156H212" {...ink} />
      {/* the window: evening sky, a crescent moon and a star */}
      <rect x="12" y="12" width="48" height="58" rx="2" {...ink} fill="var(--indigo-tint)" />
      <path d="M36 12V70M12 41H60" {...ink} strokeWidth="1.2" />
      <path d="M26 20a7 7 0 1 0 5 11a6 6 0 1 1-5-11Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
      <path d="M48 52l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4Z" fill="var(--turmeric)" />
      {/* the old print: a white circle in a smoky purple lotus at the throat */}
      <rect x="150" y="12" width="58" height="64" rx="2" {...ink} fill="var(--sandal-tint)" />
      <path d={lotus(179, 44, 9, 21, 16)} fill="var(--ck-smoky-purple)" stroke="var(--ink)" strokeWidth="0.8" strokeLinejoin="round" />
      <circle cx="179" cy="44" r="9" {...ink} strokeWidth="1.1" fill="var(--surface)" />
      <circle cx="179" cy="44" r="5.5" {...ink} strokeWidth="1" fill="var(--ck-white)" />
      {/* the grandmother, ending her prayer with a long OM */}
      <Sitter cx={78} base={150} s={1.1} wash="var(--kumkum-tint)" bun="var(--ink-subtle)" />
      <path d="M66 94C74 104 88 114 92 134" stroke="var(--kumkum)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M94 74q6 4 0 8M100 70q9 8 0 16" stroke="var(--indigo)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* the lamp between them */}
      <path d="M108 150q9 7 18 0Z" {...ink} fill="var(--sandal)" />
      <path d="M117 147c-4-4-3-9 0-13c3 4 4 9 0 13Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
      {/* Ravi, joining in, the hum rising from his chest to his head */}
      <Sitter cx={152} base={150} s={0.9} wash="var(--indigo-tint)" />
      <path d="M152 116V84" stroke="var(--turmeric-strong)" strokeWidth="1.6" strokeDasharray="1 4" strokeLinecap="round" />
      {/* his phone, propped up, showing a blue throat and an indigo brow */}
      <rect x="186" y="122" width="16" height="28" rx="3" {...ink} fill="var(--ink)" />
      <circle cx="194" cy="132" r="3" fill="var(--ck-indigo)" />
      <circle cx="194" cy="141" r="3" fill="var(--ck-blue)" />
    </>
  );
}

/** 15.4 Two confident charts above a student's desk in São Paulo: the root chakra as kapha, and as vata. */
export function TwoCharts() {
  const sheet = (x: number, rot: number, base: string, tint: string, mark: string) => (
    <g transform={`rotate(${rot} ${x + 34} 62)`}>
      <rect x={x} y="12" width="68" height="100" rx="2" {...ink} fill="var(--surface)" />
      <circle cx={x + 34} cy="17" r="2.4" fill="var(--kumkum)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <circle cx={x + 20} cy={30 + i * 11} r="3" {...ink} strokeWidth="1" fill="var(--paper-sunk)" />
          <path d={`M${x + 28} ${30 + i * 11}h${i % 2 ? 26 : 30}`} stroke="var(--ink-subtle)" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
      <circle cx={x + 20} cy="98" r="8" fill={tint} stroke={base} strokeWidth="1.8" />
      <path d={mark} fill="none" stroke={base} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x + 34} 98h22`} stroke={base} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      {sheet(16, -3, 'var(--kapha)', 'var(--kapha-tint)', 'M36 93c-3 4-4 6-4 7.5a4 4 0 0 0 8 0c0-1.5-1-3.5-4-7.5Z')}
      {sheet(134, 3, 'var(--vata)', 'var(--vata-tint)', 'M149 96h7a2.5 2.5 0 1 0-2.5-2.5M149 100h9a2.5 2.5 0 1 1-2.5 2.5')}
      {/* the question between them */}
      <path d="M101 44c0-9 16-9 16 0c0 6-8 7-8 14" stroke="var(--turmeric-strong)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="109" cy="66" r="2.2" fill="var(--turmeric-strong)" />
      {/* the desk, an open notebook and a mug */}
      <rect x="8" y="128" width="204" height="8" rx="1" {...ink} fill="var(--sandal)" />
      <path d="M24 136V162M196 136V162" {...ink} />
      <path d="M62 126L66 116H96L100 126ZM100 126L104 116H134L138 126Z" {...ink} strokeWidth="1.4" fill="var(--surface)" />
      <path d="M72 120h18M110 120h18" stroke="var(--ink-subtle)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M160 108h16v18a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M176 112h3a4 4 0 0 1 0 8h-3" {...ink} />
    </>
  );
}

/** 15.5 A quiet corner in Manila after a night shift: morning light, a cushion and ten calm minutes. */
export function QuietCorner() {
  return (
    <>
      <path d="M8 154H212M150 10V154" {...ink} />
      {/* the window on the side wall, the sun just up */}
      <path d="M162 22L204 14V84L162 88Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M170 74a12 12 0 0 1 24-2Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
      <path d="M162 40L204 34M162 56L204 51" {...ink} strokeWidth="1.1" />
      {/* her ID badge, hung on a peg by its lanyard */}
      <path d="M30 28L21 58M30 28L39 58" stroke="var(--kapha)" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="30" cy="27" r="3.2" {...ink} strokeWidth="1.3" fill="var(--sandal-strong)" />
      <rect x="19" y="56" width="22" height="27" rx="2.5" {...ink} fill="var(--surface)" />
      <rect x="24" y="61" width="12" height="10" rx="1.5" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1" />
      <path d="M24 76h12" stroke="var(--ink-subtle)" strokeWidth="1.4" strokeLinecap="round" />
      {/* Joy in her scrubs on a floor cushion, eyes closed */}
      <ellipse cx="94" cy="146" rx="46" ry="8" {...ink} fill="var(--kumkum-tint)" />
      <Sitter cx={94} base={140} s={1.1} wash="var(--kapha-tint)" bun="var(--ink)" />
      <path d="M88 82l6 8 6-8" stroke="var(--kapha)" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* a plant in the corner */}
      <path d="M176 154l3-18h18l3 18Z" {...ink} fill="var(--sandal)" />
      <path d="M188 136c-2-10-10-14-16-14c2 8 8 12 16 14ZM188 136c2-12 10-18 16-18c-2 10-8 16-16 18ZM188 136V112" {...ink} fill="var(--neem-tint)" />
    </>
  );
}
