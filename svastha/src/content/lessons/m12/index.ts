import type { ModuleContent } from '../../schema';
import { lesson as l121 } from './l12-1';
import { lesson as l122 } from './l12-2';
import { lesson as l123 } from './l12-3';
import { lesson as l124 } from './l12-4';

const m12: ModuleContent = {
  id: 'm12',
  lessons: [l121, l122, l123, l124],
  cheatSheet: {
    title: { en: 'Ritucharya, living with the seasons' },
    intro: { en: 'Module 12 on one page: the six seasons and the two halves of the year, how each dosha builds, flares and settles, what to eat and do in each season, the junctions between them, and the seasons of a life. Your own season dates, for where you live, come first.' },
    sections: [
      {
        heading: { en: 'The year' },
        items: [
          { en: 'Six [[ritu|seasons]] of about two months each, from late winter ([[shishira|śiśira]]) to early winter ([[hemanta|hemanta]]) (Ashtanga Hridayam, Sutrasthana ch. 3).' },
          { en: '[[adana-kala|Taking]] (late winter to summer): strength falls. [[visarga-kala|Giving back]] (the rains to early winter): strength returns.' },
          { en: 'Strength is lowest in summer and the rains, highest in the two winters. Read the weather where you live, not the Indian calendar.' },
        ],
      },
      {
        heading: { en: 'Build, flare, settle' },
        items: [
          { en: '**Vata:** builds in summer, flares in the rains, settles in autumn.' },
          { en: '**Pitta:** builds in the rains, flares in autumn, settles in early winter.' },
          { en: '**Kapha:** builds in late winter, flares in spring, settles in summer (Ashtanga Hridayam, Sutrasthana ch. 12). Act in the building season.' },
        ],
      },
      {
        heading: { en: 'Season by season' },
        items: [
          { en: '**Winter:** nourishing, oily food; sweet, sour and salty tastes; oil massage, exercise, warm clothes.' },
          { en: '**Spring:** light, warm food such as barley; exercise; a dry powder rub ([[udvartana|udvartana]]); no daytime naps.' },
          { en: '**Summer:** sweet, cool, liquid food; rest in the heat; little hard exercise or strong sun.' },
          { en: '**The rains:** boiled water; warm, light, freshly cooked food; no daytime naps.' },
          { en: '**Autumn:** sweet, bitter, astringent food; [[hamsodaka|moonlit water]]; little midday sun.' },
        ],
      },
      {
        heading: { en: 'The junctions' },
        items: [
          { en: '[[ritu-sandhi|The junction]]: the last week of one season and the first of the next (traditional teaching).' },
          { en: '[[padamshika-krama|A quarter at a time]]: give up a quarter of the old habit and take up a quarter of the new, a day or more apart (Charaka Samhita, Sutrasthana ch. 7).' },
        ],
      },
      {
        heading: { en: 'The seasons of a life' },
        items: [
          { en: 'Kapha in childhood, Pitta in the middle years, Vata in old age (Ashtanga Hridayam, Sutrasthana ch. 1).' },
          { en: 'Old age from 70 for Sushruta, from 60 for Charaka. Energy use for body size peaks in infancy and falls after 60.' },
        ],
      },
    ],
  },
};

export default m12;
