import { html, live } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { zeroToTen, researchLine, disclaimerNote, deleteControl } from '../ui/parts.js';
import { formatDate } from '../core/dates.js';
import { sortedRungs, nextRung } from '../core/tools.js';

// A jump this big between neighbouring rungs gets a gentle suggestion to add a step between.
const BIG_GAP = 3;

function rungStatus(ctx, r) {
  const { t } = ctx;
  if (r.pending) return t('ladder.inProgress');
  const climbs = r.climbs || [];
  if (!climbs.length) return t('ladder.notYet');
  return t('ladder.climbed', { n: climbs.length, actual: climbs[climbs.length - 1].actual });
}

// ---------- the ladder ----------

export function ladderScreen(ctx) {
  const { t, c } = ctx;
  const ladder = c.ladder();
  const rungs = sortedRungs(ladder);
  const pending = rungs.find((r) => r.pending);
  const next = pending || nextRung(ladder);
  const gap = rungs.some((r, i) => i > 0 && r.expected - rungs[i - 1].expected >= BIG_GAP);
  const climbs = rungs
    .flatMap((r) => (r.climbs || []).map((cl) => ({ ...cl, rung: r })))
    .sort((a, b) => String(b.doneAt).localeCompare(String(a.doneAt)));
  return html`
    <h1 tabindex="-1">${t('ladder.title')}</h1>
    <p class="lead">${t('ladder.lead')}</p>
    <div class="actions">
      ${next
        ? html`<a class="btn btn-primary" href=${ctx.href(`/tools/ladder/${next.id}/climb`)} @click=${ctx.link(`/tools/ladder/${next.id}/climb`)}
            >${pending ? t('ladder.finishClimb') : t('ladder.climbNext')}</a
          >`
        : ''}
      <a class="btn ${next ? 'btn-secondary' : 'btn-primary'}" href=${ctx.href('/tools/ladder/new')} @click=${ctx.link('/tools/ladder/new')}
        >${icons.plus()} ${t('ladder.add')}</a
      >
    </div>
    ${rungs.length
      ? html`<h2 class="section">${t('ladder.rungsTitle')}</h2>
          <p class="small muted">${t('ladder.rungsHint')}</p>
          <ol class="rungs">
            ${rungs.map(
              (r) => html`<li>
                <a href=${ctx.href(`/tools/ladder/${r.id}`)} @click=${ctx.link(`/tools/ladder/${r.id}`)}>
                  <span class="rung-score num" aria-hidden="true">${r.expected}</span>
                  <span>
                    <span class="title">${r.text}</span>
                    <span class="meta">${t('ladder.expected', { n: r.expected })} · ${rungStatus(ctx, r)}</span>
                  </span>
                </a>
              </li>`,
            )}
          </ol>
          ${gap ? html`<p class="hint">${t('ladder.gapHint')}</p>` : ''}`
      : html`<div class="section">
          <p>${t('ladder.empty')}</p>
          <ul class="points">
            ${t('ladder.goodRungs').map((p) => html`<li>${p}</li>`)}
          </ul>
        </div>`}
    ${climbs.length
      ? html`<section class="section" aria-labelledby="ladder-review">
          <h2 id="ladder-review">${t('ladder.reviewTitle')}</h2>
          <p class="small muted">${t('ladder.reviewHint')}</p>
          <div class="stack">${climbs.map((cl) => climbCard(ctx, cl, cl.rung))}</div>
        </section>`
      : ''}
    <div class="notice section" role="note"><p>${t('ladder.safety')}</p></div>
    ${researchLine(ctx, 'graded-exposure')} ${disclaimerNote(ctx)}
  `;
}

function climbCard(ctx, cl, rung, { showName = true } = {}) {
  const { t } = ctx;
  return html`<div class="card">
    <p class="eyebrow">${formatDate(cl.doneOn, ctx.locale)}${rung && showName ? ` · ${rung.text}` : ''}</p>
    <dl class="compare-pair">
      <dt>${t('ladder.feared')}</dt>
      <dd>${cl.fear}</dd>
      <dt>${t('ladder.happened')}</dt>
      <dd>${cl.outcome}</dd>
    </dl>
    <p class="small">${t('ladder.discomfort', { expected: rung?.expected ?? '–', actual: cl.actual })}</p>
  </div>`;
}

// ---------- one rung ----------

export function rungScreen(ctx, r) {
  const { t, c } = ctx;
  const remove = async () => {
    await c.deleteRung(r.id);
    ctx.nav('/tools/ladder', { replace: true });
  };
  return html`
    <p class="eyebrow">${t('ladder.expected', { n: r.expected })}</p>
    <h1 tabindex="-1">${r.text}</h1>
    <p class="lead">${rungStatus(ctx, r)}</p>
    <div class="actions">
      <a class="btn btn-primary" href=${ctx.href(`/tools/ladder/${r.id}/climb`)} @click=${ctx.link(`/tools/ladder/${r.id}/climb`)}
        >${r.pending ? t('ladder.finishClimb') : t('ladder.climb')}</a
      >
      <a class="btn btn-secondary" href=${ctx.href(`/tools/ladder/${r.id}/edit`)} @click=${ctx.link(`/tools/ladder/${r.id}/edit`)}>${t('ladder.edit')}</a>
    </div>
    ${(r.climbs || []).length
      ? html`<section class="section" aria-labelledby="rung-climbs">
          <h2 id="rung-climbs">${t('ladder.climbsTitle')}</h2>
          <div class="stack">${[...r.climbs].reverse().map((cl) => climbCard(ctx, cl, r, { showName: false }))}</div>
        </section>`
      : ''}
    <div class="actions">${deleteControl(ctx, { onConfirm: remove, body: t('ladder.deleteBody') })}</div>
  `;
}

// ---------- add or edit a rung ----------

export function rungFormScreen(ctx, rung = null) {
  const { t, c } = ctx;
  ctx.ui.f ??= { text: rung?.text || '', expected: rung?.expected ?? null };
  const f = ctx.ui.f;
  const errors = new Set(ctx.ui.errors || []);
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.saving) return;
    ctx.setUi({ saving: true });
    try {
      const res = await c.saveRung({ id: rung?.id, ...f });
      if (res.errors) {
        ctx.setUi({ errors: res.errors, focus: res.errors[0] === 'text' ? '#rung-text' : '#expected-0' });
        return;
      }
      ctx.back(rung ? `/tools/ladder/${rung.id}` : '/tools/ladder');
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  return html`
    <h1 tabindex="-1">${rung ? t('ladder.editTitle') : t('ladder.addTitle')}</h1>
    <p class="lead">${t('ladder.addLead')}</p>
    <form @submit=${submit} novalidate>
      <div class="field">
        <label for="rung-text">${t('ladder.textLabel')}</label>
        <input id="rung-text" type="text" maxlength="200" autocomplete="off" placeholder=${t('ladder.textPlaceholder')}
          .value=${live(f.text)} @input=${(e) => (f.text = e.target.value)} aria-invalid=${errors.has('text') ? 'true' : 'false'} />
        ${errors.has('text') ? html`<p class="error-text">${t('ladder.errors.text')}</p>` : ''}
      </div>
      ${zeroToTen(ctx, {
        name: 'expected',
        legend: t('ladder.expectedLabel'),
        value: f.expected,
        onChange: (n) => ctx.setUi({ f: Object.assign(f, { expected: n }) }),
      })}
      ${errors.has('expected') ? html`<p class="error-text">${t('ladder.errors.expected')}</p>` : ''}
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${t('tools.save')}</button>
      </div>
    </form>
  `;
}

// ---------- climb: before, then after ----------

export function climbScreen(ctx, r) {
  const { t, c } = ctx;
  const errors = new Set(ctx.ui.errors || []);
  if (ctx.ui.finished) return climbDone(ctx, r, ctx.ui.finished);
  if (!r.pending) {
    const submit = async (e) => {
      e.preventDefault();
      const res = await c.startClimb(r.id, { fear: new FormData(e.target).get('fear') });
      if (res.errors) ctx.setUi({ errors: res.errors, focus: '#climb-fear' });
      else ctx.setUi({ errors: [], focus: 'main h1' });
    };
    return html`
      <p class="eyebrow">${t('ladder.beforeEyebrow')}</p>
      <h1 tabindex="-1">${r.text}</h1>
      <p class="lead">${t('ladder.beforeLead')}</p>
      <form @submit=${submit} novalidate>
        <div class="field">
          <label for="climb-fear">${t('ladder.fearLabel')}</label>
          <textarea id="climb-fear" name="fear" rows="3" maxlength="2000" aria-invalid=${errors.has('fear') ? 'true' : 'false'}
            aria-describedby="climb-fear-hint"></textarea>
          ${errors.has('fear')
            ? html`<p class="error-text" id="climb-fear-hint">${t('ladder.errors.fear')}</p>`
            : html`<p class="hint" id="climb-fear-hint">${t('ladder.fearHint')}</p>`}
        </div>
        <div class="actions">
          <button class="btn btn-primary" type="submit">${t('ladder.savePrediction')}</button>
        </div>
      </form>
    `;
  }
  const f = (ctx.ui.f ??= { outcome: '', actual: null });
  const submit = async (e) => {
    e.preventDefault();
    const res = await c.finishClimb(r.id, f);
    if (res.errors) {
      ctx.setUi({ errors: res.errors, focus: res.errors[0] === 'outcome' ? '#climb-outcome' : '#actual-0' });
      return;
    }
    ctx.setUi({ finished: res.climb, errors: [], focus: 'main h1' });
  };
  const cancel = async () => {
    await c.cancelClimb(r.id);
    ctx.back('/tools/ladder');
  };
  return html`
    <p class="eyebrow">${t('ladder.afterEyebrow')}</p>
    <h1 tabindex="-1">${r.text}</h1>
    <div class="card card-soft">
      <p class="eyebrow">${t('ladder.yourPrediction')}</p>
      <p>${r.pending.fear}</p>
    </div>
    <p class="lead section">${t('ladder.afterLead')}</p>
    <form @submit=${submit} novalidate>
      <div class="field">
        <label for="climb-outcome">${t('ladder.outcomeLabel')}</label>
        <textarea id="climb-outcome" rows="3" maxlength="2000" .value=${live(f.outcome)} @input=${(e) => (f.outcome = e.target.value)}
          aria-invalid=${errors.has('outcome') ? 'true' : 'false'}></textarea>
        ${errors.has('outcome') ? html`<p class="error-text">${t('ladder.errors.outcome')}</p>` : ''}
      </div>
      ${zeroToTen(ctx, {
        name: 'actual',
        legend: t('ladder.actualLabel', { n: r.expected }),
        value: f.actual,
        onChange: (n) => ctx.setUi({ f: Object.assign(f, { actual: n }) }),
      })}
      ${errors.has('actual') ? html`<p class="error-text">${t('ladder.errors.actual')}</p>` : ''}
      <div class="actions">
        <button class="btn btn-primary" type="submit">${t('tools.save')}</button>
        <button class="btn btn-quiet" type="button" @click=${cancel}>${t('ladder.cancelClimb')}</button>
      </div>
    </form>
  `;
}

/** Straight after a climb: what you feared next to what happened. */
function climbDone(ctx, r, climb) {
  const { t } = ctx;
  const diff = climb.actual - r.expected;
  const note = diff < 0 ? t('ladder.lower') : diff > 0 ? t('ladder.higher') : t('ladder.same');
  return html`
    <p class="eyebrow">${r.text}</p>
    <h1 tabindex="-1">${t('ladder.doneTitle')}</h1>
    <p class="lead">${t('ladder.doneLead')}</p>
    ${climbCard(ctx, climb, r, { showName: false })}
    <p class="section">${note}</p>
    <div class="actions">
      <button class="btn btn-primary" @click=${() => ctx.back('/tools/ladder')}>${t('ladder.done')}</button>
    </div>
  `;
}
