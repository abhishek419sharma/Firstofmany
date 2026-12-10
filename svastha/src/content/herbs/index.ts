/** The herb and spice database of Module 17 (docs/03-data-schemas.md § 8). Loaded with the Module 17 interactives only. */
import { needHindi } from '@/i18n/hindi';
import { FORMULAS, VEHICLES } from './formulas';
import { HERBS, onlyReassures } from './herbs';
import type { Formula, FormulaId, Herb, HerbId, Vehicle, VehicleId } from './types';

// Whatever shows the herb database brings its Hindi (herb names, notes, cautions) when Hindi is on.
void needHindi('herbs');

export * from './types';
export { FORMULAS, HERBS, VEHICLES, onlyReassures };

export const HERB_BY_ID = Object.fromEntries(HERBS.map((h) => [h.id, h])) as Record<HerbId, Herb>;
export const FORMULA_BY_ID = Object.fromEntries(FORMULAS.map((f) => [f.id, f])) as Record<FormulaId, Formula>;
/** The caution that matters most: the first one that names something to watch for, else the first (a spice with nothing
 * particular to watch for, such as cardamom, keeps its "safe in kitchen amounts"). */
export const mainCaution = (h: Herb) => h.cautions.find((c) => !onlyReassures(c)) ?? h.cautions[0]!;
export const VEHICLE_BY_ID = Object.fromEntries(VEHICLES.map((v) => [v.id, v])) as Record<VehicleId, Vehicle>;
