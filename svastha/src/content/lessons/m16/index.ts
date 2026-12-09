import type { ModuleContent } from '../../schema';
import { lesson as l161 } from './l16-1';
import { lesson as l162 } from './l16-2';
import { lesson as l163 } from './l16-3';
import { lesson as l164 } from './l16-4';
import { lesson as l165 } from './l16-5';

const m16: ModuleContent = {
  id: 'm16',
  lessons: [l161, l162, l163, l164, l165],
  cheatSheet: {
    title: { en: 'Yoga, breath and meditation by dosha' },
    intro: { en: 'Module 16 on one page: practising by dosha, the twelve positions of the Sun Salutation, three fifteen-minute sequences, five breathing practices and five meditation styles, with the cautions for each.' },
    sections: [
      {
        heading: { en: 'Principles' },
        items: [
          { en: 'The Yoga Sutra asks only that a posture be steady and comfortable. Practising by dosha is modern teaching, built on the rule that opposites balance.' },
          { en: 'Vata: slow and grounding, warm, a long breath out and a long rest. Pitta: cool and easy, three quarters of full effort, no competing. Kapha: brisk and warming, longer holds, a short rest.' },
        ],
      },
      {
        heading: { en: 'Sun Salutation' },
        items: [
          { en: '1 Prayer, out · 2 Raised Arms, in · 3 Hand to Foot, out · 4 Equestrian, one leg back, in · 5 Inverted V, out · 6 Eight-Point Salute, pause · 7 Cobra, in · 8 Inverted V, out · 9 Equestrian, same leg forward, in · 10 Hand to Foot, out · 11 Raised Arms, in · 12 Prayer, out.' },
          { en: 'About 6 seconds a position for Vata, 4 for Pitta, 2.5 for Kapha. Each leg leads one half-round.' },
          { en: 'Spread in the 1920s and 1930s by the Raja of Aundh as exercise; honouring the sun is far older.' },
        ],
      },
      {
        heading: { en: 'Three sequences of about 15 minutes' },
        items: [
          { en: 'Grounding, for Vata: Easy Pose, Cat and Cow, Child’s Pose, Mountain, Tree, Warrior II, Seated Forward Bend, Bound Angle, Bridge, Knees to Chest, 3 minutes’ rest.' },
          { en: 'Cooling, for Pitta: Easy Pose with the cooling breath, Cat and Cow, Child’s Pose, 2 half-rounds of the Sun Salutation, Triangle, Tree, a long Seated Forward Bend, Cobra, Bound Angle, 3 minutes’ rest.' },
          { en: 'Energising, for Kapha: arm raises, 6 brisk half-rounds of the Sun Salutation, Chair, Warrior II, Triangle, Locust, Cobra, Boat, Bridge, a short rest.' },
        ],
      },
      {
        heading: { en: 'Breathwork' },
        items: [
          { en: '[[nadi-shodhana|Alternate-nostril breathing]], for everyone · [[bhramari|humming bee]], Vata and Pitta · [[sheetali|cooling breath]], Pitta · [[ujjayi|ocean breath]], Vata and Kapha · [[kapalabhati|skull-shining breath]], Kapha, with care.' },
          { en: 'Breathe through the nose, never strain, and leave out breath holds. Stop if you feel dizzy or light-headed.' },
        ],
      },
      {
        heading: { en: 'Meditation' },
        items: [
          { en: '[[so-ham|So’ham]], [[mantra|mantra]], [[trataka|candle gazing]], body scan, walking. Vata: an anchor or walking. Pitta: nothing to achieve. Kapha: upright and alert, a mantra aloud.' },
          { en: 'Small to moderate benefits for anxiety, depression and pain. Start with 5 to 10 minutes; stop if you feel distressed.' },
        ],
      },
      {
        heading: { en: 'Contraindications' },
        items: [
          { en: 'Ask a doctor first if you are pregnant, or have high blood pressure, glaucoma, osteoporosis, heart disease, or a recent injury or operation. No upside-down poses without a teacher.' },
          { en: 'Skull-shining breath: not in pregnancy or soon after giving birth, nor with high blood pressure, heart disease, epilepsy, vertigo, a hernia, a stomach ulcer or recent surgery on the belly or chest.' },
          { en: 'Sun Salutation: with a back injury, leave out the folds and the Cobra; with high blood pressure, keep the head above the heart; in pregnancy, only with a prenatal teacher.' },
          { en: 'Candle gazing: ask a doctor first with epilepsy or an eye condition, and never leave a candle alone.' },
        ],
      },
    ],
  },
};

export default m16;
