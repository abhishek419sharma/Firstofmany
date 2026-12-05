/**
 * References used by lessons, panels and the Sources page.
 * `checked` is the date the bibliographic details were last confirmed against a library catalogue,
 * publisher or index. Classical texts are cited by name and chapter only; verse numbers are never given
 * unless checked against a named edition.
 */
import type { Reference } from './schema';

export const REFERENCES: Reference[] = [
  {
    id: 'sharma-caraka', kind: 'translation', authors: 'Priyavrat Sharma (ed. and trans.)', year: 1981,
    title: 'Caraka-Saṃhitā: Agniveśa’s treatise refined and annotated by Caraka and redacted by Dṛḍhabala (text with English translation), 4 vols, 1981–1994',
    venue: 'Chaukhambha Orientalia, Varanasi (Jaikrishnadas Ayurveda Series 36)',
    why: { en: 'The Sanskrit text of the Charaka Samhita with a careful English translation; the course’s main reference for Charaka.' },
    furtherReading: true, checked: '2026-12-05',
  },
  {
    id: 'bhishagratna-sushruta', kind: 'translation', authors: 'Kaviraj Kunja Lal Bhishagratna (ed. and trans.)', year: 1907,
    title: 'An English Translation of the Sushruta Samhita, based on original Sanskrit text, 3 vols, 1907–1916',
    venue: 'Calcutta (published by the author)',
    url: 'https://archive.org/details/englishtranslati00susruoft',
    why: { en: 'The first complete English translation of the Sushruta Samhita, now freely available online.' },
    furtherReading: true, checked: '2026-12-05',
  },
  {
    id: 'murthy-ashtanga-hridayam', kind: 'translation', authors: 'K. R. Srikantha Murthy (trans.)', year: 1991,
    title: 'Vāgbhaṭa’s Aṣṭāṅga Hṛdayam: text, English translation, notes, appendix and indices, 3 vols',
    venue: 'Krishnadas Academy, Varanasi',
    why: { en: 'A widely used English translation of the Ashtanga Hridayam, the synthesis of Charaka and Sushruta.' },
    furtherReading: true, checked: '2026-12-05',
  },
  {
    id: 'meulenbeld-himl', kind: 'book', authors: 'G. Jan Meulenbeld', year: 1999,
    title: 'A History of Indian Medical Literature, 5 vols, 1999–2002',
    venue: 'Egbert Forsten, Groningen',
    why: { en: 'The standard scholarly history of Ayurvedic texts and authors, including how each text is dated.' },
    checked: '2026-12-05',
  },
  {
    id: 'wujastyk-roots', kind: 'book', authors: 'Dominik Wujastyk', year: 2003,
    title: 'The Roots of Ayurveda: Selections from Sanskrit Medical Writings (revised edition)',
    venue: 'Penguin Classics, London (first published by Penguin Books India, 1998)',
    why: { en: 'A readable selection of classical passages in translation, with an honest historical introduction.' },
    furtherReading: true, checked: '2026-12-05',
  },
  {
    id: 'who-constitution', kind: 'document', authors: 'World Health Organization', year: 1946,
    title: 'Constitution of the World Health Organization (signed 1946, in force 1948)',
    url: 'https://www.who.int/about/governance/constitution',
    why: { en: 'Defines health as complete physical, mental and social well-being, not merely the absence of disease or infirmity.' },
    checked: '2026-12-05',
  },
  {
    id: 'chida-steptoe-2008', kind: 'meta-analysis', authors: 'Yoichi Chida and Andrew Steptoe', year: 2008,
    title: 'Positive psychological well-being and mortality: a quantitative review of prospective observational studies',
    venue: 'Psychosomatic Medicine, 70(7), 741–756',
    why: { en: 'Pooled prospective studies: positive well-being was associated with lower mortality. These are associations, not proof of cause.' },
    checked: '2026-12-05',
  },
  {
    id: 'saper-2008', kind: 'observational', authors: 'Robert B. Saper and colleagues', year: 2008,
    title: 'Lead, mercury, and arsenic in US- and Indian-manufactured Ayurvedic medicines sold via the Internet',
    venue: 'JAMA, 300(8), 915–923',
    doi: '10.1001/jama.300.8.915',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18728265/',
    why: { en: 'About one in five Ayurvedic products bought online contained detectable lead, mercury or arsenic.' },
    checked: '2026-12-05',
  },
  {
    id: 'cappuccio-2010', kind: 'meta-analysis', authors: 'Francesco P. Cappuccio, Lanfranco D’Elia, Pasquale Strazzullo and Michelle A. Miller', year: 2010,
    title: 'Sleep duration and all-cause mortality: a systematic review and meta-analysis of prospective studies',
    venue: 'Sleep, 33(5), 585–592',
    url: 'https://pubmed.ncbi.nlm.nih.gov/20469800/',
    why: { en: 'Across prospective studies of over a million people, both habitually short and long sleep were linked with higher mortality.' },
    checked: '2026-12-05',
  },
  {
    id: 'watson-2015', kind: 'guideline', authors: 'Nathaniel F. Watson and colleagues (American Academy of Sleep Medicine and Sleep Research Society)', year: 2015,
    title: 'Recommended amount of sleep for a healthy adult: a joint consensus statement',
    venue: 'Sleep, 38(6), 843–844',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25979105/',
    why: { en: 'Experts recommend that adults sleep seven or more hours a night, regularly, for good health.' },
    checked: '2026-12-05',
  },
  {
    id: 'ncism', kind: 'website', authors: 'National Commission for Indian System of Medicine', year: 2021,
    title: 'National Commission for Indian System of Medicine (constituted under the NCISM Act, 2020)',
    url: 'https://ncismindia.org/',
    why: { en: 'The statutory regulator of Ayurvedic education and practice in India since June 2021.' },
    checked: '2026-12-05',
  },
  {
    id: 'ministry-of-ayush', kind: 'website', authors: 'Government of India', year: 2014,
    title: 'Ministry of Ayush (Ayurveda, Yoga and Naturopathy, Unani, Siddha, Sowa-Rigpa and Homoeopathy)',
    url: 'https://ayush.gov.in/',
    why: { en: 'The government ministry for traditional systems of medicine in India, a ministry since November 2014.' },
    checked: '2026-12-05',
  },
];

export const REF_BY_ID: Record<string, Reference> = Object.fromEntries(REFERENCES.map((r) => [r.id, r]));
