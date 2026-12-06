/** Hook illustrations for Module 3, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

const LEAF = 'M-7 0C-3-6 3-6 7 0 3 6-3 6-7 0Z';

/** 3.1 October: wind, falling leaves and a moon for the 3 a.m. wakings. */
export function AutumnWind() {
  const leaves: [number, number, number, string][] = [
    [104, 72, 20, 'var(--turmeric)'], [130, 100, -30, 'var(--kumkum-tint)'], [152, 58, 45, 'var(--sandal)'],
    [176, 112, 10, 'var(--turmeric)'], [122, 136, 60, 'var(--sandal)'], [196, 84, -20, 'var(--kumkum-tint)'],
  ];
  return (
    <>
      <path d="M10 156H210" {...ink} />
      <path d="M196 16a13 13 0 1 0 11 21 10 10 0 0 1-11-21Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M40 156C44 132 46 110 46 88H50C52 110 54 132 56 156Z" {...ink} fill="var(--sandal-strong)" />
      <path d="M48 88C42 74 34 66 24 60M48 90C56 76 66 68 80 64M47 110C38 102 30 100 20 100M52 104C60 98 70 96 82 98M38 70l-5-12M66 70l6-12" {...ink} />
      <path d={LEAF} transform="translate(80 64) rotate(-20)" {...ink} strokeWidth="1.2" fill="var(--turmeric)" />
      <path d={LEAF} transform="translate(22 98) rotate(15)" {...ink} strokeWidth="1.2" fill="var(--kumkum-tint)" />
      <path d="M70 40c20-10 40 6 60-2 10-4 16-12 10-18-4-4-12 0-10 6M92 122c18-6 32 4 50 0 12-3 20-10 14-16-4-4-11-1-9 5M146 34c14-4 24 2 36-2" fill="none" stroke="var(--ink-muted)" strokeWidth="1.5" strokeLinecap="round" />
      {leaves.map(([x, y, r, fill]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d={LEAF} {...ink} strokeWidth="1.2" fill={fill} />
          <path d="M-6 0H6" stroke="var(--ink)" strokeWidth=".9" />
        </g>
      ))}
      <path d="M24 156l-2-6M30 156v-5M184 156l2-6M190 156v-5" {...ink} strokeWidth="1.2" />
    </>
  );
}

/** 3.2 Three o'clock, lunch skipped: the report open, the plate empty, the heat rising. */
export function DeadlineDesk() {
  return (
    <>
      <circle cx="172" cy="44" r="21" {...ink} fill="var(--surface)" />
      <path d="M172 26v3M190 44h-3M172 62v-3M154 44h3" {...ink} strokeWidth="1.4" />
      <path d="M172 44V31M172 44h11" {...ink} strokeWidth="2" />
      <circle cx="172" cy="44" r="1.8" fill="var(--ink)" />
      <path d="M66 70c-3-4 3-6 0-10M80 66c-3-4 3-6 0-10M94 70c-3-4 3-6 0-10" fill="none" stroke="var(--kumkum)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M48 78h62v48H48Z" {...ink} fill="var(--surface)" />
      <path d="M56 90h46M56 98h38M56 106h42M56 114h28" stroke="var(--line-strong)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M40 126h78l6 6H34Z" {...ink} fill="var(--paper-sunk)" />
      <path d="M10 132H210" {...ink} />
      <path d="M16 132v24M204 132v24" {...ink} />
      <path d="M128 126l30-3 2 9h-32Z" {...ink} strokeWidth="1.4" fill="var(--surface)" />
      <path d="M130 120h30v12h-30Z" {...ink} strokeWidth="1.4" fill="var(--surface)" />
      <path d="M136 125h18" stroke="var(--line-strong)" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="184" cy="128" rx="18" ry="4.5" {...ink} fill="var(--surface)" />
      <ellipse cx="184" cy="127.5" rx="11" ry="2.5" fill="none" stroke="var(--line-strong)" strokeWidth="1.1" />
      <path d="M206 108v20M203 108v6a3 3 0 0 0 6 0v-6" {...ink} strokeWidth="1.3" />
    </>
  );
}

/** 3.3 A grey, drizzly morning: the alarm, the snooze, the heavy blanket. */
export function Snooze() {
  return (
    <>
      <rect x="20" y="14" width="70" height="70" rx="3" {...ink} fill="var(--paper-sunk)" />
      <path d="M32 38c-5 0-7-6-3-9 0-6 7-8 11-4 3-5 11-4 12 2 5 0 7 7 2 9Z" fill="var(--surface)" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M36 46l-3 7M46 44l-3 7M56 47l-3 7M70 30l-3 7M78 44l-3 7M40 62l-3 7M60 64l-3 7M76 62l-3 7M30 70l-3 7" stroke="var(--kapha)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M55 14V84M20 49H90" {...ink} />
      <path d="M10 156H210" {...ink} />
      <path d="M168 100c0-6 4-8 10-8h22c5 0 8 3 8 8v12c0 4-3 6-8 6h-24c-5 0-8-3-8-8Z" {...ink} fill="var(--surface)" />
      <path d="M66 118c18-14 40-14 56-4 22 12 52 6 88 2v40H66Z" {...ink} fill="var(--kapha-tint)" />
      <path d="M86 132c20 4 44 2 64-4M100 146c22 2 50 0 76-6" fill="none" stroke="var(--kapha)" strokeWidth="1.1" strokeLinecap="round" opacity=".6" />
      <path d="M14 114h40v42H14Z" {...ink} fill="var(--sandal)" />
      <path d="M20 132h28" {...ink} strokeWidth="1.3" />
      <circle cx="34" cy="98" r="12" {...ink} fill="var(--surface)" />
      <path d="M24 87a6 6 0 0 1 7-4M44 87a6 6 0 0 0-7-4M27 109l-3 4M41 109l3 4" {...ink} strokeWidth="1.5" />
      <path d="M34 98v-7M34 98h5" {...ink} strokeWidth="1.5" />
      <path d="M150 82h8l-8 9h8M164 66h11l-11 12h11M182 46h14l-14 15h14" fill="none" stroke="var(--ink-muted)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

/** 3.4 One river, many channels: a mill, rice fields and boats, all on the same water. */
export function RiverDelta() {
  const channels = [
    'M111 60C90 84 50 96 24 150', 'M111 60C100 90 72 112 64 150', 'M111 60C112 90 108 120 110 150',
    'M111 60C122 90 150 112 158 150', 'M111 60C132 84 172 96 198 150',
  ];
  return (
    <>
      <path d="M111 0C108 20 114 40 111 62" fill="none" stroke="var(--ink)" strokeWidth="13" strokeLinecap="round" />
      {channels.map((d) => <path key={d} d={d} fill="none" stroke="var(--ink)" strokeWidth="8" strokeLinecap="round" />)}
      <path d="M111 0C108 20 114 40 111 62" fill="none" stroke="var(--kapha-tint)" strokeWidth="10" strokeLinecap="round" />
      {channels.map((d) => <path key={`w${d}`} d={d} fill="none" stroke="var(--kapha-tint)" strokeWidth="5" strokeLinecap="round" />)}
      <path d="M0 146C40 140 80 152 110 146S180 140 220 146V170H0Z" fill="var(--kapha-tint)" />
      <path d="M0 146C40 140 80 152 110 146S180 140 220 146" {...ink} />
      <path d="M30 158c6-3 12 3 18 0M150 160c6-3 12 3 18 0" fill="none" stroke="var(--kapha)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M14 98h18V84l-9-8-9 8Z" {...ink} strokeWidth="1.4" fill="var(--sandal-tint)" />
      <circle cx="44" cy="104" r="9" {...ink} strokeWidth="1.4" fill="var(--surface)" />
      <path d="M44 95v18M35 104h18M37.6 97.6l12.8 12.8M50.4 97.6l-12.8 12.8" stroke="var(--ink)" strokeWidth="1" />
      {[0, 1, 2].flatMap((r) => [0, 1].map((c) => (
        <rect key={`${r}-${c}`} x={80 + c * 11} y={102 + r * 11} width="9" height="9" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1" />
      )))}
      <path d="M170 118h20l-3 5h-14Z" {...ink} strokeWidth="1.3" fill="var(--sandal-strong)" />
      <path d="M180 118V103l8 13Z" {...ink} strokeWidth="1.3" fill="var(--surface)" />
      <path d="M138 30c2-4 7-4 9 0 2-4 7-4 9 0" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
    </>
  );
}

/** 3.5 The overnight flight: dry cabin air, a cold sandwich and crisps at two in the morning. */
export function PlaneWindow() {
  return (
    <>
      <rect x="22" y="18" width="88" height="122" rx="36" {...ink} fill="var(--sandal-tint)" />
      <rect x="29" y="25" width="74" height="108" rx="30" {...ink} strokeWidth="1.4" fill="var(--indigo-tint)" />
      <path d="M84 40a9 9 0 1 0 8 14 7 7 0 0 1-8-14Z" {...ink} strokeWidth="1.3" fill="var(--turmeric-tint)" />
      <circle cx="48" cy="48" r="1.6" fill="var(--turmeric)" /><circle cx="62" cy="64" r="1.3" fill="var(--turmeric)" /><circle cx="44" cy="80" r="1.4" fill="var(--turmeric)" /><circle cx="90" cy="76" r="1.3" fill="var(--turmeric)" />
      <path d="M36 118L102 98V107L38 127Z" {...ink} strokeWidth="1.4" fill="var(--surface)" />
      <path d="M128 66c8-4 14 4 22 0s14 4 22 0M128 80c8-4 14 4 22 0s14 4 22 0" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M118 124h88v7h-88Z" {...ink} fill="var(--sandal)" />
      <path d="M126 131v25M198 131v25" {...ink} />
      <path d="M134 124l22-16 8 16Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M138 121l18-13" stroke="var(--neem)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M170 124l2-26h20l2 26Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M172 98l3-3 3 3 3-3 3 3 3-3 3 3 3-3" {...ink} strokeWidth="1.2" />
      <path d="M176 110h12" stroke="var(--kumkum)" strokeWidth="1.4" strokeLinecap="round" />
    </>
  );
}
