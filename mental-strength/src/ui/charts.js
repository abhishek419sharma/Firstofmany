import { html, styleMap } from '../../vendor/lit.js';

// Charts are drawn with HTML and one SVG path, so text stays crisp at any width and the line
// keeps its 2px stroke however wide the chart is.

const TICKS = [10, 5, 1];
const yOf = (v) => ((10 - v) / 9) * 100; // 1–10 → bottom to top, in percent
const pct = (n) => `${Math.round(n * 100) / 100}%`;

/** Fills a text template's {placeholders} with rendered parts, such as bold numbers. */
function rich(template, parts) {
  return template.split(/\{(\w+)\}/).map((piece, i) => (i % 2 ? parts[piece] ?? '' : piece));
}

/**
 * A small chart of one 1–10 measure by day: each day's value as a grey dot, and the 7-day average
 * as a line in the accent colour (the line is the point; the dots are context).
 *
 * The plot is a slider over the days. Hovering, dragging, tapping or the arrow keys pick a day,
 * and the readout above shows its values. Two charts given the same `active` date move together.
 * Everything the chart shows is also in the table view, so the drawing itself is decorative.
 *
 * @param {object} ctx
 * @param {{ id: string, name: string, trend: { points: {date: string, value: number|null, avg: number|null}[],
 *   runs: object[][], latest: object|null }, active: string|null, onActive: (date: string|null) => void,
 *   formatDay: (date: string) => string }} opts
 */
export function trendChart(ctx, { id, name, trend, active, onActive, formatDay }) {
  const { t } = ctx;
  const points = trend.points;
  const n = points.length;
  const xOf = (i) => (n === 1 ? 50 : (i / (n - 1)) * 100);
  const activeIndex = active ? points.findIndex((p) => p.date === active) : -1;
  const current = activeIndex >= 0 ? points[activeIndex] : null;
  const latest = trend.latest;
  // The slider's value: the chosen day, or the latest one with a check-in.
  const shownIndex = activeIndex >= 0 ? activeIndex : latest ? points.indexOf(latest) : n - 1;
  const shown = points[shownIndex];

  const path = trend.runs
    .map((run) => run.map((p, k) => `${k ? 'L' : 'M'}${xOf(p.index).toFixed(2)} ${yOf(p.avg).toFixed(2)}`).join(' '))
    .join(' ');

  const pick = (i) => onActive(points[Math.max(0, Math.min(n - 1, i))].date);
  const fromPointer = (e) => {
    const area = e.currentTarget.querySelector('.trend-area');
    const r = area.getBoundingClientRect();
    if (!r.width) return;
    pick(Math.round(((e.clientX - r.left) / r.width) * (n - 1)));
  };
  const onKey = (e) => {
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageUp: 7, PageDown: -7 }[e.key];
    if (step) pick(shownIndex + step);
    else if (e.key === 'Home') pick(0);
    else if (e.key === 'End') pick(n - 1);
    else if (e.key === 'Escape') onActive(null);
    else return;
    e.preventDefault();
  };

  const valueText = shown?.value != null
    ? t('progress.valueText', { date: formatDay(shown.date), name: name.toLowerCase(), value: shown.value, avg: shown.avg })
    : t('progress.valueTextNone', { date: formatDay(shown?.date) });

  // Numbers in the readout are bold; the words around them come from one template each, so a
  // translation can put them in any order.
  const bold = (v) => html`<strong class="num">${v}</strong>`;
  let readout;
  if (current && current.value != null) {
    readout = rich(t('progress.readoutDay'), { date: formatDay(current.date), value: bold(current.value), avg: bold(current.avg) });
  } else if (current) {
    readout = t('progress.readoutNone', { date: formatDay(current.date) });
  } else if (latest) {
    readout = rich(t('progress.readoutLatest'), { avg: bold(latest.avg) });
  }

  return html`<figure class="trend">
    <div class="trend-head">
      <h3 id="${id}-title">${name}</h3>
      <p class="trend-readout">${readout}</p>
    </div>
    <div class="trend-body">
      <div class="trend-y" aria-hidden="true">
        ${TICKS.map((v) => html`<span style=${styleMap({ top: pct(yOf(v)) })}>${v}</span>`)}
      </div>
      <div
        class="trend-plot"
        role="slider"
        tabindex="0"
        aria-label=${t('progress.chartLabel', { name })}
        aria-valuemin="0"
        aria-valuemax=${n - 1}
        aria-valuenow=${shownIndex}
        aria-valuetext=${valueText}
        @pointerdown=${fromPointer}
        @pointermove=${(e) => {
          if (e.pointerType === 'mouse' || e.buttons) fromPointer(e);
        }}
        @pointerleave=${(e) => {
          if (e.pointerType === 'mouse') onActive(null);
        }}
        @keydown=${onKey}
        @blur=${() => onActive(null)}
      >
        <div class="trend-area">
          ${TICKS.map((v) => html`<span class="trend-grid" style=${styleMap({ top: pct(yOf(v)) })}></span>`)}
          ${current ? html`<span class="trend-cross" style=${styleMap({ left: pct(xOf(activeIndex)) })}></span>` : ''}
          <svg class="trend-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d=${path}></path>
          </svg>
          ${points.map((p, i) =>
            p.value == null
              ? ''
              : html`<span
                  class="trend-dot ${i === activeIndex ? 'on' : ''}"
                  style=${styleMap({ left: pct(xOf(i)), top: pct(yOf(p.value)) })}
                ></span>`,
          )}
          ${(current?.avg ?? (current ? null : latest?.avg)) != null
            ? html`<span
                class="trend-end"
                style=${styleMap({
                  left: pct(xOf(current ? activeIndex : points.indexOf(latest))),
                  top: pct(yOf(current ? current.avg : latest.avg)),
                })}
              ></span>`
            : ''}
        </div>
      </div>
    </div>
    <div class="trend-x" aria-hidden="true">
      <span>${formatDay(points[0].date)}</span>
      ${n > 1 ? html`<span>${formatDay(points[n - 1].date)}</span>` : ''}
    </div>
  </figure>`;
}

/** The key for the trend charts: a dot for each day, a line for the 7-day average. */
export function trendKey(ctx) {
  const { t } = ctx;
  return html`<p class="trend-key" aria-hidden="true">
    <span><i class="key-dot"></i>${t('progress.keyDaily')}</span>
    <span><i class="key-line"></i>${t('progress.keyAverage')}</span>
  </p>`;
}
