/** Hook illustrations for Module 11, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** A small round clock reading h:m. */
function Clock({ cx, cy, r, h, m }: { cx: number; cy: number; r: number; h: number; m: number }) {
  const hand = (turns: number, len: number) => {
    const a = turns * 2 * Math.PI - Math.PI / 2;
    return `M${cx} ${cy}L${(cx + len * Math.cos(a)).toFixed(1)} ${(cy + len * Math.sin(a)).toFixed(1)}`;
  };
  return (
    <>
      <circle cx={cx} cy={cy} r={r} {...ink} fill="var(--surface)" />
      <path d={hand(((h % 12) + m / 60) / 12, r * 0.5)} {...ink} strokeWidth="2" />
      <path d={hand(m / 60, r * 0.75)} {...ink} strokeWidth="1.4" />
    </>
  );
}

/** 11.1 A week of scattered nights: sleep bars at a different height every day, and a tracker that says all is well. */
export function ScatteredWeek() {
  const nights: [number, number][] = [[44, 84], [74, 116], [52, 96], [88, 130], [46, 86], [62, 108], [96, 136]];
  return (
    <>
      <path d="M196 16a13 13 0 1 0 11 21 10 10 0 0 1-11-21Z" {...ink} fill="var(--indigo-tint)" />
      <circle cx="176" cy="22" r="1.4" fill="var(--sandal-strong)" /><circle cx="210" cy="52" r="1.2" fill="var(--sandal-strong)" />
      {/* The week, one column a day */}
      <rect x="14" y="24" width="140" height="124" rx="6" {...ink} fill="var(--surface)" />
      <path d="M14 38H154" {...ink} strokeWidth="1.3" />
      {nights.map(([a, b], i) => (
        <g key={i}>
          <circle cx={24 + i * 20} cy="31" r="2" fill="var(--sandal-strong)" />
          {i > 0 && <path d={`M${14 + i * 20} 38V148`} stroke="var(--line)" strokeWidth="1" />}
          <rect x={18 + i * 20} y={a} width="12" height={b - a} rx="4" fill="var(--indigo)" opacity=".8" />
        </g>
      ))}
      {/* A wrist tracker, smiling */}
      <path d="M168 92h22v64h-22Z" {...ink} fill="var(--sandal-tint)" />
      <rect x="163" y="108" width="32" height="32" rx="8" {...ink} fill="var(--surface)" />
      <path d="M172 126c4 5 10 5 14 0" {...ink} strokeWidth="1.4" />
      <circle cx="174" cy="119" r="1.5" fill="var(--ink)" /><circle cx="184" cy="119" r="1.5" fill="var(--ink)" />
    </>
  );
}

/** 11.2 A grandmother's morning in Warangal: the sun rising over the courtyard, a tongue scraper on its nail, oil warming, a bucket bath ready. */
export function GrandmotherMorning() {
  return (
    <>
      <path d="M8 150H212" {...ink} />
      {/* The sun coming up over the wall */}
      <path d="M120 96H212" {...ink} strokeWidth="1.4" />
      <path d="M146 96a22 22 0 0 1 44 0Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
      <path d="M168 62v-10M146 70l-7-7M190 70l7-7M134 88h-9M202 88h9" stroke="var(--turmeric-strong)" strokeWidth="1.6" strokeLinecap="round" />
      {/* A copper tongue scraper hanging on a nail */}
      <circle cx="36" cy="22" r="2" fill="var(--ink)" />
      <path d="M26 30c0 26 20 26 20 0" fill="none" stroke="var(--kumkum)" strokeWidth="3" strokeLinecap="round" />
      <path d="M26 30l10-8 10 8" fill="none" stroke="var(--ink)" strokeWidth="1" />
      {/* A small bowl of sesame oil, warming in hot water */}
      <path d="M58 124h44l-4 20H62Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M68 124c0 10 24 10 24 0Z" {...ink} fill="var(--turmeric)" />
      <path d="M72 116c-3-4 3-6 0-10M88 116c-3-4 3-6 0-10" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
      {/* Bucket and mug for the bath */}
      <path d="M124 112h38l-5 38h-28Z" {...ink} fill="var(--kapha-tint)" />
      <path d="M126 112c3-14 31-14 34 0" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M128 120h30" stroke="var(--kapha)" strokeWidth="1.3" />
      <path d="M170 128h16l-2 22h-12Z" {...ink} fill="var(--surface)" />
      <path d="M186 132c6 0 7 9 0 10" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      {/* A tulsi plant in its pot */}
      <path d="M14 150l4-30h22l4 30Z" {...ink} fill="var(--sandal)" />
      <path d="M29 120V92" stroke="var(--neem)" strokeWidth="1.6" />
      <path d="M29 104c-8-2-12-8-12-14 8 0 12 6 12 14ZM29 98c8-2 12-8 12-14-8 0-12 6-12 14Z" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1.2" />
    </>
  );
}

/** 11.3 Past midnight in Toronto: a face lit by a phone in a dark bedroom, the clock on the nightstand reading 12:40. */
export function PhoneInBed() {
  return (
    <>
      {/* Window with the moon */}
      <path d="M150 14h56v44h-56Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M178 14v44" {...ink} strokeWidth="1.2" />
      <path d="M194 24a8 8 0 1 0 6 13 6 6 0 0 1-6-13Z" {...ink} fill="var(--surface)" strokeWidth="1.2" />
      {/* The bed */}
      <path d="M10 92v58M10 124h170v26M180 116v34" {...ink} />
      <rect x="16" y="102" width="40" height="18" rx="8" {...ink} fill="var(--surface)" />
      <path d="M48 112c30-12 90-12 132 0v12H48Z" {...ink} fill="var(--indigo-tint)" />
      {/* A head on the pillow, lit by the screen */}
      <circle cx="52" cy="76" r="34" fill="var(--turmeric)" opacity=".22" />
      <circle cx="40" cy="96" r="11" {...ink} fill="var(--sandal-tint)" />
      <path d="M36 94h3M44 94h3" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="54" y="62" width="16" height="26" rx="3" transform="rotate(-20 62 75)" {...ink} fill="var(--turmeric-tint)" />
      <path d="M62 104c4-6 6-14 4-22" {...ink} strokeWidth="1.4" />
      {/* Nightstand and clock */}
      <path d="M186 116h26v34h-26Z" {...ink} fill="var(--sandal)" />
      <Clock cx={199} cy={102} r={11} h={0} m={40} />
    </>
  );
}

/** 11.4 Sunday night's list in Jaipur: eighteen new habits, the first few ticked, the rest abandoned, and a crumpled page. */
export function HabitList() {
  return (
    <>
      <path d="M10 156H210" {...ink} />
      {/* The long list */}
      <path d="M50 10h86v146H50Z" {...ink} fill="var(--surface)" />
      <path d="M50 10h86v12H50Z" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.4" />
      {Array.from({ length: 11 }, (_, i) => {
        const y = 34 + i * 11;
        return (
          <g key={i}>
            <path d={`M70 ${y}H${120 - (i % 3) * 8}`} stroke="var(--line-strong)" strokeWidth="1.4" strokeLinecap="round" />
            {i < 3
              ? <path d={`M56 ${y}l3 3 6-6`} fill="none" stroke="var(--neem)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              : <path d={`M57 ${y - 3}l6 6M63 ${y - 3}l-6 6`} stroke="var(--kumkum)" strokeWidth="1.4" strokeLinecap="round" />}
          </g>
        );
      })}
      {/* A pencil */}
      <path d="M146 36l40 40-6 6-40-40Z" {...ink} fill="var(--turmeric)" />
      <path d="M180 82l6-6 4 10Z" {...ink} fill="var(--sandal)" />
      {/* A crumpled page */}
      <path d="M160 144c-6-10 2-22 14-20 6-8 22-4 22 6 8 4 6 18-4 18-6 6-20 6-24 0-4 2-8 0-8-4Z" {...ink} fill="var(--paper-sunk)" />
      <path d="M170 134l8 4 6-6M178 138l2 8" stroke="var(--ink-muted)" strokeWidth="1.1" fill="none" />
      {/* An alarm clock set for 4:45 */}
      <Clock cx={26} cy={136} r={14} h={4} m={45} />
      <path d="M14 124l-4-4M38 124l4-4" {...ink} strokeWidth="1.6" />
    </>
  );
}
