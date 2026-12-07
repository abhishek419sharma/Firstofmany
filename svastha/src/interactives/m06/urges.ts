/**
 * Natural Urges (lesson 6.2): the three choices for each urge. One is what Charaka says follows when that urge is
 * held back; the other two are his answers for two different urges, so every choice is classical text. The
 * position of the right answer rotates, so it is not always in the same place.
 */
import { URGES } from '@/content/visuals/m06';

export type UrgeChoice = { from: string; correct: boolean };

export function urgeChoices(index: number): UrgeChoice[] {
  const n = URGES.length;
  const ids = [index, (index + 5) % n, (index + 9) % n].map((i) => URGES[i]!.id);
  const choices = ids.map((from, k) => ({ from, correct: k === 0 }));
  const shift = index % 3;
  return [...choices.slice(shift), ...choices.slice(0, shift)];
}
