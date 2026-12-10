import { html } from '../../vendor/lit.js';
import { meterList, pillarNames } from '../ui/parts.js';
import { extremes } from '../core/scoring.js';
import { formatDate } from '../core/dates.js';

/**
 * The 4C scores. During onboarding they come from the draft and end with Continue;
 * afterwards they show the latest saved check.
 */
export function resultsScreen(ctx, { onboarding }) {
  const { t, c } = ctx;
  const a = c.assessment;
  const latest = c.latestAssessment;
  const { scores, overall } = onboarding ? c.draftScores() : latest || {};
  if (!scores) return html`<h1 tabindex="-1">${t('results.titleLater')}</h1>`;
  const ex = extremes(scores, a.pillarOrder);
  const next = async () => {
    await c.updateDraft({ resultsSeen: true });
    ctx.nav('/start/rhythm', { replace: true });
  };
  return html`
    <h1 tabindex="-1">${onboarding ? t('results.title') : t('results.titleLater')}</h1>
    <p class="lead">${t('results.lead')}</p>
    ${!onboarding && latest?.date ? html`<p class="muted small">${t('results.takenOn', { date: formatDate(latest.date, ctx.locale) })}</p>` : ''}
    <div class="card">
      <p class="overall">
        <span class="big num">${overall ?? '–'}</span>
        <span class="muted">${t('results.outOf')} · ${t('results.overall')}</span>
      </p>
      ${meterList(ctx, scores)}
    </div>
    <div class="section">
      ${ex.allEqual
        ? html`<p>${t('results.allEqual')}</p>`
        : html`<p>${t('results.strongest', { pillars: pillarNames(ctx, ex.strongest) })}</p>
            <p>${t('results.growth', { pillars: pillarNames(ctx, ex.growth) })}</p>`}
      <p class="muted">${t('results.mirror')}</p>
      <p class="muted small">${t('results.about')}</p>
    </div>
    ${onboarding
      ? html`<div class="actions"><button class="btn btn-primary" @click=${next}>${t('results.cta')}</button></div>`
      : ''}
  `;
}
