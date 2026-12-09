/** Hook illustrations: ink line work with pigment washes. Decorative; the hook text tells the story. */
import type { JSX } from 'react';
import type { HookArt as HookArtId } from './ids';
import { ink } from './ink';
import { ChaiPan, Potter, StoneAndCotton, WindyWindow } from './hooks-m02';
import { AutumnWind, DeadlineDesk, PlaneWindow, RiverDelta, Snooze } from './hooks-m03';
import { RiverFlood, Sailboat, TailorTape, ThreeSiblings } from './hooks-m04';
import { Chulha, GingerSalt, StickyPot, ThaliFour } from './hooks-m05';
import { CurdPot, Honeycomb, LakeChannels, SchoolClock } from './hooks-m06';
import { ClinicDesk, DampCeiling, WeatherVane, WristFingers } from './hooks-m07';
import { BananaLeaf, GujaratiThali, HotSauce, MangoBucket, RiceChewing } from './hooks-m08';
import { ChilliEspresso, DeskDinner, FamilyPot, FridgeList, HeavyBreakfast } from './hooks-m09';
import { FastingChallenge, LateDinner, MidnightBiryani, NightOwl, SmoothieClash } from './hooks-m10';
import { GrandmotherMorning, HabitList, PhoneInBed, ScatteredWeek } from './hooks-m11';
import { FirstHotDay, MonsoonPakoras, SpringSniffles, TwoCalendars } from './hooks-m12';
import { GarlicQuestion, PhoneDrawer, ThreeMinds, TwoBeds } from './hooks-m13';
import { BlockedNostril, MarmaChart, OilPalms, SingerBreath } from './hooks-m14';
import { EveningOm, QuietCorner, RainbowPoster, TwoCharts, YantraSheet } from './hooks-m15';
import { ExamBreath, FifteenMinutes, SunriseTerrace, ThreeMats, TwoCushions } from './hooks-m16';
import { AshwagandhaGummies, GoldenMilk, LabelCheck, MasalaDabba, ThreeFruits } from './hooks-m17';
import { DetoxFeed, KitchariPot, TempleWalk, TreatmentRoom } from './hooks-m18';
import { FramedDegree, FridgeDoor, FullNotebook, NewYearList } from './hooks-m19';

function TurmericMilk() {
  return (
    <>
      <path d="M10 152H210" {...ink} />
      <path d="M184 20a15 15 0 1 0 13 24 12 12 0 0 1-13-24Z" {...ink} fill="var(--indigo-tint)" />
      <circle cx="160" cy="34" r="1.6" fill="var(--sandal-strong)" /><circle cx="204" cy="62" r="1.4" fill="var(--sandal-strong)" />
      <path d="M78 46c-6 8 6 12 0 20M96 40c-6 8 6 12 0 20M114 46c-6 8 6 12 0 20" {...ink} stroke="var(--ink-muted)" strokeWidth="1.4" />
      <path d="M60 76h72l-8 70a6 6 0 0 1-6 6H74a6 6 0 0 1-6-6Z" {...ink} fill="var(--sandal-tint)" />
      <ellipse cx="96" cy="78" rx="35" ry="6" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1.3" />
      <path d="M64 102h64M65.5 114h61" stroke="var(--sandal-strong)" strokeWidth="1" />
      <path d="M150 142c3-9 13-11 21-7 6-6 16-4 18 4 2 6-4 11-10 11h-25c-3 0-5-4-4-8Z" {...ink} fill="var(--turmeric)" />
      <path d="M167 135l-3-10M182 138l7-8M158 146h6M175 146h6" {...ink} strokeWidth="1.3" />
      <circle cx="137" cy="148" r="2.3" fill="var(--ink)" /><circle cx="143" cy="145" r="2.3" fill="var(--ink)" /><circle cx="132" cy="144" r="2.3" fill="var(--ink)" />
      <path d="M22 146l32-9" stroke="var(--sandal-strong)" strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="19" cy="147" rx="7.5" ry="4" transform="rotate(-16 19 147)" {...ink} fill="var(--sandal)" />
    </>
  );
}

function TeaLabel() {
  const star = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12, r = i % 2 ? 11 : 19;
    return `${i ? 'L' : 'M'}${(132 + r * Math.cos(a)).toFixed(1)} ${(58 + r * Math.sin(a)).toFixed(1)}`;
  }).join('') + 'Z';
  return (
    <>
      <path d="M10 156H210" {...ink} />
      <path d="M40 56h90v100H40Z" {...ink} fill="var(--surface)" />
      <path d="M130 56l24-14v100l-24 14Z" {...ink} fill="var(--sandal-tint)" />
      <path d="M40 56l24-14h90l-24 14Z" {...ink} fill="var(--paper-sunk)" />
      <path d="M85 74c-10 2-16 10-14 20 10-2 16-10 14-20ZM85 74c8 4 11 12 7 20-8-4-11-12-7-20Z" {...ink} fill="var(--neem-tint)" strokeWidth="1.4" />
      <rect x="49" y="104" width="72" height="24" rx="2" fill="var(--kumkum-tint)" stroke="var(--kumkum)" strokeWidth="1.4" />
      <path d="M56 112h58M56 120h40" stroke="var(--kumkum)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M52 140h66" stroke="var(--line-strong)" strokeWidth="1.2" />
      <path d={star} {...ink} fill="var(--turmeric)" strokeWidth="1.4" />
      <circle cx="160" cy="120" r="20" fill="var(--indigo-tint)" fillOpacity=".55" stroke="var(--ink)" strokeWidth="3" />
      <path d="M174 135l18 19" stroke="var(--ink)" strokeWidth="6" strokeLinecap="round" />
      <path d="M150 112a11 11 0 0 1 8-6" stroke="var(--surface)" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  );
}

function ReportCard() {
  return (
    <>
      <path d="M10 158H210" {...ink} />
      <rect x="34" y="30" width="94" height="126" rx="6" {...ink} fill="var(--sandal)" />
      <rect x="42" y="40" width="78" height="110" rx="2" {...ink} fill="var(--surface)" />
      <rect x="65" y="22" width="32" height="16" rx="4" {...ink} fill="var(--paper-sunk)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <path d={`M52 ${62 + i * 18}H94`} stroke="var(--line-strong)" strokeWidth="1.4" strokeLinecap="round" />
          <path d={`M101 ${61 + i * 18}l4 4 8-8`} fill="none" stroke="var(--neem)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <path d="M148 124h40l-5 32h-30Z" {...ink} fill="var(--kumkum-tint)" />
      <path d="M146 124h44" {...ink} />
      <path d="M168 124c0-22 4-34 16-36" {...ink} />
      <path d="M184 88c7 3 9 10 6 17-6-3-9-10-6-17Z" {...ink} fill="var(--neem-tint)" strokeWidth="1.4" />
      <path d="M168 108c-8-2-14 2-16 10 8 2 14-2 16-10Z" {...ink} fill="var(--neem-tint)" strokeWidth="1.4" />
      <path d="M186 74c2-3 6-3 7 0M196 66c2-3 6-3 7 0" stroke="var(--ink-muted)" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </>
  );
}

function Stool() {
  return (
    <>
      <path d="M10 150H210" {...ink} />
      <g transform="rotate(-7 60 150)">
        <path d="M112 86l2 56" {...ink} strokeWidth="6" stroke="var(--sandal-strong)" opacity=".8" />
        <path d="M62 84 44 150" stroke="var(--ink)" strokeWidth="9" strokeLinecap="round" />
        <path d="M62 84 44 150" stroke="var(--sandal)" strokeWidth="6" strokeLinecap="round" />
        <path d="M162 84l12 40" stroke="var(--ink)" strokeWidth="9" strokeLinecap="round" />
        <path d="M162 84l12 40" stroke="var(--kumkum-tint)" strokeWidth="6" strokeLinecap="round" />
        <path d="M40 66v10a72 15 0 0 0 144 0V66" {...ink} fill="var(--sandal-strong)" />
        <ellipse cx="112" cy="66" rx="72" ry="15" {...ink} fill="var(--sandal-tint)" />
        <ellipse cx="112" cy="66" rx="56" ry="10" fill="none" stroke="var(--sandal-strong)" strokeWidth=".9" />
      </g>
      <path d="M186 118c5 4 5 12 0 16M194 112c8 7 8 21 0 28" fill="none" stroke="var(--kumkum)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M172 150v-12" stroke="var(--kumkum)" strokeWidth="1.4" strokeDasharray="2 3" />
    </>
  );
}

const ART: Record<HookArtId, () => JSX.Element> = {
  'turmeric-milk': TurmericMilk,
  'tea-label': TeaLabel,
  'report-card': ReportCard,
  stool: Stool,
  'chai-pan': ChaiPan,
  'stone-and-cotton': StoneAndCotton,
  'windy-window': WindyWindow,
  potter: Potter,
  'autumn-wind': AutumnWind,
  'deadline-desk': DeadlineDesk,
  snooze: Snooze,
  'river-delta': RiverDelta,
  'plane-window': PlaneWindow,
  'three-siblings': ThreeSiblings,
  'river-flood': RiverFlood,
  'tailor-tape': TailorTape,
  sailboat: Sailboat,
  chulha: Chulha,
  'thali-four': ThaliFour,
  'sticky-pot': StickyPot,
  'ginger-salt': GingerSalt,
  'curd-pot': CurdPot,
  'school-clock': SchoolClock,
  'lake-channels': LakeChannels,
  honeycomb: Honeycomb,
  'damp-ceiling': DampCeiling,
  'weather-vane': WeatherVane,
  'clinic-desk': ClinicDesk,
  'wrist-fingers': WristFingers,
  'banana-leaf': BananaLeaf,
  'hot-sauce': HotSauce,
  'mango-bucket': MangoBucket,
  'rice-chewing': RiceChewing,
  'gujarati-thali': GujaratiThali,
  'desk-dinner': DeskDinner,
  'chilli-espresso': ChilliEspresso,
  'heavy-breakfast': HeavyBreakfast,
  'family-pot': FamilyPot,
  'fridge-list': FridgeList,
  'night-owl': NightOwl,
  'late-dinner': LateDinner,
  'midnight-biryani': MidnightBiryani,
  'smoothie-clash': SmoothieClash,
  'fasting-challenge': FastingChallenge,
  'scattered-week': ScatteredWeek,
  'grandmother-morning': GrandmotherMorning,
  'phone-in-bed': PhoneInBed,
  'habit-list': HabitList,
  'two-calendars': TwoCalendars,
  'spring-sniffles': SpringSniffles,
  'monsoon-pakoras': MonsoonPakoras,
  'first-hot-day': FirstHotDay,
  'three-minds': ThreeMinds,
  'two-beds': TwoBeds,
  'garlic-question': GarlicQuestion,
  'phone-drawer': PhoneDrawer,
  'singer-breath': SingerBreath,
  'blocked-nostril': BlockedNostril,
  'marma-chart': MarmaChart,
  'oil-palms': OilPalms,
  'rainbow-poster': RainbowPoster,
  'yantra-sheet': YantraSheet,
  'evening-om': EveningOm,
  'two-charts': TwoCharts,
  'quiet-corner': QuietCorner,
  'three-mats': ThreeMats,
  'sunrise-terrace': SunriseTerrace,
  'fifteen-minutes': FifteenMinutes,
  'exam-breath': ExamBreath,
  'two-cushions': TwoCushions,
  'label-check': LabelCheck,
  'masala-dabba': MasalaDabba,
  'ashwagandha-gummies': AshwagandhaGummies,
  'three-fruits': ThreeFruits,
  'golden-milk': GoldenMilk,
  'detox-feed': DetoxFeed,
  'treatment-room': TreatmentRoom,
  'kitchari-pot': KitchariPot,
  'temple-walk': TempleWalk,
  'full-notebook': FullNotebook,
  'fridge-door': FridgeDoor,
  'new-year-list': NewYearList,
  'framed-degree': FramedDegree,
};

export function HookArt({ id }: { id: string }) {
  const Art = ART[id as HookArtId];
  if (!Art) return null;
  return (
    <svg className="hook-art" viewBox="0 0 220 170" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
