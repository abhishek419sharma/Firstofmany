/** The data behind the layered body map, kept apart so it can be unit-tested. */
import type { Dosha } from '@/content/schema';
import { DOSHA_SEATS, SUBDOSHAS, type SeatId, type Subdosha } from '@/content/visuals/m03';
import { SEAT_POINTS } from '@/art/body';

export type Layer = 'doshas' | 'subdoshas';
const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

const headToToe = (seats: SeatId[]) => [...new Set(seats)].sort((a, b) => SEAT_POINTS[a].y - SEAT_POINTS[b].y);

/** The places each layer marks, from head to toe. */
export const LAYER_SEATS: Record<Layer, SeatId[]> = {
  doshas: headToToe(DOSHAS.flatMap((d) => DOSHA_SEATS[d].seats)),
  subdoshas: headToToe(SUBDOSHAS.map((s) => s.seat)),
};

/** The doshas at work in a place: as a seat of the dosha, or as the seat of one of its sub-doshas. */
export const doshasAt = (layer: Layer, seat: SeatId): Dosha[] =>
  DOSHAS.filter((d) => (layer === 'doshas' ? DOSHA_SEATS[d].seats.includes(seat) : SUBDOSHAS.some((s) => s.dosha === d && s.seat === seat)));

/** Find it asks for every sub-dosha once, moving between the three doshas. */
export const FIND_ORDER: Subdosha[] = [0, 1, 2, 3, 4].flatMap((i) => DOSHAS.map((d) => SUBDOSHAS.filter((s) => s.dosha === d)[i]!));
