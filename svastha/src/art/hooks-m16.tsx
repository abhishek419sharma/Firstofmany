/** Hook illustrations for Module 16, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';
import { POSES, PoseFigure, WARRIOR_BY_DOSHA, type Pose } from './poses';

const f = (n: number) => n.toFixed(1);
/** The hook's background, which rings each figure's head. */
const BG = 'var(--paper-sunk)';

/** A pose figure standing on the line `floor`, `size` units tall in its box. */
function Figure({ pose, x, floor, size, halo = BG, mirror }: { pose: Pose; x: number; floor: number; size: number; halo?: string; mirror?: boolean }) {
  return <PoseFigure pose={pose} x={x} y={floor - (110 * size) / 120} size={size} mat={false} halo={halo} mirror={mirror} />;
}

/** A figure sitting cross-legged, facing you: eyes closed, or open when `awake`; `tilt` drops the head to one side. */
function Sitter({ cx, base, s = 1, wash, tilt = 0, awake = false }: { cx: number; base: number; s?: number; wash: string; tilt?: number; awake?: boolean }) {
  return (
    <g transform={`translate(${cx} ${base}) scale(${s})`}>
      <path d="M-34 0C-36-12-18-16 0-14C18-16 36-12 34 0Z" {...ink} fill={wash} />
      <path d="M-13-14C-15-30-17-44-14-52Q0-58 14-52C17-44 15-30 13-14Z" {...ink} fill={wash} />
      <path d="M-14-50C-24-40-28-24-26-11M14-50C24-40 28-24 26-11" {...ink} />
      <g transform={`rotate(${tilt} 0 -57)`}>
        <circle cx="0" cy="-67" r="9.5" {...ink} fill="var(--sandal-tint)" />
        <path d="M-9.5-69C-9-77-3-79 0-79S9-77 9.5-69C6-73 2-74 0-74S-6-73-9.5-69Z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
        {awake ? (
          <>
            <circle cx="-3.6" cy="-66" r="1.3" fill="var(--ink)" />
            <circle cx="3.6" cy="-66" r="1.3" fill="var(--ink)" />
          </>
        ) : (
          <path d="M-5.5-66q2 1.6 4 0M1.5-66q2 1.6 4 0" {...ink} strokeWidth="1.1" />
        )}
      </g>
    </g>
  );
}

/** 16.1 Three friends in one class in Nairobi, each in Warrior II their own way, on mats of the three dosha colours. */
export function ThreeMats() {
  const doshas = ['vata', 'pitta', 'kapha'] as const;
  return (
    <>
      <path d="M6 152H214" {...ink} />
      {/* a window, and the morning outside */}
      <rect x="146" y="12" width="60" height="42" rx="2" {...ink} fill="var(--indigo-tint)" />
      <circle cx="191" cy="26" r="6" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1.1" />
      <path d="M176 12v42M146 33h60" {...ink} strokeWidth="1.2" />
      <path d="M150 54c4-6 10-6 14 0M162 54c5-8 12-8 16 0" {...ink} strokeWidth="1.2" fill="var(--neem-tint)" />
      {doshas.map((d, i) => {
        const x = 4 + i * 70;
        return (
          <g key={d}>
            <rect x={x + 4} y="145" width="62" height="6" rx="3" {...ink} strokeWidth="1.3" fill={`var(--${d}-tint)`} />
            <Figure pose={WARRIOR_BY_DOSHA[d]} x={x - 1} floor={146} size={72} />
          </g>
        );
      })}
    </>
  );
}

/** 16.2 A Pune terrace at sunrise: Aarav's grandfather in the Raised Arms Pose, Aarav watching beside the tulsi pot. */
export function SunriseTerrace() {
  const rays = [-160, -133, -106, -79, -52, -25].map((a) => {
    const r = (a * Math.PI) / 180;
    return `M${f(158 + 46 * Math.cos(r))} ${f(104 + 46 * Math.sin(r))}L${f(158 + 55 * Math.cos(r))} ${f(104 + 55 * Math.sin(r))}`;
  }).join('');
  return (
    <>
      <path d="M118 104a40 40 0 0 1 80 0Z" {...ink} fill="var(--turmeric-tint)" />
      <path d={rays} {...ink} stroke="var(--turmeric-strong)" />
      <path d="M26 30q4-4 8 0q4-4 8 0M52 20q3-3 6 0q3-3 6 0" {...ink} strokeWidth="1.3" />
      <path d="M6 104H214V151H6Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M4 104H216" {...ink} strokeWidth="3" />
      <path d="M40 118h22M92 130h26M150 120h30M180 138h22" stroke="var(--sandal-strong)" strokeWidth="1.1" strokeLinecap="round" />
      {/* the tulsi pot on the parapet */}
      <path d="M182 88h22l-3 15h-16Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M193 88V70M193 80l-7-6M193 76l7-7M193 72l-5-7" {...ink} strokeWidth="1.3" />
      <circle cx="185" cy="73" r="3" {...ink} strokeWidth="1.1" fill="var(--neem-tint)" />
      <circle cx="201" cy="68" r="3" {...ink} strokeWidth="1.1" fill="var(--neem-tint)" />
      <circle cx="188" cy="64" r="2.6" {...ink} strokeWidth="1.1" fill="var(--neem-tint)" />
      <path d="M4 151H216" {...ink} />
      <Figure pose={POSES.hastaUttanasana} x={20} floor={151} size={88} />
      <Figure pose={POSES.sukhasana} x={112} floor={151} size={46} halo="var(--sandal-tint)" />
    </>
  );
}

/** 16.3 Lisbon, 7:15 on a weekday: fifteen minutes on the mat before the bag by the door and the coffee on the table. */
export function FifteenMinutes() {
  // The hour hand a quarter past seven, the minute hand at three.
  const hour = ((7.25 * 30 - 90) * Math.PI) / 180;
  return (
    <>
      <path d="M6 152H214" {...ink} />
      <circle cx="36" cy="34" r="17" {...ink} fill="var(--surface)" />
      <path d="M36 19v3M51 34h-3M36 49v-3M21 34h3" {...ink} strokeWidth="1.2" />
      <path d={`M36 34L${f(36 + 9 * Math.cos(hour))} ${f(34 + 9 * Math.sin(hour))}M36 34h12`} {...ink} strokeWidth="1.6" />
      <circle cx="36" cy="34" r="1.6" fill="var(--ink)" />
      {/* the door, with a bag on the hook beside it */}
      <path d="M176 152V40h34v112" {...ink} fill="var(--sandal-tint)" />
      <circle cx="182" cy="98" r="2" fill="var(--ink)" />
      <path d="M160 62v5" {...ink} />
      <path d="M152 76q8-12 16 0" {...ink} strokeWidth="1.3" />
      <rect x="148" y="74" width="24" height="26" rx="4" {...ink} fill="var(--indigo-tint)" />
      {/* coffee, cooling on the table */}
      <path d="M116 118h40M122 118v34M150 118v34" {...ink} />
      <path d="M128 104h12v14h-12Z" {...ink} fill="var(--surface)" />
      <path d="M140 107c5 0 5 7 0 7" {...ink} strokeWidth="1.3" />
      <path d="M131 99c-2-3 2-5 0-8M137 99c-2-3 2-5 0-8" {...ink} stroke="var(--ink-muted)" strokeWidth="1.2" />
      <rect x="30" y="146" width="76" height="6" rx="3" {...ink} strokeWidth="1.3" fill="var(--neem-tint)" />
      <Figure pose={POSES.vrksasana} x={24} floor={147} size={88} />
    </>
  );
}

/** 16.4 Chennai, the night before an exam: Divya breathing slowly, the breath-of-fire video left on the desk. */
export function ExamBreath() {
  return (
    <>
      <path d="M6 154H214" {...ink} />
      <path d="M116 104H212" {...ink} strokeWidth="3" />
      <path d="M122 104v50M206 104v50" {...ink} />
      <rect x="162" y="92" width="42" height="12" rx="1.5" {...ink} fill="var(--kumkum-tint)" />
      <rect x="166" y="82" width="36" height="10" rx="1.5" {...ink} fill="var(--indigo-tint)" />
      <rect x="160" y="74" width="38" height="8" rx="1.5" {...ink} fill="var(--neem-tint)" />
      {/* the phone, propped up, still showing the flame of the video */}
      <rect x="128" y="70" width="22" height="34" rx="3.5" {...ink} fill="var(--surface)" />
      <path d="M139 76c4 5 6 8.5 6 12a6 6 0 0 1-12 0c0-2 1-4 2.5-5.5.3 1.6 1 2.6 2 3-.3-3.4.3-6.4 1.5-9.5Z" {...ink} strokeWidth="1.2" fill="var(--turmeric)" />
      <path d="M139 86.5c1.4 1.6 2.2 2.9 2.2 4a2.2 2.2 0 0 1-4.4 0c0-1.1.8-2.4 2.2-4Z" fill="var(--kumkum)" />
      {/* slow breath: rings widening from the chest */}
      <circle cx="58" cy="106" r="30" fill="none" stroke="var(--indigo)" strokeWidth="1.3" strokeDasharray="2 4" />
      <circle cx="58" cy="106" r="40" fill="none" stroke="var(--indigo)" strokeWidth="1.1" strokeDasharray="1.5 5" opacity=".7" />
      <Sitter cx={58} base={150} wash="var(--neem-tint)" />
    </>
  );
}

/** 16.5 Two siblings in Seoul on their cushions: one nodding off, one who cannot sit still; a small bell between them. */
export function TwoCushions() {
  return (
    <>
      <path d="M6 152H214" {...ink} />
      {/* the window, and the city */}
      <rect x="84" y="12" width="52" height="40" rx="2" {...ink} fill="var(--indigo-tint)" />
      <path d="M90 52V34h8v18M101 52V26h9v26M113 52V38h7v14M123 52V30h8v22" {...ink} strokeWidth="1.1" fill="var(--surface)" />
      <ellipse cx="54" cy="146" rx="36" ry="7" {...ink} fill="var(--kumkum-tint)" />
      <ellipse cx="166" cy="146" rx="36" ry="7" {...ink} fill="var(--indigo-tint)" />
      <Sitter cx={54} base={143} s={0.95} wash="var(--kumkum-tint)" tilt={22} />
      <path d="M78 58h7l-7 7h7M88 46h5l-5 5h5" {...ink} strokeWidth="1.3" />
      <Sitter cx={166} base={143} s={0.95} wash="var(--indigo-tint)" awake />
      <path d="M134 84q-6 7 0 14M198 84q6 7 0 14M140 70q-5 5 0 10M192 70q5 5 0 10" {...ink} stroke="var(--ink-muted)" strokeWidth="1.3" />
      {/* the bell: a small singing bowl and its striker */}
      <path d="M98 140h24c0 8-5 12-12 12s-12-4-12-12Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M118 134l12-10" {...ink} strokeWidth="2.4" />
    </>
  );
}
