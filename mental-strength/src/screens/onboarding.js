import { html } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { regionSelect } from '../ui/parts.js';
import { regionInfo, primaryLine } from '../core/helplines.js';
import { nextStep } from '../core/onboarding.js';
import { wellbeingItems } from '../core/scoring.js';
import { DEFAULT_RHYTHM } from '../controller.js';

export const ADVANCE_MS = 250;

/** Save, then move to the next step without adding a history entry. */
async function go(ctx, path, patch) {
  if (patch) await ctx.c.updateDraft(patch);
  ctx.nav(nextStep(path, ctx.c.assessment, ctx.c.state.draft), { replace: true });
}

export function welcomeScreen(ctx) {
  const { t } = ctx;
  return html`
    <p class="eyebrow">${t('welcome.eyebrow')}</p>
    <h1 tabindex="-1">${t('welcome.title')}</h1>
    <p class="lead">${t('welcome.lead')}</p>
    <ul class="points">
      ${t('welcome.points').map((p) => html`<li>${p}</li>`)}
    </ul>
    <p>${t('welcome.body')}</p>
    <div class="actions">
      <button class="btn btn-primary" @click=${() => go(ctx, '/start', { welcomeSeen: true, region: ctx.c.state.region })}>
        ${t('welcome.cta')}
      </button>
    </div>
    <p class="link-row section">
      <a href=${ctx.href('/start/restore')} @click=${ctx.link('/start/restore')}>${t('welcome.restoreLink')}</a>
    </p>
  `;
}

export function consentScreen(ctx) {
  const { t, c } = ctx;
  const info = regionInfo(c.helplines, c.state.region);
  const line = primaryLine(info);
  const number = line?.phone?.label || line?.sms?.label;
  const crisis = info?.emergency
    ? t('consent.notCrisisBody', { emergency: info.emergency.label })
    : t('consent.notCrisisBodyNoNumber');
  const preview = line
    ? number
      ? t('consent.helplinePreview', { name: line.name, number })
      : t('consent.helplinePreviewNoNumber', { name: line.name })
    : '';
  return html`
    <h1 tabindex="-1">${t('consent.title')}</h1>
    <div class="blocks">
      <div class="card">
        <h2>${t('consent.notTherapyTitle')}</h2>
        <p>${t('consent.notTherapyBody')}</p>
      </div>
      <div class="card">
        <h2>${t('consent.notCrisisTitle')}</h2>
        <p>${crisis}</p>
      </div>
    </div>
    ${regionSelect(ctx, 'consent-region', t('consent.countryLabel'), { describedBy: 'consent-region-hint' })}
    <p class="hint" id="consent-region-hint" aria-live="polite">${preview ? `${preview}. ` : ''}${t('consent.countryHint')}</p>
    <div class="actions">
      <button class="btn btn-primary" @click=${async () => {
        await c.acceptDisclaimer();
        ctx.nav(nextStep('/start/consent', c.assessment, c.state.draft), { replace: true });
      }}>${t('consent.cta')}</button>
    </div>
  `;
}

export function howScreen(ctx) {
  const { t } = ctx;
  return html`
    <h1 tabindex="-1">${t('how.title')}</h1>
    <div class="blocks">
      ${t('how.points').map(
        (p) => html`<div class="card">
          <h2>${p.title}</h2>
          <p>${p.body}</p>
        </div>`,
      )}
    </div>
    <div class="actions">
      <button class="btn btn-primary" @click=${() => go(ctx, '/start/how', { howSeen: true })}>${t('how.cta')}</button>
    </div>
  `;
}

/** Buttons for one answer scale. Choosing one saves it and moves on after a short pause. */
export function answerOptions(ctx, { scale, current, label, onPick }) {
  return html`<div class="options" role="group" aria-label=${label}>
    ${scale.map(
      (s) => html`<button
        class="option"
        aria-pressed=${String(current === s.value)}
        ?disabled=${!!ctx.ui.advancing}
        @click=${() => onPick(s.value)}
      >
        <span>${s.label}</span>${current === s.value ? icons.check() : ''}
      </button>`,
    )}
  </div>`;
}

function pickAndAdvance(ctx, path, save) {
  return async (value) => {
    if (ctx.ui.advancing) return;
    ctx.setUi({ advancing: true });
    try {
      await save(value);
    } catch (e) {
      ctx.setUi({ advancing: false });
      throw e;
    }
    setTimeout(() => {
      // Only move on if the person is still on this question.
      if (ctx.currentPath() !== path) return;
      ctx.setUi({ advancing: false });
      ctx.nav(nextStep(path, ctx.c.assessment, ctx.c.state.draft), { replace: true });
    }, ADVANCE_MS);
  };
}

export function checkScreen(ctx, n) {
  const { t, c } = ctx;
  const a = c.assessment;
  const item = a.items[n - 1];
  const path = `/start/check/${n}`;
  const current = c.state.draft?.answers?.[item.id];
  return html`
    <p class="eyebrow">${t('check.progress', { n, total: a.items.length })}</p>
    <p class="muted" id="check-prompt">${a.prompt}</p>
    <h1 tabindex="-1" class="statement">${item.text}</h1>
    ${n === 1 ? html`<p class="hint">${t('check.hint')}</p>` : ''}
    ${answerOptions(ctx, {
      scale: a.scale,
      current,
      label: a.prompt,
      onPick: pickAndAdvance(ctx, path, (v) => c.setAnswer(item.id, v)),
    })}
  `;
}

export function wellbeingIntroScreen(ctx) {
  const { t, c } = ctx;
  return html`
    <h1 tabindex="-1">${t('wellbeing.title')}</h1>
    ${t('wellbeing.body').map((p) => html`<p>${p}</p>`)}
    <div class="actions">
      <button class="btn btn-primary" @click=${async () => {
        await c.chooseWellbeing('answer');
        ctx.nav(nextStep('/start/wellbeing', c.assessment, c.state.draft), { replace: true });
      }}>${t('wellbeing.cta')}</button>
      <button class="btn btn-secondary" @click=${async () => {
        await c.chooseWellbeing('skip');
        ctx.nav(nextStep('/start/wellbeing', c.assessment, c.state.draft), { replace: true });
      }}>${t('wellbeing.skip')}</button>
    </div>
  `;
}

export function wellbeingItemScreen(ctx, n) {
  const { t, c } = ctx;
  const w = c.assessment.wellbeing;
  const items = wellbeingItems(c.assessment);
  const item = items[n - 1];
  const path = `/start/wellbeing/${n}`;
  const current = c.state.draft?.wellbeing?.[item.id];
  return html`
    <p class="eyebrow">${t('wellbeing.progress', { n, total: items.length })}</p>
    <p class="muted">${w.stem}</p>
    <h1 tabindex="-1" class="statement">${item.text}</h1>
    ${answerOptions(ctx, {
      scale: w.scale,
      current,
      label: w.stem,
      onPick: pickAndAdvance(ctx, path, (v) => c.setWellbeingAnswer(item.id, v)),
    })}
  `;
}

export function noteScreen(ctx) {
  const { t, c } = ctx;
  return html`
    <h1 tabindex="-1">${t('note.title')}</h1>
    ${t('note.body').map((p) => html`<p>${p}</p>`)}
    <div class="card card-soft">
      <p><strong>${c.content.safety.messages.supportQuote}</strong></p>
    </div>
    <div class="actions">
      <button class="btn btn-primary" @click=${() => go(ctx, '/start/note', { noteSeen: true })}>${t('note.cta')}</button>
      <a class="btn btn-secondary" href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('note.helpLink')}</a>
    </div>
  `;
}

export function rhythmScreen(ctx) {
  const { t, c } = ctx;
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.saving) return;
    const form = new FormData(e.target);
    ctx.setUi({ saving: true });
    try {
      await c.completeOnboarding({
        morning: form.get('morning'),
        evening: form.get('evening'),
        ifThen: form.get('ifThen'),
      });
      ctx.onOnboarded();
      ctx.nav('/today', { replace: true });
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  return html`
    <h1 tabindex="-1">${t('rhythm.title')}</h1>
    <p class="lead">${t('rhythm.lead')}</p>
    <form @submit=${submit}>
      <div class="field">
        <label for="rhythm-morning">${t('rhythm.morningLabel')}</label>
        <input id="rhythm-morning" name="morning" type="time" required .value=${DEFAULT_RHYTHM.morning} />
      </div>
      <div class="field">
        <label for="rhythm-evening">${t('rhythm.eveningLabel')}</label>
        <input id="rhythm-evening" name="evening" type="time" required .value=${DEFAULT_RHYTHM.evening}
          aria-describedby="rhythm-times-hint" />
        <p class="hint" id="rhythm-times-hint">${t('rhythm.remindersHint')}</p>
      </div>
      <div class="field">
        <label for="rhythm-ifthen">${t('rhythm.ifThenLabel')}</label>
        <input id="rhythm-ifthen" name="ifThen" type="text" maxlength="200" autocomplete="off"
          placeholder=${t('rhythm.ifThenPlaceholder')} aria-describedby="rhythm-ifthen-hint" />
        <p class="hint" id="rhythm-ifthen-hint">${t('rhythm.ifThenHint')}</p>
      </div>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${t('rhythm.cta')}</button>
      </div>
    </form>
  `;
}
