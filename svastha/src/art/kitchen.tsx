/** Small ink-and-wash drawings of the kitchen objects in "Ayurveda in your kitchen" (lesson 1.1). */
import type { KitchenItem } from '@/content/visuals/m01';

const ink = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function KitchenDrawing({ id }: { id: KitchenItem['id'] }) {
  switch (id) {
    case 'haldi-doodh':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M24 12c-2 3 2 5 0 8M32 10c-2 3 2 5 0 8M40 12c-2 3 2 5 0 8" {...ink} strokeWidth="1.2" />
          <path d="M14 26h34l-3 22a5 5 0 0 1-5 4H22a5 5 0 0 1-5-4Z" {...ink} fill="var(--sandal-tint)" />
          <path d="M16 30h30" {...ink} />
          <path d="M16.5 30h29l-.6 4.5H17.1Z" fill="var(--turmeric)" stroke="none" />
          <path d="M48 31c5 0 6 8 0 9" {...ink} />
          <circle cx="54" cy="54" r="1.3" fill="var(--ink)" /><circle cx="58" cy="51" r="1.3" fill="var(--ink)" /><circle cx="57" cy="57" r="1.3" fill="var(--ink)" />
          <path d="M4 52c3-3 7-3 9 0 1.5 2 4 2 5 0" {...ink} stroke="var(--turmeric-strong)" strokeWidth="3.2" />
        </svg>
      );
    case 'ginger-tea':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M22 14c-2 3 2 5 0 8M30 12c-2 3 2 5 0 8" {...ink} strokeWidth="1.2" />
          <path d="M12 26h30v14a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12Z" {...ink} fill="var(--surface)" />
          <path d="M14 31h26v9a10 10 0 0 1-10 10h-6a10 10 0 0 1-10-10Z" fill="var(--sandal)" stroke="none" opacity=".75" />
          <path d="M42 30c6 0 7 10 0 11" {...ink} />
          <path d="M46 50c2-4 8-5 11-2 2 2 1 6-2 7-3 1-5-1-6 1" {...ink} fill="var(--turmeric-tint)" />
          <path d="M50 52l3 1" {...ink} strokeWidth="1" />
          <path d="M8 56h50" {...ink} />
        </svg>
      );
    case 'khichdi':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M18 24c4-6 24-6 28 0" {...ink} fill="var(--turmeric-tint)" />
          <path d="M8 28h48a24 18 0 0 1-48 0Z" {...ink} fill="var(--sandal-tint)" />
          <path d="M22 24.5h.01M28 22.5h.01M34 22h.01M40 23.5h.01M31 25h.01M25 26h.01M37 26h.01" stroke="var(--kapha)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M46 14 34 26" {...ink} />
          <ellipse cx="48.5" cy="11.5" rx="3.5" ry="2.3" transform="rotate(-45 48.5 11.5)" {...ink} fill="var(--surface)" />
          <path d="M24 49h16" {...ink} />
        </svg>
      );
    case 'sesame-oil':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M28 6h8v6h-8Z" {...ink} fill="var(--sandal)" />
          <path d="M28 12v6c-6 3-9 7-9 12v20a6 6 0 0 0 6 6h14a6 6 0 0 0 6-6V30c0-5-3-9-9-12v-6" {...ink} fill="var(--surface)" />
          <path d="M20.5 34h23v16a4.5 4.5 0 0 1-4.5 4.5H25a4.5 4.5 0 0 1-4.5-4.5Z" fill="var(--turmeric)" stroke="none" opacity=".55" />
          <path d="M20 38h24M20 46h24" {...ink} stroke="var(--kumkum)" />
          <circle cx="32" cy="42" r="1.8" fill="var(--kumkum)" />
        </svg>
      );
    case 'tongue-scraper':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M14 54V24a18 18 0 0 1 36 0v30" fill="none" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
          <path d="M14 54V24a18 18 0 0 1 36 0v30" fill="none" stroke="#B87333" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M22 20a11 11 0 0 1 6-6" fill="none" stroke="var(--turmeric-tint)" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'tulsi':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M32 40V18M32 30c-6-2-10-6-10-12 6 0 10 4 10 10M32 26c5-3 10-4 13-2-1 5-7 7-13 6M32 20c-3-3-4-7-2-10 3 2 4 6 2 10" {...ink} fill="var(--neem-tint)" />
          <path d="M18 40h28l-3 16H21Z" {...ink} fill="var(--kumkum-tint)" />
          <path d="M16 40h32" {...ink} />
          <path d="M24 46h16" {...ink} stroke="var(--kumkum)" />
        </svg>
      );
  }
}
