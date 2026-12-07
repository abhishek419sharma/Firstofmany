/**
 * Small pictures for the eight examinations, each drawn around (0, 0) in a box about 64 × 56, so that a diagram or
 * a card can place and scale it with a transform. Decorative: the text beside them names each examination.
 */
import type { JSX } from 'react';
import type { ExamId } from '@/content/visuals/m07';

const ink = { stroke: 'var(--ink)', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function Pulse() {
  return (
    <g>
      <path d="M-32 2H18c6 0 10 4 10 9s-4 9-10 9H-32" fill="var(--sandal-tint)" {...ink} />
      <path d="M14 3c-2 5-2 12 0 17" fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" />
      <path d="M-28 6H12" stroke="var(--kumkum)" strokeWidth="1.3" strokeDasharray="3 3" opacity=".8" />
      {[-16, -4, 8].map((x) => (
        <path key={x} d={`M${x - 5} -26V3a5 5 0 0 0 10 0V-26`} fill="var(--sandal)" {...ink} />
      ))}
    </g>
  );
}

function Urine() {
  return (
    <g>
      <path d="M-15 -22H15L12 24H-12Z" fill="var(--surface)" {...ink} />
      <path d="M-13.9 -6H13.9L12 24H-12Z" fill="var(--turmeric-tint)" />
      <path d="M-15 -22H15L12 24H-12Z" fill="none" {...ink} />
      <ellipse cx="0" cy="-6" rx="11" ry="2.6" fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.1" />
      <ellipse cx="0" cy="-6" rx="6" ry="1.5" fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.1" />
      <circle cx="0" cy="-6.5" r="2.4" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
    </g>
  );
}

function Stool() {
  return (
    <g>
      <path d="M-26 -6c0 18 12 28 26 28s26-10 26-28Z" fill="var(--paper-sunk)" {...ink} />
      <ellipse cx="0" cy="-6" rx="26" ry="5" fill="var(--kapha-tint)" {...ink} />
      <ellipse cx="-9" cy="-7" rx="5" ry="2.5" fill="var(--sandal-strong)" stroke="var(--ink)" strokeWidth="1" />
      <path d="M10 -14V12M5 7l5 5 5-5" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeDasharray="2.5 2.5" />
      <path d="M5 7l5 5 5-5" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" />
    </g>
  );
}

function Tongue() {
  return (
    <g>
      <circle cx="0" cy="-2" r="24" fill="var(--surface)" {...ink} />
      <circle cx="-8" cy="-9" r="2" fill="var(--ink)" />
      <circle cx="8" cy="-9" r="2" fill="var(--ink)" />
      <ellipse cx="0" cy="6" rx="9" ry="4.5" fill="var(--ink)" />
      <path d="M-6.5 6c0 16 13 16 13 0Z" fill="var(--kumkum-tint)" {...ink} />
      <path d="M0 8v8" stroke="var(--kumkum)" strokeWidth="1" />
    </g>
  );
}

function Voice() {
  return (
    <g>
      <circle cx="-12" cy="0" r="17" fill="var(--surface)" {...ink} />
      <circle cx="-16" cy="-5" r="1.8" fill="var(--ink)" />
      <path d="M-10 6c3 2 7 2 9 0" fill="none" {...ink} />
      <g fill="none" stroke="var(--indigo)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M10 -6c3 3 3 9 0 12" />
        <path d="M16 -11c5 6 5 16 0 22" />
        <path d="M22 -16c7 9 7 23 0 32" />
      </g>
    </g>
  );
}

function Touch() {
  return (
    <g>
      <path d="M-28 22c0-16 10-26 26-26s26 10 26 26" fill="var(--surface)" {...ink} />
      <g fill="var(--sandal)" {...ink}>
        <rect x="-15" y="-16" width="26" height="18" rx="6" />
        {[-14, -7.5, -1, 5.5].map((x) => <rect key={x} x={x} y="-27" width="5.5" height="16" rx="2.75" />)}
        <rect x="9" y="-14" width="5.5" height="13" rx="2.75" transform="rotate(-38 11 -8)" />
      </g>
      <path d="M-20 4c3-2 6 0 9-2M12 4c3-2 6 0 9-2" fill="none" stroke="var(--kumkum)" strokeWidth="1.2" opacity=".8" />
    </g>
  );
}

function Eyes() {
  return (
    <g>
      <path d="M-27 0Q0 -24 27 0Q0 24 -27 0Z" fill="var(--surface)" {...ink} />
      <circle cx="0" cy="0" r="10" fill="var(--kapha-tint)" stroke="var(--kapha)" strokeWidth="1.4" />
      <circle cx="0" cy="0" r="4.5" fill="var(--ink)" />
      <circle cx="2.5" cy="-2.5" r="1.4" fill="var(--surface)" />
    </g>
  );
}

function Appearance() {
  return (
    <g {...ink}>
      <circle cx="0" cy="-19" r="6.5" fill="var(--surface)" />
      <path d="M-9 -10H9l3 18h-5V25H2V9h-4v16h-5V8h-5Z" fill="var(--sandal-tint)" />
      <path d="M-9 -9L-15 8M9 -9L15 8" fill="none" />
      <path d="M-22 27H22" stroke="var(--ink-muted)" strokeWidth="1.2" />
    </g>
  );
}

const ICONS: Record<ExamId, () => JSX.Element> = {
  nadi: Pulse, mutra: Urine, mala: Stool, jihva: Tongue, shabda: Voice, sparsha: Touch, drik: Eyes, akriti: Appearance,
};

/** One examination's picture, centred on (x, y) and scaled by `s`. */
export function ExamIcon({ id, x = 0, y = 0, s = 1 }: { id: ExamId; x?: number; y?: number; s?: number }) {
  const Icon = ICONS[id];
  return <g transform={`translate(${x} ${y}) scale(${s})`}><Icon /></g>;
}
