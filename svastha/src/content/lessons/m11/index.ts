import type { ModuleContent } from '../../schema';
import { lesson as l111 } from './l11-1';
import { lesson as l112 } from './l11-2';
import { lesson as l113 } from './l11-3';
import { lesson as l114 } from './l11-4';

const m11: ModuleContent = {
  id: 'm11',
  lessons: [l111, l112, l113, l114],
  cheatSheet: {
    title: { en: 'Dinacharya, the ideal day' },
    intro: { en: 'Module 11 on one page: why rhythm matters, the classical morning, oil by dosha, the day and the evening, and how to build a routine that lasts. Your own routine, from the Routine Builder, comes first.' },
    sections: [
      {
        heading: { en: 'Why rhythm' },
        items: [
          { en: '[[dinacharya|Dinacharya]], the daily routine, comes before any disease in the Ashtanga Hridayam (Sutrasthana ch. 2).' },
          { en: 'Rise in [[brahma-muhurta|brahma muhurta]], roughly 96 to 48 minutes before sunrise; in practice, before sunrise or near it.' },
          { en: 'The same hours every day: regular sleep predicted the risk of dying better than sleep length in about 61,000 adults.' },
        ],
      },
      {
        heading: { en: 'The classical morning' },
        items: [
          { en: 'Wake · toilet · teeth and tongue · nasal drops · oil in the mouth · oil massage · exercise · bath (Ashtanga Hridayam, Sutrasthana ch. 2).' },
          { en: 'Tongue: a curved metal scraper, back to front, after brushing (Charaka Samhita, Sutrasthana ch. 5).' },
          { en: '[[gandusha|Oil pulling]] is an extra after brushing, never instead. [[nasya|Nasal drops]]: learn from a practitioner first.' },
        ],
      },
      {
        heading: { en: 'Oil and exercise' },
        items: [
          { en: '[[abhyanga|Abhyanga]] daily, above all head, ears and feet. **Vata:** warm sesame. **Pitta:** coconut or sunflower. **Kapha:** little oil, or a dry rub.' },
          { en: 'Skip it with a fever, indigestion or broken skin; ask a doctor first if pregnant or with a heart, circulation or skin condition.' },
          { en: '[[vyayama|Exercise]] to about half your capacity, more in winter and spring. Modern guidance: 150–300 minutes of moderate activity a week.' },
        ],
      },
      {
        heading: { en: 'Through the day' },
        items: [
          { en: 'Main meal and hardest work around midday; lighter tasks and a warm drink in the Vata afternoon.' },
          { en: 'A short walk after meals lowers the rise in blood glucose (a custom, backed by research).' },
          { en: 'Day sleep only in the hot season (Charaka Samhita, Sutrasthana ch. 21).' },
        ],
      },
      {
        heading: { en: 'Into the night' },
        items: [
          { en: 'A light dinner at least three hours before sleep; screens away an hour before it.' },
          { en: 'A warm bath one to two hours before bed; oil on the feet ([[padabhyanga|padabhyanga]]).' },
          { en: 'Asleep by about 10–10:30 (modern teaching), at the same time every night.' },
        ],
      },
      {
        heading: { en: 'Building it' },
        items: [
          { en: 'Three practices, not twenty. Tie each to something you already do, at the same time and place.' },
          { en: 'New habits took a median of 66 days to become automatic; missing a day did not undo them.' },
        ],
      },
    ],
  },
};

export default m11;
