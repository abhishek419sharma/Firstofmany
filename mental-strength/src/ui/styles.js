import { css, unsafeCSS } from '../../vendor/lit.js';

// Colours were contrast-checked (WCAG AA for text) in both themes.
// Hosts can theme the module with --ms-* variables; the dark defaults apply only when the host doesn't set them.
const light = `
  --_bg: var(--ms-bg, #f7f5f0);
  --_surface: var(--ms-surface, #ffffff);
  --_text: var(--ms-text, #1e2421);
  --_muted: var(--ms-muted, #5f6a64);
  --_line: var(--ms-line, #e2ded5);
  --_accent: var(--ms-accent, #15695b);
  --_accent-strong: var(--ms-accent-strong, #0a5448);
  --_accent-soft: var(--ms-accent-soft, #e3f5f0);
  --_on-accent: var(--ms-on-accent, #ffffff);
  --_sos: var(--ms-sos, #b4442c);
  --_on-sos: var(--ms-on-sos, #ffffff);
  --_meter: var(--ms-meter, #008874);
  --_meter-track: var(--ms-meter-track, #d2ede6);
  --_chart-line: var(--ms-chart-line, #007563);
  --_chart-dot: var(--ms-chart-dot, #8a948f);
  --_warn-bg: var(--ms-warn-bg, #fff4e0);
  --_warn-text: var(--ms-warn-text, #5c3d00);
  color-scheme: light;
`;
const dark = `
  --_bg: var(--ms-bg, #141917);
  --_surface: var(--ms-surface, #1a201d);
  --_text: var(--ms-text, #e8ece9);
  --_muted: var(--ms-muted, #9aa59f);
  --_line: var(--ms-line, #2c3631);
  --_accent: var(--ms-accent, #79d1be);
  --_accent-strong: var(--ms-accent-strong, #9fe0d0);
  --_accent-soft: var(--ms-accent-soft, #19342e);
  --_on-accent: var(--ms-on-accent, #0d1f1a);
  --_sos: var(--ms-sos, #f08a6c);
  --_on-sos: var(--ms-on-sos, #1b1410);
  --_meter: var(--ms-meter, #23a28c);
  --_meter-track: var(--ms-meter-track, #1c3c35);
  --_chart-line: var(--ms-chart-line, #2fb39b);
  --_chart-dot: var(--ms-chart-dot, #707b76);
  --_warn-bg: var(--ms-warn-bg, #3a2c10);
  --_warn-text: var(--ms-warn-text, #f5dcae);
  color-scheme: dark;
`;

export const styles = css`
  :host {
    ${unsafeCSS(light)}
    --_font: var(--ms-font, system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans', 'Helvetica Neue', Arial, sans-serif);
    --_font-display: var(--ms-font-display, ui-serif, 'Iowan Old Style', 'Palatino Linotype', Palatino, 'Noto Serif', Georgia, serif);
    --_radius: var(--ms-radius, 16px);
    display: block;
    min-height: 100%;
    background: var(--_bg);
    color: var(--_text);
    font-family: var(--_font);
    font-size: 17px;
    line-height: 1.5;
    -webkit-text-size-adjust: 100%;
    -webkit-tap-highlight-color: transparent;
  }
  @media (prefers-color-scheme: dark) {
    :host(:not([theme='light'])) {
      ${unsafeCSS(dark)}
    }
  }
  :host([theme='dark']) {
    ${unsafeCSS(dark)}
  }
  /* The person's own choice in Display settings comes last, so it wins over the device and the host. */
  :host([data-theme='light']) {
    ${unsafeCSS(light)}
  }
  :host([data-theme='dark']) {
    ${unsafeCSS(dark)}
  }
  :host([hidden]) {
    display: none;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  /* Icons inside text match the text size; buttons and icon buttons set their own sizes. */
  svg {
    width: 1em;
    height: 1em;
    vertical-align: -0.125em;
    flex: none;
  }

  /* A column as tall as the host (the standalone page makes it a full screen), so the tab bar
     sits at the bottom even on short screens. */
  .app {
    display: flex;
    flex-direction: column;
    min-height: inherit;
    max-width: 560px;
    margin: 0 auto;
    padding: 0 20px calc(40px + env(safe-area-inset-bottom, 0px));
  }
  .app > main {
    flex: 1 0 auto;
  }
  /* Text size (Display settings): the page grows, the bars at the top and bottom stay as they are. */
  :host([data-text='large']) .app > main {
    zoom: 1.15;
  }
  :host([data-text='larger']) .app > main {
    zoom: 1.3;
  }

  /* ---------- top bar ---------- */
  .topbar {
    position: sticky;
    top: 0;
    z-index: 10;
    margin: 0 -20px;
    padding: env(safe-area-inset-top, 0px) 16px 0 12px;
    background: var(--_bg);
  }
  .topbar-row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 60px;
  }
  .topbar .progress {
    margin: 0 4px 0 8px;
  }
  .topbar .spacer {
    flex: 1;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 8px;
    border-radius: 12px;
    color: var(--_text);
    font-family: var(--_font-display);
    font-size: 18px;
    font-weight: 600;
    text-decoration: none;
  }
  .brand svg {
    width: 26px;
    height: 26px;
    flex: none;
  }
  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 999px;
    background: transparent;
    color: var(--_text);
    cursor: pointer;
    text-decoration: none;
  }
  .icon-btn:hover {
    background: var(--_accent-soft);
  }
  .icon-btn svg {
    width: 24px;
    height: 24px;
  }
  .sos {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 64px;
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    background: var(--_sos);
    color: var(--_on-sos);
    font-weight: 700;
    letter-spacing: 0.06em;
    text-decoration: none;
  }
  .progress {
    height: 4px;
    border-radius: 999px;
    background: var(--_line);
    overflow: hidden;
  }
  .progress > span {
    display: block;
    height: 100%;
    background: var(--_accent);
    border-radius: 999px;
  }

  /* ---------- type ---------- */
  h1,
  h2,
  h3 {
    font-family: var(--_font-display);
    font-weight: 600;
    letter-spacing: -0.01em;
    margin: 0;
  }
  h1 {
    font-size: 30px;
    line-height: 1.2;
    margin: 20px 0 12px;
  }
  h1:focus {
    outline: none;
  }
  h2 {
    font-size: 21px;
    line-height: 1.3;
    margin: 0 0 8px;
  }
  h3 {
    font-size: 18px;
    line-height: 1.35;
    margin: 0 0 4px;
  }
  p {
    margin: 0 0 12px;
  }
  .eyebrow {
    margin: 24px 0 0;
    color: var(--_muted);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .eyebrow + h1 {
    margin-top: 6px;
  }
  .lead {
    font-size: 19px;
  }
  .muted {
    color: var(--_muted);
  }
  .small {
    font-size: 15px;
  }
  .num {
    font-family: var(--_font);
    font-variant-numeric: tabular-nums;
  }
  a {
    color: var(--_accent);
    text-underline-offset: 3px;
  }
  /* Links that stand on their own line get a full-size tap target. */
  .link-row a {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 44px;
  }
  .link-row {
    margin: 4px 0;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  /* ---------- layout ---------- */
  .stack > * + * {
    margin-top: 16px;
  }
  .section {
    margin-top: 28px;
  }
  .actions {
    display: grid;
    gap: 12px;
    margin-top: 28px;
  }
  .points {
    list-style: none;
    padding: 0;
    margin: 16px 0;
    display: grid;
    gap: 12px;
  }
  .points li {
    position: relative;
    padding-left: 28px;
  }
  .points li::before {
    content: '';
    position: absolute;
    left: 6px;
    top: 0.6em;
    width: 9px;
    height: 9px;
    border-radius: 999px;
    background: var(--_accent);
  }
  .blocks {
    display: grid;
    gap: 12px;
    margin: 20px 0;
  }

  /* ---------- cards ---------- */
  .card {
    background: var(--_surface);
    border: 1px solid var(--_line);
    border-radius: var(--_radius);
    padding: 18px;
  }
  .card > :last-child {
    margin-bottom: 0;
  }
  .card > .eyebrow:first-child {
    margin-top: 0;
  }
  .card-soft {
    background: var(--_accent-soft);
    border-color: transparent;
  }
  .card .row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }
  .banner {
    margin: 8px 0 0;
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--_warn-bg);
    color: var(--_warn-text);
    font-size: 15px;
  }

  /* ---------- buttons ---------- */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    min-height: 52px;
    padding: 12px 20px;
    border: 1.5px solid transparent;
    border-radius: 14px;
    font: inherit;
    font-weight: 600;
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }
  .btn svg {
    width: 20px;
    height: 20px;
    flex: none;
  }
  .btn-primary {
    background: var(--_accent);
    color: var(--_on-accent);
  }
  .btn-primary:hover {
    background: var(--_accent-strong);
  }
  .btn-secondary {
    background: var(--_surface);
    border-color: var(--_line);
    color: var(--_text);
  }
  .btn-secondary:hover {
    border-color: var(--_accent);
  }
  .btn-sos {
    background: var(--_sos);
    color: var(--_on-sos);
  }
  .btn-quiet {
    background: transparent;
    color: var(--_accent);
    text-decoration: underline;
    text-underline-offset: 3px;
    min-height: 44px;
  }
  .btn-danger {
    background: transparent;
    border-color: var(--_sos);
    color: var(--_text);
  }
  .btn-danger.confirm {
    background: var(--_sos);
    color: var(--_on-sos);
  }
  .btn[disabled] {
    opacity: 0.55;
    cursor: default;
  }
  .btn-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 14px;
  }
  .btn-row .btn {
    width: auto;
    flex: 1 1 auto;
  }

  /* ---------- answer options ---------- */
  .options {
    display: grid;
    gap: 10px;
    margin-top: 24px;
  }
  .option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    min-height: 56px;
    padding: 14px 16px;
    border: 1.5px solid var(--_line);
    border-radius: 14px;
    background: var(--_surface);
    color: var(--_text);
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.15s ease, background-color 0.15s ease;
  }
  .option:hover {
    border-color: var(--_accent);
  }
  .option[aria-pressed='true'] {
    border-color: var(--_accent);
    background: var(--_accent-soft);
    font-weight: 600;
  }
  .option svg {
    width: 22px;
    height: 22px;
    flex: none;
    color: var(--_accent);
  }
  .statement {
    font-family: var(--_font-display);
    font-size: 26px;
    line-height: 1.3;
  }

  /* ---------- meters ---------- */
  .meters {
    list-style: none;
    padding: 0;
    margin: 16px 0 0;
    display: grid;
    gap: 18px;
  }
  .meter .row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }
  .meter .name {
    font-weight: 600;
  }
  .meter .figure {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
  .meter .band {
    color: var(--_muted);
    font-size: 15px;
    font-weight: 400;
    margin-left: 6px;
  }
  .meter .summary {
    color: var(--_muted);
    font-size: 15px;
    margin: 2px 0 0;
  }
  .bar {
    height: 12px;
    margin-top: 6px;
    background: var(--_meter-track);
    border-radius: 0 4px 4px 0;
    overflow: hidden;
  }
  .bar > span {
    display: block;
    height: 100%;
    background: var(--_meter);
    border-radius: 0 4px 4px 0;
  }
  .meters.compact {
    gap: 12px;
  }
  .overall {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin: 8px 0 0;
  }
  .overall .big {
    font-size: 44px;
    line-height: 1;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  /* ---------- forms ---------- */
  .field {
    display: grid;
    gap: 6px;
    margin-top: 16px;
  }
  .field label,
  .label {
    font-weight: 600;
  }
  .hint {
    color: var(--_muted);
    font-size: 15px;
  }
  input,
  select,
  textarea {
    width: 100%;
    min-height: 48px;
    padding: 10px 14px;
    border: 1.5px solid var(--_line);
    border-radius: 12px;
    background: var(--_surface);
    color: var(--_text);
    font: inherit;
  }
  select {
    appearance: none;
    -webkit-appearance: none;
    padding-right: 40px;
    background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%);
    background-position: calc(100% - 20px) 50%, calc(100% - 14px) 50%;
    background-size: 6px 6px;
    background-repeat: no-repeat;
  }
  input:hover,
  select:hover,
  textarea:hover {
    border-color: var(--_muted);
  }
  .error-text {
    color: var(--_sos);
    font-size: 15px;
    font-weight: 600;
  }
  .status-text {
    color: var(--_accent);
    font-size: 15px;
    font-weight: 600;
  }

  /* ---------- help ---------- */
  .line {
    display: grid;
    gap: 4px;
  }
  .line .about {
    margin: 0;
  }
  .line .hours {
    color: var(--_muted);
    font-size: 15px;
    margin: 0;
  }
  .region-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 4px 0 0;
  }
  .region-row label {
    flex: none;
    color: var(--_muted);
    font-size: 15px;
  }
  .region-row select {
    min-height: 44px;
  }

  .footer-note {
    margin-top: 32px;
    padding-top: 16px;
    border-top: 1px solid var(--_line);
    color: var(--_muted);
    font-size: 14px;
  }

  /* ---------- bottom tabs ---------- */
  /* Sticky rather than fixed, so the bar stays inside the module when it's embedded in a page. */
  .app.has-tabs {
    padding-bottom: 0;
  }
  .tabbar {
    position: sticky;
    bottom: 0;
    z-index: 10;
    display: flex;
    justify-content: center;
    gap: 4px;
    margin: 40px -20px 0;
    padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px));
    background: var(--_surface);
    border-top: 1px solid var(--_line);
  }
  .tab {
    flex: 1 1 0;
    max-width: 140px;
    display: grid;
    justify-items: center;
    gap: 2px;
    min-height: 52px;
    padding: 6px 4px;
    border-radius: 12px;
    color: var(--_muted);
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
  }
  .tab svg {
    width: 24px;
    height: 24px;
  }
  .tab[aria-current='page'] {
    color: var(--_accent);
    background: var(--_accent-soft);
  }

  /* ---------- today ---------- */
  .steps {
    list-style: none;
    margin: 0 0 16px;
    padding: 0;
    display: grid;
    gap: 2px;
  }
  .step a {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 48px;
    padding: 4px 6px;
    border-radius: 10px;
    color: var(--_text);
    text-decoration: none;
  }
  .step a:hover {
    background: var(--_accent-soft);
  }
  .step .step-icon svg {
    width: 22px;
    height: 22px;
    color: var(--_muted);
  }
  .step.done .step-icon svg,
  .step.next .step-icon svg {
    color: var(--_accent);
  }
  .step.next .step-label {
    font-weight: 700;
  }
  .step .step-label {
    flex: 1;
  }
  .step > a > svg:last-child {
    color: var(--_muted);
  }
  .stat-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .stat {
    display: grid;
    align-content: start;
    gap: 2px;
  }
  .stat-value {
    font-size: 28px;
    font-weight: 700;
    line-height: 1.1;
  }
  .stat-label {
    color: var(--_muted);
    font-size: 15px;
  }
  .list-links {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .list-links.card {
    padding: 4px 18px;
  }
  .list-links a {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    text-decoration: none;
    font-weight: 600;
  }
  .list-links a > span {
    flex: 1;
  }
  .list-links svg {
    width: 20px;
    height: 20px;
  }

  /* ---------- lessons ---------- */
  .key-idea {
    font-size: 19px;
    font-weight: 600;
  }
  .lesson {
    margin-top: 20px;
  }
  .lesson ul,
  .lesson ol {
    margin: 0 0 12px;
    padding-left: 24px;
  }
  .lesson li + li {
    margin-top: 6px;
  }
  .strength {
    margin-top: 20px;
  }
  .strength .eyebrow {
    margin: 0 0 4px;
  }
  .research-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 6px 12px;
    margin-bottom: 6px;
  }
  .research-head h3 {
    margin: 0;
  }
  .research-head h3 a {
    color: var(--_text);
  }
  .tag {
    display: inline-block;
    padding: 2px 10px;
    border: 1.5px solid var(--_accent);
    border-radius: 999px;
    color: var(--_accent-strong);
    font-size: 13px;
    font-weight: 700;
    white-space: nowrap;
  }
  details.sources summary {
    min-height: 44px;
    display: flex;
    align-items: center;
    color: var(--_accent);
    font-weight: 600;
    cursor: pointer;
  }
  .refs {
    margin: 4px 0 0;
    padding-left: 20px;
    font-size: 15px;
  }
  .refs li + li {
    margin-top: 8px;
  }

  /* ---------- forms for the day ---------- */
  textarea {
    min-height: 120px;
    resize: vertical;
    line-height: 1.5;
  }
  fieldset {
    margin: 20px 0 0;
    padding: 0;
    border: 0;
    min-width: 0;
  }
  legend {
    padding: 0;
    margin-bottom: 8px;
  }
  .choice-cards {
    display: grid;
    gap: 10px;
  }
  .choice {
    position: relative;
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 14px 16px;
    border: 1.5px solid var(--_line);
    border-radius: 14px;
    background: var(--_surface);
    cursor: pointer;
  }
  .choice:hover {
    border-color: var(--_accent);
  }
  .choice:has(input:checked) {
    border-color: var(--_accent);
    background: var(--_accent-soft);
  }
  .choice input {
    width: 22px;
    height: 22px;
    min-height: 0;
    margin: 2px 0 0;
    flex: none;
    accent-color: var(--_accent);
  }
  .choice .choice-title {
    display: block;
    font-weight: 700;
  }
  .scale-row {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
  }
  .scale-opt {
    position: relative;
  }
  .scale-opt input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    min-height: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }
  .scale-opt span {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    border: 1.5px solid var(--_line);
    border-radius: 12px;
    background: var(--_surface);
    font-weight: 600;
  }
  .scale-opt input:checked + span {
    border-color: var(--_accent);
    background: var(--_accent);
    color: var(--_on-accent);
  }
  .scale-opt input:focus-visible + span {
    outline: 3px solid var(--_accent);
    outline-offset: 2px;
  }
  .scale-ends {
    display: flex;
    justify-content: space-between;
    margin-top: 6px;
    color: var(--_muted);
    font-size: 14px;
  }
  .scale-row.scale-11 {
    grid-template-columns: repeat(6, 1fr);
  }
  @media (min-width: 480px) {
    .scale-row {
      grid-template-columns: repeat(10, 1fr);
      gap: 6px;
    }
    .scale-row.scale-11 {
      grid-template-columns: repeat(11, 1fr);
    }
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    position: relative;
  }
  .chip input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    min-height: 0;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }
  .chip span {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 14px;
    border: 1.5px solid var(--_line);
    border-radius: 999px;
    background: var(--_surface);
  }
  .chip input:checked + span {
    border-color: var(--_accent);
    background: var(--_accent-soft);
    font-weight: 700;
  }
  .chip input:focus-visible + span {
    outline: 3px solid var(--_accent);
    outline-offset: 2px;
  }
  .chips + .hint {
    margin-top: 8px;
  }
  details.more summary {
    display: flex;
    align-items: center;
    min-height: 44px;
    color: var(--_accent);
    font-weight: 600;
    cursor: pointer;
  }
  .family + .family {
    margin-top: 14px;
  }
  .family .family-name {
    font-size: 15px;
    font-weight: 600;
    color: var(--_muted);
    margin: 0 0 8px;
  }
  .notice {
    padding: 14px 16px;
    border-radius: 12px;
    background: var(--_warn-bg);
    color: var(--_warn-text);
  }
  .notice > :last-child {
    margin-bottom: 0;
  }

  /* ---------- journey map and lists ---------- */
  .daylist {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .daylist li + li {
    border-top: 1px solid var(--_line);
  }
  .daylist a,
  .daylist .locked {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 52px;
    padding: 6px 2px;
    color: var(--_text);
    text-decoration: none;
  }
  .daylist .daynum {
    flex: none;
    width: 2.2em;
    color: var(--_muted);
    font-weight: 600;
  }
  .daylist .daytitle {
    flex: 1;
  }
  .daylist .status svg {
    width: 20px;
    height: 20px;
    color: var(--_muted);
  }
  .daylist .done .status svg,
  .daylist .current .status svg {
    color: var(--_accent);
  }
  .daylist .current .daytitle {
    font-weight: 700;
  }
  .search {
    position: relative;
    margin-top: 16px;
  }
  .search svg {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    width: 20px;
    height: 20px;
    color: var(--_muted);
    pointer-events: none;
  }
  .search input {
    padding-left: 44px;
  }
  .filters {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 12px;
  }
  .filters select {
    min-height: 44px;
    font-size: 15px;
    padding: 8px 32px 8px 10px;
  }
  .seg {
    display: flex;
    gap: 6px;
    margin-top: 12px;
    overflow-x: auto;
  }
  .seg a,
  .seg button {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 16px;
    border: 1.5px solid var(--_line);
    border-radius: 999px;
    color: var(--_text);
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  .seg button {
    font: inherit;
    font-weight: 600;
    background: var(--_surface);
    cursor: pointer;
  }
  .seg a[aria-current='page'],
  .seg button[aria-pressed='true'] {
    border-color: var(--_accent);
    background: var(--_accent-soft);
    color: var(--_accent-strong);
  }
  .result-list {
    list-style: none;
    margin: 16px 0 0;
    padding: 0;
    display: grid;
    gap: 10px;
  }
  .result-list a {
    display: block;
    padding: 14px 16px;
    border: 1px solid var(--_line);
    border-radius: 14px;
    background: var(--_surface);
    color: var(--_text);
    text-decoration: none;
  }
  .result-list a:hover {
    border-color: var(--_accent);
  }
  .result-list .meta {
    display: block;
    color: var(--_muted);
    font-size: 14px;
    font-weight: 600;
  }
  .result-list .title {
    display: block;
    font-weight: 700;
  }
  .result-list .preview {
    display: block;
    margin-top: 2px;
    color: var(--_muted);
    font-size: 15px;
  }
  .entry-body {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  /* ---------- before and after ---------- */
  .compare {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 18px;
  }
  .compare .row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  .compare .name {
    font-weight: 600;
  }
  .compare .change {
    color: var(--_muted);
    font-size: 15px;
  }
  .dumbbell {
    position: relative;
    height: 16px;
    margin-top: 6px;
  }
  .dumbbell .track {
    position: absolute;
    left: 0;
    right: 0;
    top: 6px;
    height: 4px;
    border-radius: 999px;
    background: var(--_meter-track);
  }
  .dumbbell .span {
    position: absolute;
    top: 7px;
    height: 2px;
    background: var(--_meter);
  }
  .dumbbell .dot {
    position: absolute;
    top: 0;
    width: 16px;
    height: 16px;
    margin-left: -8px;
    border-radius: 999px;
    border: 2px solid var(--_meter);
    background: var(--_surface);
  }
  .dumbbell .dot.now {
    background: var(--_meter);
    box-shadow: 0 0 0 2px var(--_surface);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 18px;
    margin: 0 0 14px;
    color: var(--_muted);
    font-size: 14px;
  }
  .legend span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .legend i {
    display: inline-block;
    width: 12px;
    height: 12px;
    border-radius: 999px;
    border: 2px solid var(--_meter);
  }
  .legend i.now {
    background: var(--_meter);
  }
  .letter-text {
    font-family: var(--_font-display);
    font-size: 18px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  /* The support message covers the screen until the person chooses what to do. */
  .overlay {
    position: fixed;
    inset: 0;
    z-index: 50;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--_bg);
    padding: env(safe-area-inset-top, 0px) 20px calc(40px + env(safe-area-inset-bottom, 0px));
  }
  .overlay-inner {
    max-width: 520px;
    margin: 0 auto;
  }
  .crisis h1 {
    margin-top: 28px;
  }
  .table-wrap {
    overflow-x: auto;
  }
  table.scores {
    width: 100%;
    border-collapse: collapse;
    font-size: 15px;
  }
  table.scores th,
  table.scores td {
    padding: 8px 6px;
    border-bottom: 1px solid var(--_line);
    text-align: right;
  }
  table.scores th:first-child,
  table.scores td:first-child {
    text-align: left;
  }
  table.scores caption {
    text-align: left;
    color: var(--_muted);
    font-size: 14px;
    padding-bottom: 6px;
  }
  .test-tools {
    border: 1.5px dashed var(--_line);
  }
  .test-tools summary {
    display: flex;
    align-items: center;
    min-height: 44px;
    cursor: pointer;
  }

  /* ---------- tools ---------- */
  .tool-list .meta {
    margin-top: 6px;
  }
  .link-row.tool-links {
    display: grid;
    gap: 10px;
    margin: 20px 0 0;
  }
  .research-line {
    margin-top: 28px;
    color: var(--_muted);
  }
  .center {
    text-align: center;
  }
  blockquote.frame {
    margin: 16px 0;
    padding: 14px 16px;
    border-left: 4px solid var(--_accent);
    border-radius: 0 12px 12px 0;
    background: var(--_surface);
    font-family: var(--_font-display);
    font-size: 19px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .answers {
    display: grid;
    gap: 18px;
    margin-top: 24px;
  }
  .answer h2 {
    margin: 0 0 4px;
    color: var(--_muted);
    font-family: var(--_font);
    font-size: 15px;
    font-weight: 700;
  }
  .answer > p,
  .answer > .points {
    margin: 0;
  }
  .btn.btn-small {
    width: auto;
    min-height: 44px;
    padding: 8px 14px;
    font-size: 15px;
  }
  .link-btn {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--_accent);
    font: inherit;
    text-align: left;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }
  .check-row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    cursor: pointer;
  }
  .check-row input {
    width: 22px;
    height: 22px;
    min-height: 0;
    margin: 0;
    flex: none;
    accent-color: var(--_accent);
  }
  .field.compact {
    margin-top: 10px;
  }
  .feeling-row {
    display: grid;
    gap: 0 12px;
    padding-bottom: 6px;
  }
  @media (min-width: 420px) {
    .feeling-row {
      grid-template-columns: 1fr 9em;
      align-items: end;
    }
  }
  .pair {
    padding: 2px 0 14px;
    border-bottom: 1px solid var(--_line);
  }
  .pair + .pair {
    margin-top: 6px;
  }
  .stat-row + .small {
    margin-top: 12px;
  }
  .answers + .small,
  .rungs + .hint {
    margin-top: 14px;
  }

  /* Rejection Challenge ideas */
  .idea-list {
    list-style: none;
    margin: 12px 0 0;
    padding: 0;
  }
  .idea-list li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 0;
    border-top: 1px solid var(--_line);
  }
  .idea-list li:last-child {
    border-bottom: 1px solid var(--_line);
  }
  .idea-list .btn {
    flex: none;
  }

  /* Discomfort ladder */
  .rungs {
    list-style: none;
    margin: 12px 0 0;
    padding: 0;
    display: grid;
    gap: 10px;
  }
  .rungs a {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 12px 16px;
    border: 1px solid var(--_line);
    border-radius: 14px;
    background: var(--_surface);
    color: var(--_text);
    text-decoration: none;
  }
  .rungs a:hover {
    border-color: var(--_accent);
  }
  .rungs .title {
    display: block;
    font-weight: 700;
  }
  .rungs .meta {
    display: block;
    color: var(--_muted);
    font-size: 14px;
  }
  .rung-score {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 999px;
    background: var(--_accent-soft);
    color: var(--_accent-strong);
    font-weight: 700;
  }
  .compare-pair {
    display: grid;
    gap: 2px 16px;
    margin: 8px 0 12px;
  }
  .compare-pair dt {
    color: var(--_muted);
    font-size: 14px;
    font-weight: 700;
  }
  .compare-pair dd {
    margin: 0 0 10px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  @media (min-width: 480px) {
    .compare-pair {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto auto;
      grid-auto-flow: column;
    }
  }

  /* Plan cards */
  .chip-btn {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 14px;
    border: 1.5px solid var(--_line);
    border-radius: 999px;
    background: var(--_surface);
    color: var(--_text);
    font: inherit;
    cursor: pointer;
  }
  .chip-btn[aria-pressed='true'] {
    border-color: var(--_accent);
    background: var(--_accent-soft);
    font-weight: 700;
  }
  .chip-btn[disabled] {
    opacity: 0.5;
    cursor: default;
  }
  .value-chips {
    margin-top: 8px;
  }
  .value-card {
    margin-top: 12px;
  }
  .value-card h2 {
    margin: 0 0 2px;
    font-size: 18px;
  }
  .tracker {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  /* Journal prompts */
  .prompt-list {
    list-style: none;
    margin: 4px 0 0;
    padding: 0;
  }
  .prompt-list li + li {
    border-top: 1px solid var(--_line);
  }
  .prompt-list .link-btn {
    display: flex;
    width: 100%;
    padding: 10px 2px;
    color: var(--_text);
    text-decoration: none;
  }
  .prompt-list .link-btn[aria-pressed='true'] {
    color: var(--_accent-strong);
    font-weight: 700;
  }

  /* ---------- SOS ---------- */
  .sos-menu {
    list-style: none;
    margin: 20px 0 0;
    padding: 0;
    display: grid;
    gap: 10px;
  }
  .sos-option,
  .sos-link {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 72px;
    padding: 14px 16px;
    border: 1px solid var(--_line);
    border-radius: 14px;
    background: var(--_surface);
    color: var(--_text);
    text-decoration: none;
  }
  .sos-option:hover,
  .sos-link:hover {
    border-color: var(--_accent);
  }
  .sos-option .title,
  .sos-link .title {
    display: block;
    font-weight: 700;
  }
  .sos-option .preview,
  .sos-link .preview {
    display: block;
    color: var(--_muted);
    font-size: 15px;
  }
  .sos-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 999px;
    background: var(--_accent-soft);
    color: var(--_accent-strong);
  }
  .sos-icon svg {
    width: 24px;
    height: 24px;
  }
  /* The breathing circle grows as you breathe in and shrinks as you breathe out. The cue sits
     above it, so longer cues never spill over the edge of a small circle. Sizes follow the
     width the app is given (container units), with the screen width as a fallback. */
  .breathe {
    container-type: inline-size;
  }
  .breath-cue {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    min-height: 2.6em; /* two lines, so the circle stays put when the cue changes */
    max-width: 16em;
    margin: 16px auto 0;
    font-family: var(--_font-display);
    font-size: 22px;
    font-weight: 600;
    line-height: 1.3;
    text-align: center;
    text-wrap: balance;
  }
  .breathe-stage {
    position: relative;
    display: grid;
    place-items: center;
    height: min(86vw, 360px);
    height: min(95cqi, 360px);
    margin: 8px 0 12px;
  }
  .breath-circle {
    position: absolute;
    inset: 0;
    margin: auto;
    width: min(76vw, 320px);
    height: min(76vw, 320px);
    width: min(84cqi, 320px);
    height: min(84cqi, 320px);
    border-radius: 50%;
    background: var(--_accent-soft);
    box-shadow: inset 0 0 0 2px var(--_accent);
    transform: scale(var(--s, 0.55));
    transition: transform var(--d, 4s) ease-in-out;
  }
  .breath-circle.still {
    transform: none;
    transition: none;
  }
  .breath-count {
    position: relative;
    margin: 0;
    color: var(--_accent-strong);
    font-size: 28px;
    font-weight: 600;
  }
  .ground-step {
    margin-top: 12px;
    text-align: center;
  }
  .ground-count {
    margin: 12px 0 0;
    color: var(--_accent);
    font-size: 64px;
    font-weight: 600;
    line-height: 1;
  }

  :focus-visible {
    outline: 3px solid var(--_accent);
    outline-offset: 2px;
  }
  .sos:focus-visible,
  .btn-sos:focus-visible {
    outline-color: var(--_sos);
  }

  /* ---------- progress ---------- */
  .hero {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    margin: 6px 0 12px;
  }
  .hero-value {
    font-size: 52px;
    font-weight: 600;
    line-height: 1;
  }
  .hero-label {
    color: var(--_muted);
  }
  .stat-row.three {
    grid-template-columns: repeat(3, 1fr);
    margin-top: 16px;
  }
  p.stat {
    margin: 0;
  }
  .seg.wrap {
    flex-wrap: wrap;
    overflow: visible;
  }
  .seg.wrap + .small {
    margin-top: 12px;
  }
  /* Trend charts (colours checked for contrast and colour-blind separation in both themes):
     grey dots for each day, the 7-day average as a line in the accent. */
  .trends {
    display: grid;
    gap: 20px;
  }
  .trend-key {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 16px;
    margin: 0;
    color: var(--_muted);
    font-size: 15px;
  }
  .trend-key span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .key-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--_chart-dot);
  }
  .key-line {
    width: 18px;
    height: 2px;
    border-radius: 1px;
    background: var(--_chart-line);
  }
  .trend {
    margin: 0;
  }
  .trend-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 4px 12px;
  }
  .trend-head h3 {
    margin: 0;
    font-size: 17px;
  }
  .trend-readout {
    margin: 0;
    font-size: 15px;
    color: var(--_muted);
  }
  .trend-readout strong {
    font-weight: 700;
    color: var(--_text);
  }
  .trend-body {
    display: grid;
    grid-template-columns: 22px 1fr;
    gap: 6px;
    margin-top: 8px;
  }
  .trend-y {
    position: relative;
    margin: 8px 0;
    color: var(--_muted);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
  .trend-y span {
    position: absolute;
    right: 0;
    line-height: 1;
    transform: translateY(-50%);
  }
  .trend-plot {
    position: relative;
    height: 128px;
    border-radius: 6px;
    touch-action: pan-y;
    cursor: crosshair;
  }
  .trend-area {
    position: absolute;
    inset: 8px 6px;
  }
  .trend-grid {
    position: absolute;
    left: 0;
    right: 0;
    height: 1px;
    background: var(--_line);
  }
  .trend-cross {
    position: absolute;
    top: -8px;
    bottom: -8px;
    width: 1px;
    margin-left: -0.5px;
    background: var(--_muted);
  }
  .trend-line {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .trend-line path {
    fill: none;
    stroke: var(--_chart-line);
    stroke-width: 2px;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .trend-dot,
  .trend-end {
    position: absolute;
    width: 8px;
    height: 8px;
    margin: -4px 0 0 -4px;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--_surface);
  }
  .trend-dot {
    background: var(--_chart-dot);
  }
  .trend-dot.on {
    background: var(--_text);
  }
  .trend-end {
    width: 10px;
    height: 10px;
    margin: -5px 0 0 -5px;
    background: var(--_chart-line);
  }
  .trend-x {
    display: flex;
    justify-content: space-between;
    margin: 2px 0 0 28px;
    color: var(--_muted);
    font-size: 12px;
  }
  table.trend-table tbody th,
  table.trend-table td {
    white-space: nowrap;
  }
  table.trend-table thead th {
    vertical-align: bottom;
    font-size: 14px;
  }
  table.trend-table thead th[scope='colgroup'] {
    text-align: center;
    font-size: 15px;
    border-bottom: 0;
    padding-bottom: 0;
  }
  table.trend-table tbody td:nth-child(3) {
    padding-right: 14px;
  }
  .courage-month {
    margin: 24px 0 0;
    font-size: 15px;
    font-family: inherit;
    font-weight: 600;
    color: var(--_muted);
  }
  /* The courage log */
  .courage-list {
    list-style: none;
    margin: 12px 0 0;
    padding: 0;
    border-top: 1px solid var(--_line);
  }
  .courage-item {
    padding: 8px 0;
    border-bottom: 1px solid var(--_line);
  }
  .courage-main {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }
  .courage-main a {
    flex: 1;
    display: grid;
    gap: 2px;
    min-height: 44px;
    padding: 4px 0;
    color: var(--_text);
    text-decoration: none;
  }
  .courage-main .meta {
    color: var(--_muted);
    font-size: 14px;
  }
  .courage-main .title {
    font-weight: 600;
  }
  .star-btn {
    flex: none;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--_muted);
    cursor: pointer;
  }
  .star-btn svg {
    width: 24px;
    height: 24px;
  }
  .star-btn[aria-pressed='true'] {
    color: var(--_accent);
  }
  .courage-note {
    margin-top: 4px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--_accent-soft);
  }
  .courage-note p {
    margin: 0;
  }
  .courage-note .link-row {
    margin-top: 6px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
      animation: none !important;
    }
  }
  :host([data-motion='reduce']) *,
  :host([data-motion='reduce']) *::before,
  :host([data-motion='reduce']) *::after {
    transition: none !important;
    animation: none !important;
    scroll-behavior: auto !important;
  }

  /* ---------- settings ---------- */
  .settings-list a {
    display: grid;
    grid-template-columns: 1fr auto;
    column-gap: 12px;
    align-items: center;
  }
  .settings-list a > span {
    grid-column: 1;
  }
  .settings-list a > svg {
    grid-column: 2;
    grid-row: 1 / span 2;
    width: 20px;
    height: 20px;
    color: var(--_muted);
  }
  .plain-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .notice-title {
    margin: 0 0 6px;
    font-size: 17px;
  }
  .notice a {
    color: inherit;
    font-weight: 600;
  }

  /* ---------- evening nudge on Today ---------- */
  .nudge {
    display: flex;
    gap: 8px;
    align-items: flex-start;
    margin: 0 0 12px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--_accent-soft);
    color: var(--_accent-strong);
    font-size: 15px;
    font-weight: 600;
  }
  .nudge svg {
    flex: none;
    width: 20px;
    height: 20px;
    margin-top: 1px;
  }
  @media (forced-colors: active) {
    .btn,
    .option,
    .sos,
    .card {
      border: 1px solid ButtonText;
    }
    .breath-circle {
      border: 2px solid CanvasText;
    }
    .bar {
      border: 1px solid CanvasText;
    }
    .bar > span,
    .progress > span {
      forced-color-adjust: none;
      background: Highlight;
    }
    .tab[aria-current='page'],
    .seg a[aria-current='page'],
    .seg button[aria-pressed='true'],
    .scale-opt input:checked + span,
    .chip input:checked + span,
    .chip-btn[aria-pressed='true'],
    .choice:has(input:checked) {
      forced-color-adjust: none;
      background: Highlight;
      color: HighlightText;
    }
    .dumbbell .track,
    .dumbbell .span,
    .dumbbell .dot.now {
      forced-color-adjust: none;
      background: CanvasText;
    }
    .trend-line path {
      stroke: CanvasText;
    }
    .trend-dot,
    .trend-end,
    .trend-grid,
    .trend-cross,
    .key-dot,
    .key-line {
      forced-color-adjust: none;
    }
    .trend-dot,
    .key-dot,
    .trend-grid,
    .trend-cross {
      background: GrayText;
      box-shadow: none;
    }
    .trend-end,
    .trend-dot.on,
    .key-line {
      background: CanvasText;
    }
    .star-btn[aria-pressed='true'] {
      color: Highlight;
    }
  }
  @media (min-width: 600px) {
    h1 {
      font-size: 34px;
    }
  }
`;
