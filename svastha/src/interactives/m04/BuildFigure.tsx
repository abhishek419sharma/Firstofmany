/**
 * A fine-line standing figure whose build runs from slight (0) to broad (1), with the motif of each dosha in the
 * type beside it: wind for Vata, a flame for Pitta, a drop for Kapha. Decorative: the portrait text says it all.
 */
import type { ReactElement } from 'react';
import type { Dosha } from '@/content/schema';

const MOTIF: Record<Dosha, (x: number, y: number) => ReactElement> = {
  vata: (x, y) => (
    <g key="vata" stroke="var(--vata)" fill="none" strokeWidth="1.6" strokeLinecap="round">
      <path d={`M${x} ${y} q6 -6 12 0 t12 0`} />
      <path d={`M${x + 4} ${y + 8} q6 -6 12 0 t10 0`} />
      <path d={`M${x + 18} ${y - 5} a3.5 3.5 0 1 1 3 6`} />
    </g>
  ),
  pitta: (x, y) => (
    <path
      key="pitta"
      d={`M${x + 10} ${y - 10} C${x + 18} ${y - 2} ${x + 20} ${y + 4} ${x + 16} ${y + 9} C${x + 13} ${y + 13} ${x + 6} ${y + 13} ${x + 4} ${y + 8} C${x + 2} ${y + 4} ${x + 6} ${y} ${x + 8} ${y - 1} C${x + 8} ${y + 3} ${x + 10} ${y + 5} ${x + 12} ${y + 4} C${x + 13} ${y} ${x + 11} ${y - 5} ${x + 10} ${y - 10} Z`}
      fill="var(--pitta-tint)"
      stroke="var(--pitta)"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),
  kapha: (x, y) => (
    <path
      key="kapha"
      d={`M${x + 11} ${y - 9} C${x + 16} ${y - 1} ${x + 19} ${y + 3} ${x + 19} ${y + 7} A8 8 0 0 1 ${x + 3} ${y + 7} C${x + 3} ${y + 3} ${x + 6} ${y - 1} ${x + 11} ${y - 9} Z`}
      fill="var(--kapha-tint)"
      stroke="var(--kapha)"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),
};

export function BuildFigure({ build, doshas, className }: { build: number; doshas: Dosha[]; className?: string }) {
  const b = Math.min(1, Math.max(0, build));
  const cx = 56;
  const S = 32 + 28 * b; // shoulders
  const W = 20 + 30 * b; // waist
  const H = 28 + 30 * b; // hips
  const T = 6 + 6 * b; // arm thickness
  const L = 8 + 9 * b; // leg thickness
  const reach = 3 + 4 * b;
  const right: [number, number][] = [
    [cx + 5, 39],
    [cx + S / 2, 50],
    [cx + S / 2 + reach, 108],
    [cx + S / 2 + reach - T, 109],
    [cx + S / 2 - T + 1, 64],
    [cx + W / 2, 92],
    [cx + H / 2, 112],
    [cx + 3 + L, 170],
    [cx + 3, 170],
    [cx, 124],
  ];
  const left = [...right].reverse().map(([x, y]) => [2 * cx - x, y] as [number, number]).slice(1);
  const pts = [...right, ...left];
  const d = `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y}`).join(' L')} Z`;
  return (
    <svg className={className} viewBox="0 0 140 180" aria-hidden="true">
      <circle cx={cx} cy={24} r={11 + 2 * b} fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.6" />
      <path d={d} fill="var(--paper-sunk)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={`M${cx - 10} 176 H${cx + 10}`} stroke="var(--line-strong)" strokeWidth="1.2" strokeLinecap="round" />
      {doshas.map((dosha, i) => MOTIF[dosha](104, 26 + i * 34))}
    </svg>
  );
}
