import type { ModuleContent } from '../../schema';
import { lesson as l61 } from './l6-1';
import { lesson as l62 } from './l6-2';
import { lesson as l63 } from './l6-3';
import { lesson as l64 } from './l6-4';

const m6: ModuleContent = {
  id: 'm6',
  lessons: [l61, l62, l63, l64],
  cheatSheet: {
    title: { en: 'Tissues, wastes, channels and ojas at a glance' },
    intro: { en: 'Module 6 on one page: the seven tissues and what they give off, the three wastes and the thirteen urges, the body’s channels and how they go wrong, and what builds and drains ojas.' },
    sections: [
      {
        heading: { en: 'The seven tissues and their work' },
        items: [
          { en: '**[[rasa-dhatu|Plasma]]:** nourishing. **[[rakta|Blood]]:** keeping alive. **[[mamsa|Muscle]]:** covering.' },
          { en: '**[[meda|Fat]]:** oiling. **[[asthi|Bone]]:** support. **[[majja|Marrow]]:** filling.' },
          { en: '**[[shukra|Reproductive tissue]]:** creating new life.' },
          { en: 'Built in turn, each by its own fire; about a month from plasma to reproductive tissue (Sushruta).' },
        ],
      },
      {
        heading: { en: 'What each tissue gives off' },
        items: [
          { en: '**[[upadhatu|Secondary tissues]]:** breast milk and menstrual blood (plasma), tendons and vessels (blood), muscle fat and skin (muscle), sinews (fat).' },
          { en: '**By-products:** mucus (plasma), bile (blood), ear wax and the like (muscle), sweat (fat), hair (bone), the oil of eyes, skin and stool (marrow).' },
          { en: 'Charaka Samhita, Chikitsa Sthana ch. 15.' },
        ],
      },
      {
        heading: { en: 'The three wastes' },
        items: [
          { en: '**[[purisha|Stool]]** gives support; **[[mutra|urine]]** carries away excess fluid; **[[sveda|sweat]]** keeps the skin moist (and cools you).' },
          { en: '**Healthy rhythm:** a formed, easy stool once or twice a day; pale straw urine; some sweat with heat or effort.' },
        ],
      },
      {
        heading: { en: 'Thirteen urges never to hold back' },
        items: [
          { en: 'Urine, stool, semen, wind, vomiting, sneezing, belching, yawning, hunger, thirst, tears, sleep, and breathing hard after exertion (Charaka Samhita, Sutrasthana ch. 7).' },
          { en: '**Do restrain:** greed, grief, fear, anger and the like.' },
        ],
      },
      {
        heading: { en: 'Thirteen channels, four disturbances' },
        items: [
          { en: '**[[srotas|Channels]]:** 3 in (breath, water, food), 7 for the tissues, 3 out (urine, stool, sweat).' },
          { en: '**Four ways they go wrong:** too much flow, blockage, knots or swelling, flow out of its path (Charaka Samhita, Vimana Sthana ch. 5).' },
        ],
      },
      {
        heading: { en: 'Ojas: builders and drainers' },
        items: [
          { en: '**[[ojas|Ojas]]:** the finest essence of all seven tissues; heavy, cool, smooth, stable, sweet and oily.' },
          { en: '**Builders:** enough sleep, regular nourishing meals, a calm mind, rest after effort, time with loved ones.' },
          { en: '**Drainers:** worry, grief, anger, overwork, fasting and hunger, late nights, too much alcohol.' },
          { en: 'Prana, tejas and ojas as the subtle sides of the doshas is a modern pairing.' },
        ],
      },
      {
        heading: { en: 'See a doctor for' },
        items: [
          { en: 'Blood in your stool or urine; a bowel change lasting three weeks or more; pale stools with dark urine or yellow skin; great thirst with much more urine; night sweats that soak the bed.' },
        ],
      },
    ],
  },
};

export default m6;
