/**
 * The icon set (docs/02-design-system.md § 6): 24 px grid, 1.5 px ink stroke, an optional pigment wash set
 * through the --wash custom property. One inline sprite; icons reference it with <use>.
 */
import type { CSSProperties } from 'react';

export type IconName =
  | 'space' | 'air' | 'fire' | 'water' | 'earth' | 'vata' | 'pitta' | 'kapha'
  | 'leaf' | 'yantra' | 'nib' | 'lens' | 'compass' | 'diya' | 'book' | 'tune' | 'mirror' | 'sprout' | 'scale'
  | 'ribbon' | 'question' | 'path' | 'sun' | 'seated' | 'person' | 'clock' | 'speak' | 'alert' | 'check' | 'cross'
  | 'lock' | 'left' | 'right' | 'up' | 'down' | 'download' | 'upload' | 'print' | 'cards' | 'trash' | 'external'
  | 'plus' | 'location' | 'moon' | 'undo' | 'menu' | 'star';

type IconProps = { name: IconName; className?: string; label?: string; style?: CSSProperties };

export function Icon({ name, className, label, style }: IconProps) {
  return (
    <svg
      className={`icon${className ? ` ${className}` : ''}`}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
      focusable="false"
      style={style}
    >
      <use href={`#i-${name}`} />
    </svg>
  );
}

const wash = { fill: 'var(--wash,none)' } as const;

/** Rendered once, at the top of the app shell. */
export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="i-space" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" style={wash} /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></symbol>
        <symbol id="i-air" viewBox="0 0 24 24"><g stroke="none" style={wash}><path d="M12 3.5 19.36 16.25H4.64Z" /><path d="M12 20.5 4.64 7.75h14.72Z" /></g><path d="M12 3.5 19.36 16.25H4.64Z" /><path d="M12 20.5 4.64 7.75h14.72Z" /></symbol>
        <symbol id="i-fire" viewBox="0 0 24 24"><path d="M12 3.8 20.2 18.6H3.8Z" style={wash} /><path d="M12 10.3c1.6 1.8 2.4 3.1 2.4 4.3a2.4 2.4 0 0 1-4.8 0c0-1.2.8-2.5 2.4-4.3Z" /></symbol>
        <symbol id="i-water" viewBox="0 0 24 24"><path d="M4 10.5a8 8 0 0 0 16 0a8 5.2 0 0 1-16 0Z" style={wash} /><path d="M8 6c1.3-1 2.7-1 4 0s2.7 1 4 0" /></symbol>
        <symbol id="i-earth" viewBox="0 0 24 24"><rect x="4.5" y="4.5" width="15" height="15" rx="1" style={wash} /><path d="M7.5 16.5 10.6 11.6l2.2 2.9 1.7-2.1 2 4.1" /></symbol>
        <symbol id="i-vata" viewBox="0 0 24 24"><path d="M3 8.5h9.5a2.5 2.5 0 1 0-2.5-2.5" /><path d="M3 12.5h14a3 3 0 1 1-3 3" /><path d="M5 16.5h4" /></symbol>
        <symbol id="i-pitta" viewBox="0 0 24 24"><path d="M12 3.2c3.3 3.5 5.2 6.3 5.2 9a5.2 5.2 0 0 1-10.4 0c0-1.9 1-3.6 2.5-5.2.3 1.6 1 2.7 2 3.2-.5-2.4-.2-4.6.7-7Z" style={wash} /><path d="M12 13.2c.9 1 1.4 1.8 1.4 2.4a1.4 1.4 0 0 1-2.8 0c0-.6.5-1.4 1.4-2.4Z" /></symbol>
        <symbol id="i-kapha" viewBox="0 0 24 24"><path d="M12 3.5c3 3.3 4.6 5.8 4.6 7.9a4.6 4.6 0 0 1-9.2 0c0-2.1 1.6-4.6 4.6-7.9Z" style={wash} /><path d="M4 20.5c1.3-2.5 3.8-3.8 8-3.8s6.7 1.3 8 3.8Z" /></symbol>
        <symbol id="i-leaf" viewBox="0 0 24 24"><path d="M3.5 9.2c0-.9.8-1.7 1.7-1.7h13.6c.9 0 1.7.8 1.7 1.7v5.6c0 .9-.8 1.7-1.7 1.7H5.2c-.9 0-1.7-.8-1.7-1.7Z" style={wash} /><circle cx="8.2" cy="12" r="1" /><circle cx="15.8" cy="12" r="1" /></symbol>
        <symbol id="i-yantra" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 19 5.94 8.5h12.12Z" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" /></symbol>
        <symbol id="i-nib" viewBox="0 0 24 24"><path d="M12 3.5 17 10l-5 10.5L7 10Z" /><path d="M12 20.5V13" /><circle cx="12" cy="11.4" r="1.3" /></symbol>
        <symbol id="i-lens" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" /><path d="M15 15l5 5" /></symbol>
        <symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M14.9 9.1 13.2 13.2 9.1 14.9 10.8 10.8Z" style={wash} /></symbol>
        <symbol id="i-diya" viewBox="0 0 24 24"><path d="M3.5 13.5h17c0 3-3.8 5.5-8.5 5.5s-8.5-2.5-8.5-5.5Z" style={wash} /><path d="M12 4.5c1.5 1.7 2.3 3 2.3 4.1a2.3 2.3 0 0 1-4.6 0c0-1.1.8-2.4 2.3-4.1Z" /></symbol>
        <symbol id="i-book" viewBox="0 0 24 24"><path d="M12 6.5c-1.8-1.3-4.3-2-7.5-2v13c3.2 0 5.7.7 7.5 2 1.8-1.3 4.3-2 7.5-2v-13c-3.2 0-5.7.7-7.5 2Z" style={wash} /><path d="M12 6.5v13" /></symbol>
        <symbol id="i-tune" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16" /><circle cx="9" cy="8" r="2.2" style={{ fill: 'var(--wash,var(--surface))' }} /><circle cx="15" cy="16" r="2.2" style={{ fill: 'var(--wash,var(--surface))' }} /></symbol>
        <symbol id="i-mirror" viewBox="0 0 24 24"><circle cx="12" cy="9.5" r="5.5" style={wash} /><path d="M12 15v5.5M9.5 20.5h5" /></symbol>
        <symbol id="i-sprout" viewBox="0 0 24 24"><path d="M12 20v-7.5" /><path d="M12 13c0-3.6-2.6-6-6-6 0 3.4 2.6 6 6 6Z" style={wash} /><path d="M12 11c0-3.3 2.4-5.5 5.6-5.5 0 3.2-2.4 5.5-5.6 5.5Z" style={wash} /><path d="M7.5 20h9" /></symbol>
        <symbol id="i-scale" viewBox="0 0 24 24"><path d="M12 4v15M8.5 19.5h7M5 7.5h14" /><path d="M5 7.5 2.8 13M5 7.5 7.2 13M19 7.5 16.8 13M19 7.5 21.2 13" /><path d="M2.5 13h5a2.5 2.5 0 0 1-5 0Z" style={wash} /><path d="M16.5 13h5a2.5 2.5 0 0 1-5 0Z" style={wash} /></symbol>
        <symbol id="i-ribbon" viewBox="0 0 24 24"><path d="M7 3.5h10v17l-5-3.5-5 3.5Z" style={wash} /></symbol>
        <symbol id="i-question" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M9.8 9.6a2.3 2.3 0 0 1 4.4.9c0 1.6-2.2 2-2.2 3.4" /><circle cx="12" cy="16.7" r=".9" fill="currentColor" stroke="none" /></symbol>
        <symbol id="i-path" viewBox="0 0 24 24"><circle cx="6" cy="5.5" r="2" style={wash} /><circle cx="18" cy="18.5" r="2" style={wash} /><path d="M8 5.5h6.5a3.5 3.5 0 0 1 0 7h-5a3.5 3.5 0 0 0 0 7H16" /></symbol>
        <symbol id="i-sun" viewBox="0 0 24 24"><path d="M3.5 18h17" /><path d="M7 18a5 5 0 0 1 10 0" style={wash} /><path d="M12 7.5v2M6.3 10.3l1.4 1.4M17.7 10.3l-1.4 1.4M3.8 14.5h1.9M18.3 14.5h1.9" /></symbol>
        <symbol id="i-seated" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.2" style={wash} /><path d="M12 7.5v6M7 11.5c1.6-1.1 3.2-1.6 5-1.6s3.4.5 5 1.6M4.5 18.5c2.2-2 4.7-3 7.5-3s5.3 1 7.5 3M8 16.6c2.6 1.5 5.4 1.5 8 0" /></symbol>
        <symbol id="i-person" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5" style={wash} /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></symbol>
        <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></symbol>
        <symbol id="i-speak" viewBox="0 0 24 24"><path d="M4.5 9.5h3l4-3.5v12l-4-3.5h-3Z" /><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" /></symbol>
        <symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 4 21 19.5H3Z" style={wash} /><path d="M12 10v4.2" /><circle cx="12" cy="16.9" r=".9" fill="currentColor" stroke="none" /></symbol>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></symbol>
        <symbol id="i-cross" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></symbol>
        <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5.5" y="10.5" width="13" height="9.5" rx="1.5" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></symbol>
        <symbol id="i-left" viewBox="0 0 24 24"><path d="M14.5 6 8.5 12l6 6" /></symbol>
        <symbol id="i-right" viewBox="0 0 24 24"><path d="M9.5 6l6 6-6 6" /></symbol>
        <symbol id="i-up" viewBox="0 0 24 24"><path d="M6 14.5 12 8.5l6 6" /></symbol>
        <symbol id="i-down" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6" /></symbol>
        <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" /></symbol>
        <symbol id="i-upload" viewBox="0 0 24 24"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 19.5h14" /></symbol>
        <symbol id="i-print" viewBox="0 0 24 24"><path d="M7 9V4.5h10V9" /><rect x="4" y="9" width="16" height="7.5" rx="1.5" style={wash} /><path d="M7 14h10v5.5H7Z" /></symbol>
        <symbol id="i-cards" viewBox="0 0 24 24"><rect x="4" y="7" width="12" height="13" rx="1.5" style={wash} /><path d="M8 4h10.5c.8 0 1.5.7 1.5 1.5V16" /></symbol>
        <symbol id="i-trash" viewBox="0 0 24 24"><path d="M5 7h14M10 4.5h4M7 7l.8 12.5h8.4L17 7" /></symbol>
        <symbol id="i-external" viewBox="0 0 24 24"><path d="M14 5h5v5M19 5l-8 8M17 13.5V19H5V7h5.5" /></symbol>
        <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></symbol>
        <symbol id="i-location" viewBox="0 0 24 24"><path d="M12 21s6.5-6.1 6.5-11a6.5 6.5 0 0 0-13 0c0 4.9 6.5 11 6.5 11Z" style={wash} /><circle cx="12" cy="10" r="2.3" /></symbol>
        <symbol id="i-moon" viewBox="0 0 24 24"><path d="M18.5 14.5A7 7 0 0 1 9.5 5.5a7 7 0 1 0 9 9Z" style={wash} /></symbol>
        <symbol id="i-undo" viewBox="0 0 24 24"><path d="M9 7.5 5 11.5l4 4M5.5 11.5H15a4.5 4.5 0 0 1 0 9h-2" /></symbol>
        <symbol id="i-menu" viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h9" /></symbol>
        <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8Z" style={wash} /></symbol>
        <symbol id="o-corner" viewBox="0 0 30 30"><path d="M2 28V12C2 6.5 6.5 2 12 2h16" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M7 28V14c0-3.9 3.1-7 7-7h14" fill="none" stroke="currentColor" strokeWidth=".7" /><circle cx="11.5" cy="11.5" r="1.6" fill="currentColor" /></symbol>
      </defs>
    </svg>
  );
}

/** The Svastha emblem: a palm-leaf folio inside a circle. */
export function Emblem({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="25.5" fill="none" stroke="var(--sandal-strong)" strokeWidth=".8" />
      <path d="M12 28.5c0-2.2 1.8-4 4-4h32c2.2 0 4 1.8 4 4v7c0 2.2-1.8 4-4 4H16c-2.2 0-4-1.8-4-4Z" fill="var(--turmeric-tint)" stroke="currentColor" strokeWidth="1.5" />
      <path d="M18 29.5h28M18 34.5h28" stroke="var(--sandal-strong)" strokeWidth=".8" />
      <circle cx="23" cy="32" r="1.8" fill="var(--paper)" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="41" cy="32" r="1.8" fill="var(--paper)" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="15.5" r="1.8" fill="var(--kumkum)" />
    </svg>
  );
}

/** The four manuscript corners of a folio. */
export function Corners() {
  return (
    <>
      {(['tl', 'tr', 'bl', 'br'] as const).map((c) => (
        <svg key={c} className={`corner ${c}`} aria-hidden="true" focusable="false">
          <use href="#o-corner" />
        </svg>
      ))}
    </>
  );
}

/** A palm-leaf divider. */
export function Vine() {
  return (
    <svg className="vine" viewBox="0 0 400 28" aria-hidden="true" focusable="false">
      <path d="M0 14H118M282 14H400" stroke="currentColor" strokeWidth="1" />
      <path d="M126 14c0-5 3-8 8-8h132c5 0 8 3 8 8s-3 8-8 8H134c-5 0-8-3-8-8Z" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
      <path d="M146 10.5h108M146 17.5h108" stroke="var(--sandal)" strokeWidth=".8" />
      <circle cx="168" cy="14" r="2.2" fill="var(--paper)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
      <circle cx="232" cy="14" r="2.2" fill="var(--paper)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
    </svg>
  );
}

export const DOSHA_ICON = { vata: 'vata', pitta: 'pitta', kapha: 'kapha' } as const satisfies Record<string, IconName>;
