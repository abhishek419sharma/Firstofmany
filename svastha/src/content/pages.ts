/**
 * Text of the About, Disclaimer and Sources pages, as lesson-style blocks so it can be translated like
 * everything else. Safety notes are not repeated here: the pages show them from safety.ts.
 */
import type { Block, LText } from './schema';

export const ABOUT: Block[] = [
  { type: 'heading', text: { en: 'How the course works' } },
  { type: 'p', text: { en: 'Svastha is an illustrated course in Ayurveda, the traditional medical system of India. It is built like a book: seven levels, nineteen modules and eighty-three lessons of eight to twelve minutes each, from what Ayurveda is to a personal plan of your own.' } },
  { type: 'p', text: { en: 'Every lesson follows the same pattern: a short story, the core idea with a diagram, something to try with your own hands, a “For you” note matched to your constitution, one small thing to try today, what research says, the key takeaways and a five-question quiz. Each module ends with a one-page cheat sheet you can print.' } },
  { type: 'p', text: { en: 'Finishing a lesson’s quiz, with any score, opens the next lesson, and a score of four or five out of five marks the lesson as mastered. The Sanskrit terms and takeaways you meet become flashcards, which come back at growing intervals so that they stick.' } },
  { type: 'heading', text: { en: 'Where the content comes from' } },
  { type: 'p', text: { en: 'The course draws on the three great classical texts, the Charaka Samhita, the Sushruta Samhita and the Ashtanga Hridayam, through published translations, and on modern scholarship and research. Every teaching carries a tag that says where it comes from:' } },
  {
    type: 'list',
    items: [
      { en: '**Classical**: what the classical Ayurvedic texts say.' },
      { en: '**Yoga & Tantra**: ideas from the yoga and tantra traditions.' },
      { en: '**Modern**: a modern interpretation or simplification, such as the four-hour dosha clock or the three temperate seasons.' },
      { en: '**Research**: what scientific studies have found, with a rating from strong evidence to no good evidence yet.' },
    ],
  },
  { type: 'p', text: { en: 'Classical texts are cited by name and chapter. Verse numbers differ between editions, so they are given only when checked against a named edition, and quotations are never invented. The full list is on the [Sources](/sources) page.' } },
  { type: 'heading', text: { en: 'Your privacy' } },
  { type: 'p', text: { en: 'Svastha has no accounts, cookies, analytics or advertising, and it makes no requests to other websites: even the fonts are served with the app. Your progress, results and settings stay in this browser, and leave it only when you export a backup file yourself.' } },
  { type: 'heading', text: { en: 'Accessibility' } },
  { type: 'p', text: { en: 'The course aims to meet the WCAG 2.2 AA standard. Every diagram has a written description, every interactive works with a keyboard, and on the [Me](/me) page you can choose larger text, reduced motion and a light or dark theme.' } },
  { type: 'heading', text: { en: 'The name' } },
  { type: 'p', text: { en: 'Sushruta defines a healthy person as [[svastha]], “established in oneself”: steady in your own nature, in body and in mind. The course takes its name from that word.' } },
  { type: 'heading', text: { en: 'Credits' } },
  { type: 'p', text: { en: 'Type is set in Literata, Source Sans 3, Noto Serif Devanagari and Noto Sans Devanagari, all released under the SIL Open Font License. The diagrams and illustrations were drawn for this course.' } },
];

export const DISCLAIMER_INTRO: Block[] = [
  { type: 'p', text: { en: 'Svastha teaches Ayurveda as a tradition, beside what research has found about it. It is an educational course. It is not medical advice, and it cannot diagnose, treat or prevent any illness.' } },
];

export const DISCLAIMER_MORE: Block[] = [
  { type: 'heading', text: { en: 'About the constitution quiz' } },
  { type: 'p', text: { en: 'The Quick Dosha Quiz, and the full assessment in Module 4, describe tendencies. They are a way into Ayurvedic ideas, not a diagnosis, and no result should take the place of a consultation with a qualified practitioner.' } },
  { type: 'heading', text: { en: 'About research' } },
  { type: 'p', text: { en: 'Research summaries describe the evidence as it stood when they were written, and evidence changes. A traditional practice with no good evidence may still be harmless and pleasant, and a practice with some evidence for one use is not shown to work for others.' } },
  { type: 'heading', text: { en: 'Finding qualified help' } },
  { type: 'p', text: { en: 'In India, Ayurvedic doctors complete the BAMS degree (Bachelor of Ayurvedic Medicine and Surgery), and the profession is regulated by the National Commission for Indian System of Medicine (NCISM). Outside India, training and regulation vary from country to country: ask any practitioner about their qualifications and registration, and keep your own doctor informed.' } },
  { type: 'heading', text: { en: 'Your data' } },
  { type: 'p', text: { en: 'Everything you enter stays in this browser. Your location, if you give it, is rounded to about 10 km and used only to work out sunrise and your seasons.' } },
];

export const SOURCES_INTRO: Block[] = [
  { type: 'p', text: { en: 'These are the translations, scholarship and studies the course draws on. Lessons cite them with numbered notes, and each entry below says why it is used.' } },
  { type: 'p', text: { en: 'The classical texts are cited by name, section and chapter, for example “Charaka Samhita, Sutrasthana ch. 30”. Verse numbers vary between editions, so the course gives one only when it has been checked against a named edition.' } },
];

export const SOURCE_GROUPS: { id: string; title: LText; kinds: string[] }[] = [
  { id: 'classical', title: { en: 'Classical texts in translation' }, kinds: ['edition', 'translation'] },
  { id: 'scholarship', title: { en: 'History and scholarship' }, kinds: ['book', 'document'] },
  { id: 'research', title: { en: 'Research' }, kinds: ['systematic-review', 'meta-analysis', 'review', 'trial', 'observational', 'case-series', 'laboratory', 'guideline'] },
  { id: 'official', title: { en: 'Official bodies' }, kinds: ['website'] },
];
