/**
 * Types for the herb and formula data of Module 17 (docs/03-data-schemas.md § 8). Kept free of zod, like the food
 * database: the data loads with the Module 17 interactives and the herb tool, never at start-up.
 */
import type { Citation, Dosha, EvidenceLevel, LText, Sanskrit, SourceTag } from '../schema';
import type { Effects, Taste, Vipaka, Virya } from '../foods/types';
import type { GunaId } from '../visuals/m02';

/** The thirteen kitchen spices of Lesson 17.2, then the twelve herbs of Lessons 17.3 and 17.4. */
export const SPICE_IDS = [
  'turmeric', 'dry-ginger', 'cumin', 'coriander', 'fennel', 'cardamom', 'black-pepper', 'long-pepper', 'cinnamon', 'clove',
  'fenugreek', 'ajwain', 'hing',
] as const;
export const HERB_ONLY_IDS = [
  'ashwagandha', 'shatavari', 'brahmi', 'tulsi', 'guduchi', 'amalaki', 'yashtimadhu',
  'haritaki', 'bibhitaki', 'neem', 'manjishtha', 'arjuna',
] as const;
export const HERB_IDS = [...SPICE_IDS, ...HERB_ONLY_IDS] as const;
export type HerbId = (typeof HERB_IDS)[number];

export type PlantPart = 'leaf' | 'root' | 'rhizome' | 'seed' | 'fruit' | 'flower' | 'bark' | 'stem' | 'resin' | 'whole-plant';

/** A medicine the herb may affect. `none-known` is used, once, when nothing is documented. */
export type Interaction = { drugs: LText; effect: LText; level: 'documented' | 'theoretical' | 'none-known'; refs?: string[] };
export type ResearchRow = { topic: LText; evidence: EvidenceLevel; summary: LText; refs: string[] };

export type Herb = {
  id: HerbId;
  kind: 'spice' | 'herb';
  /** The food database entry this herb shares its energetics with (checked in content tests). */
  food?: string;
  names: {
    en: string;
    sa?: Sanskrit;
    hi: { deva: string; latn: string };
    /** The accepted botanical name, and older names still found on labels. */
    latin: string;
    latinOld?: string[];
    family: string;
  };
  /** When one common name covers more than one plant. */
  identity?: LText;
  parts: PlantPart[];
  /** Main tastes, strongest first. */
  tastes: Taste[];
  tasteNote?: LText;
  virya: Virya;
  /** Strongly heating or cooling. */
  strong?: boolean;
  vipaka: Vipaka;
  qualities: GunaId[];
  /** −2 calms strongly … +2 raises strongly: the traditional effect at ordinary doses. */
  effects: Effects;
  /** Traditional actions, in plain words. */
  actions: LText[];
  /** Traditional uses. */
  uses: LText;
  /** Everyday use at kitchen amounts. */
  kitchen?: LText;
  /** The overall research rating, shown on the card. Spices whose medicinal research the course does not review leave it out. */
  evidence?: EvidenceLevel;
  research: ResearchRow[];
  cautions: LText[];
  /** Where the cautions come from. */
  cautionRefs?: string[];
  interactions: Interaction[];
  pregnancy: 'avoid' | 'culinary-amounts-only' | 'ask-your-doctor';
  /** What a licensed photo for identification should show: the alt text of its placeholder. */
  photo: LText;
  tags: SourceTag[];
};

export type FormulaId = 'triphala' | 'trikatu' | 'ccf-tea' | 'golden-milk' | 'chyawanprash';
/** An ingredient of a blend, in parts by volume. */
export type FormulaItem = { herb: HerbId; parts: number };

/**
 * What a blend is taken in: its anupana. Milk, ghee and honey share their energetics with the food database (checked in
 * content tests); warm water is the course's own entry.
 */
export const VEHICLE_IDS = ['warm-water', 'milk', 'ghee', 'honey'] as const;
export type VehicleId = (typeof VEHICLE_IDS)[number];
export type Vehicle = {
  id: VehicleId;
  /** The food database entry, where there is one. */
  food?: string;
  name: LText;
  tastes: Taste[];
  virya: Virya;
  effects: Effects;
  note: LText;
};

export type Formula = {
  id: FormulaId;
  name: LText;
  sa?: Sanskrit;
  /** The household name in romanised Hindi, shown with a hi-Latn tag. */
  local?: string;
  /** What the name means. */
  meaning: LText;
  origin: 'classical' | 'household' | 'modern';
  cite?: Citation[];
  items: FormulaItem[];
  /** What it is usually taken in. */
  vehicle: VehicleId;
  /** Too many ingredients, in amounts the course does not give, to adjust in the Formula Builder. */
  fixed?: boolean;
  /** The ingredients not listed in `items`, for a fixed formula. */
  more?: LText;
  method: LText[];
  /** The traditional effect of the whole. */
  effects: Effects;
  /** Modern household variations for each dosha. */
  variations: Record<Dosha, LText>;
  uses: LText;
  evidence: EvidenceLevel;
  research: { summary: LText; refs: string[] };
  cautions: LText[];
  /** Where the cautions come from. */
  cautionRefs?: string[];
  tags: SourceTag[];
};
