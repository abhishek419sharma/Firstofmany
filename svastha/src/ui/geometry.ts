/** SVG geometry helpers shared by diagrams and interactives. */
export const deg = (d: number) => (d * Math.PI) / 180;

/** A ring segment (annular sector) between radii r0 < r1 and angles a0 < a1, in radians. */
export function ringSegment(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number): string {
  const p = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p(r1, a0)}A${r1} ${r1} 0 ${large} 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 ${large} 0 ${p(r0, a0)}Z`;
}

/** Segment centres of the Health Mandala, in degrees: three outer (the body), three inner, interleaved. */
export const MANDALA_LAYOUT = { outer: [-90, 30, 150], inner: [-30, 90, 210] } as const;
