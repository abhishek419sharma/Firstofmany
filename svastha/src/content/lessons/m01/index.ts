import type { ModuleContent } from '../../schema';
import { lesson as l11 } from './l1-1';
import { lesson as l12 } from './l1-2';
import { lesson as l13 } from './l1-3';
import { lesson as l14 } from './l1-4';

const m1: ModuleContent = {
  id: 'm1',
  lessons: [l11, l12, l13, l14],
  cheatSheet: {
    title: { en: 'Ayurveda at a glance' },
    intro: { en: 'Module 1 on one page: what Ayurveda is, where it comes from, what it aims for and how to use it safely.' },
    sections: [
      {
        heading: { en: 'The word' },
        items: [
          { en: '{sa|āyurveda} = {sa|āyus}, life + {sa|veda}, knowledge' },
          { en: 'Life = body, senses, mind and self, held together (Charaka)' },
          { en: 'A way of living first: food, rhythm, sleep and mind before remedies' },
        ],
      },
      {
        heading: { en: 'The great three texts' },
        items: [
          { en: '**Charaka Samhita**: internal medicine (about 100 BCE–200 CE)' },
          { en: '**Sushruta Samhita**: surgery and anatomy' },
          { en: '**Ashtanga Hridayam**: Vagbhata’s synthesis (about 7th century CE)' },
        ],
      },
      {
        heading: { en: 'The eight branches' },
        items: [
          { en: 'Internal medicine · children · the mind · eyes, ears, nose, mouth and head' },
          { en: 'Surgery · poisons and antidotes · rejuvenation · reproductive health' },
        ],
      },
      {
        heading: { en: 'Two aims' },
        items: [
          { en: '1. Protect the health of the healthy' },
          { en: '2. Relieve the illness of the sick (Charaka Samhita, Sutrasthana ch. 30)' },
        ],
      },
      {
        heading: { en: 'Health ({sa|svastha}, “established in oneself”)' },
        items: [
          { en: 'Balanced doshas · balanced agni · balanced tissues and wastes' },
          { en: 'A clear, content self, senses and mind (Sushruta Samhita, Sutrasthana ch. 15)' },
        ],
      },
      {
        heading: { en: 'Three pillars of life' },
        items: [
          { en: 'Food ({sa|āhāra}) · sleep ({sa|nidrā}) · {sa|brahmacarya}, the wise use of energy' },
          { en: 'One short leg makes the whole stool wobble' },
        ],
      },
      {
        heading: { en: 'The four source tags' },
        items: [
          { en: '**Classical**: what the texts say · **Yoga & Tantra**: related traditions' },
          { en: '**Modern**: interpretations · **Research**: strong, moderate, limited or no evidence' },
        ],
      },
      {
        heading: { en: 'See a doctor first' },
        items: [
          { en: 'Pregnancy, children, long-term illness or any medicines: talk to your doctor and a BAMS Ayurvedic doctor' },
          { en: 'Urgent signs such as chest pain or trouble breathing: emergency care, straight away' },
        ],
      },
    ],
  },
};

export default m1;
