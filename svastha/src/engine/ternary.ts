/**
 * The triangle (ternary) chart behind the constitution results (docs/04-architecture.md § 7.4).
 * A result's three percentages place one point inside a triangle: Vata at the top, Kapha bottom left, Pitta
 * bottom right. The seven regions are worked out from the scoring thresholds (TYPE_GAP), so the region a point
 * falls in always matches the type the scoring gives it.
 *
 * Drawing order matters: the three single-dosha regions and the three dual strips first, then the three-dosha
 * hexagon on top. Each dual strip runs into the centre, and the hexagon covers the part that belongs to it.
 */
import type { ConstitutionType, Dosha, DoshaVector } from '@/content/schema';
import { TYPE_GAP } from './scoring';

export type Point = { x: number; y: number };

/** Corners of an equilateral triangle with side 1, in SVG coordinates (y grows downwards). */
export const CORNER: Record<Dosha, Point> = {
  vata: { x: 0.5, y: 0 },
  kapha: { x: 0, y: Math.sqrt(3) / 2 },
  pitta: { x: 1, y: Math.sqrt(3) / 2 },
};
export const TRI_HEIGHT = Math.sqrt(3) / 2;

/** Where a set of percentages sits in the unit triangle. */
export function toPoint(p: DoshaVector): Point {
  const total = p.vata + p.pitta + p.kapha || 1;
  const w = { vata: p.vata / total, pitta: p.pitta / total, kapha: p.kapha / total };
  return {
    x: w.vata * CORNER.vata.x + w.pitta * CORNER.pitta.x + w.kapha * CORNER.kapha.x,
    y: w.vata * CORNER.vata.y + w.pitta * CORNER.pitta.y + w.kapha * CORNER.kapha.y,
  };
}

const vec = (vata: number, pitta: number, kapha: number): DoshaVector => ({ vata, pitta, kapha });
/** A vector with `hi` for dosha a, `mid` for b and `lo` for c. */
function arrange(a: Dosha, b: Dosha, c: Dosha, hi: number, mid: number, lo: number): DoshaVector {
  const v = vec(0, 0, 0);
  v[a] = hi;
  v[b] = mid;
  v[c] = lo;
  return v;
}

const g = TYPE_GAP;
const EDGE_HI = 50 + g / 2; // on an edge, where the two doshas are exactly TYPE_GAP apart
const EDGE_LO = 50 - g / 2;
const ONE_HIGH = (100 + 2 * g) / 3; // one dosha TYPE_GAP above the other two, which are equal
const ONE_HIGH_REST = (100 - g) / 3;
const TWO_HIGH = (100 + g) / 3; // two equal doshas TYPE_GAP above the third
const TWO_HIGH_REST = (100 - 2 * g) / 3;
const THIRD = 100 / 3;

const OTHERS: Record<Dosha, [Dosha, Dosha]> = { vata: ['pitta', 'kapha'], pitta: ['vata', 'kapha'], kapha: ['vata', 'pitta'] };
const LETTER: Record<Dosha, 'V' | 'P' | 'K'> = { vata: 'V', pitta: 'P', kapha: 'K' };

function single(d: Dosha): DoshaVector[] {
  const [b, c] = OTHERS[d];
  return [arrange(d, b, c, 100, 0, 0), arrange(d, b, c, EDGE_HI, EDGE_LO, 0), arrange(d, b, c, ONE_HIGH, ONE_HIGH_REST, ONE_HIGH_REST), arrange(d, c, b, EDGE_HI, EDGE_LO, 0)];
}

function dual(a: Dosha, b: Dosha): DoshaVector[] {
  const c = (['vata', 'pitta', 'kapha'] as Dosha[]).find((d) => d !== a && d !== b)!;
  return [
    arrange(a, b, c, EDGE_HI, EDGE_LO, 0),
    arrange(b, a, c, EDGE_HI, EDGE_LO, 0),
    arrange(b, a, c, ONE_HIGH, ONE_HIGH_REST, ONE_HIGH_REST),
    vec(THIRD, THIRD, THIRD),
    arrange(a, b, c, ONE_HIGH, ONE_HIGH_REST, ONE_HIGH_REST),
  ];
}

function hexagon(): DoshaVector[] {
  return [
    arrange('vata', 'pitta', 'kapha', ONE_HIGH, ONE_HIGH_REST, ONE_HIGH_REST),
    arrange('vata', 'pitta', 'kapha', TWO_HIGH, TWO_HIGH, TWO_HIGH_REST),
    arrange('pitta', 'vata', 'kapha', ONE_HIGH, ONE_HIGH_REST, ONE_HIGH_REST),
    arrange('pitta', 'kapha', 'vata', TWO_HIGH, TWO_HIGH, TWO_HIGH_REST),
    arrange('kapha', 'vata', 'pitta', ONE_HIGH, ONE_HIGH_REST, ONE_HIGH_REST),
    arrange('kapha', 'vata', 'pitta', TWO_HIGH, TWO_HIGH, TWO_HIGH_REST),
  ];
}

/** The seven regions, in drawing order, as percentage vectors at their corners. */
export const REGIONS: { type: ConstitutionType; corners: DoshaVector[] }[] = [
  { type: 'V', corners: single('vata') },
  { type: 'P', corners: single('pitta') },
  { type: 'K', corners: single('kapha') },
  { type: 'VP', corners: dual('vata', 'pitta') },
  { type: 'PK', corners: dual('pitta', 'kapha') },
  { type: 'VK', corners: dual('vata', 'kapha') },
  { type: 'VPK', corners: hexagon() },
];

/** A point inside each region, for its label: the corner of a single region, the edge of a dual one, the centre. */
export const REGION_LABEL_AT: Record<ConstitutionType, DoshaVector> = {
  V: vec(74, 13, 13), P: arrange('pitta', 'vata', 'kapha', 74, 13, 13), K: arrange('kapha', 'vata', 'pitta', 74, 13, 13),
  VP: vec(44, 44, 12), PK: vec(12, 44, 44), VK: vec(44, 12, 44),
  VPK: vec(THIRD, THIRD, THIRD),
};

/** An SVG path for a region, drawn into a triangle of the given side, offset by (ox, oy). */
export function regionPath(corners: DoshaVector[], side: number, ox = 0, oy = 0): string {
  return corners
    .map((c, i) => {
      const p = toPoint(c);
      return `${i ? 'L' : 'M'}${(ox + p.x * side).toFixed(2)} ${(oy + p.y * side).toFixed(2)}`;
    })
    .join(' ') + ' Z';
}

/** Is the point inside the polygon (even-odd rule)? Used by the tests to check the regions against the scoring. */
export function inPolygon(pt: Point, poly: Point[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i]!;
    const b = poly[j]!;
    if (a.y > pt.y !== b.y > pt.y && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

/** The region a point is drawn in: the topmost region that contains it, as on screen. */
export function regionAt(p: DoshaVector): ConstitutionType | null {
  const pt = toPoint(p);
  for (const r of [...REGIONS].reverse()) if (inPolygon(pt, r.corners.map(toPoint))) return r.type;
  return null;
}

/** The letters of a type, for its dosha colours: 'VP' → ['vata', 'pitta']. */
export function typeDoshas(type: ConstitutionType): Dosha[] {
  return (['vata', 'pitta', 'kapha'] as Dosha[]).filter((d) => type.includes(LETTER[d]));
}
