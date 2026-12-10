import { svg, html } from '../../vendor/lit.js';

// Simple line icons drawn for this app (24×24, 2px stroke, currentColor). All are decorative:
// every control that uses one also has a text label or an aria-label.
const icon = (body) =>
  html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
  back: () => icon(svg`<path d="M15 18l-6-6 6-6"/>`),
  settings: () =>
    icon(svg`<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>`),
  phone: () => icon(svg`<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>`),
  message: () => icon(svg`<path d="M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4.5 3.5v-3.5h-1a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/>`),
  external: () => icon(svg`<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>`),
  check: () => icon(svg`<path d="M5 12.5l4.5 4.5L19 7.5"/>`),
  heart: () => icon(svg`<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>`),
  // The app mark: three balanced stones.
  mark: () =>
    html`<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="7" fill="var(--_accent)"/>
      <ellipse cx="16" cy="21" rx="9.4" ry="3.6" fill="var(--_on-accent)"/>
      <ellipse cx="16" cy="14.25" rx="6.6" ry="2.6" fill="var(--_on-accent)"/>
      <ellipse cx="16" cy="9.25" rx="4" ry="1.9" fill="var(--_on-accent)"/>
    </svg>`,
};
