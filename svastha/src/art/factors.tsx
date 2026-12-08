/**
 * Small pictures for Module 10: one for each of Charaka's eight factors of eating (the wheel diagram and the Eight
 * Factors Wheel interactive share them), and the foods of the combination chart. Each draws centred on (cx, cy) in a
 * box about 2s wide. Decorative: every picture sits beside its own text label.
 */
import type { JSX } from 'react';
import type { ComboGlyph, FactorId } from '@/content/visuals/m10';

const pen = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function FactorGlyph({ id, cx, cy, s = 14 }: { id: FactorId; cx: number; cy: number; s?: number }) {
  const k = s / 14;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${k})`} aria-hidden="true">
      {GLYPHS[id]}
    </g>
  );
}

/** Drawn in a 28 × 28 box centred on 0, 0. */
const GLYPHS: Record<FactorId, JSX.Element> = {
  // Two grains of rice
  prakriti: (
    <>
      <ellipse cx="-4" cy="1" rx="4" ry="9" transform="rotate(-24 -4 1)" {...pen} fill="var(--sandal-tint)" />
      <ellipse cx="5" cy="-1" rx="4" ry="9" transform="rotate(18 5 -1)" {...pen} fill="var(--sandal-tint)" />
    </>
  ),
  // A pot on a flame
  karana: (
    <>
      <path d="M-10 -8h20v6a10 8 0 0 1-20 0Z" {...pen} fill="var(--sandal-tint)" />
      <path d="M-12 -8h24" {...pen} />
      <path d="M-4 12c-3-3 0-6 0-8 3 2 2 5 4 6 1-2 2-3 2-5 3 3 2 6 0 7Z" {...pen} fill="var(--pitta-tint)" stroke="var(--pitta)" />
    </>
  ),
  // Two bowls side by side
  samyoga: (
    <>
      <path d="M-13 -2h11a5.5 5.5 0 0 1-11 0Z" {...pen} fill="var(--neem-tint)" />
      <path d="M2 -2h11a5.5 5.5 0 0 1-11 0Z" {...pen} fill="var(--turmeric-tint)" />
      <path d="M-11 -5c2-2 5-2 7 0M4 -5c2-2 5-2 7 0" {...pen} strokeWidth="1.1" />
    </>
  ),
  // A measuring scoop
  rashi: (
    <>
      <path d="M-11 -4h14v4a7 7 0 0 1-14 0Z" {...pen} fill="var(--sandal-tint)" />
      <path d="M3 -2l10-6" {...pen} strokeWidth="2.2" />
      <path d="M-9 -4c3-3 7-3 10 0" {...pen} strokeWidth="1.1" />
    </>
  ),
  // A hill and a palm tree
  desha: (
    <>
      <path d="M-13 10c4-10 10-12 16-6 3-3 7-3 10 6" {...pen} fill="var(--neem-tint)" />
      <path d="M6 4c0-5 1-9 3-12" {...pen} />
      <path d="M9 -8c-3-2-7-1-8 2M9 -8c3-2 7-1 7 2M9 -8c-1-3-4-4-6-3M9 -8c2-3 5-3 6-1" {...pen} stroke="var(--neem)" />
    </>
  ),
  // The sun and the moon
  kala: (
    <>
      <circle cx="-5" cy="2" r="6" {...pen} fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" />
      <path d="M-5 -8v-3M-13 2h-2M-11 -5l-2-2M-11 9l-2 2" {...pen} stroke="var(--turmeric-strong)" />
      <path d="M8 -9a7 7 0 1 0 5 12 5.5 5.5 0 0 1-5-12Z" {...pen} fill="var(--indigo-tint)" />
    </>
  ),
  // A person seated calmly
  upayoga: (
    <>
      <circle cx="0" cy="-8" r="3.6" {...pen} fill="var(--surface)" />
      <path d="M0 -4v8M-6 0l6 2 6-2M-10 10c3-4 7-6 10-6s7 2 10 6Z" {...pen} fill="var(--kapha-tint)" />
    </>
  ),
  // A face
  upayokta: (
    <>
      <circle cx="0" cy="0" r="10" {...pen} fill="var(--sandal-tint)" />
      <circle cx="-3.5" cy="-2" r="1.1" fill="var(--ink)" />
      <circle cx="3.5" cy="-2" r="1.1" fill="var(--ink)" />
      <path d="M-4 3.5c2 2.4 6 2.4 8 0" {...pen} />
    </>
  ),
};

/** The foods of the combination chart, in the same 28 × 28 box. */
export function ComboFood({ id, cx, cy, s = 14 }: { id: ComboGlyph; cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s / 14})`} aria-hidden="true">
      {FOODS[id]}
    </g>
  );
}

const FOODS: Record<ComboGlyph, JSX.Element> = {
  fish: (
    <>
      <path d="M-11 0c5-7 13-7 17 0-4 7-12 7-17 0Z" {...pen} fill="var(--kapha-tint)" />
      <path d="M6 0l7-6v12Z" {...pen} fill="var(--kapha-tint)" />
      <circle cx="-6" cy="-1" r="1" fill="var(--ink)" />
    </>
  ),
  milk: (
    <>
      <path d="M-7 -11h14l-2 22h-10Z" {...pen} fill="var(--surface)" />
      <path d="M-6.2 -5h12.4l-1.4 15h-9.6Z" fill="var(--paper-sunk)" />
      <path d="M-7 -11h14l-2 22h-10Z" {...pen} />
    </>
  ),
  sour: (
    <>
      <path d="M-10 4a10 10 0 0 1 20 0Z" {...pen} fill="var(--turmeric-tint)" />
      <path d="M0 4v-9M0 4l-7-6M0 4l7-6" {...pen} stroke="var(--turmeric-strong)" strokeWidth="1.1" />
    </>
  ),
  honey: (
    <>
      <path d="M-8 -6h16v13a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4Z" {...pen} fill="var(--turmeric-tint)" />
      <path d="M-9 -10h18v4h-18Z" {...pen} fill="var(--sandal-tint)" />
      <path d="M-4 2h8" {...pen} stroke="var(--turmeric-strong)" />
    </>
  ),
  ghee: (
    <>
      <path d="M-10 -2h20v4a10 9 0 0 1-20 0Z" {...pen} fill="var(--turmeric-tint)" />
      <path d="M-11 -2h22M-3 -6h6" {...pen} />
      <path d="M0 -6v-4" {...pen} />
    </>
  ),
  flame: (
    <path d="M0 12c-7 0-9-6-6-11 1 3 3 4 4 3-1-5 1-10 5-13 0 5 6 8 6 14 0 4-4 7-9 7Z" {...pen} fill="var(--pitta-tint)" stroke="var(--pitta)" />
  ),
  curd: (
    <>
      <path d="M-11 -2h22a11 10 0 0 1-22 0Z" {...pen} fill="var(--surface)" />
      <path d="M-9 -2c2-4 6-5 9-3 3-2 7-1 9 3" {...pen} fill="var(--paper-sunk)" />
    </>
  ),
  moon: (
    <path d="M2 -11a11 11 0 1 0 8 18 9 9 0 0 1-8-18Z" {...pen} fill="var(--indigo-tint)" />
  ),
  banana: (
    <>
      <path d="M-12 -4c4 12 18 14 24 4-8 4-18 2-24-4Z" {...pen} fill="var(--turmeric-tint)" />
      <path d="M-12 -4l-1-3" {...pen} />
    </>
  ),
  fruit: (
    <>
      <path d="M0 -6c-5-4-11 0-11 6 0 7 5 11 8 11 2 0 2-1 3-1s1 1 3 1c3 0 8-4 8-11 0-6-6-10-11-6Z" {...pen} fill="var(--kumkum-tint)" />
      <path d="M0 -6c0-3 1-5 3-6" {...pen} />
      <path d="M2 -9c3-2 6-1 7 1-3 1-5 1-7-1Z" {...pen} fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1.1" />
    </>
  ),
  egg: (
    <path d="M0 -12c-6 0-9 9-9 14a9 9 0 0 0 18 0c0-5-3-14-9-14Z" {...pen} fill="var(--surface)" />
  ),
  melon: (
    <>
      <path d="M-12 -2a12 12 0 0 0 24 0Z" {...pen} fill="var(--neem-tint)" />
      <path d="M-9.5 -2a9.5 9 0 0 0 19 0Z" fill="var(--kumkum-tint)" />
      <circle cx="-3" cy="2" r=".9" fill="var(--ink)" /><circle cx="3" cy="2" r=".9" fill="var(--ink)" /><circle cx="0" cy="5" r=".9" fill="var(--ink)" />
      <path d="M-12 -2h24" {...pen} />
    </>
  ),
  plate: (
    <>
      <ellipse cx="0" cy="2" rx="13" ry="8" {...pen} fill="var(--surface)" />
      <ellipse cx="0" cy="2" rx="8" ry="4.5" {...pen} strokeWidth="1" />
      <path d="M-5 1c2-3 4-3 6-1M1 2c1-2 3-2 4 0" {...pen} stroke="var(--sandal-strong)" strokeWidth="1.1" />
    </>
  ),
};
