import type { ModuleContent } from '../../schema';
import { lesson as l21 } from './l2-1';
import { lesson as l22 } from './l2-2';
import { lesson as l23 } from './l2-3';
import { lesson as l24 } from './l2-4';

const m2: ModuleContent = {
  id: 'm2',
  lessons: [l21, l22, l23, l24],
  cheatSheet: {
    title: { en: 'Elements and qualities at a glance' },
    intro: { en: 'Module 2 on one page: the five elements, the twenty qualities, the master rule and how the elements make the doshas.' },
    sections: [
      {
        heading: { en: 'The five elements ({sa|pañcamahābhūta})' },
        items: [
          { en: '**Space** ({sa|ākāśa}): makes room · sound · ears · the body’s hollows' },
          { en: '**Air** ({sa|vāyu}): moves · touch · skin · breath and movement' },
          { en: '**Fire** ({sa|tejas}): heats and transforms · sight · eyes · digestion' },
          { en: '**Water** ({sa|jala}): flows and binds · taste · tongue · blood and plasma' },
          { en: '**Earth** ({sa|pṛthvī}): gives solidity · smell · nose · bone and muscle' },
        ],
      },
      {
        heading: { en: 'The twenty qualities ({sa|guṇa})' },
        items: [
          { en: 'Heavy / light · slow / sharp · cold / hot · oily / dry · smooth / rough' },
          { en: 'Dense / liquid · soft / hard · stable / mobile · subtle / gross · clear / sticky' },
          { en: 'As listed in Ashtanga Hridayam, Sutrasthana ch. 1' },
        ],
      },
      {
        heading: { en: 'Feel them' },
        items: [
          { en: 'Heavy: cheese · light: puffed rice · oily: ghee · dry: crackers' },
          { en: 'Stable: a mountain · mobile: the wind · sticky: okra · clear: clean water' },
        ],
      },
      {
        heading: { en: 'The master rule' },
        items: [
          { en: 'Like increases like ({sa|sāmānya}); opposites balance ({sa|viśeṣa}) (Charaka Samhita, Sutrasthana ch. 1)' },
          { en: 'Name the excess → choose the opposite → use it in proportion' },
          { en: 'Like is also a remedy: what is depleted is rebuilt with its like' },
        ],
      },
      {
        heading: { en: 'Elements make the doshas' },
        items: [
          { en: 'Space + air = **Vata**, the force of movement' },
          { en: 'Fire + water = **Pitta**, the force of transformation (fire leads)' },
          { en: 'Water + earth = **Kapha**, the force of structure' },
        ],
      },
      {
        heading: { en: 'Remember' },
        items: [
          { en: 'Elements are states and qualities of matter, not chemical elements' },
          { en: 'Everything contains all five elements; one or two lead' },
        ],
      },
    ],
  },
};

export default m2;
