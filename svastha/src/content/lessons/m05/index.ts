import type { ModuleContent } from '../../schema';
import { lesson as l51 } from './l5-1';
import { lesson as l52 } from './l5-2';
import { lesson as l53 } from './l5-3';
import { lesson as l54 } from './l5-4';

const m5: ModuleContent = {
  id: 'm5',
  lessons: [l51, l52, l53, l54],
  cheatSheet: {
    title: { en: 'Agni and ama at a glance' },
    intro: { en: 'Module 5 on one page: the four states of the digestive fire, the signs of ama, gentle ways to kindle the fire, seven habits for eating well, and the warning signs that need a doctor.' },
    sections: [
      {
        heading: { en: 'The four states of agni' },
        items: [
          { en: '**Balanced ([[samagni|samagni]]):** hungry at mealtimes, light afterwards.' },
          { en: '**Irregular ([[vishamagni|vishamagni]]), Vata:** appetite comes and goes; wind, bloating, constipation.' },
          { en: '**Sharp ([[tikshnagni|tikshnagni]]), Pitta:** fierce hunger; heartburn or irritability when a meal is late.' },
          { en: '**Slow ([[mandagni|mandagni]]), Kapha:** little appetite; heavy and sleepy after eating.' },
          { en: 'Thirteen fires in all, with the digestive fire as chief (Charaka Samhita, Chikitsa Sthana ch. 15).' },
        ],
      },
      {
        heading: { en: 'Signs of ama' },
        items: [
          { en: '**[[ama|Ama]]:** the heavy, sticky residue of incomplete digestion.' },
          { en: '**Signs teachers look for:** a coated tongue, heaviness and tiredness, a dull appetite, sluggish bowels.' },
          { en: '**Causes:** too much food; heavy, cold or stale food; eating at the wrong time; eating while anxious, afraid, grieving or angry (Charaka Samhita, Vimana Sthana ch. 2).' },
          { en: '**[[adhyashana|Adhyashana]]:** eating again before the last meal is digested.' },
        ],
      },
      {
        heading: { en: 'Gentle ways to kindle agni' },
        items: [
          { en: '**Wait for real hunger** before you eat.' },
          { en: '**A slice of fresh ginger** with a pinch of salt before lunch (modern teaching).' },
          { en: '**Sip warm water** with and between meals.' },
          { en: '**Cook with digestive spices:** cumin, ajwain and hing; coriander and fennel for a sharp fire.' },
          { en: '**Eat lighter** when your appetite is low: soup, khichdi, cooked vegetables.' },
        ],
      },
      {
        heading: { en: 'Eat for your fire: seven points' },
        items: [
          { en: '**1. Hunger first:** eat once the last meal is digested.' },
          { en: '**2. Warm and fresh:** freshly cooked food, eaten warm.' },
          { en: '**3. The right amount:** stop before you feel full.' },
          { en: '**4. Midday main meal:** lunch the largest, supper light and early.' },
          { en: '**5. Attention:** sit down, eat slowly, no screens.' },
          { en: '**6. Calm:** let worry and anger pass before you eat.' },
          { en: '**7. Easy on the cold:** few iced drinks, especially with meals.' },
        ],
      },
      {
        heading: { en: 'Digestive red flags' },
        items: [
          { en: '**See a doctor promptly for:** difficulty swallowing, weight loss you cannot explain, repeated vomiting, pain or heartburn that keeps coming back, a lasting change in your bowels.' },
          { en: '**Get help the same day for:** vomiting blood, or black, tarry or bloody stools.' },
          { en: 'Spices are for everyday niggles, not for these.' },
        ],
      },
    ],
  },
};

export default m5;
