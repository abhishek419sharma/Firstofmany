/** Hook illustrations for Module 8, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

/** 8.1 A banana leaf at a wedding lunch, served in order along its top edge: salt, pickle, salad, bitter gourd and payasam. */
export function BananaLeaf() {
  return (
    <>
      <path d="M8 158H212" {...ink} />
      {/* The leaf, with its midrib and veins */}
      <path d="M12 72Q110 40 208 56L206 142Q110 160 14 144Z" {...ink} fill="var(--neem-tint)" stroke="var(--neem)" />
      <path d="M13 130Q110 140 207 126" fill="none" stroke="var(--neem)" strokeWidth="1.6" />
      <path d="M40 132l14-26M80 135l14-30M120 136l14-32M160 133l14-34M196 128l6-18M30 133l-4 9M70 136l-4 10M110 137l-4 10M150 135l-4 10M190 129l-4 10" stroke="var(--neem)" strokeWidth="1" opacity=".7" strokeLinecap="round" />
      {/* Salt: a small white heap */}
      <path d="M30 86c2-9 16-9 18 0Z" {...ink} fill="var(--surface)" strokeWidth="1.3" />
      <circle cx="36" cy="83" r=".9" fill="var(--ink-muted)" /><circle cx="42" cy="84" r=".9" fill="var(--ink-muted)" />
      {/* Lime pickle */}
      <path d="M58 84c-2-8 6-12 12-9 7-3 13 3 9 10-3 4-17 5-21-1Z" {...ink} fill="var(--pitta)" strokeWidth="1.3" />
      <path d="M64 79l3 3M71 77l-1 4" stroke="var(--turmeric)" strokeWidth="1.2" strokeLinecap="round" />
      {/* Kosambari salad: green and yellow flecks */}
      <path d="M90 84c-1-10 24-12 26 0Z" {...ink} fill="var(--turmeric-tint)" strokeWidth="1.3" />
      {[[96, 80], [102, 77], [108, 80], [99, 83], [111, 83]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.6" fill={k % 2 ? 'var(--neem)' : 'var(--turmeric)'} />)}
      {/* Fried bitter gourd: bumpy green rings */}
      {[[132, 80], [146, 78], [139, 88]].map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="6.5" fill="var(--neem)" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="2.5 1.5" />
          <circle cx={x} cy={y} r="2.6" fill="var(--neem-tint)" />
        </g>
      ))}
      {/* Payasam */}
      <path d="M164 86c-4-10 6-14 14-12 9-2 16 5 11 12-4 5-21 6-25 0Z" {...ink} fill="var(--sandal-tint)" strokeWidth="1.3" />
      <circle cx="173" cy="80" r="1.5" fill="var(--sandal-strong)" /><circle cx="181" cy="82" r="1.5" fill="var(--sandal-strong)" />
      {/* A steel tumbler of water beside the leaf */}
      <path d="M186 104h18l-2 30h-14Z" {...ink} fill="var(--paper-sunk)" strokeWidth="1.4" />
      <path d="M188 112h14" stroke="var(--indigo)" strokeWidth="1.2" />
    </>
  );
}

/** 8.2 A hot-sauce maker's bench in summer: two bottles of sauce, red chillies, and a strong coffee, under a blazing sun. */
export function HotSauce() {
  return (
    <>
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4;
        return <path key={k} d={`M${(188 + 15 * Math.cos(a)).toFixed(1)} ${(30 + 15 * Math.sin(a)).toFixed(1)}L${(188 + 21 * Math.cos(a)).toFixed(1)} ${(30 + 21 * Math.sin(a)).toFixed(1)}`} stroke="var(--pitta)" strokeWidth="2" strokeLinecap="round" />;
      })}
      <circle cx="188" cy="30" r="10" fill="var(--pitta-tint)" stroke="var(--pitta)" strokeWidth="1.8" />
      <path d="M8 152H212" {...ink} />
      {/* Two sauce bottles */}
      {[[40, 0], [78, 8]].map(([x, dy], k) => (
        <g key={k}>
          <path d={`M${x! + 6} ${44 + dy!}h12v14c8 4 10 10 10 18v74h-32v-74c0-8 2-14 10-18Z`} {...ink} fill="var(--kumkum)" />
          <rect x={x! + 5} y={36 + dy!} width="14" height="9" rx="2" {...ink} fill="var(--ink-muted)" />
          <rect x={x! - 1} y={96 + dy!} width="26" height="30" rx="3" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d={`M${x! + 6} ${104 + dy!}c6 0 12 4 13 14`} fill="none" stroke="var(--kumkum)" strokeWidth="3.2" strokeLinecap="round" />
          <path d={`M${x! + 6} ${104 + dy!}l-3 -4`} stroke="var(--neem)" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ))}
      {/* Chillies on the bench */}
      <path d="M118 146c10-2 22-8 26-18" fill="none" stroke="var(--kumkum)" strokeWidth="5" strokeLinecap="round" />
      <path d="M118 146l-5 2" stroke="var(--neem)" strokeWidth="2" strokeLinecap="round" />
      <path d="M140 148c8 0 18-4 22-12" fill="none" stroke="var(--pitta)" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M140 148l-5 1" stroke="var(--neem)" strokeWidth="2" strokeLinecap="round" />
      {/* Coffee */}
      <path d="M164 104h36v26a12 12 0 0 1-12 12h-12a12 12 0 0 1-12-12Z" {...ink} fill="var(--surface)" />
      <path d="M200 110c10 0 10 16 0 16" {...ink} />
      <ellipse cx="182" cy="105" rx="17" ry="3.5" fill="var(--sandal-strong)" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M174 96c-4-5 4-8 0-13M186 96c-4-5 4-8 0-13" {...ink} stroke="var(--ink-muted)" strokeWidth="1.3" />
    </>
  );
}

/** 8.3 A Nagpur summer: the thermometer reads 45 degrees, and mangoes soak in a bucket of cold water. */
export function MangoBucket() {
  return (
    <>
      <path d="M8 156H212" {...ink} />
      {/* Wall thermometer, reading high */}
      <rect x="24" y="22" width="16" height="96" rx="8" {...ink} fill="var(--surface)" />
      <rect x="29" y="34" width="6" height="80" rx="3" fill="var(--kumkum)" />
      <circle cx="32" cy="124" r="11" {...ink} fill="var(--kumkum)" />
      <path d="M40 40h6M40 56h4M40 72h6M40 88h4M40 104h6" stroke="var(--ink)" strokeWidth="1.2" strokeLinecap="round" />
      {/* Sun */}
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4;
        return <path key={k} d={`M${(184 + 14 * Math.cos(a)).toFixed(1)} ${(30 + 14 * Math.sin(a)).toFixed(1)}L${(184 + 20 * Math.cos(a)).toFixed(1)} ${(30 + 20 * Math.sin(a)).toFixed(1)}`} stroke="var(--pitta)" strokeWidth="2" strokeLinecap="round" />;
      })}
      <circle cx="184" cy="30" r="9.5" fill="var(--pitta-tint)" stroke="var(--pitta)" strokeWidth="1.8" />
      {/* Bucket of water with floating mangoes */}
      <path d="M72 82h96l-10 72h-76Z" {...ink} fill="var(--paper-sunk)" />
      <path d="M72 82c0-24 96-24 96 0" fill="none" stroke="var(--ink-muted)" strokeWidth="1.5" />
      <ellipse cx="120" cy="84" rx="47" ry="8" fill="var(--kapha-tint)" stroke="var(--ink)" strokeWidth="1.4" />
      {[[96, 82, -20], [122, 80, 10], [146, 84, -8], [110, 88, 25]].map(([x, y, r], k) => (
        <g key={k} transform={`rotate(${r} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="11" ry="7.5" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d={`M${x! - 3} ${y! - 7}c-4-5 2-8 6-4`} fill="var(--neem)" stroke="var(--neem)" strokeWidth="1" />
          <ellipse cx={x! + 3} cy={y! - 2} rx="3" ry="1.6" fill="var(--pitta)" opacity=".5" />
        </g>
      ))}
      <path d="M84 104h70M86 122h66M88 140h62" stroke="var(--line-strong)" strokeWidth="1" />
      {/* A glass of buttermilk waiting */}
      <path d="M182 118h20l-2 34h-16Z" {...ink} fill="var(--surface)" strokeWidth="1.4" />
      <path d="M183.5 126h17" stroke="var(--neem)" strokeWidth="1.2" />
    </>
  );
}

/** 8.4 One mouthful of rice, chewed for a minute: a bowl of plain rice, chopsticks and a stopwatch. */
export function RiceChewing() {
  return (
    <>
      <path d="M10 154H210" {...ink} />
      {/* Stopwatch at sixty seconds */}
      <circle cx="160" cy="70" r="34" {...ink} fill="var(--surface)" />
      <rect x="154" y="28" width="12" height="8" rx="2" {...ink} fill="var(--sandal)" />
      <path d="M182 42l6-6" {...ink} />
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6;
        return <path key={k} d={`M${(160 + 27 * Math.sin(a)).toFixed(1)} ${(70 - 27 * Math.cos(a)).toFixed(1)}L${(160 + 31 * Math.sin(a)).toFixed(1)} ${(70 - 31 * Math.cos(a)).toFixed(1)}`} stroke="var(--ink)" strokeWidth={k % 3 ? 1 : 1.8} strokeLinecap="round" />;
      })}
      <path d="M160 70V44" stroke="var(--kumkum)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M160 70a26 26 0 1 1 -0.1 -26" fill="none" stroke="var(--turmeric)" strokeWidth="3" opacity=".6" />
      <circle cx="160" cy="70" r="2.6" fill="var(--ink)" />
      {/* Rice bowl with chopsticks */}
      <path d="M26 104h104c0 30-22 48-52 48s-52-18-52-48Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M40 120c18 6 58 6 76 0" fill="none" stroke="var(--indigo)" strokeWidth="1.3" />
      <path d="M30 104c4-18 92-18 96 0Z" {...ink} fill="var(--surface)" />
      {[[50, 98], [60, 94], [72, 96], [84, 93], [96, 96], [108, 99], [66, 100], [90, 100]].map(([x, y], k) => (
        <path key={k} d={`M${x} ${y}l4 -1.6`} stroke="var(--line-strong)" strokeWidth="1.4" strokeLinecap="round" />
      ))}
      <path d="M44 84L132 106M48 78L136 102" stroke="var(--sandal-strong)" strokeWidth="3" strokeLinecap="round" />
      {/* A few grains on the table */}
      <path d="M150 146l4-1.5M160 148l4 1M142 150l3-2" stroke="var(--line-strong)" strokeWidth="1.6" strokeLinecap="round" />
      {/* Sweetness sparkles */}
      <path d="M108 70l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth=".8" />
      <path d="M124 52l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth=".8" />
    </>
  );
}

/** 8.5 A Gujarati thali: rotli, rice, small bowls round the steel plate, dhokla and pickle, and buttermilk at the side. */
export function GujaratiThali() {
  return (
    <>
      <path d="M8 156H212" {...ink} />
      {/* The plate in three-quarter view */}
      <ellipse cx="100" cy="112" rx="88" ry="38" {...ink} fill="var(--paper-sunk)" />
      <ellipse cx="100" cy="110" rx="78" ry="31" fill="none" stroke="var(--line-strong)" strokeWidth="1.1" />
      {/* Katoris along the back rim */}
      {[[44, 96, 'var(--turmeric)'], [74, 88, 'var(--turmeric-tint)'], [106, 86, 'var(--neem)'], [138, 90, 'var(--pitta)'], [162, 100, 'var(--sandal-tint)']].map(([x, y, c], k) => (
        <g key={k}>
          <path d={`M${Number(x) - 13} ${y}c0 9 6 13 13 13s13-4 13-13Z`} {...ink} fill="var(--surface)" strokeWidth="1.4" />
          <ellipse cx={x} cy={y} rx="13" ry="4.5" fill={String(c)} stroke="var(--ink)" strokeWidth="1.2" />
        </g>
      ))}
      {/* Rotli, rice, dhokla and pickle in front */}
      <ellipse cx="60" cy="124" rx="22" ry="8" {...ink} fill="var(--sandal-tint)" strokeWidth="1.4" />
      <ellipse cx="60" cy="120" rx="22" ry="8" {...ink} fill="var(--sandal-tint)" strokeWidth="1.4" />
      <circle cx="54" cy="119" r="1.6" fill="var(--sandal-strong)" /><circle cx="66" cy="121" r="1.6" fill="var(--sandal-strong)" />
      <path d="M92 128c2-14 30-14 32 0Z" {...ink} fill="var(--surface)" strokeWidth="1.4" />
      {[[136, 122], [148, 126]].map(([x, y], k) => <rect key={k} x={x} y={y! - 8} width="11" height="9" rx="1.5" {...ink} fill="var(--turmeric-tint)" strokeWidth="1.2" />)}
      <path d="M150 112c4-3 10-1 9 3s-8 4-9-3Z" {...ink} fill="var(--kumkum)" strokeWidth="1.1" />
      {/* Buttermilk */}
      <path d="M182 92h24l-3 54h-18Z" {...ink} fill="var(--surface)" />
      <path d="M183.5 104h21" stroke="var(--neem)" strokeWidth="1.2" />
      <circle cx="191" cy="114" r="1.3" fill="var(--neem)" /><circle cx="197" cy="122" r="1.3" fill="var(--neem)" />
      {/* A server's ladle, still filling the plate */}
      <path d="M150 20L118 70" stroke="var(--ink-muted)" strokeWidth="3" strokeLinecap="round" />
      <path d="M106 66c0 9 6 13 13 13s13-4 13-13Z" {...ink} fill="var(--turmeric-tint)" strokeWidth="1.4" />
    </>
  );
}
