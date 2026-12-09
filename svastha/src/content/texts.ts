/** Display names for classical texts and their sections, used when citing by name and chapter. */
import type { Citation } from './schema';

export const TEXT_NAMES: Record<Citation['text'], string> = {
  charaka: 'Charaka Samhita',
  sushruta: 'Sushruta Samhita',
  'ashtanga-hridayam': 'Ashtanga Hridayam',
  'ashtanga-sangraha': 'Ashtanga Sangraha',
  bhavaprakasha: 'Bhavaprakasha',
  'madhava-nidana': 'Madhava Nidana',
  sharngadhara: 'Sharngadhara Samhita',
  'shat-chakra-nirupana': 'Shat-chakra-nirupana',
  'hatha-yoga-pradipika': 'Hatha Yoga Pradipika',
  'yoga-sutra': 'Yoga Sutra',
  atharvaveda: 'Atharvaveda',
  'bhagavad-gita': 'Bhagavad Gita',
};

const SECTION_NAMES: Record<NonNullable<Citation['sthana']>, string> = {
  sutra: 'Sutrasthana',
  nidana: 'Nidanasthana',
  vimana: 'Vimanasthana',
  sharira: 'Sharirasthana',
  indriya: 'Indriyasthana',
  chikitsa: 'Chikitsasthana',
  kalpa: 'Kalpasthana',
  siddhi: 'Siddhisthana',
  'kalpa-siddhi': 'Kalpasiddhisthana',
  uttara: 'Uttarasthana',
};

/**
 * "Charaka Samhita, Sutrasthana ch. 30". A verse number is shown only when it was checked in an edition.
 * `tr` puts the names and words into the reader's language (the Hindi dictionary has them); English by default.
 */
export function formatCitation(c: Citation, tr: (en: string) => string = (en) => en): string {
  let s = tr(TEXT_NAMES[c.text]);
  if (c.sthana) s += `, ${tr(c.text === 'sushruta' && c.sthana === 'uttara' ? 'Uttaratantra' : SECTION_NAMES[c.sthana])}`;
  if (c.chapter) s += ` ${tr('ch.')} ${c.chapter}`;
  if (c.verse && c.checkedIn) s += `, ${tr(/[–,-]/.test(c.verse) ? 'verses' : 'verse')} ${c.verse} (${c.checkedIn})`;
  return s;
}

/** Every name and word formatCitation can show, for the Hindi dictionary. */
export const CITATION_WORDS: string[] = [...Object.values(TEXT_NAMES), ...Object.values(SECTION_NAMES), 'Uttaratantra', 'ch.', 'verse', 'verses'];
