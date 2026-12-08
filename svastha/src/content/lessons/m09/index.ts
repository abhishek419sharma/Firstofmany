import type { ModuleContent } from '../../schema';
import { lesson as l91 } from './l9-1';
import { lesson as l92 } from './l9-2';
import { lesson as l93 } from './l9-3';
import { lesson as l94 } from './l9-4';
import { lesson as l95 } from './l9-5';

const m9: ModuleContent = {
  id: 'm9',
  lessons: [l91, l92, l93, l94, l95],
  cheatSheet: {
    title: { en: 'What to eat for your type' },
    intro: { en: 'Module 9 on one page: what [[pathya|suits]] each dosha, how two doshas and the seasons change the list, one pot for a whole family, and how to change gradually. Your own My Foods list, built from your profile, comes with it and prints on a page of its own.' },
    columns: 3,
    sections: [
      {
        heading: { en: 'Vata: warm, moist, grounding' },
        items: [
          { en: '**Favour:** cooked, warm, slightly oily meals with sweet, sour and salty tastes; rice, wheat, oats; root vegetables and squashes; sweet fruit; milk and ghee; nuts soaked or ground; warming spices.' },
          { en: '**Go easy on:** raw salads, cold drinks, dry and puffed snacks, most beans, cabbage family, coffee.' },
          { en: '**Rhythm:** three warm meals at regular hours, never skipped.' },
        ],
      },
      {
        heading: { en: 'Pitta: cool, fresh, mild' },
        items: [
          { en: '**Favour:** sweet, bitter and astringent tastes; rice, wheat, barley; mung and most dals; gourds, cucumber, greens; sweet fruit; milk, ghee; coriander, fennel, mint.' },
          { en: '**Go easy on:** chilli, pickles, vinegar, tomato, garlic, sour fruit, yogurt, fried and salty food, coffee and alcohol.' },
          { en: '**Rhythm:** do not skip meals; make lunch the biggest meal.' },
        ],
      },
      {
        heading: { en: 'Kapha: light, warm, dry' },
        items: [
          { en: '**Favour:** pungent, bitter and astringent tastes; barley, millets, corn; pulses; leafy greens and the cabbage family; apple, pear, pomegranate; ginger, pepper and most spices; a little raw honey.' },
          { en: '**Go easy on:** heavy, sweet, oily and cold food; dairy (buttermilk aside); wheat, nuts, sweet and sour fruit; sugar.' },
          { en: '**Rhythm:** a light breakfast and an early, light dinner; snacks are the easiest thing to skip.' },
        ],
      },
      {
        heading: { en: 'Two doshas and the seasons' },
        items: [
          { en: 'Favour what calms one of your doshas and raises neither; go easy on what raises one and calms neither. The rest is moderate.' },
          { en: 'In a season that stirs one of your two doshas, let that one lead: Kapha in late winter and spring, Pitta in summer and autumn, Vata in the rains and early winter.' },
          { en: 'What you have long been used to, [[satmya|sātmya]], also counts: change it gradually (Charaka Samhita, Vimanasthana ch. 1).' },
        ],
      },
      {
        heading: { en: 'One pot, many plates' },
        items: [
          { en: 'Cook one balanced base, such as khichdi, dal and rice, or a soup, and let each person add their own topping.' },
          { en: '**Vata:** ghee, lime, a pinch of rock salt. **Pitta:** ghee, coriander leaves, grated coconut. **Kapha:** black pepper, fresh ginger, mint chutney.' },
          { en: 'Eating out: order the simplest dish and ask for small changes. Protein: pair a grain with a pulse through the day. No food is banned.' },
        ],
      },
      {
        heading: { en: 'Change gradually' },
        items: [
          { en: 'Leave the unwholesome and take up the wholesome a quarter at a time (Charaka Samhita, Sutrasthana ch. 7).' },
          { en: 'One meal, one swap, added before anything is taken away; keep it up until it feels ordinary.' },
          { en: 'Rock salt has no added iodine: use it alongside iodised salt, not instead of it.' },
        ],
      },
    ],
  },
};

export default m9;
