import type { ModuleContent } from '../../schema';
import { lesson as l181 } from './l18-1';
import { lesson as l182 } from './l18-2';
import { lesson as l183 } from './l18-3';
import { lesson as l184 } from './l18-4';

const m18: ModuleContent = {
  id: 'm18',
  lessons: [l181, l182, l183, l184],
  cheatSheet: {
    title: { en: 'Cleansing and rejuvenation' },
    intro: { en: 'Module 18 on one page: the two ways to restore balance, panchakarma at a glance with who should not have it, the kitchari recipe and day plan, and the habits of rejuvenation. Purifying treatment is for a qualified doctor only; everything else here is safe at home for most healthy adults.' },
    sections: [
      {
        heading: { en: 'Two ways to restore balance' },
        items: [
          { en: 'Treatment is either nourishing, [[brimhana|bṛṃhaṇa]], or lightening, [[langhana|laṅghana]]. Lightening is either **pacifying**, [[shamana|śamana]], which calms the doshas where they are, or **purifying**, [[shodhana|śodhana]], which expels them.' },
          { en: '**Pacifying, at home:** food, routine and herbs chosen by opposite qualities, and seven measures: digestives, appetisers, bearing hunger, bearing thirst, exercise, sun and fresh air.' },
          { en: '**Purifying, only with a doctor:** therapeutic vomiting, purging, medicated enemas, strong nasal therapy and bloodletting. Never at home, and never from a kit or a video.' },
          { en: 'Online “detox” teas and kits are neither Ayurvedic purification nor proven, and laxatives used for weeks can lower potassium.' },
        ],
      },
      {
        heading: { en: 'Panchakarma at a glance' },
        items: [
          { en: '**1. Preparation**, [[purvakarma|pūrvakarma]]: an examination; digestives; oleation, medicated ghee for three to seven days with oil massage; then sweating by steam or compresses.' },
          { en: '**2. The main therapy**, [[pradhanakarma|pradhānakarma]], usually one or two of: [[vamana|vamana]] for Kapha, [[virechana|virecana]] for Pitta, [[basti|basti]] for Vata (a course of 8, about 16 or 30), [[nasya|nasya]] for the head and neck, and [[raktamokshana|raktamokṣaṇa]], bloodletting.' },
          { en: '**3. After-care**, [[paschatkarma|paścātkarma]]: the graduated diet, from thin gruel to ordinary meals over three to seven days, with rest and warmth; then rejuvenation.' },
        ],
      },
      {
        heading: { en: 'Who should not, and choosing a centre' },
        items: [
          { en: 'The texts rule out, among others, the weak and emaciated, young children, the very old and pregnant women. Today, also ask your own doctor first with heart, kidney or liver disease, diabetes, high or low blood pressure, an eating disorder, or any medicines.' },
          { en: 'A good centre has a qualified doctor (BAMS or MD Ayurveda) who examines you first and daily; a written plan with the risks; questions about every illness and medicine; trained staff and, in India, NABH accreditation; no promises; and after-care built in.' },
        ],
      },
      {
        heading: { en: 'The kitchari recipe' },
        items: [
          { en: 'For one person for a day: half a cup of split yellow mung dal and a quarter to half a cup of white basmati rice, rinsed. Sizzle half a teaspoon of cumin seeds in a tablespoon of ghee, then add a pinch of hing, half a teaspoon of turmeric and a teaspoon of grated ginger.' },
          { en: 'Stir in the dal and rice, four cups of water and half a teaspoon of salt. Simmer, covered, for 30 to 40 minutes, adding a cup of chopped vegetables halfway. Finish with lime juice and coriander leaves.' },
          { en: '**Vata:** soupy, extra ghee, carrot or pumpkin. **Pitta:** coriander and fennel, little ginger, bottle gourd or courgette. **Kapha:** twice as much dal as rice, a teaspoon of fat, plenty of ginger and pepper, greens.' },
        ],
      },
      {
        heading: { en: 'The kitchari day' },
        items: [
          { en: 'Warm water on waking; a small bowl of kitchari or a stewed apple; ginger or CCF tea mid-morning; a full bowl at lunch; a warm drink and a gentle walk; a smaller bowl before 7; screens off and bed by about ten. One to three days, then ease back into ordinary meals.' },
          { en: '**Ask your doctor first** if pregnant or breastfeeding, on medicine for diabetes, underweight, or with a history of an eating disorder. Stop and eat normally if you feel faint or unwell.' },
        ],
      },
      {
        heading: { en: 'Rejuvenation, every day' },
        items: [
          { en: '[[rasayana|Rasāyana]] gives, says Charaka, long life, memory, intelligence, freedom from disease, radiance and strength. Its everyday spokes: **food** (milk and ghee, amla, dates, soaked almonds), **herbs** with care (amalaki, chyawanprash), **sleep**, **movement**, **people** and **conduct**.' },
          { en: '[[achara-rasayana|Ācāra rasāyana]]: truthfulness, freedom from anger, non-violence, moderation, kindness and respect, counted by Charaka as rejuvenation in its own right.' },
          { en: 'Research: five healthy habits at 50 went with about 14 more years of life for women and 12 for men; strong social ties with about 50% greater odds of survival. The herbs have far less evidence.' },
        ],
      },
    ],
  },
};

export default m18;
