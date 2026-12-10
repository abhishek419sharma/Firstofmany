import { html } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { zeroToTen, researchLine, disclaimerNote, deleteControl, answer } from '../ui/parts.js';
import { formatDate } from '../core/dates.js';
import { WIZARDS, stepPath, resumeStep, stepScreen, textArea, textLine, fieldError } from './steps.js';

const W = WIZARDS.decoder;
const num = (v) => (v === null || v === '' || v === undefined ? null : Number(v));

function firstLine(text, max = 80) {
  const line = String(text || '').trim().split('\n')[0];
  return line.length > max ? `${line.slice(0, max - 3)}…` : line;
}

function sting(ctx, d) {
  if (!Number.isFinite(d.stingBefore)) return '';
  return Number.isFinite(d.stingAfter)
    ? ctx.t('decoder.stingChange', { before: d.stingBefore, after: d.stingAfter })
    : ctx.t('decoder.stingBefore', { n: d.stingBefore });
}

// ---------- the list ----------

export function decoderScreen(ctx) {
  const { t, c } = ctx;
  const draft = c.toolDraft('decoder');
  const list = [...c.state.decodes].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const restart = async () => {
    await c.discardToolDraft('decoder');
    ctx.nav(stepPath(W, 1));
  };
  return html`
    <h1 tabindex="-1">${t('decoder.title')}</h1>
    <p class="lead">${t('decoder.lead')}</p>
    ${draft
      ? html`<div class="card card-soft">
          <p>${t('decoder.draft', { text: firstLine(draft.data.feedback, 60) || '…' })}</p>
          <div class="btn-row">
            <a class="btn btn-primary" href=${ctx.href(resumeStep(c, W))} @click=${ctx.link(resumeStep(c, W))}>${t('tools.continueDraft')}</a>
            <button class="btn btn-quiet" @click=${restart}>${t('tools.startAgain')}</button>
          </div>
        </div>`
      : html`<div class="actions">
          <a class="btn btn-primary" href=${ctx.href(stepPath(W, 1))} @click=${ctx.link(stepPath(W, 1))}>${icons.plus()} ${t('decoder.new')}</a>
        </div>`}
    ${list.length
      ? html`<h2 class="section">${t('decoder.saved')}</h2>
          <ul class="result-list">
            ${list.map(
              (d) => html`<li>
                <a href=${ctx.href(`/tools/decoder/${d.id}`)} @click=${ctx.link(`/tools/decoder/${d.id}`)}>
                  <span class="meta">${formatDate(d.createdAt, ctx.locale)}${sting(ctx, d) ? ` · ${sting(ctx, d)}` : ''}</span>
                  <span class="title">“${firstLine(d.feedback)}”</span>
                </a>
              </li>`,
            )}
          </ul>`
      : html`<p class="section muted">${t('decoder.empty')}</p>`}
    ${researchLine(ctx, 'cbt')} ${disclaimerNote(ctx)}
  `;
}

// ---------- the six steps ----------

export function decoderStepScreen(ctx, n) {
  const { t, c } = ctx;
  const d = c.toolDraft('decoder')?.data || {};
  const step = t('decoder.steps')[n - 1];
  const onSave = async () => {
    const { record } = await c.completeDecode();
    ctx.nav(`/tools/decoder/${record.id}`, { replace: true });
  };
  const common = { title: step.title, lead: step.lead, onSave };
  switch (n) {
    case 1:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`
          ${textArea(ctx, { id: 'dc-feedback', name: 'feedback', label: t('decoder.feedbackLabel'), value: d.feedback, error: 'feedback', rows: 4 })}
          ${textLine(ctx, { id: 'dc-from', name: 'from', label: t('decoder.fromLabel'), value: d.from, hint: t('decoder.fromHint'), max: 60 })}
          ${zeroToTen(ctx, { name: 'stingBefore', legend: t('decoder.stingLabel'), value: num(d.stingBefore), onChange: () => {} })}
          ${fieldError(ctx, 'sting', 'dc-sting-error')}
        `,
        read: (f) => ({ feedback: f.get('feedback') || '', from: f.get('from') || '', stingBefore: num(f.get('stingBefore')) }),
        check: (x) =>
          !String(x.feedback).trim()
            ? { error: 'feedback', focus: '#dc-feedback' }
            : x.stingBefore == null
              ? { error: 'sting', focus: '#stingBefore-0' }
              : null,
      });
    case 2:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: textArea(ctx, { id: 'dc-true', name: 'truePart', label: t('decoder.trueLabel'), value: d.truePart, hint: t('decoder.trueHint') }),
        read: (f) => ({ truePart: f.get('truePart') || '' }),
      });
    case 3:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: textArea(ctx, { id: 'dc-useful', name: 'useful', label: t('decoder.usefulLabel'), value: d.useful }),
        read: (f) => ({ useful: f.get('useful') || '' }),
      });
    case 4:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`
          ${textArea(ctx, { id: 'dc-theirs', name: 'theirs', label: t('decoder.theirsLabel'), value: d.theirs, rows: 3 })}
          ${textArea(ctx, { id: 'dc-mine', name: 'mine', label: t('decoder.mineLabel'), value: d.mine, rows: 3 })}
        `,
        read: (f) => ({ theirs: f.get('theirs') || '', mine: f.get('mine') || '' }),
      });
    case 5:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`
          ${textArea(ctx, { id: 'dc-action', name: 'action', label: t('decoder.actionLabel'), value: d.action, rows: 3 })}
          ${textLine(ctx, { id: 'dc-ifthen', name: 'ifThen', label: t('decoder.ifThenLabel'), value: d.ifThen, placeholder: t('decoder.ifThenPlaceholder') })}
        `,
        read: (f) => ({ action: f.get('action') || '', ifThen: f.get('ifThen') || '' }),
      });
    default:
      return stepScreen(ctx, W, n, {
        ...common,
        fields: html`
          ${Number.isFinite(num(d.stingBefore)) ? html`<p>${t('decoder.stingWas', { n: d.stingBefore })}</p>` : ''}
          ${zeroToTen(ctx, { name: 'stingAfter', legend: t('decoder.stingNowLabel'), value: num(d.stingAfter), onChange: () => {} })}
          ${fieldError(ctx, 'sting', 'dc-sting-error')}
        `,
        read: (f) => ({ stingAfter: num(f.get('stingAfter')) }),
        check: (x) => (x.stingAfter == null ? { error: 'sting', focus: '#stingAfter-0' } : null),
      });
  }
}

// ---------- one saved decode ----------

export function decodeScreen(ctx, d) {
  const { t, c } = ctx;
  const remove = async () => {
    await c.deleteDecode(d.id);
    ctx.nav('/tools/decoder', { replace: true });
  };
  return html`
    <p class="eyebrow">${formatDate(d.createdAt, ctx.locale)}${d.from ? ` · ${d.from}` : ''}</p>
    <h1 tabindex="-1">${t('decoder.entryTitle')}</h1>
    <blockquote class="frame">${d.feedback}</blockquote>
    ${sting(ctx, d) ? html`<p class="lead">${sting(ctx, d)}</p>` : ''}
    <div class="answers">
      ${answer(t('decoder.steps')[1].title, d.truePart)} ${answer(t('decoder.steps')[2].title, d.useful)}
      ${answer(t('decoder.theirsLabel'), d.theirs)} ${answer(t('decoder.mineLabel'), d.mine)}
      ${answer(t('decoder.actionLabel'), d.action)} ${answer(t('decoder.ifThenLabel'), d.ifThen)}
    </div>
    <div class="actions">${deleteControl(ctx, { onConfirm: remove })}</div>
  `;
}
