import { html } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { regionSelect, disclaimerNote } from '../ui/parts.js';
import { regionInfo, telHref, smsHref, FIND_A_HELPLINE_URL } from '../core/helplines.js';
import { formatDate } from '../core/dates.js';

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function externalLink(ctx, url, text, cls = '') {
  return html`<a class=${cls} href=${url} target="_blank" rel="noopener noreferrer"
    >${text} ${icons.external()}<span class="sr-only"> ${ctx.t('help.opensNewTab')}</span></a
  >`;
}

export function lineCard(ctx, line) {
  const { t } = ctx;
  const hasContact = line.phone || line.sms;
  return html`<div class="card line">
    <h3>${line.name}</h3>
    ${line.about ? html`<p class="about">${line.about}</p>` : ''}
    ${line.hours ? html`<p class="hours">${line.hours}</p>` : ''}
    ${hasContact
      ? html`<div class="btn-row">
          ${line.phone
            ? html`<a class="btn btn-primary" href=${telHref(line.phone.dial)}
                >${icons.phone()} ${t('help.call', { number: line.phone.label })}</a
              >`
            : ''}
          ${line.sms
            ? html`<a class="btn btn-secondary" href=${smsHref(line.sms.dial)}
                >${icons.message()} ${t('help.text', { number: line.sms.label })}</a
              >`
            : ''}
        </div>`
      : line.url
        ? html`<div class="btn-row">${externalLink(ctx, line.url, hostOf(line.url), 'btn btn-primary')}</div>`
        : ''}
    ${line.altPhone
      ? html`<p class="small link-row"><a href=${telHref(line.altPhone.dial)}>${t('help.callAlt', { number: line.altPhone.label })}</a></p>`
      : ''}
    ${hasContact && line.url ? html`<p class="small link-row">${externalLink(ctx, line.url, hostOf(line.url))}</p>` : ''}
  </div>`;
}

/**
 * Get help now. Works before onboarding and even if content files fail to load
 * (helplines and these strings have built-in fallbacks).
 */
export function helpScreen(ctx) {
  const { t, c } = ctx;
  const info = regionInfo(c.helplines, c.state.region);
  const contact = c.state.profile?.trustedContact;
  const verified = c.helplines.verifiedOn;
  return html`
    <h1 tabindex="-1">${t('help.title')}</h1>
    <p class="lead">${t('help.lead')}</p>
    ${regionSelect(ctx, 'help-region', t('help.countryLabel'), { compact: true })}

    <section class="section card" aria-labelledby="help-emergency">
      <h2 id="help-emergency">${t('help.emergencyTitle')}</h2>
      <p>${t('help.emergencyBody')}</p>
      ${info?.emergency
        ? html`<a class="btn btn-sos" href=${telHref(info.emergency.dial)}
            >${icons.phone()} ${t('help.emergencyCall', { number: info.emergency.label })}</a
          >`
        : html`<p><strong>${t('help.emergencyNone')}</strong></p>`}
    </section>

    <section class="section" aria-labelledby="help-lines">
      <h2 id="help-lines">${t('help.linesTitle')}</h2>
      <div class="stack">${(info?.lines || []).map((line) => lineCard(ctx, line))}</div>
    </section>

    ${c.onboarded
      ? html`<section class="section card" aria-labelledby="help-trusted">
          <h2 id="help-trusted">${t('help.trustedTitle')}</h2>
          ${contact
            ? html`<a class="btn btn-secondary" href=${telHref(contact.phone)}
                >${icons.heart()} ${t('help.trustedCall', { name: contact.name })}</a
              >`
            : html`<p class="hint">${t('help.trustedHint')}</p>
                <p class="link-row"><a href=${ctx.href('/settings')} @click=${ctx.link('/settings')}>${t('help.trustedAdd')}</a></p>`}
        </section>`
      : ''}

    <div class="section">
      ${info?.region !== 'OTHER'
        ? html`<p class="small">${t('help.elsewhere')} ${externalLink(ctx, FIND_A_HELPLINE_URL, 'findahelpline.com')}.</p>`
        : ''}
      ${verified ? html`<p class="small muted">${t('help.verified', { date: formatDate(verified, ctx.locale) })}</p>` : ''}
    </div>

    <div class="actions">
      <button class="btn btn-secondary" @click=${() => ctx.back(ctx.homePath())}>${t('help.safe')}</button>
    </div>
    ${disclaimerNote(ctx)}
  `;
}
