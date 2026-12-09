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

/** "Charaka Samhita, Sutrasthana ch. 30". A verse number is shown only when it was checked in an edition. */
export function formatCitation(c: Citation): string {
  let s = TEXT_NAMES[c.text];
  if (c.sthana) s += `, ${c.text === 'sushruta' && c.sthana === 'uttara' ? 'Uttaratantra' : SECTION_NAMES[c.sthana]}`;
  if (c.chapter) s += ` ch. ${c.chapter}`;
  if (c.verse && c.checkedIn) s += `, ${/[–,-]/.test(c.verse) ? 'verses' : 'verse'} ${c.verse} (${c.checkedIn})`;
  return s;
}
