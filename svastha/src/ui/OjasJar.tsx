/**
 * The jar of honey that pictures ojas (lessons 6.4 and 18.4), filled to a level from 0 to 100. Decorative: the level
 * is always given in words beside it.
 */
import { useId } from 'react';

const JAR = { top: 34, bottom: 150 };
const BODY = 'M26 34h68c6 0 10 6 10 12v92c0 8-6 12-12 12H28c-6 0-12-4-12-12V46c0-6 4-12 10-12Z';

export function OjasJar({ level }: { level: number }) {
  const clip = `ojas-clip-${useId().replace(/[^\w-]/g, '')}`;
  const surface = (JAR.bottom - ((JAR.bottom - JAR.top) * Math.max(0, Math.min(100, level))) / 100).toFixed(1);
  return (
    <svg viewBox="0 0 120 160" aria-hidden="true" className="ojas-jar">
      <defs>
        <clipPath id={clip}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <path d={BODY} fill="var(--surface)" />
      <g clipPath={`url(#${clip})`}>
        <rect className="ojas-honey" x="0" y={surface} width="120" height={(160 - Number(surface)).toFixed(1)} fill="var(--turmeric)" />
        <path className="ojas-honey" d={`M0 ${surface}q15 -5 30 0t30 0t30 0t30 0`} fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.5" />
      </g>
      <path d={BODY} fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinejoin="round" />
      <rect x="30" y="18" width="60" height="16" rx="3" fill="var(--sandal)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M24 70h6M24 104h6" stroke="var(--line-strong)" strokeWidth="1.3" />
    </svg>
  );
}
