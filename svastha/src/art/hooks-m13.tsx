/** Hook illustrations for Module 13, in the 220 × 170 box HookArt gives them. Decorative: the hook text tells the story. */
import { ink } from './ink';

const steam = (x: number, y: number) => `M${x} ${y}c-3-4 3-6 0-10`;

/** 13.1 One day in Lagos: tea at dawn by the window, call bells and a clock at ten, and a phone glowing on the sofa at night. */
export function ThreeMinds() {
  return (
    <>
      <path d="M8 152H212" {...ink} />
      <path d="M76 12V146M146 12V146" stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="4 4" />
      {/* Dawn: a window with the sun coming up, and a cup of tea */}
      <rect x="14" y="16" width="52" height="50" rx="3" {...ink} fill="var(--indigo-tint)" />
      <path d="M26 66a14 14 0 0 1 28 0Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
      <path d="M40 16V66M14 41H66" {...ink} strokeWidth="1.3" />
      <path d="M24 116h30l-3 24h-24Z" {...ink} fill="var(--surface)" />
      <path d="M54 121c7 0 7 12 0 12" {...ink} />
      <ellipse cx="39" cy="143" rx="22" ry="4" {...ink} fill="var(--sandal-tint)" />
      <path d={`${steam(34, 108)}M44 108c-3-4 3-6 0-10`} stroke="var(--ink-muted)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Mid-morning on the ward: a clock at ten and call bells ringing */}
      <circle cx="111" cy="44" r="22" {...ink} fill="var(--surface)" />
      <path d="M111 44l-11-7M111 44V27" {...ink} strokeWidth="2" />
      <circle cx="111" cy="44" r="2" fill="var(--ink)" />
      {([[92, 122], [111, 108], [130, 122]] as const).map(([x, y], k) => (
        <g key={k}>
          <path d={`M${x - 9} ${y + 12}c0-12 4-18 9-18s9 6 9 18Z`} {...ink} fill="var(--kumkum-tint)" />
          <path d={`M${x - 11} ${y + 12}h22`} {...ink} />
          <circle cx={x} cy={y + 15} r="2.2" fill="var(--kumkum)" />
          <path d={`M${x - 13} ${y - 4}l-3-3M${x + 13} ${y - 4}l3-3`} stroke="var(--kumkum)" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
      {/* Late at night: a crescent moon, and a phone glowing on the sofa */}
      <path d="M196 22a12 12 0 1 0 6 20 10 10 0 1 1-6-20Z" fill="var(--indigo-tint)" stroke="var(--indigo)" strokeWidth="1.3" />
      <circle cx="166" cy="30" r="1.3" fill="var(--ink-muted)" /><circle cx="178" cy="52" r="1.1" fill="var(--ink-muted)" />
      <path d="M160 116V98a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v18" {...ink} fill="var(--sandal-tint)" />
      <rect x="158" y="114" width="46" height="24" rx="3" {...ink} fill="var(--sandal-tint)" />
      <rect x="150" y="106" width="11" height="32" rx="5" {...ink} fill="var(--sandal)" />
      <rect x="201" y="106" width="11" height="32" rx="5" {...ink} fill="var(--sandal)" />
      <path d="M154 138v8M208 138v8" {...ink} strokeWidth="2" />
      <rect x="171" y="106" width="20" height="11" rx="2.5" transform="rotate(-10 181 111)" {...ink} fill="var(--indigo-tint)" />
      <path d="M168 96l-4-5M181 92v-6M194 96l4-5" stroke="var(--turmeric-strong)" strokeWidth="1.5" strokeLinecap="round" />
    </>
  );
}

/** A hospital bed seen from the side, with a pillow and a blanket. */
function Bed({ x }: { x: number }) {
  return (
    <>
      <path d={`M${x} 150V96M${x + 86} 150V108`} {...ink} strokeWidth="2.2" />
      <rect x={x} y="114" width="86" height="12" rx="3" {...ink} fill="var(--surface)" />
      <path d={`M${x + 2} 114c0-8 4-10 14-10h8c4 0 6 3 6 10Z`} {...ink} fill="var(--surface)" />
      <path d={`M${x + 28} 114c6-10 18-12 30-10s24 4 28 10Z`} {...ink} fill="var(--indigo-tint)" />
      <circle cx={x + 8} cy="150" r="3" {...ink} /><circle cx={x + 78} cy="150" r="3" {...ink} />
    </>
  );
}

/** 13.2 Two beds on a ward in Kochi: crutches and a cheerful chat by one, a worried question mark over the other. */
export function TwoBeds() {
  return (
    <>
      <path d="M8 154H212" {...ink} />
      <Bed x={12} />
      <Bed x={118} />
      {/* Lakshmi's crutches, propped and ready */}
      <path d="M100 150L92 70M108 150L100 70" {...ink} stroke="var(--sandal-strong)" strokeWidth="2.2" />
      <path d="M88 70h8M96 70h8M94 104h6M102 104h6" {...ink} strokeWidth="2" />
      {/* a chatty speech bubble */}
      <path d="M24 28h56a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H48l-10 10v-10H24a8 8 0 0 1-8-8V36a8 8 0 0 1 8-8Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M28 40h44M28 48h36" stroke="var(--turmeric-strong)" strokeWidth="1.6" strokeLinecap="round" />
      {/* Susan's worry: a thought cloud with a question mark */}
      <path d="M148 58c-8 0-12-10-4-14-2-10 10-14 16-8 4-8 18-8 20 2 10-2 14 10 6 14 4 8-6 12-12 8-4 6-16 6-18 0-4 2-8 0-8-2Z" {...ink} fill="var(--indigo-tint)" />
      <path d="M162 40c0-5 9-5 9 0 0 4-5 4-5 9" {...ink} strokeWidth="2" stroke="var(--indigo)" />
      <circle cx="166" cy="55" r="1.6" fill="var(--indigo)" />
      <circle cx="150" cy="74" r="3" {...ink} fill="var(--indigo-tint)" /><circle cx="146" cy="84" r="2" {...ink} fill="var(--indigo-tint)" />
      {/* the call button on its cord */}
      <path d="M206 108c4 8 2 16-4 20" {...ink} strokeWidth="1.3" />
      <rect x="196" y="126" width="10" height="14" rx="3" {...ink} fill="var(--kumkum-tint)" />
    </>
  );
}

/** 13.3 The ashram kitchen: garlic and an onion on a board, a pot of dal, and an open book with a question. */
export function GarlicQuestion() {
  return (
    <>
      <path d="M8 152H212" {...ink} />
      {/* the chopping board, with a garlic bulb and an onion */}
      <rect x="12" y="134" width="96" height="12" rx="4" {...ink} fill="var(--sandal-tint)" />
      {/* garlic: a fat bulb of cloves with a papery neck and roots */}
      <path d="M34 100c-2 5-6 7-11 10-8 5-11 12-8 18 2 3 7 4 19 4s17-1 19-4c3-6 0-13-8-18-5-3-9-5-11-10Z" {...ink} fill="var(--surface)" />
      <path d="M34 101c-7 6-10 17-7 31M34 101c7 6 10 17 7 31M34 101c-14 8-18 20-12 31M34 101c14 8 18 20 12 31" stroke="var(--ink-muted)" strokeWidth="1" fill="none" />
      <path d="M32 100c0-6 1-10 2-14 1 4 2 8 2 14" {...ink} strokeWidth="1.3" fill="var(--sandal-tint)" />
      <path d="M28 132l-2 3M34 132v3M40 132l2 3" {...ink} strokeWidth="1.2" />
      {/* onion: round, red, with fine rings and a dry tip */}
      <path d="M80 96c-1 6-4 8-10 11-10 5-14 12-12 18 2 6 10 8 22 8s20-2 22-8c2-6-2-13-12-18-6-3-9-5-10-11Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M74 106c-6 6-8 17-2 26M86 106c6 6 8 17 2 26M80 104v29" stroke="var(--kumkum)" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M80 96c-1-4 0-8 2-11" {...ink} strokeWidth="1.3" />
      {/* the dal pot, steaming */}
      <path d="M118 112h56v26a10 10 0 0 1-10 10h-36a10 10 0 0 1-10-10Z" {...ink} fill="var(--turmeric-tint)" />
      <path d="M114 112h64" {...ink} strokeWidth="2.2" />
      <path d="M112 120h6M174 120h6" {...ink} strokeWidth="2.4" />
      <path d={`${steam(134, 104)}${steam(146, 102)}${steam(158, 104)}`} stroke="var(--ink-muted)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* an open book with a question mark */}
      <path d="M118 30c14-6 28-6 42 0v44c-14-6-28-6-42 0Z" {...ink} fill="var(--surface)" />
      <path d="M160 30c14-6 28-6 42 0v44c-14-6-28-6-42 0Z" {...ink} fill="var(--surface)" />
      <path d="M126 42h26M126 50h22M126 58h24" stroke="var(--ink-subtle)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M176 44c0-7 12-7 12 0 0 5-6 5-6 11" {...ink} strokeWidth="2.2" stroke="var(--kumkum)" />
      <circle cx="182" cy="62" r="1.8" fill="var(--kumkum)" />
    </>
  );
}

/** 13.4 A month without social media: the phone shut in a drawer, a book and a lamp on top, and the days crossed off. */
export function PhoneDrawer() {
  return (
    <>
      <path d="M8 152H212" {...ink} />
      {/* the chest of drawers, top drawer pulled open with the phone inside */}
      <rect x="20" y="72" width="104" height="76" rx="3" {...ink} fill="var(--sandal-tint)" />
      <path d="M26 78h92v14H26Z" fill="var(--paper-sunk)" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M22 92h100l6 14H16Z" {...ink} fill="var(--surface)" />
      <rect x="46" y="94" width="28" height="9" rx="2" transform="rotate(-4 60 98)" {...ink} fill="var(--indigo-tint)" strokeWidth="1.4" />
      <rect x="14" y="106" width="116" height="15" rx="2" {...ink} fill="var(--sandal)" />
      <path d="M62 113.5h20" {...ink} strokeWidth="2.4" />
      <path d="M62 136h20" {...ink} strokeWidth="2.4" />
      {/* a book and a small lamp on the top */}
      <path d="M86 58h30v14H86Z" {...ink} fill="var(--neem-tint)" />
      <path d="M90 62h22" stroke="var(--neem)" strokeWidth="1.2" />
      <path d="M36 72h16M44 72V54" {...ink} strokeWidth="1.8" />
      <path d="M34 54h20l-4-14h-12Z" {...ink} fill="var(--turmeric-tint)" />
      {/* the calendar on the wall, days crossed off */}
      <rect x="144" y="20" width="62" height="70" rx="4" {...ink} fill="var(--surface)" />
      <path d="M144 34h62" {...ink} />
      {Array.from({ length: 12 }, (_, k) => {
        const x = 152 + (k % 4) * 14, y = 44 + Math.floor(k / 4) * 14;
        return k < 10 ? (
          <path key={k} d={`M${x} ${y}l7 7M${x + 7} ${y}l-7 7`} stroke="var(--kumkum)" strokeWidth="1.5" strokeLinecap="round" />
        ) : (
          <rect key={k} x={x} y={y} width="7" height="7" rx="1" stroke="var(--line-strong)" strokeWidth="1" fill="none" />
        );
      })}
      {/* sleep coming earlier */}
      <path d="M160 112h12l-12 12h12M182 104h9l-9 9h9" stroke="var(--indigo)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}
