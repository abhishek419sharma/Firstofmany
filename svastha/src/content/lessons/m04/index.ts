import type { ModuleContent } from '../../schema';
import { lesson as l41 } from './l4-1';
import { lesson as l42 } from './l4-2';
import { lesson as l43 } from './l4-3';
import { lesson as l44 } from './l4-4';

const m4: ModuleContent = {
  id: 'm4',
  lessons: [l41, l42, l43, l44],
  cheatSheet: {
    title: { en: 'Your constitution at a glance' },
    intro: { en: 'Module 4 on one page: your own result first, if you have taken the assessment, then all seven types, nature and state, and how to read and use a result.' },
    sections: [
      {
        heading: { en: 'The seven types' },
        items: [
          { en: '**Vata:** light, quick and changeable. Keep warm, keep a rhythm.' },
          { en: '**Pitta:** warm, sharp and focused. Keep cool, eat on time.' },
          { en: '**Kapha:** steady, calm and enduring. Keep moving, eat light.' },
          { en: '**Vata-Pitta:** quick and driven. Regular warm meals, protected sleep.' },
          { en: '**Pitta-Kapha:** strong and steady. Daily exercise, lighter food.' },
          { en: '**Vata-Kapha:** cool and gentle. Warmth first, gentle daily movement.' },
          { en: '**Three-dosha:** all three close. Follow the seasons; steady whichever dosha rises.' },
        ],
      },
      {
        heading: { en: 'Nature and state' },
        items: [
          { en: '**[[prakriti|Prakriti]]:** your nature, set at conception and the same for life (Charaka Samhita, Vimana Sthana ch. 8).' },
          { en: '**[[vikriti|Vikriti]]:** your state now, moved by the season, food, sleep, work and feelings.' },
          { en: '**The guiding idea:** live by your prakriti, correct your vikriti.' },
          { en: '**Any dosha can rise in anyone:** calm the one running high first, whatever your type.' },
          { en: '**No type is better:** each has its gifts and its weak spots.' },
        ],
      },
      {
        heading: { en: 'Reading a result' },
        items: [
          { en: '**Type:** which doshas lead. **Shares:** by how much. **State:** what needs attention now.' },
          { en: '**Within 10 points** counts as close: top two close, a dual type; all three close, a three-dosha type.' },
          { en: '**Weights:** frame × 1.5; other body areas × 1; mind, emotions, speech and memory × 0.75.' },
          { en: '**Vikriti focus:** a dosha 10 or more points above its share in your nature.' },
          { en: '**A close call?** Read both neighbouring portraits and keep what rings true.' },
        ],
      },
      {
        heading: { en: 'Answering honestly' },
        items: [
          { en: '**Prakriti:** how you have been for most of your life, not how you would like to be.' },
          { en: '**Vikriti:** the last 30 days only.' },
          { en: '**Go with your first answer;** if two fit, choose the one true more often.' },
          { en: '**Ask someone who knows you** about looks and habits.' },
        ],
      },
      {
        heading: { en: 'Limits of a self-assessment' },
        items: [
          { en: '**[[prashna|Questioning]]** is one of three classical ways to examine; looking and touching need a trained [[vaidya|vaidya]].' },
          { en: '**The [[dashavidha-pariksha|tenfold examination]]** covers far more than constitution: strength, digestion, age and more.' },
          { en: '**A type is not a diagnosis.** Strong, new or lasting symptoms: see a doctor.' },
          { en: '**To go further:** a qualified Ayurvedic doctor (BAMS), alongside your own doctor.' },
        ],
      },
    ],
  },
};

export default m4;
