import { html } from '../../vendor/lit.js';
import { HARDER } from '../controller.js';

/** After Day 60: the same 60 days again, with each challenge starting one level harder. */
export function againScreen(ctx) {
  const { t, c } = ctx;
  const next = c.round + 1;
  const level = HARDER[c.state.profile?.defaultLevel] || 'hard';
  const start = async () => {
    if (ctx.ui.starting) return;
    ctx.setUi({ starting: true });
    const ok = await c.startNextRound();
    if (ok) ctx.nav('/today', { replace: true });
    else ctx.setUi({ starting: false });
  };
  return html`
    <p class="eyebrow">${t('again.eyebrow', { n: next })}</p>
    <h1 tabindex="-1">${t('again.title')}</h1>
    <p class="lead">${t('again.lead')}</p>
    <ul class="points">
      ${t('again.points').map((p) => html`<li>${p}</li>`)}
      <li>${level === 'hard' ? t('again.levelHard') : t('again.level', { level: t(`levels.${level}`) })}</li>
    </ul>
    <div class="actions">
      <button class="btn btn-primary" type="button" ?disabled=${!!ctx.ui.starting} @click=${start}>${t('again.start', { n: next })}</button>
      <button class="btn btn-secondary" type="button" @click=${() => ctx.back('/today')}>${t('again.notNow')}</button>
    </div>
  `;
}
