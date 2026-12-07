/** Small design-system components (docs/02-design-system.md § 7). */
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { Badge, Dosha, DoshaVector, EvidenceLevel, LText, SafetyNote, SourceTag } from '@/content/schema';
import { DOSHAS } from '@/content/vocab';
import { SAFETY_BY_ID } from '@/content/safety';
import { useL } from '@/app/hooks';
import { Icon, type IconName } from './Icon';
import { Rich } from './Rich';

// ── Source tags and evidence ──────────────────────────────────────────
const TAG_ICON: Record<SourceTag, IconName> = { classical: 'leaf', 'yoga-tantra': 'yantra', modern: 'nib', research: 'lens' };
const DOTS: Record<EvidenceLevel, number> = { strong: 3, moderate: 2, limited: 1, none: 0 };

export function EvidenceDots({ level }: { level: EvidenceLevel }) {
  const { t } = useTranslation();
  const n = DOTS[level];
  return (
    <>
      <span className="dots" aria-hidden="true">{'●'.repeat(n) + '○'.repeat(3 - n)}</span>
      <span className="sr-only">{t(`evidence.${level}`)}</span>
    </>
  );
}

export function SourceTagChip({ tag, evidence }: { tag: SourceTag; evidence?: EvidenceLevel }) {
  const { t } = useTranslation();
  return (
    <span className={`tag tag-${tag}`} title={t(`tags.${tag}Hint`)}>
      <Icon name={TAG_ICON[tag]} style={tag === 'classical' ? { ['--wash' as string]: 'var(--surface)' } : undefined} />
      {t(`tags.${tag}`)}
      {evidence && <EvidenceDots level={evidence} />}
    </span>
  );
}

export function Tags({ tags, evidence }: { tags: SourceTag[]; evidence?: EvidenceLevel }) {
  return (
    <div className="tags">
      {tags.map((tag) => (
        <SourceTagChip key={tag} tag={tag} evidence={tag === 'research' ? evidence : undefined} />
      ))}
    </div>
  );
}

// ── Rings ─────────────────────────────────────────────────────────────
/** A small progress ring (course map, module page). */
export function ProgressRing({ value, max, center, mastered, label }: { value: number; max: number; center: ReactNode; mastered?: boolean; label: string }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const frac = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <svg className={`ring${mastered ? ' mastered' : ''}`} viewBox="0 0 52 52" role="img" aria-label={label}>
      <circle className="r-track" cx="26" cy="26" r={r} />
      {frac > 0 && <circle className="r-prog" cx="26" cy="26" r={r} strokeDasharray={`${c * frac} ${c}`} />}
      <text x="26" y="26.5" textAnchor="middle" dominantBaseline="central" aria-hidden="true">{center}</text>
    </svg>
  );
}

/** The large score ring on the lesson-complete folio. */
export function ScoreRing({ score, max = 5, mastered }: { score: number; max?: number; mastered: boolean }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg className={`score-ring${mastered ? ' mastered' : ''}`} viewBox="0 0 120 120" aria-hidden="true">
      <circle className="track" cx="60" cy="60" r={r} fill="none" strokeWidth="9" />
      <circle
        className="prog"
        cx="60" cy="60" r={r} fill="none" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - score / max)} transform="rotate(-90 60 60)"
      />
      <text x="60" y="58" textAnchor="middle" dominantBaseline="central" style={{ font: '600 34px var(--f-display)', fill: 'var(--ink)' }}>{score}</text>
      <text x="60" y="84" textAnchor="middle" style={{ font: '600 13px var(--f-body)', fill: 'var(--ink-muted)' }}>/ {max}</text>
    </svg>
  );
}

// ── Dosha bars ────────────────────────────────────────────────────────
export function DoshaBars({ percent }: { percent: DoshaVector }) {
  const { t } = useTranslation();
  return (
    <div className="dbars">
      {DOSHAS.map((d) => (
        <div key={d} className={`dbar d-${d}`}>
          <span className="dbar-name"><Icon name={d} />{t(`dosha.${d}`)}</span>
          <span className="dbar-track" aria-hidden="true"><span className="dbar-fill" style={{ display: 'block', width: `${percent[d]}%` }} /></span>
          <span className="dbar-val">{percent[d]}%</span>
        </div>
      ))}
    </div>
  );
}

export const doshaClass = (d: Dosha | null | undefined) => (d ? `d-${d}` : '');

// ── Controls ──────────────────────────────────────────────────────────
export function Segmented<V extends string>({ label, value, options, onChange }: { label: string; value: V; options: { value: V; label: string }[]; onChange: (v: V) => void }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** A modal dialog on the native <dialog> element: it traps focus, closes on Escape and returns focus. */
export function Dialog({ open, onClose, title, children, actions }: { open: boolean; onClose: () => void; title: string; children?: ReactNode; actions: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const opener = useRef<Element | null>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d || typeof d.showModal !== 'function') return;
    if (open && !d.open) {
      opener.current = document.activeElement;
      d.showModal();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      onClose={() => {
        onClose();
        if (opener.current instanceof HTMLElement) opener.current.focus();
      }}
    >
      <h2 id={titleId}>{title}</h2>
      {children}
      <div className="btn-row" style={{ marginTop: 16 }}>{actions}</div>
    </dialog>
  );
}

// ── Callouts and safety notes ─────────────────────────────────────────
const CALLOUT_ICON = { note: 'book', tip: 'diya', safety: 'alert' } as const;

export function Callout({ tone, title, text, tags }: { tone: 'note' | 'tip' | 'safety'; title?: LText; text: LText; tags?: SourceTag[] }) {
  const l = useL();
  if (tone === 'safety') return <Safety title={title} text={text} />;
  return (
    <aside className={`callout callout-${tone}`}>
      <Icon name={CALLOUT_ICON[tone]} style={{ ['--wash' as string]: 'var(--surface)' }} />
      <div>
        {title && <h3>{l(title)}</h3>}
        <p><Rich text={text} /></p>
        {tags && tags.length > 0 && <Tags tags={tags} />}
      </div>
    </aside>
  );
}

export function Safety({ title, text }: { title?: LText; text: LText }) {
  const l = useL();
  return (
    <aside className="safety" role="note">
      <Icon name="alert" />
      <div>
        {title && <h3>{l(title)}</h3>}
        <p><Rich text={text} /></p>
      </div>
    </aside>
  );
}

export function SafetyNoteView({ id }: { id: string }) {
  const note: SafetyNote | undefined = SAFETY_BY_ID[id];
  if (!note) return null;
  return <Safety title={note.title} text={note.text} />;
}

/** A compact safety note for the top of every folio of a lesson: no heading, so it never breaks the outline. */
export function SafetyBanner({ id }: { id: string }) {
  const l = useL();
  const note: SafetyNote | undefined = SAFETY_BY_ID[id];
  if (!note) return null;
  return (
    <aside className="safety safety-banner" role="note">
      <Icon name="alert" />
      <p>
        <strong>{l(note.title)}.</strong> <Rich text={note.text} />
      </p>
    </aside>
  );
}

// ── Badge emblems ─────────────────────────────────────────────────────
const EMBLEM_TINT: Record<Badge['emblem'], string> = {
  leaf: 'var(--neem-tint)', mandala: 'var(--indigo-tint)', seal: 'var(--kumkum-tint)', flame: 'var(--pitta-tint)', drop: 'var(--kapha-tint)',
  sun: 'var(--turmeric-tint)', moon: 'var(--indigo-tint)', star: 'var(--turmeric-tint)', knot: 'var(--kumkum-tint)', wheel: 'var(--sandal-tint)',
};

function Glyph({ emblem }: { emblem: Badge['emblem'] }) {
  const ink = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  switch (emblem) {
    case 'leaf':
      return (
        <g {...ink}>
          <path d="M17 28.5c0-1.4 1.1-2.5 2.5-2.5h25c1.4 0 2.5 1.1 2.5 2.5v7c0 1.4-1.1 2.5-2.5 2.5h-25c-1.4 0-2.5-1.1-2.5-2.5Z" fill="var(--surface)" />
          <path d="M21 30h22M21 34h22" strokeWidth=".9" />
          <circle cx="25" cy="32" r="1.5" fill="var(--paper)" /><circle cx="39" cy="32" r="1.5" fill="var(--paper)" />
        </g>
      );
    case 'mandala':
      return (
        <g {...ink}>
          <circle cx="32" cy="32" r="12" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <path key={i} d={`M${32 + 4 * Math.cos(a)} ${32 + 4 * Math.sin(a)}Q${32 + 9 * Math.cos(a + 0.4)} ${32 + 9 * Math.sin(a + 0.4)} ${32 + 12 * Math.cos(a)} ${32 + 12 * Math.sin(a)}Q${32 + 9 * Math.cos(a - 0.4)} ${32 + 9 * Math.sin(a - 0.4)} ${32 + 4 * Math.cos(a)} ${32 + 4 * Math.sin(a)}`} strokeWidth="1.1" />;
          })}
          <circle cx="32" cy="32" r="2.4" fill="var(--kumkum)" stroke="none" />
        </g>
      );
    case 'seal':
      return (
        <g {...ink}>
          <path d={Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const b = a + Math.PI / 12; return `${i ? 'L' : 'M'}${32 + 13 * Math.cos(a)} ${32 + 13 * Math.sin(a)}L${32 + 11 * Math.cos(b)} ${32 + 11 * Math.sin(b)}`; }).join('') + 'Z'} fill="var(--surface)" />
          <path d="M26.5 32.5l3.8 3.8 7.4-8" strokeWidth="2" />
        </g>
      );
    case 'flame':
      return (
        <g {...ink}>
          <path d="M32 17c5 5.3 7.9 9.5 7.9 13.6a7.9 7.9 0 0 1-15.8 0c0-2.9 1.5-5.5 3.8-7.9.5 2.4 1.5 4.1 3 4.9-.8-3.6-.3-7 1.1-10.6Z" fill="var(--surface)" />
          <path d="M32 31.5c1.4 1.5 2.1 2.7 2.1 3.6a2.1 2.1 0 0 1-4.2 0c0-.9.7-2.1 2.1-3.6Z" />
        </g>
      );
    case 'drop':
      return <path d="M32 17c4.6 5 7 8.8 7 12a7 7 0 0 1-14 0c0-3.2 2.4-7 7-12Z" {...ink} fill="var(--surface)" />;
    case 'sun':
      return (
        <g {...ink}>
          <circle cx="32" cy="32" r="6.5" fill="var(--surface)" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <path key={i} d={`M${32 + 9.5 * Math.cos(a)} ${32 + 9.5 * Math.sin(a)}L${32 + 13 * Math.cos(a)} ${32 + 13 * Math.sin(a)}`} />;
          })}
        </g>
      );
    case 'moon':
      return <path d="M38.5 39.5A10.5 10.5 0 0 1 27 21a11.5 11.5 0 1 0 11.5 18.5Z" {...ink} fill="var(--surface)" />;
    case 'star':
      return <path d="m32 19 3.8 7.8 8.6 1.2-6.2 6 1.5 8.5L32 38.5l-7.7 4 1.5-8.5-6.2-6 8.6-1.2Z" {...ink} fill="var(--surface)" />;
    case 'knot':
      return (
        <g {...ink}>
          <rect x="24" y="24" width="16" height="16" rx="3" transform="rotate(45 32 32)" fill="var(--surface)" />
          <path d="M26 26c-4-4-9 1-5 5l3 3M38 26c4-4 9 1 5 5l-3 3M26 38c-4 4 1 9 5 5l3-3M38 38c4 4-1 9-5 5l-3-3" />
        </g>
      );
    case 'wheel':
      return (
        <g {...ink}>
          <circle cx="32" cy="32" r="12" fill="var(--surface)" />
          <circle cx="32" cy="32" r="2.5" />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <path key={i} d={`M${32 + 2.5 * Math.cos(a)} ${32 + 2.5 * Math.sin(a)}L${32 + 12 * Math.cos(a)} ${32 + 12 * Math.sin(a)}`} strokeWidth="1.1" />;
          })}
        </g>
      );
  }
}

/** A medallion with the badge's emblem. */
export function BadgeEmblem({ emblem }: { emblem: Badge['emblem'] }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" style={{ color: 'var(--ink)' }}>
      <path d="M22 52l-3 10 5.5-2.5L28 64l2.5-9M42 52l3 10-5.5-2.5L36 64l-2.5-9" fill="var(--kumkum)" stroke="none" />
      <circle cx="32" cy="32" r="28" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="24" fill={EMBLEM_TINT[emblem]} stroke="var(--sandal-strong)" strokeWidth=".8" />
      <Glyph emblem={emblem} />
    </svg>
  );
}

export function PageHead({ kicker, title, lede, children }: { kicker?: ReactNode; title: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <header className="page-head">
      {kicker && <p className="label">{kicker}</p>}
      <h1>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </header>
  );
}

export function Loading() {
  const { t } = useTranslation();
  return (
    <div className="page" aria-busy="true">
      <p className="muted" role="status">{t('app.loading')}</p>
    </div>
  );
}
