/** Hook illustrations for Module 19, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

const lines = (x: number, ys: number[], w: number[], stroke = 'var(--ink-muted)') =>
  ys.map((y, k) => <path key={y} d={`M${x} ${y}h${w[k % w.length]}`} stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />);

/** 19.1 Leila's notebook, full to the last page, with a dosha clock, a season wheel and a herb sketched in it; a question mark beside it. */
export function FullNotebook() {
  return (
    <>
      <path d="M6 156H214" {...ink} />
      {/* the open notebook */}
      <path d="M18 34c22-6 44-6 66 2v112c-22-8-44-8-66-2Z" {...ink} fill="var(--surface)" />
      <path d="M150 34c-22-6-44-6-66 2v112c22-8 44-8 66-2Z" {...ink} fill="var(--surface)" />
      <path d="M84 36v112" {...ink} strokeWidth="1.2" />
      {/* left page: a dosha clock and notes */}
      <circle cx="44" cy="62" r="15" {...ink} strokeWidth="1.2" fill="var(--indigo-tint)" />
      <path d="M44 47v15l9 6M44 47v4M59 62h-4M44 77v-4M29 62h4" {...ink} strokeWidth="1.1" />
      {lines(28, [92, 100, 108, 116, 124, 132], [46, 40, 48, 36, 44, 30])}
      {/* right page: a season wheel, a herb, more notes */}
      <circle cx="104" cy="60" r="13" {...ink} strokeWidth="1.2" fill="var(--neem-tint)" />
      <path d="M104 47v26M91 60h26M95 51l18 18M113 51l-18 18" {...ink} strokeWidth="0.9" />
      <path d="M132 76c0-14 0-22 0-30M132 56c-6-2-9-6-9-10c5 0 8 4 9 10ZM132 64c6-2 9-6 9-10c-5 0-8 4-9 10Z" {...ink} strokeWidth="1.1" fill="var(--neem-tint)" />
      {lines(94, [92, 100, 108, 116, 124, 132], [44, 38, 46, 34, 42, 28])}
      {/* sticky tabs on every page */}
      {[['var(--kumkum)', 40], ['var(--turmeric)', 56], ['var(--neem)', 72], ['var(--indigo)', 88]].map(([c, y]) => (
        <rect key={y as number} x="148" y={y as number} width="10" height="10" rx="1.5" fill={c as string} stroke="var(--ink)" strokeWidth="0.8" />
      ))}
      {/* the sister's question */}
      <circle cx="188" cy="62" r="22" {...ink} fill="var(--turmeric-tint)" />
      <path d="M181 55c0-6 4-9 8-9s8 3 8 8c0 6-8 6-8 13" {...ink} strokeWidth="2.6" />
      <circle cx="189" cy="75" r="1.8" fill="var(--ink)" />
      <path d="M182 84l-6 12" {...ink} strokeWidth="1.2" />
      {/* a pencil */}
      <path d="M160 140l34-24 5 7-34 24-7 2Z" {...ink} strokeWidth="1.2" fill="var(--turmeric-tint)" />
      <path d="M194 116l5 7" {...ink} strokeWidth="1.2" />
    </>
  );
}

/** 19.2 A fridge door with one short page held by a magnet: Arjun's own plan, with a cup of chai beside it. */
export function FridgeDoor() {
  return (
    <>
      <path d="M6 158H214" {...ink} />
      {/* the fridge */}
      <rect x="40" y="8" width="112" height="150" rx="10" {...ink} fill="var(--surface)" />
      <path d="M40 58h112" {...ink} strokeWidth="1.3" />
      <path d="M140 22v24M140 72v40" {...ink} strokeWidth="3" />
      {/* the plan, one page */}
      <rect x="58" y="66" width="70" height="84" rx="2" {...ink} strokeWidth="1.2" fill="var(--paper-sunk)" />
      <circle cx="93" cy="66" r="5" fill="var(--kumkum)" stroke="var(--ink)" strokeWidth="1" />
      <path d="M66 82h40" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" />
      {[96, 110, 124, 138].map((y, k) => (
        <g key={y}>
          <rect x="66" y={y - 5} width="7" height="7" rx="1" fill="none" stroke="var(--ink)" strokeWidth="1" />
          {k < 2 && <path d={`M67 ${y - 1.5}l2 2 3-4`} fill="none" stroke="var(--neem)" strokeWidth="1.4" />}
          <path d={`M78 ${y - 1}h${[38, 30, 42, 26][k]}`} stroke="var(--ink-muted)" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ))}
      {/* magnets and a child's drawing on the freezer door */}
      <circle cx="66" cy="22" r="4" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
      <rect x="74" y="18" width="40" height="30" rx="2" {...ink} strokeWidth="1.1" fill="var(--indigo-tint)" />
      <circle cx="102" cy="28" r="5" fill="var(--turmeric-tint)" stroke="var(--ink)" strokeWidth="1" />
      <path d="M78 44l10-12 8 8 6-6 8 10" fill="none" stroke="var(--neem)" strokeWidth="1.4" />
      {/* a cup of chai */}
      <path d="M168 128h26v10a13 13 0 0 1-26 0Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M194 131c6 0 6 9 0 9" {...ink} strokeWidth="1.2" />
      <path d="M176 120c-3-4 3-6 0-10M186 120c-3-4 3-6 0-10" fill="none" stroke="var(--ink-subtle)" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="181" cy="153" rx="18" ry="3.5" {...ink} strokeWidth="1.1" fill="var(--surface)" />
    </>
  );
}

/** 19.3 Tom's New Year list, four resolutions crossed out, and his grandmother's note: one thing, a quarter at a time. */
export function NewYearList() {
  return (
    <>
      <path d="M6 156H214" {...ink} />
      {/* the long list, crossed out */}
      <path d="M18 18h84v126l-7-4-7 4-7-4-7 4-7-4-7 4-7-4-7 4-7-4-7 4-7-4-7 4Z" {...ink} fill="var(--surface)" />
      <path d="M28 32h50" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" />
      {[52, 74, 96, 118].map((y, k) => (
        <g key={y}>
          <path d={`M28 ${y}h${[56, 44, 60, 50][k]}`} stroke="var(--ink-muted)" strokeWidth="1.2" strokeLinecap="round" />
          <path d={`M26 ${y + 4}l${[62, 50, 64, 56][k]} -8`} stroke="var(--kumkum)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}
      {/* the grandmother's card: one line, and a small step drawn on it */}
      <rect x="118" y="44" width="86" height="66" rx="4" {...ink} fill="var(--turmeric-tint)" transform="rotate(4 161 77)" />
      <g transform="rotate(4 161 77)">
        <path d="M130 60h40" stroke="var(--ink-muted)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M130 96h14v-8h14v-8h14v-8h14" fill="none" stroke="var(--neem)" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="130" cy="96" r="2.4" fill="var(--neem)" />
      </g>
      {/* a cup of tea and a small potted plant */}
      <path d="M140 132h22v8a11 11 0 0 1-22 0Z" {...ink} fill="var(--surface)" />
      <path d="M162 134c5 0 5 8 0 8" {...ink} strokeWidth="1.1" />
      <path d="M180 140h20l-3 14h-14Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M190 140v-12M190 132c-6-1-9-5-9-9c5 0 8 4 9 9ZM190 128c5-2 8-6 8-10c-5 0-8 4-8 10Z" {...ink} strokeWidth="1.1" fill="var(--neem-tint)" />
    </>
  );
}

/** 19.4 The framed degree beside a consulting-room door in Kochi, and Meera's own certificate on a laptop below it. */
export function FramedDegree() {
  return (
    <>
      <path d="M6 158H214" {...ink} />
      {/* the old wooden door */}
      <rect x="128" y="10" width="72" height="148" rx="3" {...ink} fill="var(--sandal)" />
      <rect x="138" y="22" width="52" height="56" rx="2" {...ink} strokeWidth="1.1" fill="var(--sandal-tint)" />
      <rect x="138" y="90" width="52" height="56" rx="2" {...ink} strokeWidth="1.1" fill="var(--sandal-tint)" />
      <circle cx="140" cy="86" r="3" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
      {/* the framed degree */}
      <rect x="18" y="14" width="96" height="70" rx="2" {...ink} fill="var(--sandal-strong)" />
      <rect x="25" y="21" width="82" height="56" rx="1" {...ink} strokeWidth="1" fill="var(--surface)" />
      <path d="M44 32h44" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" />
      {lines(36, [44, 52, 60], [60, 52, 56])}
      <circle cx="92" cy="66" r="6" fill="var(--kumkum)" stroke="var(--ink)" strokeWidth="1" />
      <path d="M88 72l-2 7 6-3 6 3-2-7" fill="var(--kumkum)" stroke="var(--ink)" strokeWidth="0.8" />
      <path d="M66 14l-6-8h12Z" {...ink} strokeWidth="1" />
      {/* a low table with the laptop showing Meera's certificate */}
      <path d="M14 128h100M24 128v30M104 128v30" {...ink} />
      <path d="M30 128l4-6h60l4 6Z" {...ink} strokeWidth="1.2" fill="var(--paper-sunk)" />
      <rect x="36" y="88" width="56" height="34" rx="3" {...ink} fill="var(--surface)" />
      <rect x="41" y="93" width="46" height="24" rx="1" fill="var(--paper)" stroke="var(--turmeric-strong)" strokeWidth="1" />
      <circle cx="64" cy="99" r="3" fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" strokeWidth="0.8" />
      <path d="M50 106h28M54 111h20" stroke="var(--ink-muted)" strokeWidth="1" strokeLinecap="round" />
    </>
  );
}
