import type { ModuleContent } from '../../schema';
import { lesson as l71 } from './l7-1';
import { lesson as l72 } from './l7-2';
import { lesson as l73 } from './l7-3';
import { lesson as l74 } from './l7-4';

const m7: ModuleContent = {
  id: 'm7',
  lessons: [l71, l72, l73, l74],
  cheatSheet: {
    title: { en: 'From imbalance to illness at a glance' },
    intro: { en: 'Module 7 on one page: Sushruta’s six stages and what helps at each, the early signals of each dosha, the red flags that need a doctor, and what happens at a consultation.' },
    sections: [
      {
        heading: { en: 'The six stages (Sushruta Samhita, Sutrasthana ch. 21)' },
        items: [
          { en: '**1. [[sanchaya|Accumulation]]:** the dosha builds up in its seat. Remove the cause; it goes no further.' },
          { en: '**2. [[prakopa|Aggravation]]:** it is stirred up. Simplify meals, rest, keep away from the trigger.' },
          { en: '**3. [[prasara|Spread]]:** it overflows and travels. Act now; see a practitioner if signs last two or three weeks.' },
          { en: '**4. [[sthana-samshraya|Localisation]]:** it settles in a weak spot; early warning signs appear. Professional care.' },
          { en: '**5. [[vyakti|Manifestation]]** and **6. [[bheda|differentiation]]:** the illness shows itself, then takes its own form. Treatment by a practitioner and your doctor.' },
        ],
      },
      {
        heading: { en: 'Sushruta’s signs of the first stages' },
        items: [
          { en: '**Vata:** a stiff, full belly; pricking pain and moving wind; then wind moving the wrong way, bloating and gurgling.' },
          { en: '**Pitta:** a yellowish tinge; sour belching, thirst and burning; then spreading heat.' },
          { en: '**Kapha:** heaviness and lethargy; no appetite and a queasy chest; then loss of taste, poor digestion and tired limbs.' },
        ],
      },
      {
        heading: { en: 'Early signals and one correction (modern teaching)' },
        items: [
          { en: '**Vata, a dry, gusty wind:** dry skin, wind, light sleep, worry. Warm, regular meals with a little oil; the same bedtime.' },
          { en: '**Pitta, a heatwave:** feeling hot, acid, loose stools, irritable when hungry. Never skip meals; less chilli, sour and fried food.' },
          { en: '**Kapha, fog and drizzle:** heavy after meals, mucus, oversleeping. A brisk morning walk; a light, early dinner; no day naps.' },
          { en: 'A [[khavaigunya|weak spot]] explains why the same imbalance shows up in different places in different people.' },
        ],
      },
      {
        heading: { en: 'Red flags: see a doctor, not a diet' },
        items: [
          { en: 'A symptom that lasts more than two or three weeks, keeps coming back or gets steadily worse.' },
          { en: 'Weight loss you cannot explain, a new lump, unusual bleeding, a fever that will not settle, pain that wakes you at night.' },
          { en: '**Emergency:** chest pain, difficulty breathing, sudden weakness or numbness, confusion, a sudden severe headache, vomiting or passing blood, fainting.' },
        ],
      },
      {
        heading: { en: 'How practitioners assess' },
        items: [
          { en: '**Three ways (Vagbhata):** looking, touching, asking.' },
          { en: '**[[dashavidha-pariksha|Tenfold examination]] (Charaka):** constitution, disorder, tissue quality, build, proportions, what suits you, strength of mind, capacity for food and exercise, age.' },
          { en: '**[[ashtavidha-pariksha|Eightfold examination]] (Yogaratnakara, seventeenth century):** pulse, urine, stool, tongue, voice, touch, eyes, overall appearance.' },
        ],
      },
      {
        heading: { en: 'At a consultation' },
        items: [
          { en: 'Expect a long conversation, an examination, an assessment, advice on food and routine first, and follow-up visits.' },
          { en: 'Ask: where did you train, are you registered, are your products tested for heavy metals, how does this fit with my medicines?' },
          { en: 'In India, look for a BAMS degree and registration. Tell your own doctor what is suggested.' },
        ],
      },
      {
        heading: { en: 'Pulse and tongue: illustrations only' },
        items: [
          { en: '**[[nadi-pariksha|Pulse]]:** index finger Vata (snake), middle Pitta (frog), ring Kapha (swan); from the Sharngadhara Samhita onward.' },
          { en: '**Tongue:** dry and cracked for Vata, reddish for Pitta, pale and coated for Kapha. Zone maps are modern and untested.' },
          { en: 'In small studies, practitioners often disagreed about the same pulse or tongue. Not for diagnosing yourself.' },
        ],
      },
    ],
  },
};

export default m7;
