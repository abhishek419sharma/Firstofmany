/**
 * The dosha clock (docs/04-architecture.md § 7.6).
 * Simple clock (Modern simplification): six 4-hour blocks counted from sunrise — Kapha, Pitta, Vata, Kapha, Pitta, Vata.
 * Classical clock: day and night each divided into thirds (Kapha, Pitta, Vata), after Ashtanga Hridayam, Sutrasthana ch. 1.
 */
import type { Dosha } from '@/content/schema';
import { norm1440 } from './dates';

export type ClockMode = 'simple' | 'classical';
export type ClockBlock = { index: number; dosha: Dosha; part: 'day' | 'night'; start: number; end: number };

const CYCLE: Dosha[] = ['kapha', 'pitta', 'vata'];

export function clockBlocks(mode: ClockMode, sunrise: number, sunset: number): ClockBlock[] {
  const blocks: ClockBlock[] = [];
  if (mode === 'simple') {
    for (let i = 0; i < 6; i++) {
      const start = sunrise + i * 240;
      blocks.push({ index: i, dosha: CYCLE[i % 3]!, part: i < 3 ? 'day' : 'night', start: norm1440(start), end: norm1440(start + 240) });
    }
    return blocks;
  }
  const day = (((sunset - sunrise) % 1440) + 1440) % 1440 || 720;
  const night = 1440 - day;
  for (let i = 0; i < 3; i++) {
    const start = sunrise + (i * day) / 3;
    blocks.push({ index: i, dosha: CYCLE[i]!, part: 'day', start: norm1440(start), end: norm1440(start + day / 3) });
  }
  for (let i = 0; i < 3; i++) {
    const start = sunset + (i * night) / 3;
    blocks.push({ index: i + 3, dosha: CYCLE[i]!, part: 'night', start: norm1440(start), end: norm1440(start + night / 3) });
  }
  return blocks;
}

/** True when minute m falls inside [start, end), allowing the block to wrap past midnight. */
export function inBlock(b: { start: number; end: number }, m: number): boolean {
  const x = norm1440(m);
  return b.start <= b.end ? x >= b.start && x < b.end : x >= b.start || x < b.end;
}

export function blockAt(blocks: ClockBlock[], minute: number): ClockBlock {
  return blocks.find((b) => inBlock(b, minute)) ?? blocks[0]!;
}

/** Minutes left in the current block. */
export function minutesLeft(b: ClockBlock, minute: number): number {
  return (((b.end - norm1440(minute)) % 1440) + 1440) % 1440;
}
