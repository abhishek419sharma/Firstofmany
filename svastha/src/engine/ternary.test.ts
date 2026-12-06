import { describe, expect, it } from 'vitest';
import { classify, TYPE_GAP } from './scoring';
import { CORNER, REGIONS, REGION_LABEL_AT, regionAt, toPoint, typeDoshas } from './ternary';

describe('ternary chart', () => {
  it('puts each dosha at its own corner, and an even split at the centre', () => {
    expect(toPoint({ vata: 100, pitta: 0, kapha: 0 })).toEqual(CORNER.vata);
    expect(toPoint({ vata: 0, pitta: 100, kapha: 0 })).toEqual(CORNER.pitta);
    expect(toPoint({ vata: 0, pitta: 0, kapha: 100 })).toEqual(CORNER.kapha);
    const c = toPoint({ vata: 1, pitta: 1, kapha: 1 });
    expect(c.x).toBeCloseTo(0.5);
    expect(c.y).toBeCloseTo(Math.sqrt(3) / 3);
  });

  it('has seven regions whose corners all add up to 100', () => {
    expect(REGIONS.map((r) => r.type).sort()).toEqual(['K', 'P', 'PK', 'V', 'VK', 'VP', 'VPK']);
    for (const r of REGIONS) for (const c of r.corners) expect(c.vata + c.pitta + c.kapha).toBeCloseTo(100);
  });

  it('draws every point in the region its scored type names', () => {
    let checked = 0;
    for (let v = 0; v <= 100; v++) {
      for (let p = 0; p <= 100 - v; p++) {
        const k = 100 - v - p;
        const xs = [v, p, k];
        // Skip points on a boundary, where a tie decides the type and the point sits on a line.
        const diffs = [v - p, v - k, p - k].map(Math.abs);
        if (diffs.some((d) => d === TYPE_GAP || d === 0) || xs.filter((x) => x === 0).length > 0) continue;
        const percent = { vata: v, pitta: p, kapha: k };
        expect(regionAt(percent), `${v}/${p}/${k}`).toBe(classify(percent).type);
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(4000);
  });

  it('labels each region from a point inside it', () => {
    for (const r of REGIONS) expect(regionAt(REGION_LABEL_AT[r.type])).toBe(r.type);
  });

  it('names the doshas of a type', () => {
    expect(typeDoshas('VP')).toEqual(['vata', 'pitta']);
    expect(typeDoshas('K')).toEqual(['kapha']);
    expect(typeDoshas('VPK')).toEqual(['vata', 'pitta', 'kapha']);
  });
});
