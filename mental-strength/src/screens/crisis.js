import { html } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { lineCard } from './help.js';
import { regionInfo, telHref } from '../core/helplines.js';

/**
 * The support message shown when something you wrote, or a very low mood, suggests you might be
 * struggling. It never blocks what you were doing: your words are already saved. Only the fact
 * that it was shown (and what you chose) is recorded, never the text.
 */
export function crisisOverlay(ctx) {
  const { t, c } = ctx;
  const alert = c.state.alert;
  if (!alert) return '';
  const messages = c.content.safety?.messages || {};
  const crisis = alert.level === 'crisis';
  const title = (crisis ? messages.crisisTitle : messages.distressTitle) || t('crisis.title');
  const body = (crisis ? messages.crisisBody : alert.source === 'mood' ? messages.lowMoodBody : messages.distressBody) || t('crisis.body');
  const info = regionInfo(c.helplines, c.state.region);
  const lines = (info?.lines || []).slice(0, 2);
  const contact = c.state.profile?.trustedContact;
  // Tapping any call or text link counts as reaching out.
  const onClick = (e) => {
    const a = e.target.closest?.('a[href^="tel:"], a[href^="sms:"]');
    if (a) c.noteAlertResponse('called');
  };
  const moreHelp = async (e) => {
    e.preventDefault();
    await c.dismissAlert('viewed-help');
    ctx.nav('/help');
  };
  const breathe = async (e) => {
    e.preventDefault();
    await c.dismissAlert('opened-sos');
    ctx.nav('/sos/breathe');
  };
  return html`<div class="overlay crisis" role="dialog" aria-modal="true" aria-labelledby="crisis-title" @click=${onClick}>
    <div class="overlay-inner">
      <h1 id="crisis-title" tabindex="-1">${title}</h1>
      <p class="lead">${body}</p>
      ${crisis && info?.emergency
        ? html`<div class="card">
            <h2>${t('help.emergencyTitle')}</h2>
            <p>${t('help.emergencyBody')}</p>
            <a class="btn btn-sos" href=${telHref(info.emergency.dial)}>${icons.phone()} ${t('help.emergencyCall', { number: info.emergency.label })}</a>
          </div>`
        : ''}
      <section class="section" aria-labelledby="crisis-lines">
        <h2 id="crisis-lines">${t('help.linesTitle')}</h2>
        <div class="stack">${lines.map((line) => lineCard(ctx, line))}</div>
      </section>
      ${contact
        ? html`<div class="section">
            <a class="btn btn-secondary" href=${telHref(contact.phone)}>${icons.heart()} ${t('help.trustedCall', { name: contact.name })}</a>
          </div>`
        : ''}
      <p class="section link-row"><a href=${ctx.href('/help')} @click=${moreHelp}>${t('crisis.moreHelp')}</a></p>
      <p class="link-row"><a href=${ctx.href('/sos/breathe')} @click=${breathe}>${t('crisis.breathe')}</a></p>
      <div class="actions">
        <button class="btn btn-primary" @click=${() => c.dismissAlert('continued')}>${t('crisis.continue')}</button>
      </div>
      <p class="footer-note">${t('crisis.privacy')}</p>
    </div>
  </div>`;
}
