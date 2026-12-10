import { html } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { researchLine, disclaimerNote, deleteControl, answer, percentSelect } from '../ui/parts.js';
import { formatDate } from '../core/dates.js';
import { WIZARDS, stepPath, resumeStep, stepScreen, textArea, textLine, fieldError } from './steps.js';

const W = WIZARDS.thought;
const FEELING_ROWS = 3;
const num = (v) => (v === null || v === '' || v === undefined ? null : Number(v));
const pct = (v) => (v == null ? '–' : `${v}%`);

function firstLine(text, max = 80) {
  const line = String(text || '').trim().split('\n')[0];
  return line.length > max ? `${line.slice(0, max - 3)}…` : line;
}

function trapName(c, id) {
  return c.content.distortions.traps.find((x) => x.id === id)?.name || id;
}

// ---------- the list ----------

export function thoughtListScreen(ctx) {
  const { t, c } = ctx;
  const draft = c.toolDraft('thought');
  const list = [...c.state.thoughtRecords].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const restart = async () => {
    await c.discardToolDraft('thought');
    ctx.nav(stepPath(W, 1));
  };
  return html`
    <h1 tabindex="-1">${t('thought.title')}</h1>
    <p class="lead">${t('thought.lead')}</p>
    ${draft
      ? html`<div class="card card-soft">
          <p>${t('thought.draft', { text: firstLine(draft.data.situation, 60) || '…' })}</p>
          <div class="btn-row">
            <a class="btn btn-primary" href=${ctx.href(resumeStep(c, W))} @click=${ctx.link(resumeStep(c, W))}>${t('tools.continueDraft')}</a>
            <button class="btn btn-quiet" @click=${restart}>${t('tools.startAgain')}</button>
          </div>
        </div>`
      : html`<div class="actions">
          <a class="btn btn-primary" href=${ctx.href(stepPath(W, 1))} @click=${ctx.link(stepPath(W, 1))}>${icons.plus()} ${t('thought.new')}</a>
        </div>`}
    ${list.length
      ? html`<h2 class="section">${t('thought.saved')}</h2>
          <ul class="result-list">
            ${list.map(
              (r) => html`<li>
                <a href=${ctx.href(`/tools/thought-record/${r.id}`)} @click=${ctx.link(`/tools/thought-record/${r.id}`)}>
                  <span class="meta">${formatDate(r.createdAt, ctx.locale)}</span>
                  <span class="title">“${firstLine(r.thought)}”</span>
                  ${r.balancedThought ? html`<span class="preview">${firstLine(r.balancedThought, 110)}</span>` : ''}
                </a>
              </li>`,
            )}
          </ul>`
      : html`<p class="section muted">${t('thought.empty')}</p>`}
    ${researchLine(ctx, 'cbt')} ${disclaimerNote(ctx)}
  `;
}

// ---------- the seven steps ----------

function feelingRows(ctx, d) {
  const { t, c } = ctx;
  const rows = Array.from({ length: FEELING_ROWS }, (_, i) => d.feelings?.[i] || {});
  return html`<fieldset>
    <legend class="label">${t('thought.feelingsLabel')}</legend>
    <p class="hint" id="tr-feelings-hint">${t('thought.feelingsHint')}</p>
    <datalist id="feeling-words">${(c.content.emotions.common || []).map((w) => html`<option value=${w}></option>`)}</datalist>
    ${rows.map(
      (f, i) => html`<div class="feeling-row">
        ${textLine(ctx, { id: `tr-feeling-${i}`, name: `feeling-${i}`, label: t('thought.feelingN', { n: i + 1 }), value: f.word, max: 40, list: 'feeling-words' })}
        ${percentSelect(ctx, { id: `tr-before-${i}`, name: `before-${i}`, label: t('thought.howStrong'), value: num(f.before) })}
      </div>`,
    )}
    ${fieldError(ctx, 'feelings', 'tr-feelings-error')}
  </fieldset>`;
}

function readFeelings(f, prev = []) {
  return Array.from({ length: FEELING_ROWS }, (_, i) => ({
    ...(prev[i] || {}),
    word: String(f.get(`feeling-${i}`) || '').trim(),
    before: num(f.get(`before-${i}`)),
  })).filter((x, i) => x.word || num(f.get(`before-${i}`)) != null);
}

export function thoughtStepScreen(ctx, n) {
  const { t, c } = ctx;
  const d = c.toolDraft('thought')?.data || {};
  const step = t('thought.steps')[n - 1];
  const onSave = async () => {
    const { record } = await c.completeThoughtRecord();
    ctx.nav(`/tools/thought-record/${record.id}`, { replace: true });
  };
  const common = { title: step.title, lead: step.lead, onSave };
  switch (n) {
    case 1:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: textArea(ctx, { id: 'tr-situation', name: 'situation', label: t('thought.situationLabel'), value: d.situation, error: 'situation' }),
        read: (f) => ({ situation: f.get('situation') || '' }),
        check: (x) => (!String(x.situation).trim() ? { error: 'situation', focus: '#tr-situation' } : null),
      });
    case 2:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: feelingRows(ctx, d),
        read: (f) => ({ feelings: readFeelings(f, d.feelings) }),
        check: (x) => (!x.feelings.some((fl) => fl.word) ? { error: 'feelings', focus: '#tr-feeling-0' } : null),
      });
    case 3:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`
          ${textArea(ctx, { id: 'tr-thought', name: 'thought', label: t('thought.thoughtLabel'), value: d.thought, error: 'thought', rows: 3 })}
          ${percentSelect(ctx, { id: 'tr-belief', name: 'beliefBefore', label: t('thought.beliefLabel'), value: num(d.beliefBefore) })}
        `,
        read: (f) => ({ thought: f.get('thought') || '', beliefBefore: num(f.get('beliefBefore')) }),
        check: (x) => (!String(x.thought).trim() ? { error: 'thought', focus: '#tr-thought' } : null),
      });
    case 4: {
      const chosen = new Set(d.trapIds || []);
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`<fieldset>
          <legend class="label">${t('thought.trapsLabel')}</legend>
          ${d.thought ? html`<blockquote class="frame">${d.thought}</blockquote>` : ''}
          <div class="choice-cards">
            ${c.content.distortions.traps.map(
              (tr) => html`<label class="choice">
                <input type="checkbox" name="trap" value=${tr.id} .checked=${chosen.has(tr.id)} />
                <span><span class="choice-title">${tr.name}</span>${tr.about} <span class="muted">“${tr.example}”</span></span>
              </label>`,
            )}
          </div>
        </fieldset>`,
        read: (f) => ({ trapIds: f.getAll('trap') }),
      });
    }
    case 5:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`
          ${d.thought ? html`<blockquote class="frame">${d.thought}</blockquote>` : ''}
          ${textArea(ctx, { id: 'tr-for', name: 'evidenceFor', label: t('thought.forLabel'), value: d.evidenceFor, rows: 3 })}
          ${textArea(ctx, { id: 'tr-against', name: 'evidenceAgainst', label: t('thought.againstLabel'), value: d.evidenceAgainst, rows: 3, hint: t('thought.againstHint') })}
        `,
        read: (f) => ({ evidenceFor: f.get('evidenceFor') || '', evidenceAgainst: f.get('evidenceAgainst') || '' }),
      });
    case 6:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`
          <ul class="points small">
            ${t('thought.balancedPrompts').map((p) => html`<li>${p}</li>`)}
          </ul>
          ${textArea(ctx, { id: 'tr-balanced', name: 'balancedThought', label: t('thought.balancedLabel'), value: d.balancedThought, rows: 4 })}
          ${textLine(ctx, { id: 'tr-next', name: 'nextStep', label: t('thought.nextLabel'), value: d.nextStep })}
        `,
        read: (f) => ({ balancedThought: f.get('balancedThought') || '', nextStep: f.get('nextStep') || '' }),
      });
    default: {
      const feelings = (d.feelings || []).filter((fl) => fl.word);
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`
          ${feelings.map((fl, i) =>
            percentSelect(ctx, {
              id: `tr-after-${i}`,
              name: `after-${i}`,
              label: t('thought.feelingNow', { word: fl.word, before: pct(fl.before) }),
              value: num(fl.after),
            }),
          )}
          ${percentSelect(ctx, {
            id: 'tr-belief-after',
            name: 'beliefAfter',
            label: t('thought.beliefNow', { before: pct(d.beliefBefore) }),
            value: num(d.beliefAfter),
          })}
        `,
        read: (f) => ({
          feelings: feelings.map((fl, i) => ({ ...fl, after: num(f.get(`after-${i}`)) })),
          beliefAfter: num(f.get('beliefAfter')),
        }),
      });
    }
  }
}

// ---------- one saved record ----------

export function thoughtRecordScreen(ctx, r) {
  const { t, c } = ctx;
  const remove = async () => {
    await c.deleteThoughtRecord(r.id);
    ctx.nav('/tools/thought-record', { replace: true });
  };
  const change = (before, after) => (after == null ? pct(before) : t('thought.change', { before: pct(before), after: pct(after) }));
  return html`
    <p class="eyebrow">${formatDate(r.createdAt, ctx.locale)}</p>
    <h1 tabindex="-1">${t('thought.entryTitle')}</h1>
    <div class="answers">
      ${answer(t('thought.situationLabel'), r.situation)}
      ${r.feelings?.length
        ? html`<div class="answer">
            <h2>${t('thought.feelingsLabel')}</h2>
            <ul class="points">
              ${r.feelings.map((fl) => html`<li>${fl.word}: ${change(fl.before, fl.after)}</li>`)}
            </ul>
          </div>`
        : ''}
      ${answer(t('thought.thoughtLabel'), r.thought)}
      ${r.beliefBefore != null ? html`<p class="small">${t('thought.beliefSummary', { change: change(r.beliefBefore, r.beliefAfter) })}</p>` : ''}
      ${answer(t('thought.trapsLabel'), (r.trapIds || []).map((id) => trapName(c, id)).join(', '))}
      ${answer(t('thought.forLabel'), r.evidenceFor)} ${answer(t('thought.againstLabel'), r.evidenceAgainst)}
      ${answer(t('thought.balancedLabel'), r.balancedThought)} ${answer(t('thought.nextLabel'), r.nextStep)}
    </div>
    <div class="actions">${deleteControl(ctx, { onConfirm: remove })}</div>
  `;
}
