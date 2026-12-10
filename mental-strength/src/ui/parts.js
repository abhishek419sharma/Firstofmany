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
