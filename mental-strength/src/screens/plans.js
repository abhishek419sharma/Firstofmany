import { html, live } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { researchLine, disclaimerNote, deleteControl, answer } from '../ui/parts.js';
import { formatDate, addDays } from '../core/dates.js';
import { planTitle } from '../core/tools.js';

// Plan cards are described in content/en/plans.json: each kind lists its fields, and this file
// draws a form and a card for any of them.

const kindsInOrder = (c) => c.content.plans.order.map((id) => [id, c.content.plans.kinds[id]]).filter(([, k]) => k);

/** "If… (the obstacle)" → "If", for writing a pair as a sentence. */
const lead = (label) => String(label || '').replace(/\s*\(.*\)\s*$/, '').replace(/…$/, '').trim();

function pairSentence(field, p) {
  const a = p.a || '…';
  const b = p.b || '…';
  const s = `${lead(field.a)} ${a}, ${lead(field.b)} ${b}`;
  return /[.?!”’]$/.test(s) ? s : `${s}.`;
}

/** The 7 days a promise tracker covers, from the day the card was made. */
function trackerDates(start, n = 7) {
  return Array.from({ length: n }, (_, i) => addDays(start, i));
}

function shortDate(date, locale) {
  try {
    return new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(`${date}T12:00:00`));
  } catch {
    return date;
  }
}

/** "If-then plan · From Day 5": the kind (when the card has its own title) and the day it was made. */
function cardMeta(ctx, kind, plan) {
  return [kind.titleField ? kind.name : '', plan.day ? ctx.t('plans.fromDay', { n: plan.day }) : ''].filter(Boolean).join(' · ');
}

// ---------- list ----------

export function plansScreen(ctx) {
  const { t, c } = ctx;
  const list = c.state.plans
    .filter((p) => p.kind !== 'ladder' && c.planKind(p.kind))
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  return html`
    <h1 tabindex="-1">${t('plans.title')}</h1>
    <p class="lead">${t('plans.lead')}</p>
    <div class="actions">
      <a class="btn btn-primary" href=${ctx.href('/tools/plans/new')} @click=${ctx.link('/tools/plans/new')}>${icons.plus()} ${t('plans.new')}</a>
    </div>
    ${list.length
      ? html`<ul class="result-list section">
          ${list.map((p) => {
            const kind = c.planKind(p.kind);
            const meta = cardMeta(ctx, kind, p);
            return html`<li>
              <a href=${ctx.href(`/tools/plans/${p.id}`)} @click=${ctx.link(`/tools/plans/${p.id}`)}>
                ${meta ? html`<span class="meta">${meta}</span>` : ''}
                <span class="title">${planTitle(kind, p)}</span>
              </a>
            </li>`;
          })}
        </ul>`
      : html`<p class="section muted">${t('plans.empty')}</p>`}
    ${disclaimerNote(ctx)}
  `;
}

export function planKindsScreen(ctx) {
  const { t, c } = ctx;
  return html`
    <h1 tabindex="-1">${t('plans.chooseTitle')}</h1>
    <p class="lead">${t('plans.chooseLead')}</p>
    <ul class="result-list">
      ${kindsInOrder(c)
        .filter(([id]) => id !== 'ladder')
        .map(([id, k]) => {
          const existing = k.single ? c.plansOfKind(id)[0] : null;
          const path = existing ? `/tools/plans/${existing.id}` : `/tools/plans/new/${id}`;
          return html`<li>
            <a href=${ctx.href(path)} @click=${ctx.link(path)}>
              ${existing ? html`<span class="meta">${t('plans.haveOne')}</span>` : ''}
              <span class="title">${k.name}</span>
              <span class="preview">${k.about}</span>
            </a>
          </li>`;
        })}
    </ul>
  `;
}

// ---------- the form ----------

function rowsFor(ctx, field, values) {
  ctx.ui.rows ??= {};
  return Math.min(field.max || 10, Math.max(field.min || 1, ctx.ui.rows[field.id] ?? 0, (values || []).length));
}

function addRow(ctx, field, n) {
  ctx.setUi({ rows: { ...ctx.ui.rows, [field.id]: n + 1 }, focus: `#pf-${field.id}-${n}${field.type === 'pairs' ? '-a' : ''}` });
}

function fieldInput(ctx, kind, field, p, startDate) {
  const { t, c } = ctx;
  const id = `pf-${field.id}`;
  const hint = field.hint ? html`<p class="hint" id="${id}-hint">${field.hint}</p>` : '';
  switch (field.type) {
    case 'text':
      return html`<div class="field">
        <label for=${id}>${field.label}</label>
        <input id=${id} type="text" maxlength=${field.max || 300} autocomplete="off" placeholder=${field.placeholder || ''}
          aria-describedby=${field.hint ? `${id}-hint` : ''} .value=${live(p[field.id] || '')} @input=${(e) => (p[field.id] = e.target.value)} />
        ${hint}
      </div>`;
    case 'textarea':
      return html`<div class="field">
        <label for=${id}>${field.label}</label>
        <textarea id=${id} rows="3" maxlength=${field.max || 2000} placeholder=${field.placeholder || ''}
          aria-describedby=${field.hint ? `${id}-hint` : ''} .value=${live(p[field.id] || '')} @input=${(e) => (p[field.id] = e.target.value)}></textarea>
        ${hint}
      </div>`;
    case 'list': {
      const list = (p[field.id] ||= []);
      const n = rowsFor(ctx, field, list);
      return html`<fieldset class="section">
        <legend class="label">${field.label}</legend>
        ${hint}
        ${Array.from(
          { length: n },
          (_, i) => html`<div class="field compact">
            <label class="sr-only" for="${id}-${i}">${t('plans.itemN', { label: field.label, n: i + 1 })}</label>
            <input id="${id}-${i}" type="text" maxlength="300" autocomplete="off" placeholder=${i === 0 ? field.placeholder || '' : ''}
              .value=${live(list[i] || '')} @input=${(e) => (list[i] = e.target.value)} />
          </div>`,
        )}
        ${n < (field.max || 10) ? html`<button type="button" class="btn btn-quiet btn-small" @click=${() => addRow(ctx, field, n)}>${icons.plus()} ${t('plans.addLine')}</button>` : ''}
      </fieldset>`;
    }
    case 'pairs': {
      const list = (p[field.id] ||= []);
      const n = rowsFor(ctx, field, list);
      const setPart = (i, part, value) => {
        list[i] = { a: '', b: '', ...(list[i] || {}), [part]: value };
      };
      return html`<fieldset class="section">
        <legend class="label">${field.label}</legend>
        ${hint}
        ${Array.from(
          { length: n },
          (_, i) => html`<div class="pair" role="group" aria-label=${t('plans.itemN', { label: field.label, n: i + 1 })}>
            <div class="field compact">
              <label for="${id}-${i}-a">${field.a}</label>
              <input id="${id}-${i}-a" type="text" maxlength="300" autocomplete="off" placeholder=${i === 0 ? field.aPlaceholder || '' : ''}
                .value=${live(list[i]?.a || '')} @input=${(e) => setPart(i, 'a', e.target.value)} />
            </div>
            <div class="field compact">
              <label for="${id}-${i}-b">${field.b}</label>
              <input id="${id}-${i}-b" type="text" maxlength="300" autocomplete="off" placeholder=${i === 0 ? field.bPlaceholder || '' : ''}
                .value=${live(list[i]?.b || '')} @input=${(e) => setPart(i, 'b', e.target.value)} />
            </div>
          </div>`,
        )}
        ${n < (field.max || 10) ? html`<button type="button" class="btn btn-quiet btn-small" @click=${() => addRow(ctx, field, n)}>${icons.plus()} ${t('plans.addPair')}</button>` : ''}
      </fieldset>`;
    }
    case 'pattern':
      return html`<fieldset class="section">
        <legend class="label">${field.label}</legend>
        <div class="choice-cards">
          ${c.content.sos.breathe.patterns.map(
            (pt) => html`<label class="choice">
              <input type="radio" name=${id} .checked=${live(p[field.id] === pt.id)} @change=${() => ctx.setUi({ p: Object.assign(p, { [field.id]: pt.id }) })} />
              <span><span class="choice-title">${pt.name}</span>${pt.about}</span>
            </label>`,
          )}
        </div>
      </fieldset>`;
    case 'values':
      return valuesInput(ctx, field, p);
    case 'tracker': {
      const days = new Set(p[field.id] || []);
      const toggle = (date, on) => {
        if (on) days.add(date);
        else days.delete(date);
        ctx.setUi({ p: Object.assign(p, { [field.id]: [...days].sort() }) });
      };
      return trackerInput(ctx, field, days, startDate, toggle);
    }
    default:
      return '';
  }
}

/** Ticks follow what's saved, not the box, so a redraw in between can't flip one the wrong way. */
function trackerInput(ctx, field, days, startDate, toggle) {
  return html`<fieldset class="section">
    <legend class="label">${field.label}</legend>
    <div class="tracker">
      ${trackerDates(startDate, field.days || 7).map(
        (d) => html`<label class="chip">
          <input type="checkbox" .checked=${live(days.has(d))} @input=${() => toggle(d, !days.has(d))} /><span>${shortDate(d, ctx.locale)}</span>
        </label>`,
      )}
    </div>
  </fieldset>`;
}

function valuesInput(ctx, field, p) {
  const { t, c } = ctx;
  const all = c.content.values.values;
  const chosen = (p[field.id] ||= []);
  const max = field.max || 3;
  const isOn = (id) => chosen.some((v) => v.id === id);
  const toggle = (id) => {
    const next = isOn(id) ? chosen.filter((v) => v.id !== id) : chosen.length < max ? [...chosen, { id, why: '', lived: null }] : chosen;
    ctx.setUi({ p: Object.assign(p, { [field.id]: next }) });
  };
  return html`<fieldset class="section">
    <legend class="label">${field.label}</legend>
    <p class="hint" role="status">${chosen.length >= max ? t('plans.valuesFull', { max }) : t('plans.valuesChosen', { n: chosen.length, max })}</p>
    <div class="chips value-chips">
      ${all.map(
        (v) => html`<button type="button" class="chip-btn" aria-pressed=${String(isOn(v.id))} ?disabled=${!isOn(v.id) && chosen.length >= max}
          title=${v.about} @click=${() => toggle(v.id)}>
          ${v.name}<span class="sr-only">: ${v.about}</span>
        </button>`,
      )}
    </div>
    ${chosen.map((v) => {
      const def = all.find((x) => x.id === v.id);
      return html`<div class="card value-card">
        <h2>${def?.name}</h2>
        <p class="small muted">${def?.about}</p>
        <div class="field compact">
          <label for="pf-why-${v.id}">${t('plans.valueWhy')}</label>
          <input id="pf-why-${v.id}" type="text" maxlength="300" autocomplete="off" .value=${live(v.why || '')} @input=${(e) => (v.why = e.target.value)} />
        </div>
        <div class="field compact">
          <label for="pf-lived-${v.id}">${t('plans.valueLived')}</label>
          <select id="pf-lived-${v.id}" .value=${live(v.lived ? String(v.lived) : '')} @change=${(e) => (v.lived = e.target.value ? Number(e.target.value) : null)}>
            <option value="">${t('tools.notRated')}</option>
            ${Array.from({ length: 10 }, (_, i) => i + 1).map((n) => html`<option value=${n} ?selected=${v.lived === n}>${n}</option>`)}
          </select>
        </div>
      </div>`;
    })}
  </fieldset>`;
}

/** A new card (optionally made on a day of the journey) or an edit of one. */
export function planFormScreen(ctx, { kindId, plan = null, day = null }) {
  const { t, c } = ctx;
  const kind = c.planKind(kindId);
  ctx.ui.p ??= structuredClone(plan?.data || {});
  const p = ctx.ui.p;
  const startDate = plan?.createdOn || c.today();
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.saving) return;
    ctx.setUi({ saving: true });
    try {
      const res = await c.savePlan({ id: plan?.id, kind: kindId, day: day?.day, data: p });
      if (res.error) {
        ctx.setUi({ empty: true, focus: '#plan-error' });
        return;
      }
      // Back to where you started: the day's challenge, or the card you were editing.
      if (plan) ctx.back(`/tools/plans/${plan.id}`);
      else if (day) ctx.back(`/day/${day.day}/act`);
      else ctx.nav(`/tools/plans/${res.plan.id}`, { replace: true });
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  return html`
    ${day ? html`<p class="eyebrow">${t('plans.dayEyebrow', { n: day.day })}</p>` : ''}
    <h1 tabindex="-1">${plan ? t('plans.editTitle', { name: kind.name }) : kind.name}</h1>
    <p class="lead">${kind.about}</p>
    ${kind.note ? html`<div class="notice" role="note"><p>${kind.note}</p></div>` : ''}
    <form @submit=${submit} @input=${() => ctx.ui.empty && ctx.setUi({ empty: false })} novalidate>
      ${kind.fields.map((f) => fieldInput(ctx, kind, f, p, startDate))}
      ${ctx.ui.empty ? html`<p class="error-text" id="plan-error" tabindex="-1">${t('plans.emptyError')}</p>` : ''}
      <p class="hint">${t('plans.private')}</p>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${t('tools.save')}</button>
      </div>
    </form>
    ${researchLine(ctx, kind.frameworkId)}
  `;
}

// ---------- one card ----------

function fieldView(ctx, kind, field, plan) {
  const { t, c } = ctx;
  const v = plan.data[field.id];
  switch (field.type) {
    case 'text':
    case 'textarea':
      return field.id === kind.titleField ? '' : answer(field.label, v);
    case 'list':
      return v?.length
        ? html`<div class="answer"><h2>${field.label}</h2><ul class="points">${v.map((x) => html`<li>${x}</li>`)}</ul></div>`
        : '';
    case 'pairs':
      return v?.length
        ? html`<div class="answer"><h2>${field.label}</h2><ul class="points">${v.map((x) => html`<li>${pairSentence(field, x)}</li>`)}</ul></div>`
        : '';
    case 'pattern':
      return answer(field.label, c.content.sos.breathe.patterns.find((x) => x.id === v)?.name);
    case 'values':
      return v?.length
        ? html`<div class="answer">
            <h2>${field.label}</h2>
            <ul class="points">
              ${v.map((x) => {
                const name = c.content.values.values.find((y) => y.id === x.id)?.name || x.id;
                return html`<li>
                  <strong>${name}</strong>${x.why ? html`: ${x.why}` : ''}
                  ${x.lived ? html`<span class="muted"> · ${t('plans.livedSummary', { n: x.lived })}</span>` : ''}
                </li>`;
              })}
            </ul>
          </div>`
        : '';
    case 'tracker': {
      const days = new Set(v || []);
      return trackerInput(ctx, field, days, plan.createdOn || plan.createdAt.slice(0, 10), (date, on) => c.setPlanDay(plan.id, field.id, date, on));
    }
    default:
      return '';
  }
}

export function planScreen(ctx, plan) {
  const { t, c } = ctx;
  const kind = c.planKind(plan.kind);
  const remove = async () => {
    await c.deletePlan(plan.id);
    ctx.nav('/tools/plans', { replace: true });
  };
  const meta = cardMeta(ctx, kind, plan);
  return html`
    ${meta ? html`<p class="eyebrow">${meta}</p>` : ''}
    <h1 tabindex="-1">${planTitle(kind, plan)}</h1>
    ${kind.titleField ? '' : html`<p class="lead">${kind.about}</p>`}
    ${kind.note ? html`<div class="notice" role="note"><p>${kind.note}</p></div>` : ''}
    <div class="answers">${kind.fields.map((f) => fieldView(ctx, kind, f, plan))}</div>
    <p class="small muted">${t('plans.updated', { date: formatDate(plan.updatedAt, ctx.locale) })}</p>
    <div class="actions">
      <a class="btn btn-primary" href=${ctx.href(`/tools/plans/${plan.id}/edit`)} @click=${ctx.link(`/tools/plans/${plan.id}/edit`)}>${t('plans.edit')}</a>
      ${deleteControl(ctx, { onConfirm: remove })}
    </div>
    ${researchLine(ctx, kind.frameworkId)}
  `;
}
