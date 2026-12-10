import { html, live } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { zeroToTen, researchLine, disclaimerNote, deleteControl, answer } from '../ui/parts.js';
import { formatDate } from '../core/dates.js';
import { askStats, ASK_OUTCOMES } from '../core/tools.js';

function boldnessName(c, n) {
  return c.content.asks.boldness.find((b) => b.value === n)?.name || String(n);
}

function stat(label, value) {
  return html`<div class="stat"><span class="stat-value num">${value}</span><span class="stat-label">${label}</span></div>`;
}

// ---------- the challenge ----------

export function rejectionsScreen(ctx) {
  const { t, c } = ctx;
  const asks = [...c.state.asks].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const s = askStats(asks);
  const level = ctx.ui.boldness || 1;
  const ideas = c.content.asks.ideas.filter((i) => i.boldness === level);
  return html`
    <h1 tabindex="-1">${t('asks.title')}</h1>
    <p class="lead">${t('asks.lead')}</p>
    <div class="actions">
      <a class="btn btn-primary" href=${ctx.href('/tools/rejections/new')} @click=${ctx.link('/tools/rejections/new')}>${icons.plus()} ${t('asks.new')}</a>
    </div>
    ${s.total
      ? html`<section class="section" aria-labelledby="asks-stats">
          <h2 id="asks-stats">${t('asks.statsTitle')}</h2>
          <div class="stat-row">${stat(t('asks.statAsks', { n: s.total }), s.total)} ${stat(t('asks.statNos', { n: s.no }), s.no)}</div>
          ${s.rated
            ? html`<p class="small">${t('asks.fearCompare', { n: s.rated, before: s.fearBefore, after: s.feltAfter })}</p>`
            : ''}
          ${s.pending ? html`<p class="small muted">${t('asks.pending', { n: s.pending })}</p>` : ''}
          <ul class="result-list">
            ${asks.map(
              (a) => html`<li>
                <a href=${ctx.href(`/tools/rejections/${a.id}`)} @click=${ctx.link(`/tools/rejections/${a.id}`)}>
                  <span class="meta">${formatDate(a.createdAt, ctx.locale)} · ${t(`asks.outcomes.${a.outcome}`)} · ${boldnessName(c, a.boldness)}</span>
                  <span class="title">${a.ask}</span>
                </a>
              </li>`,
            )}
          </ul>
        </section>`
      : ''}
    <section class="section" aria-labelledby="asks-ideas">
      <h2 id="asks-ideas">${t('asks.ideasTitle')}</h2>
      <div class="seg" role="group" aria-label=${t('asks.boldnessLabel')}>
        ${c.content.asks.boldness.map(
          (b) => html`<button type="button" aria-pressed=${String(level === b.value)} @click=${() => ctx.setUi({ boldness: b.value })}>
            ${b.value}<span class="sr-only">: ${b.name}</span>
          </button>`,
        )}
      </div>
      <p class="small muted" role="status">${boldnessName(c, level)}</p>
      <ul class="idea-list">
        ${ideas.map(
          (i) => html`<li>
            <span>${i.text}</span>
            <a class="btn btn-quiet btn-small" href=${ctx.href(`/tools/rejections/new/${i.id}`)} @click=${ctx.link(`/tools/rejections/new/${i.id}`)}
              >${t('asks.useIdea')}<span class="sr-only">: ${i.text}</span></a
            >
          </li>`,
        )}
      </ul>
    </section>
    <div class="notice section" role="note"><p>${c.content.asks.rules}</p></div>
    ${researchLine(ctx, c.content.asks.frameworkId)} ${disclaimerNote(ctx)}
  `;
}

// ---------- log or update an ask ----------

/** A new ask (optionally from an idea), or an update to one you logged before. */
export function askFormScreen(ctx, { ask = null, idea = null } = {}) {
  const { t, c } = ctx;
  const a = c.content.asks;
  // A working copy, so choices survive re-renders before saving.
  ctx.ui.f ??= ask
    ? { ...ask }
    : { ask: idea?.text || '', area: idea?.area || 'social', boldness: idea?.boldness ?? null, fearBefore: null, outcome: null, feltAfter: null };
  const f = ctx.ui.f;
  const errors = new Set(ctx.ui.errors || []);
  const set = (patch) => ctx.setUi({ f: Object.assign(f, patch) });
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.saving) return;
    ctx.setUi({ saving: true });
    try {
      const res = await c.saveAsk({ ...f, id: ask?.id });
      if (res.errors) {
        const first = res.errors[0];
        const focus = { ask: '#ask-text', boldness: '#boldness-1', fearBefore: '#fearBefore-0', outcome: '#outcome-yes' }[first];
        ctx.setUi({ errors: res.errors, focus });
        return;
      }
      ctx.back(ask ? `/tools/rejections/${ask.id}` : '/tools/rejections');
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  const err = (key) => (errors.has(key) ? html`<p class="error-text">${t(`asks.errors.${key}`)}</p>` : '');
  return html`
    <h1 tabindex="-1">${ask ? t('asks.editTitle') : t('asks.newTitle')}</h1>
    <p class="lead">${t('asks.formLead')}</p>
    <form @submit=${submit} novalidate>
      <div class="field">
        <label for="ask-text">${t('asks.askLabel')}</label>
        <textarea id="ask-text" rows="2" maxlength="300" .value=${live(f.ask || '')} @input=${(e) => (f.ask = e.target.value)}
          aria-invalid=${errors.has('ask') ? 'true' : 'false'}></textarea>
        ${err('ask')}
      </div>
      <div class="field">
        <label for="ask-area">${t('asks.areaLabel')}</label>
        <select id="ask-area" .value=${live(f.area)} @change=${(e) => (f.area = e.target.value)}>
          ${a.areas.map((ar) => html`<option value=${ar.id} ?selected=${f.area === ar.id}>${ar.name}</option>`)}
        </select>
      </div>
      <fieldset class="section">
        <legend class="label">${t('asks.boldnessLabel')}</legend>
        <div class="chips">
          ${a.boldness.map(
            (b) => html`<label class="chip">
              <input type="radio" id="boldness-${b.value}" name="boldness" .checked=${live(f.boldness === b.value)} @change=${() => set({ boldness: b.value })} />
              <span>${b.value} · ${b.name}</span>
            </label>`,
          )}
        </div>
        ${err('boldness')}
      </fieldset>
      <div class="section">
        ${zeroToTen(ctx, { name: 'fearBefore', legend: t('asks.fearLabel'), value: f.fearBefore, onChange: (n) => set({ fearBefore: n }) })}
        ${err('fearBefore')}
      </div>
      <fieldset class="section">
        <legend class="label">${t('asks.outcomeLabel')}</legend>
        <div class="chips">
          ${ASK_OUTCOMES.map(
            (o) => html`<label class="chip">
              <input type="radio" id="outcome-${o}" name="outcome" .checked=${live(f.outcome === o)} @change=${() => set({ outcome: o })} />
              <span>${t(`asks.outcomes.${o}`)}</span>
            </label>`,
          )}
        </div>
        ${err('outcome')}
      </fieldset>
      ${f.outcome && f.outcome !== 'pending'
        ? html`<div class="section">
              ${zeroToTen(ctx, { name: 'feltAfter', legend: t('asks.feltLabel'), value: f.feltAfter, onChange: (n) => set({ feltAfter: n }) })}
            </div>
            <div class="field">
              <label for="ask-learned">${t('asks.learnedLabel')}</label>
              <textarea id="ask-learned" rows="3" maxlength="2000" .value=${live(f.learned || '')} @input=${(e) => (f.learned = e.target.value)}></textarea>
            </div>`
        : f.outcome === 'pending'
          ? html`<p class="hint">${t('asks.pendingHint')}</p>`
          : ''}
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${t('tools.save')}</button>
      </div>
    </form>
  `;
}

// ---------- one ask ----------

export function askScreen(ctx, a) {
  const { t, c } = ctx;
  const remove = async () => {
    await c.deleteAsk(a.id);
    ctx.nav('/tools/rejections', { replace: true });
  };
  const area = c.content.asks.areas.find((x) => x.id === a.area)?.name;
  return html`
    <p class="eyebrow">${formatDate(a.createdAt, ctx.locale)} · ${area}</p>
    <h1 tabindex="-1">${a.ask}</h1>
    <p class="lead">${t(`asks.outcomes.${a.outcome}`)} · ${boldnessName(c, a.boldness)}</p>
    <div class="answers">
      ${answer(t('asks.fearLabel'), t('asks.outOf10', { n: a.fearBefore }))}
      ${a.feltAfter != null ? answer(t('asks.feltLabel'), t('asks.outOf10', { n: a.feltAfter })) : ''}
      ${answer(t('asks.learnedLabel'), a.learned)}
    </div>
    <div class="actions">
      <a class="btn btn-primary" href=${ctx.href(`/tools/rejections/${a.id}/edit`)} @click=${ctx.link(`/tools/rejections/${a.id}/edit`)}
        >${a.outcome === 'pending' ? t('asks.howItWent') : t('asks.edit')}</a
      >
      ${deleteControl(ctx, { onConfirm: remove })}
    </div>
  `;
}
