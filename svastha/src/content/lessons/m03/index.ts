import type { ModuleContent } from '../../schema';
import { lesson as l31 } from './l3-1';
import { lesson as l32 } from './l3-2';
import { lesson as l33 } from './l3-3';
import { lesson as l34 } from './l3-4';
import { lesson as l35 } from './l3-5';

const m3: ModuleContent = {
  id: 'm3',
  lessons: [l31, l32, l33, l34, l35],
  cheatSheet: {
    title: { en: 'The three doshas at a glance' },
    intro: { en: 'Module 3 on one page: a column for each dosha, then how all three move through the year and the day.' },
    columns: 3,
    sections: [
      {
        heading: { en: 'Vata ({sa|vāta})' },
        items: [
          { en: '**Elements:** space + air' },
          { en: '**Qualities:** dry, cold, light, subtle, mobile, clear, rough' },
          { en: '**Jobs:** all movement: breath, circulation, nerve signals, elimination, thought' },
          { en: '**Main seat:** the colon; also hips, thighs, ears, bones, skin' },
          { en: '**In balance:** enthusiasm, creativity, easy movement, regular elimination' },
          { en: '**Out of balance:** dryness, cold, constipation, worry, poor sleep' },
          { en: '**Five forms:** Prana, Udana, Vyana, Samana, Apana' },
          { en: '**Raised by:** cold, dry food, wind, travel, late nights, worry' },
          { en: '**Lowered by:** warmth, a little oil, warm cooked food, routine, rest' },
        ],
      },
      {
        heading: { en: 'Pitta ({sa|pitta})' },
        items: [
          { en: '**Elements:** fire + water' },
          { en: '**Qualities:** hot, sharp, slightly oily, liquid, light, flowing' },
          { en: '**Jobs:** digestion, body heat, sight, understanding, courage' },
          { en: '**Main seat:** the navel region; also stomach, blood, sweat, eyes, skin' },
          { en: '**In balance:** strong appetite, a healthy glow, a sharp mind, courage' },
          { en: '**Out of balance:** burning, acidity, strong thirst, rashes, irritability' },
          { en: '**Five forms:** Pachaka, Ranjaka, Sadhaka, Alochaka, Bhrajaka' },
          { en: '**Raised by:** chilli, sour, salty and fried food, the midday sun, anger, skipped meals' },
          { en: '**Lowered by:** cool food and drinks, shade, regular meals, calm' },
        ],
      },
      {
        heading: { en: 'Kapha ({sa|kapha})' },
        items: [
          { en: '**Elements:** water + earth' },
          { en: '**Qualities:** heavy, cold, soft, oily, slow, stable, sticky' },
          { en: '**Jobs:** structure, lubrication, stamina, strength, calm' },
          { en: '**Main seat:** the chest; also throat, head, joints, stomach, nose, tongue' },
          { en: '**In balance:** stamina, strong joints, patience, deep sleep' },
          { en: '**Out of balance:** heaviness, congestion, slow digestion, oversleeping' },
          { en: '**Five forms:** Avalambaka, Kledaka, Bodhaka, Tarpaka, Shleshaka' },
          { en: '**Raised by:** heavy, sweet, cold food, sleeping by day, no exercise, damp weather' },
          { en: '**Lowered by:** daily exercise, warmth, light spiced food, an early start' },
        ],
      },
      {
        heading: { en: 'Through the year' },
        items: [
          { en: '**Vata:** builds in summer · flares in the rains · settles in autumn' },
          { en: '**Pitta:** builds in the rains · flares in autumn · settles in early winter' },
          { en: '**Kapha:** builds in late winter · flares in spring · settles in summer' },
          { en: 'After Ashtanga Hridayam, Sutrasthana ch. 12' },
        ],
      },
      {
        heading: { en: 'Through the day' },
        items: [
          { en: '**Kapha:** morning and evening' },
          { en: '**Pitta:** midday and around midnight' },
          { en: '**Vata:** late afternoon and before dawn' },
          { en: 'The same order runs through life: Kapha in childhood, Pitta in the middle years, Vata in old age' },
        ],
      },
      {
        heading: { en: 'Remember' },
        items: [
          { en: 'Like increases like; opposites balance' },
          { en: 'Ask of anything: what are its qualities?' },
          { en: 'Your constitution stays the same; the doshas move every day' },
          { en: 'Lasting or severe symptoms need a doctor, whatever the dosha' },
        ],
      },
    ],
  },
};

export default m3;
