import { html } from '../../vendor/lit.js';

// Multi-step tools (Criticism Decoder, Thought Record). Each step is its own route, so the top
// bar's Back goes to the previous step, as in the baseline check. Answers are kept as a draft:
// saved whenever a field changes, so leaving and coming back loses nothing.

export const WIZARDS = {
  decoder: { tool: 'decoder', steps: 6, base: '/tools/decoder' },
  thought: { tool: 'thought', steps: 7, base: '/tools/thought-record' },
};

export const stepPath = (w, n) => `${w.base}/step/${n}`;

const isText = (el) => el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'search'));

/** Step 1 is always open; later steps once the draft has reached them. */
export function stepAllowed(c, w, n) {
  if (!(Number.isInteger(n) && n >= 1 && n <= w.steps)) return false;
  return n === 1 || (c.toolDraft(w.tool)?.reached || 1) >= n;
}

/** Where to resume: the furthest step reached. */
export function resumeStep(c, w) {
  return stepPath(w, Math.min(w.steps, c.toolDraft(w.tool)?.reached || 1));
}

export function previousStep(w, n) {
  return n > 1 ? stepPath(w, n - 1) : null;
}

export function stepProgress(w, n) {
  return (n - 1) / w.steps;
}

/**
 * One step: its title, lead and fields, and Next (or Save on the last step).
 * read(formData) returns this step's answers; check(data) returns { error, focus } if a required
 * answer is missing; onSave() runs after the last step is stored in the draft.
 */
export function stepScreen(ctx, w, n, { title, lead, fields, read, check, onSave }) {
  const { t, c } = ctx;
  const last = n === w.steps;
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.saving) return;
    const data = read(new FormData(e.target));
    const problem = check?.(data);
    if (problem) {
      await c.updateToolDraft(w.tool, { data });
      ctx.setUi({ error: problem.error, focus: problem.focus });
      return;
    }
    ctx.setUi({ saving: true });
    try {
      await c.updateToolDraft(w.tool, { data, reached: n + 1 });
      if (last) await onSave();
      else ctx.nav(stepPath(w, n + 1), { replace: true });
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  const keep = (form) => c.updateToolDraft(w.tool, { data: read(new FormData(form)) });
  // Choices (ratings, ticks, lists) are kept the moment they're made, before anything redraws,
  // so a redraw never undoes them. Typing is kept when you leave the field. A message about a
  // missing answer goes as soon as you start answering, never on leaving a field: the page would
  // shift under a tap that's already under way.
  const onInput = (e) => {
    if (!isText(e.target)) keep(e.currentTarget);
    if (ctx.ui.error) ctx.setUi({ error: null });
  };
  const onChange = (e) => {
    if (isText(e.target)) keep(e.currentTarget);
  };
  return html`
    <p class="eyebrow">${t('tools.step', { n, total: w.steps })}</p>
    <h1 tabindex="-1">${title}</h1>
    ${lead ? html`<p class="lead">${lead}</p>` : ''}
    <form @submit=${submit} @input=${onInput} @change=${onChange} novalidate>
      ${fields}
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${last ? t('tools.save') : t('tools.next')}</button>
      </div>
    </form>
  `;
}

/** Shown under a field when it's required and empty. */
export function fieldError(ctx, key, id) {
  return ctx.ui.error === key ? html`<p class="error-text" id=${id}>${ctx.t(`tools.errors.${key}`)}</p>` : '';
}

/** A textarea bound to a draft answer. */
export function textArea(ctx, { id, name, label, value, rows = 4, hint, error, max = 2000 }) {
  const invalid = error && ctx.ui.error === error;
  const describedBy = invalid ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return html`<div class="field">
    <label for=${id}>${label}</label>
    <textarea id=${id} name=${name} rows=${rows} maxlength=${max} .value=${value || ''}
      aria-invalid=${invalid ? 'true' : 'false'} aria-describedby=${describedBy || ''}></textarea>
    ${invalid ? fieldError(ctx, error, `${id}-error`) : hint ? html`<p class="hint" id="${id}-hint">${hint}</p>` : ''}
  </div>`;
}

/** A one-line text field bound to a draft answer. */
export function textLine(ctx, { id, name, label, value, hint, placeholder, max = 300, list }) {
  return html`<div class="field">
    <label for=${id}>${label}</label>
    <input id=${id} name=${name} type="text" maxlength=${max} autocomplete="off" placeholder=${placeholder || ''}
      list=${list || ''} .value=${value || ''} aria-describedby=${hint ? `${id}-hint` : ''} />
    ${hint ? html`<p class="hint" id="${id}-hint">${hint}</p>` : ''}
  </div>`;
}
