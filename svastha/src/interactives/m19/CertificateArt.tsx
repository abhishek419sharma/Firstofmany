/**
 * The certificate of completion (Lesson 19.4) as one SVG, A4 landscape at 96 dpi: a lotus seal, the title, the name,
 * the course, the date, the serial and the line that it is not a professional or medical qualification. Colours are literal,
 * not theme variables, so the certificate looks the same in dark mode, in print and as a PNG. `certificatePng`
 * draws it on a canvas with the course's fonts embedded, since an SVG drawn as an image cannot load fonts itself.
 */
import type { Ref } from 'react';
import literata400 from '@fontsource/literata/files/literata-latin-400-normal.woff2?url';
import literata600 from '@fontsource/literata/files/literata-latin-600-normal.woff2?url';
import sourceSans from '@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2?url';
import { CERT_TEXT } from '@/content/visuals/m19';
import { formatDate } from '@/engine/dates';
import { useL } from '@/app/hooks';
import { fill } from '../m08/shared';
import { localeTag } from '@/i18n/hindi';

export const CERT_W = 1123;
export const CERT_H = 794;
const PAPER = '#FAF6EE';
const INK = '#2A2018';
const MUTED = '#5F5246';
const INDIGO = '#2E3B78';
const GOLD = '#AD7408';
const GOLD_TINT = '#FBEFD3';
const SANDAL = '#C49A6C';
const SERIF = "Literata, 'Iowan Old Style', Georgia, serif";
const SANS = "'Source Sans 3 Variable', 'Source Sans 3', 'Segoe UI', Arial, sans-serif";

/** "9 December 2026" from "2026-12-09". */
export const certDate = (day: string) => formatDate(day.slice(0, 10), localeTag(), { day: 'numeric', month: 'long', year: 'numeric' });

/** The name's size: as large as fits the line, down to a floor for very long names. */
const nameSize = (name: string) => Math.max(28, Math.min(56, Math.floor(820 / (0.56 * Math.max(1, [...name].length)))));

/** An eight-petalled lotus, the seal's mark. */
function Lotus({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="54" fill={GOLD_TINT} stroke={GOLD} strokeWidth="2.5" />
      <circle r="47" fill="none" stroke={GOLD} strokeWidth="1" />
      {Array.from({ length: 8 }, (_, k) => (
        <path key={k} d="M0 -9C9 -17 10 -30 0 -41C-10 -30 -9 -17 0 -9Z" fill={PAPER} stroke={GOLD} strokeWidth="1.6" transform={`rotate(${k * 45})`} />
      ))}
      <circle r="7" fill={INDIGO} />
    </g>
  );
}

function Corner({ x, y, rot }: { x: number; y: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} fill="none" stroke={GOLD} strokeWidth="1.6">
      <path d="M0 26V0H26" />
      <path d="M8 8l7 7-7 7-7-7Z" fill={GOLD_TINT} transform="translate(7 0)" />
    </g>
  );
}

type ArtProps = {
  name: string;
  issuedAt: string;
  serial: string;
  ref?: Ref<SVGSVGElement>;
  className?: string;
  /** Drawn small inside another drawing (the 19.4 diagram): where it goes there, and no label of its own. */
  frame?: { x: number; y: number; width: number };
};

export function CertificateArt({ name, issuedAt, serial, ref, className, frame }: ArtProps) {
  const l = useL();
  const date = certDate(issuedAt);
  const mid = CERT_W / 2;
  const place = frame
    ? { x: frame.x, y: frame.y, width: frame.width, height: (frame.width * CERT_H) / CERT_W, 'aria-hidden': true as const }
    : { className: className ?? 'cert-svg', role: 'img', 'aria-label': fill(l(CERT_TEXT.alt), { name, date, serial }) };
  return (
    <svg ref={ref} viewBox={`0 0 ${CERT_W} ${CERT_H}`} xmlns="http://www.w3.org/2000/svg" {...place}>
      <rect width={CERT_W} height={CERT_H} fill={PAPER} />
      <rect x="24" y="24" width={CERT_W - 48} height={CERT_H - 48} fill="none" stroke={INDIGO} strokeWidth="3" />
      <rect x="36" y="36" width={CERT_W - 72} height={CERT_H - 72} fill="none" stroke={GOLD} strokeWidth="1.2" />
      <Corner x={48} y={48} rot={0} />
      <Corner x={CERT_W - 48} y={48} rot={90} />
      <Corner x={CERT_W - 48} y={CERT_H - 48} rot={180} />
      <Corner x={48} y={CERT_H - 48} rot={270} />

      <Lotus x={mid} y={104} />
      <text x={mid} y="182" textAnchor="middle" fontFamily={SANS} fontSize="17" fontWeight="600" letterSpacing="5" fill={MUTED}>SVASTHA</text>
      <text x={mid} y="240" textAnchor="middle" fontFamily={SERIF} fontSize="50" fontWeight="600" fill={INDIGO}>{l(CERT_TEXT.heading)}</text>
      <g stroke={GOLD} strokeWidth="1.4">
        <path d={`M${mid - 150} 266H${mid - 14}M${mid + 14} 266H${mid + 150}`} />
        <path d={`M${mid} 258l8 8-8 8-8-8Z`} fill={GOLD_TINT} />
      </g>
      <text x={mid} y="322" textAnchor="middle" fontFamily={SANS} fontSize="22" fill={MUTED}>{l(CERT_TEXT.certifies)}</text>
      <text x={mid} y="396" textAnchor="middle" fontFamily={SERIF} fontSize={nameSize(name)} fontWeight="600" fill={INK}>{name}</text>
      <path d={`M${mid - 300} 418H${mid + 300}`} stroke={SANDAL} strokeWidth="1.2" />
      <text x={mid} y="468" textAnchor="middle" fontFamily={SERIF} fontSize="25" fill={INK}>{l(CERT_TEXT.completed)}</text>
      <text x={mid} y="504" textAnchor="middle" fontFamily={SANS} fontSize="19" fill={MUTED}>{l(CERT_TEXT.scope)}</text>

      <g fontFamily={SANS}>
        <text x="230" y="604" textAnchor="middle" fontSize="13" fontWeight="600" letterSpacing="2.5" fill={MUTED}>{l(CERT_TEXT.date).toLocaleUpperCase('en')}</text>
        <path d="M120 616H340" stroke={SANDAL} strokeWidth="1" />
        <text x="230" y="646" textAnchor="middle" fontFamily={SERIF} fontSize="21" fill={INK}>{date}</text>
        <text x={CERT_W - 230} y="604" textAnchor="middle" fontSize="13" fontWeight="600" letterSpacing="2.5" fill={MUTED}>{l(CERT_TEXT.serial).toLocaleUpperCase('en')}</text>
        <path d={`M${CERT_W - 340} 616H${CERT_W - 120}`} stroke={SANDAL} strokeWidth="1" />
        <text x={CERT_W - 230} y="646" textAnchor="middle" fontSize="20" fontWeight="600" letterSpacing="1" fill={INK}>{serial}</text>
      </g>
      <text x={mid} y="722" textAnchor="middle" fontFamily={SANS} fontSize="15" fill={MUTED}>{l(CERT_TEXT.disclaimer)}</text>
    </svg>
  );
}

const base64 = (buf: ArrayBuffer) => {
  const bytes = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
};

/** The fonts the certificate uses, as @font-face rules with the files inlined. */
async function embeddedFonts(): Promise<string> {
  const faces = [
    { family: 'Literata', weight: '400', url: literata400 },
    { family: 'Literata', weight: '600', url: literata600 },
    { family: 'Source Sans 3 Variable', weight: '200 900', url: sourceSans },
  ];
  const rules = await Promise.all(
    faces.map(async (f) => {
      const res = await fetch(f.url);
      if (!res.ok) throw new Error(`font ${res.status}`);
      return `@font-face{font-family:'${f.family}';font-style:normal;font-weight:${f.weight};src:url(data:font/woff2;base64,${base64(await res.arrayBuffer())}) format('woff2');}`;
    }),
  );
  return rules.join('');
}

/** The certificate as a PNG at twice its size (2246 × 1588 pixels). */
export async function certificatePng(svg: SVGSVGElement, scale = 2): Promise<Blob> {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('width', String(CERT_W));
  clone.setAttribute('height', String(CERT_H));
  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  style.textContent = await embeddedFonts();
  clone.insertBefore(style, clone.firstChild);
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('svg image'));
      img.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = CERT_W * scale;
    canvas.height = CERT_H * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('png'))), 'image/png'));
  } finally {
    URL.revokeObjectURL(url);
  }
}
