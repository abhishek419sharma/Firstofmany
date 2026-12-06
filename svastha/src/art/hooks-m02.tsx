/** Hook illustrations for Module 2, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** 2.1 Meera's chai: one dented pan on the flame, holding all five elements. */
export function ChaiPan() {
  return (
    <>
      <path d="M10 156H210" {...ink} />
      <path d="M46 142h108v14H46Z" {...ink} fill="var(--paper-sunk)" />
      <ellipse cx="100" cy="142" rx="26" ry="3.5" fill="var(--ink-muted)" />
      {[80, 90, 100, 110, 120].map((x, i) => (
        <path key={x} d={`M${x} 141c-4-3-5-${8 + (i % 2) * 3} 0-${13 + (i % 2) * 3} 1 4 5 6 4 ${10 + (i % 2) * 2}-1 2-2 3-4 3Z`} fill={i % 2 ? 'var(--turmeric)' : 'var(--kumkum)'} stroke="var(--ink)" strokeWidth="1.1" strokeLinejoin="round" />
      ))}
      <path d="M60 142V126M140 142V126M54 126h92" {...ink} strokeWidth="2.4" />
      <path d="M144 96l54-7" stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
      <path d="M144 96l54-7" stroke="var(--sandal-strong)" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 88h88v28a9 9 0 0 1-9 9H65a9 9 0 0 1-9-9Z" {...ink} fill="var(--line)" />
      <path d="M120 100c4 4 4 11 0 15" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="100" cy="88" rx="44" ry="6" {...ink} fill="var(--sandal)" />
      <circle cx="88" cy="88" r="1.5" fill="var(--ink)" /><circle cx="103" cy="87" r="1.5" fill="var(--ink)" /><circle cx="114" cy="89" r="1.5" fill="var(--ink)" />
      <path d="M84 76c-6-7 6-11 0-18M100 72c-6-7 6-11 0-18M116 76c-6-7 6-11 0-18" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M16 155c-2-6 3-10 9-9 2-5 9-6 12-1 4 0 6 4 4 8l-2 2Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M26 147l-2-4M35 146l3-4" {...ink} strokeWidth="1.2" />
      <ellipse cx="174" cy="151" rx="7.5" ry="3.6" transform="rotate(-14 174 151)" {...ink} fill="var(--neem-tint)" strokeWidth="1.3" />
      <ellipse cx="190" cy="152" rx="7" ry="3.4" transform="rotate(10 190 152)" {...ink} fill="var(--neem-tint)" strokeWidth="1.3" />
      <path d="M168 152.5l12-3" stroke="var(--neem)" strokeWidth="1" />
    </>
  );
}

/** A left hand, palm up, fingers away from you, its palm centred on x = 0. Mirror it for the right hand. */
function PalmUp() {
  const skin = { ...ink, fill: 'var(--sandal-tint)', strokeWidth: 1.5 };
  return (
    <>
      <path d="M-15 138V170H15V138" {...skin} />
      <path d="M-19 156H19V170H-19Z" {...ink} strokeWidth="1.5" fill="var(--paper-sunk)" />
      <rect x="-24" y="58" width="11" height="48" rx="5.5" {...skin} />
      <rect x="-12" y="50" width="11" height="56" rx="5.5" {...skin} />
      <rect x="0" y="55" width="11" height="51" rx="5.5" {...skin} />
      <rect x="12" y="66" width="10" height="40" rx="5" {...skin} />
      <rect x="-40" y="98" width="12" height="32" rx="6" transform="rotate(-30 -30 126)" {...skin} />
      <path d="M-25 96H23V122C23 136 13 144 -1 144C-15 144 -25 136 -25 122Z" {...skin} />
      <path d="M-15 132c6 3 16 3 22-1" fill="none" stroke="var(--sandal-strong)" strokeWidth="1" strokeLinecap="round" />
    </>
  );
}

/** 2.2 Eyes closed: a smooth river stone in one hand, a tuft of cotton wool in the other. */
export function StoneAndCotton() {
  return (
    <>
      <g transform="translate(62 0)"><PalmUp /></g>
      <g transform="translate(158 0) scale(-1 1)"><PalmUp /></g>
      <ellipse cx="61" cy="116" rx="19" ry="12.5" {...ink} fill="var(--indigo-tint)" />
      <path d="M50 110c4-4 10-5 15-4" fill="none" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 62v24M12 80l6 6 6-6" fill="none" stroke="var(--ink-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M145 124c-6 0-9-7-5-11-2-6 4-11 9-8 2-6 11-7 14-1 6-2 11 4 8 9 5 2 4 11-2 11Z" {...ink} strokeWidth="1.4" fill="var(--surface)" />
      <path d="M152 112c3-2 6-2 8 0M160 117c2-2 5-2 7 0" fill="none" stroke="var(--line-strong)" strokeWidth="1" strokeLinecap="round" />
      <path d="M200 84c-4-6 4-8 0-14M208 76c-4-6 4-8 0-14" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
    </>
  );
}

/** 2.3 A cold, blustery evening outside; hot lentil soup with ghee on the table inside. */
export function WindyWindow() {
  return (
    <>
      <rect x="14" y="18" width="80" height="100" rx="3" {...ink} fill="var(--indigo-tint)" />
      <path d="M14 30c12 2 20 8 26 18M27 34l5-9M36 42l8-3" {...ink} strokeWidth="1.5" />
      <path d="M44 62c10-5 18 4 28 0 6-2 10-6 7-10-2-3-7-1-6 3M20 86c12-6 22 5 34 0M50 100c8-4 15 3 24 0" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M0 0c4-5 10-5 13 0-3 5-9 5-13 0Z" transform="translate(62 30) rotate(25)" {...ink} strokeWidth="1.2" fill="var(--turmeric)" />
      <path d="M0 0c4-5 10-5 13 0-3 5-9 5-13 0Z" transform="translate(28 66) rotate(-35)" {...ink} strokeWidth="1.2" fill="var(--kumkum-tint)" />
      <path d="M54 18V118M14 68H94" {...ink} />
      <path d="M8 118h92v7H8Z" {...ink} fill="var(--sandal)" />
      <path d="M104 124h106v8H104Z" {...ink} fill="var(--sandal)" />
      <path d="M112 132v24M202 132v24" {...ink} />
      <path d="M140 92c-5-6 5-9 0-15M154 89c-5-6 5-9 0-15M168 92c-5-6 5-9 0-15" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M170 102l20-22" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
      <path d="M124 104h60c0 12-13 20-30 20s-30-8-30-20Z" {...ink} fill="var(--kumkum-tint)" />
      <ellipse cx="154" cy="104" rx="30" ry="5" {...ink} fill="var(--turmeric)" />
      <circle cx="148" cy="103" r="3" fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" strokeWidth="1" />
      <path d="M192 108h13l2 16h-17Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M190 108h17" {...ink} />
    </>
  );
}

/** 2.4 Earth bound with just enough water: a pot on the potter's wheel. */
export function Potter() {
  return (
    <>
      <path d="M10 156H210" {...ink} />
      <path d="M84 156l8-32h36l8 32Z" {...ink} fill="var(--sandal)" />
      <path d="M60 118v6a50 9 0 0 0 100 0v-6" {...ink} fill="var(--sandal-strong)" />
      <ellipse cx="110" cy="118" rx="50" ry="9" {...ink} fill="var(--sandal-tint)" />
      <path d="M92 118C80 108 78 92 92 82C98 78 99 74 96 68H124C121 74 122 78 128 82C142 92 140 108 128 118Z" {...ink} fill="var(--kumkum-tint)" />
      <ellipse cx="110" cy="68" rx="14" ry="3" {...ink} fill="var(--paper-sunk)" />
      <path d="M96 90c-4 7-4 15 0 22" fill="none" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" />
      <path d="M90 100h40M88 108h44" fill="none" stroke="var(--kumkum)" strokeWidth="1" strokeLinecap="round" opacity=".55" />
      <path d="M46 110c-7 5-7 13 0 18M174 110c7 5 7 13 0 18" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M18 156c0-10 8-16 18-16s18 6 18 16Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M28 148c3-2 7-2 10 0" fill="none" stroke="var(--sandal-strong)" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M168 144h34c0 7-8 12-17 12s-17-5-17-12Z" {...ink} fill="var(--sandal-tint)" />
      <ellipse cx="185" cy="144" rx="17" ry="3.5" {...ink} strokeWidth="1.4" fill="var(--kapha-tint)" />
      <path d="M185 118c-4 6-5 9-5 11a5 5 0 0 0 10 0c0-2-1-5-5-11Z" {...ink} strokeWidth="1.4" fill="var(--kapha-tint)" />
    </>
  );
}
