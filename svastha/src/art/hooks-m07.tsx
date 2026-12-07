/** Hook illustrations for Module 7, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** 7.1 Rain on a roof with one cracked tile, a stain spreading across the ceiling below, and a drip onto the bed. */
export function DampCeiling() {
  return (
    <>
      {/* Rain */}
      <path d="M22 6l-5 9M40 2l-5 9M60 8l-5 9M182 4l-5 9M200 10l-5 9" stroke="var(--indigo)" strokeWidth="1.4" strokeLinecap="round" opacity=".75" />
      {/* Roof, with one cracked tile */}
      <path d="M8 52L110 18L212 52" {...ink} />
      <path d="M8 52L110 18L212 52V60H8Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M42 41v13M76 30v26M110 18v40M144 30v26M178 41v13" stroke="var(--kumkum)" strokeWidth="1.1" />
      <path d="M150 33l5 5-4 3 5 6" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Ceiling, with the stain bulging below the crack */}
      <path d="M8 66H212V74H8Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M126 74c4 14 34 14 38 0" {...ink} fill="var(--sandal)" />
      <ellipse cx="145" cy="78" rx="12" ry="4" fill="var(--sandal-strong)" opacity=".6" />
      <ellipse cx="145" cy="77" rx="6" ry="2" fill="var(--sandal-strong)" />
      {/* The drip */}
      <path d="M145 92c-3 4-3 8 0 9c3-1 3-5 0-9Z" fill="var(--kapha-tint)" stroke="var(--kapha)" strokeWidth="1.2" />
      <path d="M145 108c-3 4-3 8 0 9c3-1 3-5 0-9Z" fill="var(--kapha-tint)" stroke="var(--kapha)" strokeWidth="1.2" />
      {/* Bed and pillow, with a wet patch */}
      <path d="M10 158H210" {...ink} />
      <path d="M40 140H200V152H40Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M40 132V158M200 140V158" {...ink} />
      <path d="M126 134c0-6 8-8 20-8s20 2 20 8-8 6-20 6-20 0-20-6Z" {...ink} fill="var(--surface)" />
      <ellipse cx="145" cy="132" rx="7" ry="2.4" fill="var(--kapha)" opacity=".5" />
    </>
  );
}

/** 7.2 A weather vane on a rooftop, with sun, cloud and wind all around it. */
export function WeatherVane() {
  return (
    <>
      {/* Sun */}
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4;
        return <path key={k} d={`M${(38 + 16 * Math.cos(a)).toFixed(1)} ${(36 + 16 * Math.sin(a)).toFixed(1)}L${(38 + 22 * Math.cos(a)).toFixed(1)} ${(36 + 22 * Math.sin(a)).toFixed(1)}`} stroke="var(--pitta)" strokeWidth="2" strokeLinecap="round" />;
      })}
      <circle cx="38" cy="36" r="11" fill="var(--pitta-tint)" stroke="var(--pitta)" strokeWidth="1.8" />
      {/* Cloud and drizzle */}
      <path d="M160 46a9 9 0 0 1 4-16a12 12 0 0 1 22-5a9 9 0 0 1 16 8a7 7 0 0 1-2 13Z" {...ink} fill="var(--kapha-tint)" />
      <path d="M170 54l-3 7M180 54l-3 7M190 54l-3 7" stroke="var(--indigo)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Wind */}
      <path d="M14 84H48c7 0 8-9 1-10M20 96H58c8 0 9 10 1 11M168 86h30c6 0 7-8 1-9" fill="none" stroke="var(--vata-text)" strokeWidth="1.7" strokeLinecap="round" />
      {/* The vane */}
      <path d="M110 100V40" {...ink} strokeWidth="2" />
      <path d="M90 50H128" {...ink} strokeWidth="2" />
      <path d="M124 44l10 6-10 6Z" {...ink} fill="var(--turmeric)" />
      <path d="M90 50l-6-7h-6l6 7-6 7h6Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M102 66h16M110 58v16" stroke="var(--ink)" strokeWidth="1.4" />
      <circle cx="110" cy="40" r="2.6" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1" />
      {/* House */}
      <path d="M58 126L110 96L162 126Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M70 126H150V160H70Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M102 160V138h16v22" {...ink} fill="var(--sandal)" />
      <rect x="80" y="134" width="14" height="12" rx="1.5" {...ink} fill="var(--kapha-tint)" />
      <rect x="128" y="134" width="14" height="12" rx="1.5" {...ink} fill="var(--kapha-tint)" />
      <path d="M10 160H210" {...ink} />
    </>
  );
}

/** 7.3 A consulting-room desk: an open notebook, a stethoscope and a jar of herbs side by side. */
export function ClinicDesk() {
  return (
    <>
      {/* Desk */}
      <path d="M8 126H212" {...ink} strokeWidth="3" />
      <path d="M22 128V164M198 128V164" {...ink} strokeWidth="2.4" />
      {/* Open notebook and pen */}
      <path d="M18 122l34-6 34 6V88l-34-6-34 6Z" {...ink} fill="var(--surface)" />
      <path d="M52 82v34" {...ink} strokeWidth="1.3" />
      <path d="M24 94l22-4M24 102l22-4M24 110l22-4M58 90l22 4M58 98l22 4M58 106l16 3" stroke="var(--line-strong)" strokeWidth="1.1" />
      <path d="M70 120l22-30" stroke="var(--indigo)" strokeWidth="3" strokeLinecap="round" />
      <path d="M70 120l-2 4" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
      {/* Stethoscope */}
      <path d="M108 60v10c0 12 8 18 14 18s14-6 14-18V60" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="108" cy="58" r="2.6" fill="var(--ink-muted)" />
      <circle cx="136" cy="58" r="2.6" fill="var(--ink-muted)" />
      <path d="M122 88c0 18 2 26 14 28s20 0 22-6" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="160" cy="108" r="7" {...ink} fill="var(--line-strong)" />
      <circle cx="160" cy="108" r="3.5" fill="var(--surface)" />
      {/* Jar of herbs */}
      <rect x="170" y="90" width="30" height="34" rx="5" {...ink} fill="var(--turmeric-tint)" />
      <rect x="167" y="84" width="36" height="8" rx="2" {...ink} fill="var(--sandal-strong)" />
      <path d="M178 84c-4-10 0-18 6-22M188 84c2-8 8-12 14-12" fill="none" stroke="var(--neem)" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="184" cy="62" rx="5" ry="2.6" transform="rotate(-50 184 62)" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1.2" />
      <ellipse cx="202" cy="71" rx="5" ry="2.6" transform="rotate(-10 202 71)" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1.2" />
      <path d="M176 104h18M176 112h12" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
    </>
  );
}

/** 7.4 Three fingertips on a wrist at a fair stall, with a stopwatch: two minutes for a verdict. */
export function WristFingers() {
  return (
    <>
      {/* Stall awning */}
      <path d="M8 10H212" {...ink} />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <path key={k} d={`M${8 + k * 29.4} 10v12a14.7 14.7 0 0 0 29.4 0V10`} {...ink} strokeWidth="1.3" fill={k % 2 ? 'var(--surface)' : 'var(--kumkum-tint)'} />
      ))}
      {/* Stopwatch */}
      <circle cx="184" cy="62" r="17" {...ink} fill="var(--surface)" />
      <path d="M184 40v5M180 40h8" {...ink} strokeWidth="2" />
      <path d="M184 62V50M184 62l8 5" stroke="var(--kumkum)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M184 47a15 15 0 0 1 12 6" fill="none" stroke="var(--turmeric-strong)" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      {/* Forearm and hand */}
      <path d="M0 108H140V146H0" {...ink} fill="var(--sandal-tint)" />
      <path d="M140 108c10-2 20-8 28-14s18-10 30-10l12 2V160c-24-4-48-10-70-14Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M140 110c-3 12-3 22 0 34" fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" />
      <path d="M10 116H134" stroke="var(--kumkum)" strokeWidth="1.5" strokeDasharray="4 4" opacity=".75" />
      {/* The reader's three fingertips */}
      {[64, 90, 116].map((x) => (
        <g key={x}>
          <path d={`M${x - 11} 52V110a11 11 0 0 0 22 0V52`} {...ink} fill="var(--sandal)" />
          <rect x={x - 6} y="96" width="12" height="12" rx="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1" />
        </g>
      ))}
      <path d="M10 160H210" {...ink} />
    </>
  );
}
