/**
 * A tongue seen from above, tip at the bottom, in its own 160 × 240 box, with the three bands of a modern zone map:
 * back, middle and front. Shared by the 7.4 diagram and the tongue map interactive.
 */
import type { ZoneId } from '@/content/visuals/m07';

export const TONGUE_BOX = { width: 160, height: 240 } as const;
export const TONGUE_PATH = 'M20 22C20 8 42 2 80 2S140 8 140 22L142 146C142 202 116 238 80 238S18 202 18 146Z';
/** Each zone's band, top to bottom, and where its label line starts. */
export const ZONE_BANDS: Record<ZoneId, { y: number; h: number; dosha: 'vata' | 'pitta' | 'kapha' }> = {
  back: { y: 0, h: 80, dosha: 'vata' },
  middle: { y: 80, h: 78, dosha: 'pitta' },
  front: { y: 158, h: 82, dosha: 'kapha' },
};
export const ZONE_ORDER: ZoneId[] = ['back', 'middle', 'front'];

/** The tongue's outline and centre groove, with an optional fill underneath. */
export function TongueOutline({ fill = 'var(--kumkum-tint)' }: { fill?: string }) {
  return (
    <g>
      <path d={TONGUE_PATH} fill={fill} />
      <path d="M80 18V196" stroke="var(--kumkum)" strokeWidth="1.3" strokeLinecap="round" opacity=".55" fill="none" />
      <path d={TONGUE_PATH} fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinejoin="round" />
    </g>
  );
}
