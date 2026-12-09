import type { ModuleContent } from '../../schema';
import { lesson as l171 } from './l17-1';
import { lesson as l172 } from './l17-2';
import { lesson as l173 } from './l17-3';
import { lesson as l174 } from './l17-4';
import { lesson as l175 } from './l17-5';

const m17: ModuleContent = {
  id: 'm17',
  lessons: [l171, l172, l173, l174, l175],
  cheatSheet: {
    title: { en: 'Herbs, spices and the kitchen pharmacy' },
    intro: { en: 'Module 17 on one page: how to read a herb, a checklist for buying and using products, the thirteen kitchen spices and twelve herbs with their effect on each dosha and their main caution, and the five formulas. Numbers give the effect on Vata, Pitta and Kapha at ordinary amounts, from −2 (calms strongly) to +2 (raises strongly).' },
    sections: [
      {
        heading: { en: 'Principles' },
        items: [
          { en: '[[dravyaguna|Dravyaguna]] reads a herb in five steps: taste, qualities, potency (heating or cooling), post-digestive effect and special action. Taste is the first clue, not the last word: amla is sour, yet cooling.' },
          { en: 'Natural does not mean safe. Charaka: a medicine used wrongly acts as a poison. Herbs have side effects and can interact with medicines.' },
          { en: 'The vehicle, [[anupana|anupana]], matters: warm water, milk, ghee or honey. Never heat honey, and never mix honey and ghee in equal amounts.' },
        ],
      },
      {
        heading: { en: 'Choosing and using products' },
        items: [
          { en: 'A trustworthy label shows the maker’s name and address, a batch number and an expiry date; every ingredient by Latin name, with the part and the amount; a clear dose; proof of independent testing that covers heavy metals; who should not take it; and no promise to treat, reverse or prevent a disease.' },
          { en: 'In two US studies, about one in five Ayurvedic products held lead, mercury or arsenic. Avoid [[bhasma|bhasmas]] and other metal or mineral preparations unless a qualified doctor prescribes them and checks your blood.' },
          { en: 'Tell your doctor and pharmacist everything you take, and ask before an operation. In pregnancy and while breastfeeding, keep to kitchen amounts. Stop and see a doctor if your eyes or skin turn yellow or your urine darkens.' },
        ],
      },
      {
        heading: { en: 'Thirteen kitchen spices' },
        items: [
          { en: '**Strongly heating:** black pepper (V 0, P +2, K −2), ajwain (−1, +2, −2), hing (−2, +2, −1).' },
          { en: '**Heating:** turmeric (−1, 0, −1), dry ginger (−1, +1, −2), long pepper (−1, +1, −2), cinnamon, clove and fenugreek (each −1, +1, −1).' },
          { en: '**Cooling:** cumin (−1, −1, −1), coriander (0, −2, −1), fennel (−1, −2, 0), cardamom (−1, 0, −1).' },
          { en: '**Cautions:** cassia cinnamon, keep under about 2 g a day for an adult; hing, never for babies, and often mixed with wheat; clove oil, keep from small children; fenugreek, only cooking amounts in pregnancy; fennel, not as a medicine under four or in pregnancy; black and long pepper, piperine can raise some medicines.' },
          { en: 'A {hi-Latn|tadka}: whole seeds sizzled in hot ghee or oil, then a pinch of hing, poured over the dish at once.' },
        ],
      },
      {
        heading: { en: 'Twelve herbs and their main cautions' },
        items: [
          { en: '[[ashwagandha|Ashwagandha]] (−2, +1, −1): rare liver injury; may change thyroid hormones; avoid in pregnancy. [[shatavari|Shatavari]] (−1, −2, +1): heavy for Kapha; ask first in pregnancy.' },
          { en: '[[brahmi|Brahmi]] (−1, −1, −1): check the Latin name, Bacopa or gotu kola; stomach upsets; thyroid. [[tulsi|Tulsi]] (−1, +1, −1): no supplements in pregnancy or when trying to conceive; blood sugar.' },
          { en: '[[guduchi|Guduchi]] (−1, −1, −1): liver injury after heavy use; ask first with an autoimmune disease; avoid in pregnancy. [[amalaki|Amalaki]] (−1, −1, −1): safe as food; extracts with blood thinners.' },
          { en: '[[yashtimadhu|Licorice]] (−1, −2, +1): daily use raises blood pressure and lowers potassium; not with heart or kidney disease, or in pregnancy.' },
          { en: '[[haritaki|Haritaki]] (−2, −1, −1): not in pregnancy, with diarrhoea or when weak. [[bibhitaki|Bibhitaki]] (−1, −1, −2): drying; no medicinal amounts in pregnancy.' },
          { en: '[[nimba|Neem]] (+1, −2, −1): never swallow neem oil or give it to a child; avoid in pregnancy. [[manjishtha|Manjishtha]] (0, −1, −1): little known about its safety; avoid in pregnancy and while breastfeeding.' },
          { en: '[[arjuna|Arjuna]] (0, −1, −1): never instead of a prescribed heart medicine; may add to heart, blood pressure and blood-thinning medicines.' },
        ],
      },
      {
        heading: { en: 'Five formulas' },
        items: [
          { en: '[[triphala|Triphala]]: haritaki, bibhitaki and amalaki, 1 : 1 : 1. Half a teaspoon in warm water at bedtime. Not with diarrhoea; take other medicines two hours apart.' },
          { en: '[[trikatu|Trikatu]]: dry ginger, black pepper and long pepper, 1 : 1 : 1. A pinch with honey before a meal, for Kapha. Strongly heating; piperine can raise some medicines.' },
          { en: '[[chyawanprash|Chyawanprash]]: Charaka’s amla jam, with about 50 herbs and spices in many recipes. A teaspoon a day. High in sugar; buy from a maker who publishes test results.' },
          { en: 'Golden milk, {hi-Latn|haldi doodh}: turmeric, dry ginger and black pepper, 4 : 2 : 1, simmered in milk. Sweeten only once it has cooled.' },
          { en: 'CCF tea: cumin, coriander and fennel seeds, 1 : 1 : 1, simmered in water. Leave out the fennel for children under four and in pregnancy.' },
        ],
      },
    ],
  },
};

export default m17;
