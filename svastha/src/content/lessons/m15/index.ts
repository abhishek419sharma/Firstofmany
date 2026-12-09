import type { ModuleContent } from '../../schema';
import { lesson as l151 } from './l15-1';
import { lesson as l152 } from './l15-2';
import { lesson as l153 } from './l15-3';
import { lesson as l154 } from './l15-4';
import { lesson as l155 } from './l15-5';

const m15: ModuleContent = {
  id: 'm15',
  lessons: [l151, l152, l153, l154, l155],
  cheatSheet: {
    title: { en: 'The seven chakras' },
    intro: { en: 'Module 15 on one page: the seven chakras with their names, places, elements, petals, seed syllables and yantras; the traditional colours beside the modern rainbow; the modern maps to the doshas and vayus; and a gentle meditation.' },
    sections: [
      {
        heading: { en: 'Where they come from' },
        items: [
          { en: 'From the tantric traditions, not Ayurveda’s classical texts. Most influential text: the {sa|ṣaṭ-cakra-nirūpaṇa} of Purnananda (1577), translated by Arthur Avalon in The Serpent Power (1919).' },
          { en: 'Modern Western additions: several colours for each centre (Leadbeater, 1927), the rainbow (Hills, 1977), personality themes (Judith, 1987).' },
        ],
      },
      {
        heading: { en: 'The seven, from base to crown' },
        items: [
          { en: '1 [[muladhara|Muladhara]], root support: base of the spine · earth · 4 petals · LAM · yellow square.' },
          { en: '2 [[svadhishthana|Svadhishthana]], one’s own seat: root of the genitals · water · 6 petals · VAM · white crescent.' },
          { en: '3 [[manipura|Manipura]], city of jewels: navel · fire · 10 petals · RAM · red triangle.' },
          { en: '4 [[anahata|Anahata]], unstruck: heart · air · 12 petals · YAM · smoky six-pointed star.' },
          { en: '5 [[vishuddha|Vishuddha]], pure: throat · space · 16 petals · HAM · white circle.' },
          { en: '6 [[ajna|Ajna]], command: between the eyebrows · the mind · 2 white petals · OM.' },
          { en: '7 [[sahasrara|Sahasrara]], thousand-spoked: crown · beyond the elements · a thousand petals.' },
        ],
      },
      {
        heading: { en: 'Traditional colours beside the modern rainbow' },
        items: [
          { en: 'Text (Avalon’s translation): crimson petals at the root, vermilion at the second, rain-cloud at the navel, deep red at the heart, smoky purple at the throat, white at the brow; no colour given here for the crown.' },
          { en: 'Modern rainbow (1977): red, orange, yellow, green, blue, indigo, violet, from base to crown.' },
        ],
      },
      {
        heading: { en: 'Modern maps (interpretation, not tradition)' },
        items: [
          { en: 'Senses by element (Lesson 2.1): earth smell, water taste, fire sight, air touch, space hearing.' },
          { en: 'Doshas by element: first two centres kapha, navel pitta, heart and throat vata. By body zone (Ashtanga Hridayam): vata below the navel, pitta from navel to heart, kapha above. They agree only at the navel.' },
          { en: 'Vayus by seat: apana at the first two centres, samana at the navel, vyana and udana at the heart, udana at the throat, prana at the brow.' },
        ],
      },
      {
        heading: { en: 'A gentle meditation' },
        items: [
          { en: 'Settle; rest a few breaths at each centre, base to crown, with its sound; rest in silence at the crown; feel the whole body; return. Seven to ten minutes.' },
          { en: 'Easy breathing, no breath holds; stop if you feel anxious or unwell. Forceful kundalini practices need a qualified teacher.' },
        ],
      },
    ],
  },
};

export default m15;
