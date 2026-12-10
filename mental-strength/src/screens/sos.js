import { html, styleMap } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { disclaimerNote, zeroToTen, researchLine } from '../ui/parts.js';
import { breathAt, cyclesFor } from '../core/tools.js';

// SOS: calm, quick tools for hard moments. Nothing typed here is stored; only which tool was used.

const canVibrate = () => typeof globalThis.navigator?.vibrate === 'function';
/** Reduce motion: the person's Display setting, or the device's. */
const reducedMotion = (c) =>
  c?.state.display?.motion === 'reduce' || !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const VIBRATE = { in: 40, top: 20, out: [30, 60, 30] };

function sosPlan(c) {
  return c.onboarded ? c.plansOfKind('sos')[0] || null : null;
}

function option(ctx, path, icon, title, about) {
  return html`<li>
    <a class="sos-option" href=${ctx.href(path)} @click=${ctx.link(path)}>
      <span class="sos-icon">${icon}</span>
      <span><span class="title">${title}</span><span class="preview">${about}</span></span>
    </a>
  </li>`;
}

// ---------- menu ----------

export function sosScreen(ctx) {
  const { t, c } = ctx;
  const plan = sosPlan(c);
  const lines = (plan?.data.plans || []).filter((p) => p.a || p.b);
  return html`
    <h1 tabindex="-1">${t('sos.title')}</h1>
    <p class="lead">${t('sos.lead')}</p>
    <ul class="sos-menu">
      ${option(ctx, '/sos/breathe', icons.breathe(), t('sos.breathe'), t('sos.breatheAbout'))}
      ${option(ctx, '/sos/ground', icons.ground(), t('sos.ground'), t('sos.groundAbout'))}
      ${option(ctx, '/sos/unhook', icons.unhook(), t('sos.unhook'), t('sos.unhookAbout'))}
    </ul>
    <section class="section" aria-labelledby="sos-help">
      <h2 id="sos-help">${t('sos.helpTitle')}</h2>
      <p>${t('sos.helpAbout')}</p>
      <a class="btn btn-sos" href=${ctx.href('/help')} @click=${ctx.link('/help')}>${icons.phone()} ${t('help.title')}</a>
    </section>
    ${plan
      ? html`<section class="section card card-soft" aria-labelledby="sos-plan">
          <h2 id="sos-plan">${t('sos.yourPlan')}</h2>
          ${lines.length
            ? html`<ul class="points">
                ${lines.map((p) => html`<li>${t('sos.planLine', { a: p.a || '…', b: p.b || '…' })}</li>`)}
              </ul>`
            : ''}
          <p class="link-row"><a href=${ctx.href(`/tools/plans/${plan.id}`)} @click=${ctx.link(`/tools/plans/${plan.id}`)}>${t('sos.seePlan')}</a></p>
        </section>`
      : ''}
    ${disclaimerNote(ctx)}
  `;
}

// ---------- breathe ----------

function patternOf(c) {
  const patterns = c.content.sos.breathe.patterns;
  const planned = sosPlan(c)?.data.breathe;
  return patterns.find((p) => p.id === (c.state.sosPrefs.pattern || planned)) || patterns[0];
}

function durationOf(c) {
  const b = c.content.sos.breathe;
  return b.durations.includes(c.state.sosPrefs.duration) ? c.state.sosPrefs.duration : b.defaultDuration;
}

/** How big the circle is during a step: full after breathing in, small after breathing out. */
function scaleFor(pattern, index) {
  for (let i = index; i >= 0; i -= 1) {
    const type = pattern.steps[i].type;
    if (type === 'in') return 1;
    if (type === 'top') return 1.12;
    if (type === 'out') return 0.55;
  }
  return 0.55;
}

export function breatheScreen(ctx) {
  const { t, c } = ctx;
  const b = c.content.sos.breathe;
  const pattern = patternOf(c);
  const ui = ctx.ui;
  if (ui.run) return breatheRunning(ctx, pattern);
  if (ui.done) return breatheDone(ctx);
  const vibrateOn = c.state.sosPrefs.vibrate !== false;
  const start = () => {
    const cycles = cyclesFor(pattern, durationOf(c));
    const run = { startedAt: Date.now(), cycles, patternId: pattern.id, index: -1 };
    const tick = () => {
      const now = breathAt(pattern, cycles, (Date.now() - run.startedAt) / 1000);
      if (now.done) {
        clearInterval(timer);
        finish(run, now.total);
        return;
      }
      if (now.index !== run.index || now.cycle !== run.cycle) {
        run.index = now.index;
        run.cycle = now.cycle;
        if (vibrateOn && canVibrate() && VIBRATE[now.step.type]) globalThis.navigator.vibrate(VIBRATE[now.step.type]);
      }
      ctx.host.requestUpdate();
    };
    const timer = setInterval(tick, 200);
    ctx.setUi({ run, cleanup: () => clearInterval(timer) });
    tick();
  };
  const finish = async (run, seconds) => {
    const rec = await c.logSos({ tool: 'breathe', seconds, before: ui.before });
    ctx.setUi({ run: null, done: { id: rec.id }, cleanup: null, focus: '#breathe-done' });
  };
  return html`
    <h1 tabindex="-1">${t('sos.breathe')}</h1>
    <p class="lead">${t('sos.breatheLead')}</p>
    <fieldset>
      <legend class="label">${t('sos.patternLabel')}</legend>
      <div class="choice-cards">
        ${b.patterns.map(
          (p) => html`<label class="choice">
            <input type="radio" name="pattern" value=${p.id} .checked=${p.id === pattern.id} @change=${() => c.setSosPrefs({ pattern: p.id })} />
            <span><span class="choice-title">${p.name}</span>${p.about}</span>
          </label>`,
        )}
      </div>
    </fieldset>
    <fieldset class="section">
      <legend class="label">${t('sos.durationLabel')}</legend>
      <div class="chips">
        ${b.durations.map(
          (s) => html`<label class="chip">
            <input type="radio" name="duration" value=${s} .checked=${s === durationOf(c)} @change=${() => c.setSosPrefs({ duration: s })} /><span
              >${t('sos.minutes', { n: Math.round(s / 60) })}</span
            >
          </label>`,
        )}
      </div>
    </fieldset>
    <details class="section more">
      <summary>${t('sos.rateBefore')}</summary>
      ${zeroToTen(ctx, { name: 'before', legend: t('sos.rateNow'), value: ui.before, onChange: (n) => ctx.setUi({ before: n }) })}
    </details>
    ${canVibrate()
      ? html`<label class="check-row section">
          <input type="checkbox" .checked=${vibrateOn} @change=${(e) => c.setSosPrefs({ vibrate: e.target.checked })} />
          <span>${t('sos.vibrate')}</span>
        </label>`
      : ''}
    <p class="hint section">${b.caution}</p>
    <div class="actions">
      <button class="btn btn-primary" @click=${start}>${t('sos.start')}</button>
    </div>
    ${researchLine(ctx, b.frameworkId)}
    ${disclaimerNote(ctx)}
  `;
}

function breatheRunning(ctx, pattern) {
  const { t, c } = ctx;
  const run = ctx.ui.run;
  const now = breathAt(pattern, run.cycles, (Date.now() - run.startedAt) / 1000);
  const step = now.step || pattern.steps[0];
  const index = Math.max(0, now.index);
  const stepLeft = Math.max(1, Math.ceil(Number(step.seconds) - now.into));
  const stop = () => {
    ctx.ui.cleanup?.();
    ctx.setUi({ run: null, cleanup: null });
  };
  // The circle eases to its new size over what's left of the step. It's drawn small first, so the
  // first breath in grows it. With reduced motion it stays still.
  let style;
  if (run.primed) {
    style = { '--s': String(scaleFor(pattern, index)), '--d': `${Math.max(0.2, Number(step.seconds) - now.into).toFixed(2)}s` };
  } else {
    style = { '--s': String(scaleFor(pattern, pattern.steps.length - 1)), '--d': '0s' };
    const prime = globalThis.requestAnimationFrame || ((f) => setTimeout(f, 16));
    prime(() =>
      prime(() => {
        run.primed = true;
        ctx.host.requestUpdate();
      }),
    );
  }
  return html`
    <h1 tabindex="-1" class="sr-only">${t('sos.breathe')}</h1>
    <div class="breathe">
      <p class="breath-cue" aria-live="polite">${step.cue}</p>
      <div class="breathe-stage">
        <div class="breath-circle ${reducedMotion(c) ? 'still' : ''}" style=${styleMap(style)} aria-hidden="true"></div>
        <p class="breath-count num" aria-hidden="true">${stepLeft}</p>
      </div>
    </div>
    <p class="small muted center">${t('sos.breathOf', { n: now.cycle, total: run.cycles })} · ${t('sos.secondsLeft', { n: Math.ceil(now.left) })}</p>
    <div class="actions">
      <button class="btn btn-secondary" @click=${stop}>${t('sos.stop')}</button>
    </div>
  `;
}

function breatheDone(ctx) {
  const { t, c } = ctx;
  const done = ctx.ui.done;
  return html`
    <h1 tabindex="-1" id="breathe-done">${t('sos.doneTitle')}</h1>
    <p class="lead">${t('sos.doneLead')}</p>
    ${zeroToTen(ctx, {
      name: 'after',
      legend: t('sos.rateAfter'),
      value: ctx.ui.after,
      onChange: (n) => {
        ctx.setUi({ after: n });
        c.rateSosAfter(done.id, n);
      },
    })}
    <div class="actions">
      <button class="btn btn-primary" @click=${() => ctx.back('/sos')}>${t('sos.finish')}</button>
      <button class="btn btn-secondary" @click=${() => ctx.setUi({ done: null, after: null })}>${t('sos.again')}</button>
    </div>
    <p class="link-row center"><a href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('sos.stillStruggling')}</a></p>
  `;
}

// ---------- ground ----------

export function groundScreen(ctx) {
  const { t, c } = ctx;
  const g = c.content.sos.ground;
  const i = ctx.ui.step ?? 0;
  ctx.ui.startedAt ??= Date.now();
  const steps = g.steps;
  if (i >= steps.length) {
    const finish = async () => {
      await c.logSos({ tool: 'ground', seconds: (Date.now() - ctx.ui.startedAt) / 1000 });
      ctx.back('/sos');
    };
    return html`
      <h1 tabindex="-1">${t('sos.groundDoneTitle')}</h1>
      <p class="lead">${g.end}</p>
      <div class="actions">
        <button class="btn btn-primary" @click=${finish}>${t('sos.finish')}</button>
      </div>
      <p class="link-row center"><a href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('sos.stillStruggling')}</a></p>
    `;
  }
  const s = steps[i];
  return html`
    <p class="eyebrow">${t('sos.groundStep', { n: i + 1, total: steps.length })}</p>
    ${i === 0 ? html`<p class="small muted">${g.intro}</p>` : ''}
    <div class="ground-step">
      <p class="ground-count num" aria-hidden="true">${s.count}</p>
      <h1 tabindex="-1" id="ground-title">${s.title}</h1>
      <p class="lead">${s.hint}</p>
    </div>
    <div class="actions">
      <button class="btn btn-primary" @click=${() => ctx.setUi({ step: i + 1, focus: i + 1 < steps.length ? '#ground-title' : 'main h1' })}>
        ${t('sos.next')}
      </button>
      ${i > 0 ? html`<button class="btn btn-quiet" @click=${() => ctx.setUi({ step: i - 1, focus: '#ground-title' })}>${t('sos.previous')}</button>` : ''}
    </div>
  `;
}

// ---------- unhook ----------

function framed(frame, thought) {
  const th = String(thought || '').trim().replace(/[.!?]+$/, '');
  return th ? `${frame.replace('{thought}', th)}.` : frame.replace(' {thought}', '…');
}

export function unhookScreen(ctx) {
  const { t, c } = ctx;
  const u = c.content.sos.unhook;
  const i = ctx.ui.step ?? 0;
  ctx.ui.startedAt ??= Date.now();
  const steps = u.steps;
  const go = (n) => ctx.setUi({ step: n, focus: 'main h1' });
  if (i >= steps.length) {
    return html`
      <h1 tabindex="-1">${t('sos.unhookDoneTitle')}</h1>
      <p class="lead">${u.end}</p>
      ${ctx.ui.next ? html`<div class="card card-soft"><p class="eyebrow">${t('sos.yourNextStep')}</p><p>${ctx.ui.next}</p></div>` : ''}
      <div class="actions">
        <button class="btn btn-primary" @click=${() => ctx.back('/sos')}>${t('sos.finish')}</button>
      </div>
      <p class="link-row center"><a href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('sos.stillStruggling')}</a></p>
    `;
  }
  const s = steps[i];
  const last = i === steps.length - 1;
  const submit = async (e) => {
    e.preventDefault();
    if (!last) return go(i + 1);
    // The words are checked on this device and then forgotten; only the visit is noted.
    await c.logSos({ tool: 'unhook', seconds: (Date.now() - ctx.ui.startedAt) / 1000 });
    go(steps.length);
    await c.checkSosText([ctx.ui.thought, ctx.ui.next]);
  };
  const field = s.id === 'notice' ? 'thought' : 'next';
  return html`
    <p class="eyebrow">${t('sos.unhookStep', { n: i + 1, total: steps.length })}</p>
    <h1 tabindex="-1">${s.title}</h1>
    <p class="lead">${s.body}</p>
    <form @submit=${submit}>
      ${s.frame ? html`<blockquote class="frame">${framed(s.frame, ctx.ui.thought)}</blockquote>` : ''}
      ${s.field
        ? html`<div class="field">
            <label for="unhook-${s.id}">${s.field}</label>
            <input id="unhook-${s.id}" type="text" maxlength="200" autocomplete="off" placeholder=${s.placeholder || ''}
              .value=${ctx.ui[field] || ''} @input=${(e) => (ctx.ui[field] = e.target.value)} />
          </div>`
        : ''}
      <div class="actions">
        <button class="btn btn-primary" type="submit">${last ? t('sos.done') : t('sos.next')}</button>
        ${i > 0 ? html`<button class="btn btn-quiet" type="button" @click=${() => go(i - 1)}>${t('sos.previous')}</button>` : ''}
      </div>
    </form>
    ${i === 0 ? researchLine(ctx, u.frameworkId) : ''}
  `;
}
