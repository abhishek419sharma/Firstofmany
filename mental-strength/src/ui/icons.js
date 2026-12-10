import { svg, html } from '../../vendor/lit.js';

// Simple line icons drawn for this app (24×24, 2px stroke, currentColor). All are decorative:
// every control that uses one also has a text label or an aria-label.
const icon = (body) =>
  html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
  back: () => icon(svg`<path d="M15 18l-6-6 6-6"/>`),
  clock: () => icon(svg`<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>`),
  settings: () =>
    icon(svg`<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>`),
  phone: () => icon(svg`<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>`),
  message: () => icon(svg`<path d="M4.5 5.5h15a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4.5 3.5v-3.5h-1a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/>`),
  external: () => icon(svg`<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>`),
  check: () => icon(svg`<path d="M5 12.5l4.5 4.5L19 7.5"/>`),
  heart: () => icon(svg`<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>`),
  today: () => icon(svg`<path d="M3 19h18M6.5 19a5.5 5.5 0 0 1 11 0M12 5v3M4.9 9.9l2 2M19.1 9.9l-2 2"/>`),
  journal: () => icon(svg`<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>`),
  library: () =>
    icon(svg`<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20"/>`),
  map: () => icon(svg`<path d="M9 4.5L3.5 6.5v13l5.5-2 6 2 5.5-2v-13l-5.5 2-6-2zM9 4.5v13M15 6.5v13"/>`),
  lock: () => icon(svg`<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>`),
  chevron: () => icon(svg`<path d="M9 6l6 6-6 6"/>`),
  circle: () => icon(svg`<circle cx="12" cy="12" r="8"/>`),
  current: () => icon(svg`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"/>`),
  search: () => icon(svg`<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>`),
  plus: () => icon(svg`<path d="M12 5v14M5 12h14"/>`),
  letter: () => icon(svg`<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M4 7l8 6 8-6"/>`),
  tools: () => icon(svg`<rect x="3.5" y="8" width="17" height="11.5" rx="2"/><path d="M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2M3.5 13h17M10.5 13v1.5h3V13"/>`),
  breathe: () => icon(svg`<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h6"/>`),
  ground: () => icon(svg`<path d="M12 3v10M8.5 6.5L12 3l3.5 3.5M5 17c2-1.5 4.5-1.5 7 0s5 1.5 7 0M5 21c2-1.5 4.5-1.5 7 0s5 1.5 7 0"/>`),
  unhook: () => icon(svg`<circle cx="12" cy="11" r="7.5"/><path d="M8.5 11h7M9 7.5c1.8 1.2 4.2 1.2 6 0"/>`),
  trash: () => icon(svg`<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>`),
  progress: () => icon(svg`<path d="M4 4v16h16"/><path d="M7.5 15l3.5-4 3 2.5 5-6.5"/>`),
  star: () => icon(svg`<path d="M12 3.8l2.5 5.1 5.6.8-4.05 3.95.96 5.6L12 16.6l-5.01 2.65.96-5.6L3.9 9.7l5.6-.8z"/>`),
  starFilled: () =>
    icon(svg`<path fill="currentColor" d="M12 3.8l2.5 5.1 5.6.8-4.05 3.95.96 5.6L12 16.6l-5.01 2.65.96-5.6L3.9 9.7l5.6-.8z"/>`),
  // The app mark: three balanced stones.
  mark: () =>
    html`<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="7" fill="var(--_accent)"/>
      <ellipse cx="16" cy="21" rx="9.4" ry="3.6" fill="var(--_on-accent)"/>
      <ellipse cx="16" cy="14.25" rx="6.6" ry="2.6" fill="var(--_on-accent)"/>
      <ellipse cx="16" cy="9.25" rx="4" ry="1.9" fill="var(--_on-accent)"/>
    </svg>`,
};
