import { html, styleMap, ifDefined, live } from '../../vendor/lit.js';
import { bandFor } from '../core/scoring.js';
import { regionInfo } from '../core/helplines.js';

/** Country picker used on the consent, help and settings screens. */
export function regionSelect(ctx, id, label, { compact = false, describedBy } = {}) {
  const { c } = ctx;
  const regions = c.helplines.regions;
  const field = html`<select
    id=${id}
    aria-describedby=${ifDefined(describedBy)}
    .value=${live(c.state.region)}
    @change=${(e) => c.setRegion(e.target.value)}
  >
    ${regions.map((r) => html`<option value=${r.region} ?selected=${r.region === c.state.region}>${r.name}</option>`)}
  </select>`;
  if (compact) {
    return html`<div class="region-row"><label for=${id}>${label}</label>${field}</div>`;
  }
  return html`<div class="field"><label for=${id}>${label}</label>${field}</div>`;
}

/** The one-line "not therapy" note with the emergency number for the chosen country. */
export function disclaimerNote(ctx) {
  const info = regionInfo(ctx.c.helplines, ctx.c.state.region);
  const text = info?.emergency
    ? ctx.t('disclaimer.short', { emergency: info.emergency.label })
    : ctx.t('disclaimer.shortNoNumber');
  return html`<p class="footer-note">${text}</p>`;
}

/**
 * Scores as a meter list: name, figure and band per row, with a bar on a fixed 0–100 track.
 * The bar is decorative; the figure and band carry the information as text.
 */
export function meterList(ctx, scores, { compact = false } = {}) {
  const a = ctx.c.assessment;
  return html`<ul class="meters ${compact ? 'compact' : ''}">
    ${a.pillarOrder.map((p) => {
      const score = scores?.[p];
      const pillar = a.pillars[p];
      const band = bandFor(score, a.bands);
      return html`<li class="meter">
        <div class="row">
          <span class="name">${pillar.name}</span>
          <span class="figure num"
            >${score ?? '–'}<span class="sr-only"> ${ctx.t('results.outOf')}</span
            >${band && !compact ? html`<span class="band">${band.label}</span>` : ''}</span
          >
        </div>
        <div class="bar" aria-hidden="true"><span style=${styleMap({ width: `${score ?? 0}%` })}></span></div>
        ${compact ? '' : html`<p class="summary">${pillar.summary}</p>`}
      </li>`;
    })}
  </ul>`;
}

/** Progress for multi-step flows: a thin bar, labelled for screen readers. */
export function progressBar(fraction, label) {
  const pct = Math.max(0, Math.min(100, Math.round(fraction * 100)));
  return html`<div class="progress" role="progressbar" aria-label=${label} aria-valuemin="0" aria-valuemax="100"
    aria-valuenow=${pct}><span style=${styleMap({ width: `${pct}%` })}></span></div>`;
}

/** A click handler for in-app links that keeps Ctrl/Cmd-click working in hash mode. */
export function linkTo(ctx, path, opts) {
  return (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    ctx.nav(path, opts);
  };
}

/** "Control and Confidence" from a list of pillar ids. */
export function pillarNames(ctx, ids) {
  const names = ids.map((id) => ctx.c.assessment.pillars[id].name);
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} ${ctx.t('results.and')} ${names[names.length - 1]}`;
}

/** The bottom navigation. Tabs are added as their screens arrive. */
export const TABS = [
  { id: 'today', path: '/today', icon: 'today' },
  { id: 'journal', path: '/journal', icon: 'journal' },
  { id: 'tools', path: '/tools', icon: 'tools' },
  { id: 'progress', path: '/progress', icon: 'progress' },
  { id: 'library', path: '/library', icon: 'library' },
];

export function tabBar(ctx, active, icons) {
  return html`<nav class="tabbar" aria-label=${ctx.t('tabs.label')}>
    ${TABS.map(
      (tab) => html`<a
        class="tab"
        href=${ctx.href(tab.path)}
        @click=${ctx.link(tab.path)}
        aria-current=${ifDefined(tab.id === active ? 'page' : undefined)}
        >${icons[tab.icon]()}<span>${ctx.t(`tabs.${tab.id}`)}</span></a
      >`,
    )}
  </nav>`;
}

/** "Strong evidence" and so on. The words carry the meaning; the style is the same for each. */
export function evidenceTag(ctx, level) {
  if (!level) return '';
  return html`<span class="tag">${ctx.t(`evidence.${level}`)}</span>`;
}

/** "Authors (Year). Title. Outlet." */
export function citation(source) {
  if (!source) return '';
  const year = source.year ? ` (${source.year})` : '';
  return html`${source.authors}${year}. ${source.title}. <em>${source.outlet}</em>.`;
}

/** One research card per framework a lesson draws on, plus the day's own caveat. */
export function researchCards(ctx, day) {
  const { t, c } = ctx;
  const frameworks = c.content.frameworks.frameworks;
  const sources = c.content.sources.sources;
  const cards = (day.learn.frameworkIds || []).map((id) => frameworks.find((f) => f.id === id)).filter(Boolean);
  const cited = (day.learn.sourceIds || []).map((id) => sources.find((s) => s.id === id)).filter(Boolean);
  return html`<section class="section research" aria-labelledby="research-${day.day}">
    <h2 id="research-${day.day}">${t('learn.researchTitle')}</h2>
    <div class="stack">
      ${cards.map(
        (f) => html`<div class="card">
          <div class="research-head">
            <h3><a href=${ctx.href(`/library/research/${f.id}`)} @click=${ctx.link(`/library/research/${f.id}`)}>${f.name}</a></h3>
            ${evidenceTag(ctx, f.evidence)}
          </div>
          <p class="small">${f.evidenceNote}</p>
        </div>`,
      )}
      ${day.learn.researchNote ? html`<p class="small">${day.learn.researchNote}</p>` : ''}
      <details class="sources">
        <summary>${t('learn.sources', { n: cited.length })}</summary>
        <ul class="refs">
          ${cited.map((s) => html`<li>${citation(s)}</li>`)}
        </ul>
      </details>
    </div>
  </section>`;
}

/** A row of numbered choices (mood, confidence) as real radio buttons. */
export function scaleRadios(ctx, { name, legend, value, min = 1, max = 10, lowLabel, highLabel, onChange, describedBy }) {
  const options = [];
  for (let n = min; n <= max; n += 1) options.push(n);
  return html`<fieldset class="scale" aria-describedby=${ifDefined(describedBy)}>
    <legend class="label">${legend}<span class="sr-only"> (${min} ${lowLabel}, ${max} ${highLabel})</span></legend>
    <div class="scale-row ${options.length === 11 ? 'scale-11' : ''}">
      ${options.map(
        (n) => html`<label class="scale-opt">
          <input type="radio" id="${name}-${n}" name=${name} value=${n} .checked=${live(value === n)} @change=${() => onChange(n)} />
          <span class="num">${n}</span>
        </label>`,
      )}
    </div>
    <div class="scale-ends" aria-hidden="true"><span>${lowLabel}</span><span>${highLabel}</span></div>
  </fieldset>`;
}

/** "Based on: CBT skills · Strong evidence", linking to the research entry. */
export function researchLine(ctx, frameworkId) {
  const f = ctx.c.content.frameworks?.frameworks.find((x) => x.id === frameworkId);
  if (!f) return '';
  const path = `/library/research/${f.id}`;
  return html`<p class="small research-line">
    ${ctx.t('tools.basedOn')} <a href=${ctx.href(path)} @click=${ctx.link(path)}>${f.name}</a> · ${ctx.t(`evidence.${f.evidence}`)}
  </p>`;
}

/**
 * A Delete button that asks first. `onConfirm` deletes and moves on.
 * The question appears in place, with focus moved to it.
 */
export function deleteControl(ctx, { onConfirm, label, title, body }) {
  const { t } = ctx;
  if (!ctx.ui.confirmDelete) {
    return html`<button class="btn btn-quiet" @click=${() => ctx.setUi({ confirmDelete: true, focus: '#confirm-delete' })}>
      ${label || t('tools.delete')}
    </button>`;
  }
  return html`<div class="card" role="group" aria-labelledby="confirm-delete">
    <h2 id="confirm-delete" tabindex="-1">${title || t('tools.deleteTitle')}</h2>
    <p>${body || t('tools.deleteBody')}</p>
    <div class="btn-row">
      <button class="btn btn-danger" @click=${onConfirm}>${t('tools.deleteConfirm')}</button>
      <button class="btn btn-secondary" @click=${() => ctx.setUi({ confirmDelete: false })}>${t('settings.deleteCancel')}</button>
    </div>
  </div>`;
}

/** A 0–10 rating as radio buttons, e.g. how much a comment stings. */
export function zeroToTen(ctx, { name, legend, value, onChange, lowLabel, highLabel, describedBy }) {
  return scaleRadios(ctx, {
    name,
    legend,
    value,
    min: 0,
    max: 10,
    lowLabel: lowLabel || ctx.t('tools.scaleLow'),
    highLabel: highLabel || ctx.t('tools.scaleHigh'),
    onChange,
    describedBy,
  });
}

/** A 0–100 rating as a select, in steps of 10. Empty means not rated. */
export function percentSelect(ctx, { id, name, label, value, onChange, hint }) {
  const options = Array.from({ length: 11 }, (_, i) => i * 10);
  return html`<div class="field">
    <label for=${id}>${label}</label>
    <select id=${id} name=${name} .value=${live(value == null ? '' : String(value))} @change=${(e) => onChange?.(e.target.value === '' ? null : Number(e.target.value))}>
      <option value="">${ctx.t('tools.notRated')}</option>
      ${options.map((n) => html`<option value=${n} ?selected=${value === n}>${n}%</option>`)}
    </select>
    ${hint ? html`<p class="hint">${hint}</p>` : ''}
  </div>`;
}

/** Labelled read-only answer, skipped if empty. */
export function answer(label, value) {
  if (value == null || value === '' || (Array.isArray(value) && !value.length)) return '';
  return html`<div class="answer"><h2>${label}</h2><p class="entry-body">${value}</p></div>`;
}

const signed = (d) => (d > 0 ? `+${d}` : d < 0 ? `−${Math.abs(d)}` : '0');

/**
 * Before and after, one row per area. The hollow dot is the start, the filled dot is now;
 * the figures are written out, so the drawing is decorative.
 */
export function compareList(ctx, rows) {
  const { t } = ctx;
  return html`<ul class="compare">
    ${rows.map(({ name, before, now }) => {
      const d = now - before;
      const lo = Math.min(before, now);
      const change = d === 0 ? t('retest.noChange') : t(d > 0 ? 'retest.up' : 'retest.down', { n: Math.abs(d) });
      return html`<li>
        <div class="row">
          <span class="name">${name}</span>
          <span class="num"
            >${before}<span aria-hidden="true"> → </span><span class="sr-only"> ${t('retest.to')} </span>${now}
            <span class="change"><span aria-hidden="true">(${signed(d)})</span><span class="sr-only">, ${change}</span></span></span
          >
        </div>
        <div class="dumbbell" aria-hidden="true">
          <span class="track"></span>
          <span class="span" style=${styleMap({ left: `${lo}%`, width: `${Math.abs(d)}%` })}></span>
          <span class="dot" style=${styleMap({ left: `${before}%` })}></span>
          <span class="dot now" style=${styleMap({ left: `${now}%` })}></span>
        </div>
      </li>`;
    })}
  </ul>`;
}
