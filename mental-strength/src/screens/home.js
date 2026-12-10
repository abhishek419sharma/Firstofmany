import { html } from '../../vendor/lit.js';
import { meterList } from '../ui/parts.js';
import { formatTime } from '../core/dates.js';

/** Install help: Android/desktop Chrome gives us a prompt event; on iPhone we explain the Share menu. */
function installCard(ctx) {
  const { t, host } = ctx;
  if (!host.installPrompt || host.isStandalone()) return '';
  if (host.installEvent) {
    return html`<div class="card">
      <h2>${t('home.installTitle')}</h2>
      <p>${t('home.installBody')}</p>
      <button class="btn btn-secondary" @click=${() => host.promptInstall()}>${t('home.installButton')}</button>
    </div>`;
  }
  if (host.isIos()) {
    return html`<div class="card">
      <h2>${t('home.installTitle')}</h2>
      <p>${t('home.installIos')}</p>
    </div>`;
  }
  return '';
}

/** Phase 1 home: confirms setup and shows the starting point until the daily journey arrives. */
export function todayScreen(ctx) {
  const { t, c } = ctx;
  const p = c.state.profile;
  const latest = c.latestAssessment;
  return html`
    <h1 tabindex="-1">${t('home.title')}</h1>
    <p class="lead">${t('home.lead')}</p>
    <div class="stack">
      <div class="card card-soft">
        <p class="eyebrow">${t('home.dayEyebrow')}</p>
        <h2>${t('home.dayTitle')}</h2>
        <p>${t('home.dayBody')}</p>
      </div>
      ${c.latestFlagged()
        ? html`<div class="card">
            <h2>${t('home.supportTitle')}</h2>
            <p>${t('home.supportBody')}</p>
            <p><strong>${c.content.safety.messages.supportQuote}</strong></p>
            <a class="btn btn-secondary" href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('home.supportLink')}</a>
          </div>`
        : ''}
      ${latest
        ? html`<div class="card">
            <div class="row">
              <h2>${t('home.scoresTitle')}</h2>
              <a href=${ctx.href('/results')} @click=${ctx.link('/results')}>${t('home.seeDetails')}</a>
            </div>
            ${meterList(ctx, latest.scores, { compact: true })}
          </div>`
        : ''}
      <div class="card">
        <div class="row">
          <h2>${t('home.rhythmTitle')}</h2>
          <a href=${ctx.href('/settings')} @click=${ctx.link('/settings')}>${t('home.change')}</a>
        </div>
        <p>
          ${t('home.morning')}: <strong class="num">${formatTime(p.reminders.morning, ctx.locale)}</strong> ·
          ${t('home.evening')}: <strong class="num">${formatTime(p.reminders.evening, ctx.locale)}</strong>
        </p>
        ${p.ifThen ? html`<p>${t('home.plan')}: “${p.ifThen}”</p>` : ''}
      </div>
      ${installCard(ctx)}
    </div>
  `;
}
