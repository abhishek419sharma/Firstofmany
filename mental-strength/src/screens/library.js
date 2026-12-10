import { html, live, ifDefined } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { evidenceTag, citation } from '../ui/parts.js';
import { plainText } from '../core/markdown.js';
import { dayStatus } from '../core/journey.js';
import { learnScreen } from './day.js';

const SEGMENTS = [
  { id: 'lessons', path: '/library' },
  { id: 'research', path: '/library/research' },
  { id: 'feelings', path: '/library/feelings' },
];
const PILLARS = ['control', 'commitment', 'challenge', 'confidence'];
const EVIDENCE = ['strong', 'moderate', 'emerging'];

// ---------- search ----------

const fold = (s) => String(s || '').toLowerCase().replace(/[’‘]/g, "'");
const index = new WeakMap();

function haystack(item, parts) {
  let s = index.get(item);
  if (s === undefined) {
    s = fold(parts().join(' '));
    index.set(item, s);
  }
  return s;
}

const matches = (hay, q) =>
  fold(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w));

const dayText = (d) => () => [d.title, d.learn.keyIdea, ...(d.topics || []), plainText(d.learn.body), d.act.title];
const frameworkText = (f) => () => [f.name, f.summary, ...(f.people || []), ...(f.topics || [])];

// ---------- shared parts ----------

function segments(ctx, active) {
  return html`<nav class="seg" aria-label=${ctx.t('library.sections')}>
    ${SEGMENTS.map(
      (s) => html`<a
        href=${ctx.href(s.path)}
        @click=${ctx.link(s.path, { replace: true })}
        aria-current=${ifDefined(s.id === active ? 'page' : undefined)}
        >${ctx.t(`library.seg.${s.id}`)}</a
      >`,
    )}
  </nav>`;
}

function searchBox(ctx, label) {
  return html`<div class="search">
    ${icons.search()}
    <input type="search" aria-label=${label} placeholder=${label} autocomplete="off" .value=${live(ctx.ui.q || '')}
      @input=${(e) => ctx.setUi({ q: e.target.value })} />
  </div>`;
}

function filterSelect(ctx, { id, label, key, options }) {
  return html`<div>
    <label class="small muted" for=${id}>${label}</label>
    <select id=${id} .value=${live(ctx.ui[key] || 'all')} @change=${(e) => ctx.setUi({ [key]: e.target.value })}>
      ${options.map((o) => html`<option value=${o.value} ?selected=${(ctx.ui[key] || 'all') === o.value}>${o.label}</option>`)}
    </select>
  </div>`;
}

function statusLabel(ctx, status) {
  return ctx.t(`library.status.${status}`);
}

// ---------- lessons ----------

export function libraryScreen(ctx) {
  const { t, c } = ctx;
  const q = ctx.ui.q || '';
  const phase = ctx.ui.phase || 'all';
  const pillar = ctx.ui.pillar || 'all';
  const j = c.journey();
  const list = c.days.filter(
    (d) =>
      (phase === 'all' || String(d.phase) === phase) &&
      (pillar === 'all' || (d.pillars || []).includes(pillar)) &&
      (!q.trim() || matches(haystack(d, dayText(d)), q)),
  );
  const a = c.assessment;
  return html`
    <h1 tabindex="-1">${t('library.title')}</h1>
    ${segments(ctx, 'lessons')} ${searchBox(ctx, t('library.searchLessons'))}
    <div class="filters">
      ${filterSelect(ctx, {
        id: 'f-phase',
        label: t('library.phaseFilter'),
        key: 'phase',
        options: [
          { value: 'all', label: t('library.all') },
          ...c.state.content.phases.map((p) => ({ value: String(p.phase), label: `${p.phase}. ${p.title}` })),
        ],
      })}
      ${filterSelect(ctx, {
        id: 'f-pillar',
        label: t('library.pillarFilter'),
        key: 'pillar',
        options: [{ value: 'all', label: t('library.all') }, ...PILLARS.map((p) => ({ value: p, label: a.pillars[p].name }))],
      })}
    </div>
    <p class="small muted section" role="status">${t('library.lessonCount', { n: list.length })}</p>
    <ul class="result-list">
      ${list.map((d) => {
        const status = dayStatus(d, j, c.state.progress);
        return html`<li>
          <a href=${ctx.href(`/library/day/${d.day}`)} @click=${ctx.link(`/library/day/${d.day}`)}>
            <span class="meta">${t('library.lessonMeta', { n: d.day, phase: c.phase(d.phase)?.title })} · ${statusLabel(ctx, status)}</span>
            <span class="title">${d.title}</span>
            <span class="preview">${d.learn.keyIdea}</span>
          </a>
        </li>`;
      })}
    </ul>
  `;
}

export function libraryDayScreen(ctx, day) {
  const { c } = ctx;
  const status = dayStatus(day, c.journey(), c.state.progress);
  return learnScreen(ctx, day, { library: true, note: statusNote(ctx, day, status) });
}

function statusNote(ctx, day, status) {
  const { t } = ctx;
  if (status === 'done') return t('library.noteDone');
  if (status === 'current') return t('library.noteCurrent');
  return t('library.noteComing', { n: day.day });
}

// ---------- research ----------

export function researchListScreen(ctx) {
  const { t, c } = ctx;
  const q = ctx.ui.q || '';
  const evidence = ctx.ui.evidence || 'all';
  const all = c.content.frameworks.frameworks;
  const list = all.filter(
    (f) => (evidence === 'all' || f.evidence === evidence) && (!q.trim() || matches(haystack(f, frameworkText(f)), q)),
  );
  const groups = ['foundation', 'supporting'].map((g) => ({ g, items: list.filter((f) => f.group === g) })).filter((x) => x.items.length);
  return html`
    <h1 tabindex="-1">${t('library.title')}</h1>
    ${segments(ctx, 'research')} ${searchBox(ctx, t('library.searchResearch'))}
    <div class="filters">
      ${filterSelect(ctx, {
        id: 'f-evidence',
        label: t('library.evidenceFilter'),
        key: 'evidence',
        options: [{ value: 'all', label: t('library.all') }, ...EVIDENCE.map((e) => ({ value: e, label: t(`evidence.${e}`) }))],
      })}
    </div>
    <p class="small muted section" role="status">${t('library.researchCount', { n: list.length })}</p>
    ${groups.map(
      ({ g, items }) => html`<section class="section" aria-labelledby="rg-${g}">
        <h2 id="rg-${g}">${t(`library.group.${g}`)}</h2>
        <ul class="result-list">
          ${items.map(
            (f) => html`<li>
              <a href=${ctx.href(`/library/research/${f.id}`)} @click=${ctx.link(`/library/research/${f.id}`)}>
                <span class="meta">${t(`evidence.${f.evidence}`)}</span>
                <span class="title">${f.name}</span>
                <span class="preview">${firstSentence(f.summary)}</span>
              </a>
            </li>`,
          )}
        </ul>
      </section>`,
    )}
    <details class="sources section">
      <summary>${t('library.evidenceAbout')}</summary>
      <ul class="refs">
        ${EVIDENCE.map((e) => html`<li><strong>${t(`evidence.${e}`)}:</strong> ${t(`evidence.about.${e}`)}</li>`)}
      </ul>
    </details>
  `;
}

function firstSentence(text) {
  const m = String(text).match(/^.+?[.?](\s|$)/);
  return m ? m[0].trim() : text;
}

export function researchScreen(ctx, f) {
  const { t, c } = ctx;
  const sources = c.content.sources.sources;
  const refs = (f.sourceIds || []).map((id) => sources.find((s) => s.id === id)).filter(Boolean);
  const lessons = c.days.filter((d) => (d.learn.frameworkIds || []).includes(f.id));
  return html`
    <p class="eyebrow">${t(`library.group.${f.group}`)}</p>
    <h1 tabindex="-1">${f.name}</h1>
    <p>${evidenceTag(ctx, f.evidence)}</p>
    <p class="lead">${f.summary}</p>
    ${f.people?.length ? html`<p class="small">${t('library.people', { list: f.people.join(', ') })}</p>` : ''}
    <section class="section card" aria-labelledby="ev-${f.id}">
      <h2 id="ev-${f.id}">${t('library.evidenceTitle')}</h2>
      <p><strong>${t(`evidence.${f.evidence}`)}:</strong> ${t(`evidence.about.${f.evidence}`)}</p>
      <p>${f.evidenceNote}</p>
    </section>
    <section class="section" aria-labelledby="refs-${f.id}">
      <h2 id="refs-${f.id}">${t('library.references')}</h2>
      <ul class="refs">
        ${refs.map((s) => html`<li>${citation(s)}</li>`)}
      </ul>
    </section>
    ${lessons.length
      ? html`<section class="section" aria-labelledby="uses-${f.id}">
          <h2 id="uses-${f.id}">${t('library.usedIn')}</h2>
          <ul class="result-list">
            ${lessons.map(
              (d) => html`<li>
                <a href=${ctx.href(`/library/day/${d.day}`)} @click=${ctx.link(`/library/day/${d.day}`)}>
                  <span class="meta">${t('library.lessonMeta', { n: d.day, phase: c.phase(d.phase)?.title })}</span>
                  <span class="title">${d.title}</span>
                </a>
              </li>`,
            )}
          </ul>
        </section>`
      : ''}
  `;
}

// ---------- feelings ----------

export function feelingsScreen(ctx) {
  const { t, c } = ctx;
  const emotions = c.content.emotions;
  const link = (id) => {
    const f = c.content.frameworks.frameworks.find((x) => x.id === id);
    return f ? html`<a href=${ctx.href(`/library/research/${id}`)} @click=${ctx.link(`/library/research/${id}`)}>${f.name}</a>` : '';
  };
  return html`
    <h1 tabindex="-1">${t('library.feelingsTitle')}</h1>
    ${segments(ctx, 'feelings')}
    <p class="lead section">${t('library.feelingsLead')}</p>
    <p class="small">${t('library.feelingsWhy')} ${link('affect-labelling')} · ${link('emotional-granularity')}</p>
    <div class="stack section">
      ${emotions.families.map(
        (fam) => html`<section class="card" aria-labelledby="feel-${fam.id}">
          <h2 id="feel-${fam.id}">${fam.name}</h2>
          <p class="small muted">${t('library.milderToStronger')}</p>
          <p>${[...fam.words].sort((a, b) => a.intensity - b.intensity).map((w) => w.word).join(' · ')}</p>
        </section>`,
      )}
    </div>
  `;
}
