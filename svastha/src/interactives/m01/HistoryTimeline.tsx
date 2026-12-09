/** 1.2 History timeline: palm leaves along a true-to-scale ribbon of time, each with an honest date. */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CERTAINTY, TIMELINE, TIMELINE_MYTH, type Certainty } from '@/content/visuals/m01';
import { REF_BY_ID } from '@/content/library';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';

const START = -3000, END = 2030;
const W = 320, PAD = 14;
const xOf = (year: number) => PAD + ((year - START) / (END - START)) * (W - 2 * PAD);
const TICKS = [-3000, -2000, -1000, 1000, 2000];
/** Years labelled under their ticks. The ends sit flush with the edges so that no label is cut off. */
const LABELLED = [-3000, -1000, 1000, 2000];

function CertaintyMark({ c }: { c: Certainty }) {
  return <span className={`certainty certainty-${c}`} aria-hidden="true" />;
}

export default function HistoryTimeline() {
  const { t } = useTranslation();
  const l = useL();
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const allOpen = open.size === TIMELINE.length;
  const toggle = (id: string) => {
    const next = new Set(open);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setOpen(next);
  };
  const year = (y: number) => (y < 1 ? t('ix.timeline.bce', { year: -y }) : t('ix.timeline.ce', { year: y }));

  return (
    <div className="timeline-ix">
      <figure className="timeline-ribbon">
        <svg viewBox={`0 0 ${W} 74`} role="img" aria-label={t('ix.timeline.ribbonAlt')}>
          <rect x={xOf(START)} y="30" width={xOf(-1200) - xOf(START)} height="10" fill="url(#hatch)" stroke="var(--line-strong)" strokeWidth=".8" />
          <defs>
            <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0v6" stroke="var(--line-strong)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x={xOf(-1200)} y="30" width={xOf(END) - xOf(-1200)} height="10" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth=".8" />
          {TICKS.map((y) => (
            <g key={y}>
              <path d={`M${xOf(y)} 42v5`} stroke="var(--ink-muted)" strokeWidth="1" />
              {LABELLED.includes(y) && (
                <text
                  x={y === START ? 1 : y === LABELLED.at(-1) ? W - 1 : xOf(y)}
                  y="60"
                  textAnchor={y === START ? 'start' : y === LABELLED.at(-1) ? 'end' : 'middle'}
                  style={{ font: '600 10.5px var(--f-body)', fill: 'var(--ink-muted)' }}
                >
                  {year(y)}
                </text>
              )}
            </g>
          ))}
          {TIMELINE.map((e) => (
            <circle key={e.id} cx={xOf(e.sortYear)} cy="35" r="3.6" fill={e.certainty === 'well-dated' ? 'var(--ink)' : 'var(--surface)'} stroke="var(--ink)" strokeWidth="1.2" />
          ))}
          <path d={`M${xOf(-3000)} 28V14`} stroke="var(--kumkum)" strokeWidth="1.4" strokeDasharray="2 2" />
          <text x={xOf(-3000) + 4} y="18" style={{ font: 'italic 10.5px var(--f-display)', fill: 'var(--kumkum)' }}>{l(TIMELINE_MYTH)}</text>
        </svg>
        <figcaption className="muted">{t('ix.timeline.ribbonCaption')}</figcaption>
      </figure>

      <div className="timeline-tools">
        <ul className="certainty-legend" aria-label={t('ix.timeline.legend')}>
          {(Object.keys(CERTAINTY) as Certainty[]).map((c) => (
            <li key={c}><CertaintyMark c={c} />{l(CERTAINTY[c])}</li>
          ))}
        </ul>
        <button type="button" className="btn btn-quiet" onClick={() => setOpen(allOpen ? new Set() : new Set(TIMELINE.map((e) => e.id)))}>
          {allOpen ? t('ix.timeline.closeAll') : t('ix.timeline.openAll')}
        </button>
      </div>

      <ol className="leaves">
        {TIMELINE.map((e) => {
          const isOpen = open.has(e.id);
          return (
            <li key={e.id} className={`leaf${isOpen ? ' open' : ''}`}>
              <button type="button" className="leaf-head" aria-expanded={isOpen} aria-controls={`leaf-${e.id}`} onClick={() => toggle(e.id)}>
                <span className="leaf-when">{l(e.when)}</span>
                <span className="leaf-title">{l(e.title)}</span>
                <Icon name={isOpen ? 'up' : 'down'} className="icon-md" />
              </button>
              <div id={`leaf-${e.id}`} className="leaf-body" hidden={!isOpen}>
                <p>{l(e.text)}</p>
                <p className="leaf-meta">
                  <CertaintyMark c={e.certainty} />
                  {l(CERTAINTY[e.certainty])}
                  {e.refs?.map((r) => REF_BY_ID[r] && (
                    <span key={r}> · {t('ix.timeline.source')}: <span className="ref-text" lang="en">{REF_BY_ID[r]!.authors} ({REF_BY_ID[r]!.year})</span></span>
                  ))}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
