/** Hook illustrations for Module 9, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** 9.1 A late dinner of crackers and black tea at a drawing desk, under a crescent moon, with a draught blowing through. */
export function DeskDinner() {
  return (
    <>
      <path d="M190 22a14 14 0 1 0 12 22 11 11 0 0 1-12-22Z" {...ink} fill="var(--indigo-tint)" />
      <circle cx="166" cy="30" r="1.5" fill="var(--sandal-strong)" /><circle cx="206" cy="62" r="1.3" fill="var(--sandal-strong)" />
      {/* A draught: wind lines */}
      <path d="M14 40c16-6 26 6 42 0s22-8 30 0M22 58c12-4 20 4 32 0" fill="none" stroke="var(--vata)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 150H212" {...ink} />
      {/* Drawing board with a plan pinned to it */}
      <path d="M24 148l14-62h74l14 62" {...ink} fill="var(--paper-sunk)" />
      <path d="M44 96h58v38H44Z" {...ink} fill="var(--surface)" strokeWidth="1.3" />
      <path d="M52 104h20v14H52ZM78 104h16v24H78ZM52 122h20v6" stroke="var(--indigo)" strokeWidth="1.1" fill="none" />
      {/* Crackers on a plate */}
      <ellipse cx="150" cy="140" rx="30" ry="7" {...ink} fill="var(--surface)" />
      {[[134, 132, -8], [148, 128, 6], [160, 133, -4]].map(([x, y, a], k) => (
        <g key={k} transform={`rotate(${a} ${x} ${y})`}>
          <rect x={x! - 9} y={y! - 6} width="18" height="12" rx="1.5" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx={x! - 4} cy={y! - 2} r=".9" fill="var(--sandal-strong)" /><circle cx={x! + 4} cy={y! + 2} r=".9" fill="var(--sandal-strong)" />
        </g>
      ))}
      {[[176, 146], [182, 144], [122, 147]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.2" fill="var(--sandal-strong)" />)}
      {/* A glass of black tea, gone cold: no steam */}
      <path d="M186 112h20l-3 36h-14Z" {...ink} fill="var(--surface)" strokeWidth="1.4" />
      <path d="M187.5 120h17l-2.3 26h-12.4Z" fill="var(--kumkum)" opacity=".75" />
    </>
  );
}

/** 9.2 A hot summer day: an espresso, red chillies and a tomato sharp with vinegar, under a blazing sun. */
export function ChilliEspresso() {
  return (
    <>
      {Array.from({ length: 10 }, (_, k) => {
        const a = (k * Math.PI) / 5;
        return <path key={k} d={`M${(42 + 17 * Math.cos(a)).toFixed(1)} ${(36 + 17 * Math.sin(a)).toFixed(1)}L${(42 + 24 * Math.cos(a)).toFixed(1)} ${(36 + 24 * Math.sin(a)).toFixed(1)}`} stroke="var(--pitta)" strokeWidth="2" strokeLinecap="round" />;
      })}
      <circle cx="42" cy="36" r="12" fill="var(--pitta-tint)" stroke="var(--pitta)" strokeWidth="1.8" />
      {/* Heat shimmer */}
      <path d="M112 30c4-6 8 6 12 0s8 6 12 0M150 44c4-6 8 6 12 0s8 6 12 0" fill="none" stroke="var(--pitta)" strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
      <path d="M8 150H212" {...ink} />
      {/* Espresso cup on its saucer */}
      <ellipse cx="62" cy="146" rx="34" ry="6" {...ink} fill="var(--surface)" />
      <path d="M40 108h44v18a16 16 0 0 1-16 16h-12a16 16 0 0 1-16-16Z" {...ink} fill="var(--surface)" />
      <path d="M84 114c12 0 12 16 0 16" {...ink} />
      <ellipse cx="62" cy="109" rx="20" ry="3.6" fill="var(--kumkum)" opacity=".8" />
      <path d="M56 96c-4-5 4-8 0-13M68 96c-4-5 4-8 0-13" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
      {/* Two red chillies */}
      {[[118, 138, -14], [128, 124, 8]].map(([x, y, a], k) => (
        <g key={k} transform={`rotate(${a} ${x} ${y})`}>
          <path d={`M${x} ${y}c14-6 34-4 44 4-12 2-30 4-44-4Z`} {...ink} fill="var(--kumkum)" strokeWidth="1.4" />
          <path d={`M${x} ${y}c-4-2-6-6-5-10`} stroke="var(--neem)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      ))}
      {/* Half a tomato */}
      <circle cx="186" cy="130" r="18" {...ink} fill="var(--kumkum-tint)" />
      <path d="M186 116v28M174 122l24 16M174 138l24-16" stroke="var(--kumkum)" strokeWidth="1.2" />
      {[[180, 126], [192, 126], [180, 136], [192, 136]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.6" fill="var(--turmeric)" />)}
    </>
  );
}

/** 9.3 A heavy breakfast: puffed luchi with potato curry, sweet milky tea, and a box of syrupy sweets, on a damp spring morning. */
export function HeavyBreakfast() {
  return (
    <>
      {/* Rain cloud */}
      <path d="M140 42c0-12 18-16 24-6 6-8 22-4 22 8 8 0 10 12 0 12h-42c-8 0-10-12-4-14Z" {...ink} fill="var(--kapha-tint)" />
      <path d="M150 64l-3 8M164 64l-3 8M178 64l-3 8" stroke="var(--kapha)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 152H212" {...ink} />
      {/* A plate of luchi and aloor dom */}
      <ellipse cx="70" cy="140" rx="54" ry="11" {...ink} fill="var(--surface)" />
      {[[48, 126], [72, 120], [94, 128]].map(([x, y], k) => (
        <g key={k}>
          <ellipse cx={x} cy={y} rx="17" ry="10" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d={`M${x! - 8} ${y! - 3}c4-3 10-3 14 0`} stroke="var(--sandal-strong)" strokeWidth="1" fill="none" />
        </g>
      ))}
      <path d="M58 140c6-8 30-8 36 0" {...ink} fill="var(--turmeric)" strokeWidth="1.3" />
      {/* Sweet milky tea */}
      <path d="M128 112h26l-3 34h-20Z" {...ink} fill="var(--surface)" strokeWidth="1.4" />
      <path d="M129.5 120h23l-2.3 24h-18.4Z" fill="var(--sandal)" />
      <path d="M136 104c-4-5 4-8 0-13M146 104c-4-5 4-8 0-13" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
      {/* A box of rasgullas */}
      <path d="M164 118h42v28h-42Z" {...ink} fill="var(--kumkum-tint)" strokeWidth="1.4" />
      <path d="M164 118l6-10h42l-6 10" {...ink} fill="var(--paper-sunk)" strokeWidth="1.4" />
      {[[174, 130], [186, 132], [198, 130], [180, 140], [194, 140]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1" />)}
    </>
  );
}

/** 9.4 One pot of khichdi on the table, ringed by six small bowls of toppings: ghee, lime, coconut, coriander, pepper and ginger. */
export function FamilyPot() {
  const bowls: [number, number, string][] = [
    [30, 126, 'var(--sandal)'], [62, 146, 'var(--neem-tint)'], [104, 154, 'var(--surface)'],
    [146, 154, 'var(--neem)'], [188, 146, 'var(--ink-muted)'], [204, 118, 'var(--turmeric-tint)'],
  ];
  return (
    <>
      <path d="M8 160H212" {...ink} />
      {/* The pot, steaming */}
      <path d="M84 36c-4-6 4-10 0-16M104 36c-4-6 4-10 0-16M124 36c-4-6 4-10 0-16" fill="none" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M62 56h92v36a20 20 0 0 1-20 20H82a20 20 0 0 1-20-20Z" {...ink} fill="var(--sandal-strong)" />
      <ellipse cx="108" cy="56" rx="46" ry="9" {...ink} fill="var(--turmeric-tint)" />
      {[[94, 54], [108, 52], [120, 57], [100, 59], [114, 60]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.7" fill="var(--turmeric)" />)}
      <path d="M62 66H50M154 66h12" {...ink} strokeWidth="3" />
      {/* Six topping bowls */}
      {bowls.map(([x, y, food], k) => (
        <g key={k}>
          <ellipse cx={x} cy={y} rx="15" ry="7" {...ink} fill="var(--surface)" strokeWidth="1.4" />
          <ellipse cx={x} cy={y - 1} rx="10" ry="3.6" fill={food} />
        </g>
      ))}
      <path d="M100 152c2-3 6-3 8 0" stroke="var(--sandal-strong)" strokeWidth="1" fill="none" />
      <circle cx="58" cy="144" r="2.4" fill="var(--neem)" />
    </>
  );
}

/** 9.5 A fridge door with a short food list held up by a magnet, and an apple waiting on the shelf beside it. */
export function FridgeList() {
  return (
    <>
      <path d="M8 160H212" {...ink} />
      {/* The fridge */}
      <rect x="62" y="12" width="96" height="148" rx="10" {...ink} fill="var(--surface)" />
      <path d="M62 62h96" {...ink} />
      <path d="M146 30v20M146 76v40" stroke="var(--ink)" strokeWidth="3.4" strokeLinecap="round" />
      {/* The list, pinned with a magnet */}
      <path d="M78 72h50v66H78Z" {...ink} fill="var(--paper)" strokeWidth="1.4" transform="rotate(-3 103 105)" />
      <circle cx="102" cy="74" r="5" fill="var(--kumkum)" stroke="var(--ink)" strokeWidth="1.2" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform="rotate(-3 103 105)">
          <path d={`M98 ${90 + i * 12}H122`} stroke="var(--line-strong)" strokeWidth="1.4" strokeLinecap="round" />
          {i < 3 && <path d={`M84 ${88 + i * 12}l3 3 6-6`} fill="none" stroke="var(--neem)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
          {i === 3 && <rect x="84" y={84 + i * 12} width="8" height="8" rx="1.5" fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" />}
        </g>
      ))}
      {/* A small calendar: one change a week */}
      <rect x="82" y="22" width="34" height="30" rx="3" {...ink} fill="var(--paper-sunk)" strokeWidth="1.3" />
      <path d="M82 30h34" {...ink} strokeWidth="1.2" />
      {[[88, 38], [97, 38], [106, 38], [88, 46]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2" fill={k < 3 ? 'var(--neem)' : 'var(--line-strong)'} />)}
      {/* An apple on the counter */}
      <path d="M186 158c-14 0-18-18-10-26 4-4 10-4 14-1 4-3 10-3 14 1 8 8 4 26-10 26-3 0-5-1-8-1s-5 1-8 1Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M190 130c0-6 2-10 6-12" {...ink} strokeWidth="1.4" />
      <path d="M196 118c5 0 8 3 8 7-5 0-8-3-8-7Z" {...ink} fill="var(--neem-tint)" strokeWidth="1.2" />
    </>
  );
}
