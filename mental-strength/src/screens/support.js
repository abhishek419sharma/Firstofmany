import { html } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { regionSelect, disclaimerNote } from '../ui/parts.js';
import { lineCard } from './help.js';
import { regionInfo, telHref } from '../core/helplines.js';

/**
 * Finding support: the non-urgent side of help, for when things have been hard for a while.
 * Reached from the support card and from "I've been struggling". Get help now is one tap away.
 */
export function supportScreen(ctx) {
  const { t, c } = ctx;
  const info = regionInfo(c.helplines, c.state.region);
  const contact = c.state.profile?.trustedContact;
  const struggling = c.struggling();
  const quote = c.content.safety?.messages?.supportQuote;
  const removeCard = async () => {
    await c.clearStruggling();
    ctx.setUi({ removed: true });
  };
  const option = (id) => html`<section class="section" aria-labelledby="support-${id}">
    <h2 id="support-${id}">${t(`support.${id}Title`)}</h2>
    <p>${t(`support.${id}Body`)}</p>
  </section>`;
  return html`
    <h1 tabindex="-1">${t('support.title')}</h1>
    ${struggling ? html`<p class="lead">${t('support.thanks')}</p>` : ''}
    ${quote ? html`<blockquote class="frame">${quote}</blockquote>` : ''}
    <p>${t('support.lead')}</p>
    ${option('doctor')} ${option('therapy')} ${option('work')}

    <section class="section" aria-labelledby="support-lines">
      <h2 id="support-lines">${t('support.linesTitle')}</h2>
      ${regionSelect(ctx, 'support-region', t('help.countryLabel'), { compact: true })}
      <div class="stack">${(info?.lines || []).map((line) => lineCard(ctx, line))}</div>
    </section>

    ${c.onboarded
      ? html`<section class="section" aria-labelledby="support-trusted">
          <h2 id="support-trusted">${t('support.trustedTitle')}</h2>
          ${contact
            ? html`<a class="btn btn-secondary" href=${telHref(contact.phone)}>${icons.heart()} ${t('help.trustedCall', { name: contact.name })}</a>`
            : html`<p class="hint">${t('help.trustedHint')}</p>
                <p class="link-row"><a href=${ctx.href('/settings')} @click=${ctx.link('/settings')}>${t('help.trustedAdd')}</a></p>`}
        </section>`
      : ''}

    <section class="section card" aria-labelledby="support-urgent">
      <h2 id="support-urgent">${t('support.urgentTitle')}</h2>
      <p>${t('support.urgentBody')}</p>
      <a class="btn btn-sos" href=${ctx.href('/help')} @click=${ctx.link('/help')}>${icons.phone()} ${t('support.urgentButton')}</a>
    </section>

    ${struggling
      ? html`<section class="section" aria-labelledby="support-better">
          <h2 id="support-better">${t('support.betterTitle')}</h2>
          <p>${t('support.betterBody')}</p>
          <button type="button" class="btn btn-secondary" @click=${removeCard}>${t('support.betterButton')}</button>
        </section>`
      : ''}
    <p class="small" role="status">${ctx.ui.removed ? t('support.betterDone') : ''}</p>
    ${disclaimerNote(ctx)}
  `;
}
