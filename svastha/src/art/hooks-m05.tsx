/** Hook illustrations for Module 5, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

const FLAME = 'M0-18C7-9 9-3 7 4 5 10-5 10-7 4-9-2-5-6-3-8-3-4-1-2 1-3 2-7 0-12 0-18Z';

/** 5.1 A clay hearth, lit at dawn, with the day's pot on it. */
export function Chulha() {
  return (
    <>
      <path d="M10 156H210" {...ink} />
      <path d="M86 52c-4-6 4-8 0-14M104 48c-4-6 4-8 0-14M122 52c-4-6 4-8 0-14" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M72 62h76l-6 34H78Z" {...ink} fill="var(--sandal-strong)" />
      <ellipse cx="110" cy="62" rx="38" ry="6" {...ink} fill="var(--sandal)" />
      <path d="M50 156V108c0-8 6-12 14-12h92c8 0 14 4 14 12v48" {...ink} fill="var(--sandal-tint)" />
      <path d="M88 156v-26c0-12 44-12 44 0v26" {...ink} fill="var(--paper-sunk)" />
      <g transform="translate(110 148)"><path d={FLAME} fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1.2" transform="scale(1.3)" /></g>
      <g transform="translate(98 151)"><path d={FLAME} fill="var(--kumkum-tint)" stroke="var(--ink)" strokeWidth="1.1" transform="scale(.8)" /></g>
      <g transform="translate(122 151)"><path d={FLAME} fill="var(--kumkum-tint)" stroke="var(--ink)" strokeWidth="1.1" transform="scale(.8)" /></g>
      <path d="M150 150l44-14M156 156l42-10" stroke="var(--sandal-strong)" strokeWidth="4" strokeLinecap="round" />
      <path d="M26 156c2-10 10-12 16-8" {...ink} strokeWidth="1.3" />
    </>
  );
}

/** 5.2 One lunch thali, four friends' fires: steady, tall, low and flickering. */
export function ThaliFour() {
  const bowls: [number, number, string][] = [[84, 62, 'var(--turmeric)'], [110, 52, 'var(--neem-tint)'], [136, 62, 'var(--kumkum-tint)'], [126, 96, 'var(--sandal-tint)']];
  const flames: [number, number, number, string, number][] = [
    [30, 52, 1, 'var(--turmeric)', 0],
    [190, 52, 1.35, 'var(--kumkum-tint)', 0],
    [30, 128, 0.7, 'var(--sandal-tint)', 0],
    [190, 128, 1, 'var(--turmeric)', 18],
  ];
  return (
    <>
      <ellipse cx="110" cy="84" rx="58" ry="46" {...ink} fill="var(--paper-sunk)" />
      <ellipse cx="110" cy="84" rx="50" ry="39" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
      {bowls.map(([x, y, fill]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx="11" ry="8" {...ink} fill="var(--surface)" />
          <ellipse cx={x} cy={y - 1} rx="7.5" ry="4.5" fill={fill} />
        </g>
      ))}
      <path d="M78 98c4-10 20-12 28-2 2 6-4 12-14 12s-16-4-14-10Z" {...ink} fill="var(--surface)" />
      {flames.map(([x, y, s, fill, tilt], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
          <path d={FLAME} fill={fill} stroke="var(--ink)" strokeWidth={1.3 / s} />
        </g>
      ))}
      <path d="M22 140c4-4 8-4 12 0M26 146c3-3 6-3 9 0" fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" strokeLinecap="round" />
    </>
  );
}

/** 5.3 Porridge left on a weak flame: a sticky crust on the bottom of the pan. */
export function StickyPot() {
  return (
    <>
      <path d="M10 156H210" {...ink} />
      <path d="M52 60h104v62a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14Z" {...ink} fill="var(--surface)" />
      <path d="M156 70h40" {...ink} strokeWidth="5" />
      <path d="M53 104c18 6 34-4 52 2s30-2 50 2v16a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14Z" fill="var(--sandal-strong)" opacity=".75" />
      <path d="M53 104c18 6 34-4 52 2s30-2 50 2" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
      <path d="M60 116c4 2 8 0 12 2M90 122c4 2 8 0 12 2M120 116c4 2 8 0 12 2" stroke="var(--ink)" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M118 24l-14 92" {...ink} strokeWidth="3" />
      <ellipse cx="100" cy="118" rx="8" ry="4" transform="rotate(-80 100 118)" {...ink} fill="var(--paper-sunk)" />
      <path d="M86 148c2-4 6-4 6 0M100 148c2-5 7-5 7 0M115 148c2-4 6-4 6 0" fill="none" stroke="var(--vata)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M70 152h70" {...ink} />
      <path d="M70 40c-3-5 3-7 0-12M84 36c-3-5 3-7 0-12" fill="none" stroke="var(--ink-subtle)" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="2 3" />
    </>
  );
}

/** 5.4 Before the meal: a slice of fresh ginger with a pinch of rock salt and a squeeze of lemon. */
export function GingerSalt() {
  return (
    <>
      <path d="M10 156H210" {...ink} />
      <ellipse cx="96" cy="118" rx="70" ry="22" {...ink} fill="var(--paper-sunk)" />
      <ellipse cx="96" cy="114" rx="58" ry="16" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
      <ellipse cx="84" cy="110" rx="20" ry="10" {...ink} fill="var(--turmeric-tint)" />
      <path d="M70 110c8-4 20-4 28 0M74 106l6 8M88 104l-2 12M96 108l-6 6" stroke="var(--turmeric-strong)" strokeWidth="1" strokeLinecap="round" />
      {[[110, 112], [116, 108], [114, 116], [120, 113]].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y}l3-3 3 3-3 3Z`} fill="var(--surface)" stroke="var(--ink)" strokeWidth="1" />
      ))}
      <path d="M128 98c8-12 26-12 34 0Z" {...ink} fill="var(--turmeric)" />
      <path d="M134 98l11-9 11 9M145 89v9" stroke="var(--ink)" strokeWidth="1" />
      <path d="M150 52c10-8 26-6 32 4 6 8 2 18-8 18-6 0-8 6-14 6-10 0-16-10-12-18 2-4 0-6 2-10Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M180 56c6-6 14-4 16 2M158 60c4 2 8 2 10 0M164 70c3 1 6 1 8-1" {...ink} strokeWidth="1.2" />
      <path d="M40 40c6 6 6 14 0 20M30 44c4 4 4 10 0 14" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
    </>
  );
}
