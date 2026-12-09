import type { ModuleContent } from '../../schema';
import { lesson as l141 } from './l14-1';
import { lesson as l142 } from './l14-2';
import { lesson as l143 } from './l14-3';
import { lesson as l144 } from './l14-4';

const m14: ModuleContent = {
  id: 'm14',
  lessons: [l141, l142, l143, l144],
  cheatSheet: {
    title: { en: 'Prana, nadis and marma' },
    intro: { en: 'Module 14 on one page: the five vayus with their seats and directions, the three main nadis and the nasal cycle, Sushruta’s 107 marma points counted three ways, and a gentle self-care routine.' },
    sections: [
      {
        heading: { en: 'The five vayus' },
        items: [
          { en: '**Prana:** seat the head; inward. Breathing in and swallowing; sustains the mind and the senses.' },
          { en: '**Udana:** seat the chest; upward. Speech, effort, enthusiasm and memory.' },
          { en: '**Vyana:** seat the heart; outward, to the limbs. Almost every movement.' },
          { en: '**Samana:** beside the digestive fire; towards the centre. Digestion, sorting nourishment from waste.' },
          { en: '**Apana:** seat the large intestine; downward. Stool, urine, menstruation and birth.' },
          { en: 'Seats and work: Ashtanga Hridayam, Sutrasthana ch. 12. Directions: modern yoga teaching.' },
        ],
      },
      {
        heading: { en: 'The three main nadis' },
        items: [
          { en: '[[ida|Ida]]: left, ending at the left nostril; cooling, lunar, rest.' },
          { en: '[[pingala|Pingala]]: right, ending at the right nostril; heating, solar, activity.' },
          { en: '[[sushumna|Sushumna]]: the central channel along the spine; balance and meditation.' },
          { en: 'The nasal cycle: the more open nostril switches about every two hours while you are awake.' },
          { en: 'Nadis are a subtle-body map from yoga and tantra, not anatomy.' },
        ],
      },
      {
        heading: { en: 'Marma: 107 points' },
        items: [
          { en: 'By region: arms and legs 44, eleven in each; chest and belly 12; back 14; neck and head 37.' },
          { en: 'By structure: muscle 11, vessel 41, ligament 27, bone 8, joint 20.' },
          { en: 'By injury: fatal soon 19, fatal in time 33, fatal when a weapon is pulled out 3, disabling 44, painful 8.' },
          { en: 'Sizes in the person’s own finger-widths ([[angula|aṅgula]]): most half a finger; knees and elbows three; heart, navel and neck vessels a palm.' },
          { en: 'Sushruta Samhita, Sharirasthana ch. 6: a map for protection in surgery, not for pressing.' },
        ],
      },
      {
        heading: { en: 'Gentle self-care' },
        items: [
          { en: '[[sthapani|Sthapani]] between the eyebrows; [[talahridaya|talahridaya]] in the centre of the palms and soles; [[kshipra|kshipra]] in the webs of the thumb and big toe.' },
          { en: 'Light, slow circles with a little warm oil, about a minute on each point: the pressure you would use on a closed eyelid.' },
          { en: 'Skip it in pregnancy unless a qualified practitioner guides you; leave out injured, swollen or inflamed areas; ask a doctor first if you bleed easily or have numb hands or feet; never press hard.' },
        ],
      },
    ],
  },
};

export default m14;
