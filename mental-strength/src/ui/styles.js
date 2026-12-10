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

  .app {
    max-width: 560px;
    margin: 0 auto;
    padding: 0 20px calc(40px + env(safe-area-inset-bottom, 0px));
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

  :focus-visible {
    outline: 3px solid var(--_accent);
    outline-offset: 2px;
  }
  .sos:focus-visible,
  .btn-sos:focus-visible {
    outline-color: var(--_sos);
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
      animation: none !important;
    }
  }
  @media (forced-colors: active) {
    .btn,
    .option,
    .sos,
    .card {
      border: 1px solid ButtonText;
    }
    .bar {
      border: 1px solid CanvasText;
    }
    .bar > span,
    .progress > span {
      forced-color-adjust: none;
      background: Highlight;
    }
  }
  @media (min-width: 600px) {
    h1 {
      font-size: 34px;
    }
  }
`;
