/**
 * Module 7 diagrams: Sushruta's six stages with the self-care window, early signals as a weather report, the
 * eightfold examination, the three fingers on the wrist, and a modern tongue map. Every label comes from content
 * (visuals/m07.ts).
 */
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { useL, useSanskrit } from '@/app/hooks';
import type { Dosha } from '@/content/schema';
import { EXAMS, PULSES, PULSE_TEXT, STAGES, TIMELINE, TONGUE_TEXT, TONGUE_ZONES, WEATHER } from '@/content/visuals/m07';
import { ExamIcon } from '@/art/exams';
import { FINGER_X, Wrist } from '@/art/wrist';
import { TONGUE_PATH, TongueOutline, ZONE_BANDS, ZONE_ORDER } from '@/art/tongue';
import type { DiagramProps } from './registry';
import { iast, INK, label, note, wrap } from './kit';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const body = { fontFamily: 'var(--f-body)', fill: 'var(--ink-muted)' } as const;

// ── 7.1 The six stages ────────────────────────────────────────────────
/** The small picture for stage `i`: a pot filling, bubbling and spilling, then a spot that gathers, flares and sets. */
function StageGlyph({ i, x, y, clip }: { i: number; x: number; y: number; clip: string }) {
  const pot = `M${x - 15} ${y - 8}q0 23 15 23q15 0 15-23Z`;
  if (i <= 2) {
    const level = [0.35, 0.92, 1][i]!;
    const top = y + 15 - 23 * level;
    return (
      <g>
        <clipPath id={`${clip}-${i}`}><path d={pot} /></clipPath>
        <path d={pot} fill="var(--surface)" />
        <rect x={x - 16} y={top} width="32" height={y + 16 - top} fill="var(--turmeric)" clipPath={`url(#${clip}-${i})`} />
        <path d={pot} fill="none" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        <ellipse cx={x} cy={y - 8} rx="15" ry="3.6" fill={i === 0 ? 'var(--surface)' : 'var(--turmeric)'} stroke={INK} strokeWidth="1.3" />
        {i === 1 && [[-6, -15, 2.4], [2, -19, 2], [8, -14, 1.6]].map(([dx, dy, r]) => <circle key={dx} cx={x + dx!} cy={y + dy!} r={r} fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.2" />)}
        {i === 2 && (
          <g fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1">
            <path d={`M${x - 17} ${y - 7}c-3 4-3 8 0 9c3-1 3-5 0-9Z`} />
            <path d={`M${x + 17} ${y - 7}c-3 4-3 8 0 9c3-1 3-5 0-9Z`} />
            <path d={`M${x - 21} ${y + 8}c-2.5 3-2.5 6 0 7c2.5-1 2.5-4 0-7Z`} />
            <path d={`M${x + 21} ${y + 8}c-2.5 3-2.5 6 0 7c2.5-1 2.5-4 0-7Z`} />
          </g>
        )}
      </g>
    );
  }
  if (i === 3) {
    return (
      <g>
        <circle cx={x} cy={y} r="13" fill="none" stroke="var(--kumkum)" strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx={x} cy={y} r="5" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
        {[[-14, -14], [15, -11], [-2, 18]].map(([dx, dy]) => <circle key={dx} cx={x + dx!} cy={y + dy!} r="2.4" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth=".9" />)}
      </g>
    );
  }
  if (i === 4) {
    return (
      <g>
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k * Math.PI) / 4;
          return <path key={k} d={`M${(x + 11 * Math.cos(a)).toFixed(1)} ${(y + 11 * Math.sin(a)).toFixed(1)}L${(x + 18 * Math.cos(a)).toFixed(1)} ${(y + 18 * Math.sin(a)).toFixed(1)}`} stroke="var(--kumkum)" strokeWidth="1.8" strokeLinecap="round" />;
        })}
        <circle cx={x} cy={y} r="8" fill="var(--kumkum)" stroke={INK} strokeWidth="1.2" />
      </g>
    );
  }
  const hex = (r: number) => Array.from({ length: 6 }, (_, k) => {
    const a = ((60 * k - 90) * Math.PI) / 180;
    return `${k ? 'L' : 'M'}${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join('') + 'Z';
  return (
    <g>
      <path d={hex(14)} fill="var(--kumkum-tint)" stroke="var(--kumkum)" strokeWidth="2" strokeLinejoin="round" />
      <path d={hex(7)} fill="var(--kumkum)" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
    </g>
  );
}

export function SixStageTimeline({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const clip = useId().replace(/:/g, '');
  const ROW = 50;
  const bands = [
    { zone: TIMELINE.self, top: 6, from: 0, tint: 'var(--neem-tint)', edge: 'var(--neem)' },
    { zone: TIMELINE.care, top: 216, from: 3, tint: 'var(--kumkum-tint)', edge: 'var(--kumkum)' },
  ];
  const rowY = (i: number) => (i < 3 ? 52 : 262) + (i % 3) * ROW + ROW / 2;
  return (
    <svg viewBox="0 0 360 446" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {bands.map((b) => (
        <g key={b.top}>
          <rect x="4" y={b.top} width="352" height="200" rx="12" fill={b.tint} stroke={b.edge} strokeWidth="1.2" opacity=".9" />
          <text x="18" y={b.top + 21} style={{ ...label, fontSize: 13.5 }}>{l(b.zone.title)}</text>
          <text x="18" y={b.top + 38} style={{ ...note, fontSize: 12.5 }}>{l(b.zone.text)}</text>
        </g>
      ))}
      <path d={`M30 ${rowY(0)}V${rowY(2)}M30 ${rowY(3)}V${rowY(5)}`} stroke="var(--ink-muted)" strokeWidth="1.3" />
      {/* The link from stage 3 to stage 4 breaks around the second band's heading */}
      <path d={`M30 ${rowY(2) + 14}V${bands[1]!.top - 2}M30 ${bands[1]!.top + 46}V${rowY(3) - 14}`} stroke="var(--ink-muted)" strokeWidth="1.3" strokeDasharray="3 3" />
      {STAGES.map((s, i) => {
        const y = rowY(i);
        return (
          <g key={s.id}>
            <circle cx="30" cy={y} r="13" fill="var(--surface)" stroke={INK} strokeWidth="1.4" />
            <text x="30" y={y + 4.5} textAnchor="middle" style={{ ...label, fontSize: 13 }}>{i + 1}</text>
            <text x="54" y={y - 3} style={{ ...label, fontSize: 14.5 }}>
              {l(s.name)}
              <tspan dx="6" style={{ ...iast, fontSize: 12.5 }} lang={lang}>{sa(s.sa, l(s.name))}</tspan>
            </text>
            <text x="54" y={y + 14} style={{ ...body, fontSize: 12.5 }}>{l(s.short)}</text>
            <StageGlyph i={i} x={322} y={y} clip={clip} />
          </g>
        );
      })}
      <text x="180" y="436" textAnchor="middle" style={{ ...note, fontSize: 12 }}>{l(TIMELINE.source)}</text>
    </svg>
  );
}

// ── 7.2 Early signals as a weather report ─────────────────────────────
function WeatherIcon({ dosha, cx, cy }: { dosha: Dosha; cx: number; cy: number }) {
  if (dosha === 'vata') {
    return (
      <g fill="none" stroke="var(--vata-text)" strokeWidth="2" strokeLinecap="round">
        <path d={`M${cx - 22} ${cy - 9}H${cx + 4}c7 0 9-9 2-11`} />
        <path d={`M${cx - 24} ${cy + 1}H${cx + 12}c8 0 9 10 1 11`} />
        <path d={`M${cx - 18} ${cy + 11}H${cx - 2}`} />
        <ellipse cx={cx + 18} cy={cy - 14} rx="5" ry="2.6" transform={`rotate(-30 ${cx + 18} ${cy - 14})`} fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1.3" />
      </g>
    );
  }
  if (dosha === 'pitta') {
    return (
      <g strokeLinecap="round">
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k * Math.PI) / 4;
          return <path key={k} d={`M${(cx + 15 * Math.cos(a)).toFixed(1)} ${(cy + 15 * Math.sin(a)).toFixed(1)}L${(cx + 23 * Math.cos(a)).toFixed(1)} ${(cy + 23 * Math.sin(a)).toFixed(1)}`} stroke="var(--pitta)" strokeWidth="2.2" />;
        })}
        <circle cx={cx} cy={cy} r="11" fill="var(--pitta-tint)" stroke="var(--pitta)" strokeWidth="2" />
      </g>
    );
  }
  return (
    <g strokeLinecap="round">
      <path d={`M${cx - 18} ${cy + 2}a8 8 0 0 1 3-14a10 10 0 0 1 19-4a8 8 0 0 1 14 7a6 6 0 0 1-2 11Z`} fill="var(--kapha-tint)" stroke="var(--kapha)" strokeWidth="1.8" strokeLinejoin="round" />
      <path d={`M${cx - 22} ${cy + 9}H${cx + 6}M${cx - 12} ${cy + 15}H${cx + 22}`} stroke="var(--kapha)" strokeWidth="1.6" />
      <path d={`M${cx - 12} ${cy + 21}l-2 5M${cx - 2} ${cy + 21}l-2 5M${cx + 8} ${cy + 21}l-2 5`} stroke="var(--indigo)" strokeWidth="1.6" />
    </g>
  );
}

export function DoshaWeather({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const noteLines = wrap(l(WEATHER.note), 48);
  return (
    <svg viewBox="0 0 360 412" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {DOSHAS.map((d, i) => {
        const y0 = 6 + i * 120;
        const w = WEATHER.doshas[d];
        return (
          <g key={d}>
            <rect x="4" y={y0} width="352" height="112" rx="14" fill={`var(--${d}-tint)`} stroke={`var(--${d})`} strokeWidth="1.3" />
            <circle cx="52" cy={y0 + 56} r="34" fill="var(--surface)" stroke={`var(--${d})`} strokeWidth="1.3" />
            <WeatherIcon dosha={d} cx={52} cy={y0 + 54} />
            <text x="100" y={y0 + 28} style={{ ...label, fontSize: 15, fill: `var(--${d}-text)` }}>
              {t(`dosha.${d}`)}
              <tspan dx="8" style={{ ...note, fontSize: 13.5, fill: INK }}>{l(w.weather)}</tspan>
            </text>
            {w.signals.map((s, k) => (
              <g key={k}>
                <circle cx="103" cy={y0 + 46 + k * 17} r="2.2" fill={`var(--${d})`} />
                <text x="111" y={y0 + 50 + k * 17} style={{ ...body, fill: INK, fontSize: 13 }}>{l(s)}</text>
              </g>
            ))}
          </g>
        );
      })}
      <text x="180" y="384" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>
        {noteLines.map((ln, i) => <tspan key={i} x="180" dy={i ? 15 : 0}>{ln}</tspan>)}
      </text>
    </svg>
  );
}

// ── 7.3 The eightfold examination ─────────────────────────────────────
export function EightExams({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  return (
    <svg viewBox="0 0 360 480" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {EXAMS.map((e, i) => {
        const px = 6 + (i % 2) * 176;
        const py = 6 + Math.floor(i / 2) * 118;
        return (
          <g key={e.id}>
            <rect x={px} y={py} width="172" height="110" rx="12" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.1" />
            <circle cx={px + 16} cy={py + 16} r="10" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1" />
            <text x={px + 16} y={py + 20} textAnchor="middle" style={{ ...label, fontSize: 11.5 }}>{i + 1}</text>
            <ExamIcon id={e.id} x={px + 86} y={py + 44} />
            <text x={px + 86} y={py + 88} textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(e.name)}</text>
            <text x={px + 86} y={py + 103} textAnchor="middle" style={{ ...iast, fontSize: 12.5 }} lang={lang}>{sa(e.sa, l(e.name))}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 7.4 Three fingers on the wrist ────────────────────────────────────
export function PulseWrist({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const { sa, lang } = useSanskrit();
  return (
    <svg viewBox="0 0 360 252" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <g transform="translate(0 30)"><Wrist /></g>
      {DOSHAS.map((d) => {
        const x = FINGER_X[d];
        const finger = wrap(l(PULSES[d].finger), 7);
        return (
          <g key={d}>
            <text x={x} y="11" textAnchor="middle" style={{ ...label, fontSize: 12 }}>
              {finger.map((ln, i) => <tspan key={i} x={x} dy={i ? 13 : 0}>{ln}</tspan>)}
            </text>
            <text x={x} y="198" textAnchor="middle" style={{ ...label, fontSize: 14, fill: `var(--${d}-text)` }}>{t(`dosha.${d}`)}</text>
            <text x={x} y="214" textAnchor="middle" style={{ ...note, fontSize: 12.5, fill: INK }}>{l(PULSES[d].animal)}</text>
            <text x={x} y="229" textAnchor="middle" style={{ ...iast, fontSize: 12 }} lang={lang}>{sa(PULSES[d].animalSa, l(PULSES[d].animal))}</text>
          </g>
        );
      })}
      <text x="8" y="98" style={{ ...note, fontSize: 12 }}>{l(PULSE_TEXT.thumb)}</text>
      <path d="M262 182L284 226" stroke="var(--ink-muted)" strokeWidth="1" />
      <text x="282" y="240" style={{ ...note, fontSize: 12 }}>{l(PULSE_TEXT.crease)}</text>
    </svg>
  );
}

// ── 7.4 A modern tongue map ───────────────────────────────────────────
export function TongueZones({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const clip = useId().replace(/:/g, '');
  const OX = 18, OY = 44;
  return (
    <svg viewBox="0 0 360 300" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <rect x="196" y="8" width="112" height="24" rx="12" fill="var(--indigo-tint)" stroke="var(--indigo)" strokeWidth="1" />
      <text x="252" y="24.5" textAnchor="middle" style={{ ...label, fontSize: 12, fill: 'var(--indigo)' }}>{l(TONGUE_TEXT.modernMap)}</text>
      <g transform={`translate(${OX} ${OY})`}>
        <clipPath id={`${clip}-tongue`}><path d={TONGUE_PATH} /></clipPath>
        <TongueOutline />
        <g clipPath={`url(#${clip}-tongue)`}>
          {ZONE_ORDER.map((z) => {
            const b = ZONE_BANDS[z];
            return <rect key={z} x="0" y={b.y} width="160" height={b.h} fill={`var(--${b.dosha}-tint)`} opacity=".85" />;
          })}
          <path d={`M0 ${ZONE_BANDS.middle.y}H160M0 ${ZONE_BANDS.front.y}H160`} stroke={INK} strokeWidth="1.2" strokeDasharray="4 3" />
        </g>
        <TongueOutline fill="none" />
      </g>
      {ZONE_ORDER.map((z) => {
        const b = ZONE_BANDS[z];
        const cy = OY + b.y + b.h / 2;
        const zone = TONGUE_ZONES[z];
        const region = wrap(l(zone.region), 21);
        const top = cy - 10 - (region.length - 1) * 7;
        return (
          <g key={z}>
            <path d={`M${OX + 120} ${cy}H190`} stroke="var(--ink-muted)" strokeWidth="1" />
            <circle cx={OX + 120} cy={cy} r="2.6" fill={INK} />
            <text x="196" y={top} style={{ ...label, fontSize: 14 }}>{l(zone.name)}</text>
            <text x="196" y={top + 16} style={{ ...note, fontSize: 12.5, fill: INK }}>
              {region.map((ln, i) => <tspan key={i} x="196" dy={i ? 14 : 0}>{ln}</tspan>)}
            </text>
            <text x="196" y={top + 18 + region.length * 14} style={{ ...label, fontSize: 12.5, fill: `var(--${b.dosha}-text)` }}>{t(`dosha.${b.dosha}`)}</text>
          </g>
        );
      })}
    </svg>
  );
}
