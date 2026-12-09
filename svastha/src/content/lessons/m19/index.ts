import type { ModuleContent } from '../../schema';
import { lesson as l191 } from './l19-1';
import { lesson as l192 } from './l19-2';
import { lesson as l193 } from './l19-3';
import { lesson as l194 } from './l19-4';

const m19: ModuleContent = {
  id: 'm19',
  lessons: [l191, l192, l193, l194],
  cheatSheet: {
    title: { en: 'Your plan on one page' },
    intro: { en: 'The whole course as a plan for everyday life: the foundations first, then your day, your plate, the season and your practice, and how to make it stick. Your own plan, made in Lesson 19.2, prints after this page.' },
    sections: [
      {
        heading: { en: 'First things first' },
        items: [
          { en: '**Agni:** eat when you are really hungry, make lunch the main meal, and finish a light dinner two to three hours before bed.' },
          { en: '**Sleep:** in bed by about ten, with screens off and the phone out of the bedroom an hour before.' },
          { en: '**Routine:** the same times every day for waking, meals and sleep; warm water on waking and movement in the morning.' },
        ],
      },
      {
        heading: { en: 'Your day' },
        items: [
          { en: '**Morning:** wake early, water, elimination, teeth and tongue, oil massage when you can, exercise at about half your strength, a bath and a few quiet minutes.' },
          { en: '**Day:** a light breakfast, the main meal near midday, a short walk after meals.' },
          { en: '**Evening:** a light, early dinner, an unhurried wind-down and sleep by about ten.' },
        ],
      },
      {
        heading: { en: 'Your plate' },
        items: [
          { en: 'All six tastes across the day: sweet, sour, salty, pungent, bitter and astringent.' },
          { en: 'Favour the opposite qualities: **Vata** warm, moist and grounding; **Pitta** cool and mild; **Kapha** light, warm and dry.' },
          { en: 'The right amount is what your fire can digest: a third of the stomach for food, a third for drink and a third left empty. Eat calmly, without a screen.' },
        ],
      },
      {
        heading: { en: 'Your season' },
        items: [
          { en: 'Doshas build, flare and settle through the year: lighter food in spring, cooling food in summer and autumn, warm and light food in the rains, nourishing food in winter.' },
          { en: 'Change gently over the two weeks of each junction between seasons, a quarter at a time.' },
        ],
      },
      {
        heading: { en: 'Mind and practice' },
        items: [
          { en: 'A few minutes of breath, postures and meditation a day, chosen by dosha: grounding for Vata, cooling for Pitta, energising for Kapha.' },
          { en: 'Build sattva with fresh food, enough sleep, good company and time in nature.' },
          { en: 'Kitchen spices daily; stronger herbs only with care, tested products and advice. Purifying treatments only with a qualified doctor.' },
        ],
      },
      {
        heading: { en: 'Making it stick' },
        items: [
          { en: '**A quarter at a time:** change one habit by small steps, and hold each step until it feels ordinary.' },
          { en: '**Stack, plan, track:** tie it to something you already do, decide when and where, and tick it off each day.' },
          { en: 'New habits take about 66 days on average; one missed day does not undo one.' },
        ],
      },
      {
        heading: { en: 'When to see someone' },
        items: [
          { en: 'Your own doctor for new, severe or lasting symptoms, in pregnancy and before changing any medicine.' },
          { en: 'A qualified Ayurvedic doctor (in India, BAMS and registered) for illness, strong herbs or purification, alongside your own doctor.' },
        ],
      },
    ],
  },
};

export default m19;
