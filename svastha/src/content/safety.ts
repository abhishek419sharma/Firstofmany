/** Safety notes. They are shown in full wherever they apply, never hidden behind a click. */
import type { SafetyNote } from './schema';

export const SAFETY_NOTES: SafetyNote[] = [
  {
    id: 'educational',
    title: { en: 'Svastha is for learning, not medical advice' },
    text: { en: 'This course explains Ayurveda as a tradition and shows what research says. It cannot diagnose or treat you. For any health problem, see a qualified Ayurvedic doctor (BAMS) and your own doctor.' },
    placement: 'banner',
  },
  {
    id: 'see-a-doctor',
    title: { en: 'When to see a doctor first' },
    text: { en: 'Talk to your doctor and a qualified Ayurvedic doctor (BAMS) before changing your diet, routine or remedies if you are **pregnant or breastfeeding**, if the advice is for a **child**, if you have a **long-term illness**, or if you **take any medicines**. Never stop a prescribed medicine without your doctor’s advice.' },
    placement: 'inline',
  },
  {
    id: 'urgent-signs',
    title: { en: 'Get medical help straight away for' },
    text: { en: 'Chest pain, difficulty breathing, sudden weakness or numbness, confusion, a severe headache unlike any before, high fever, vomiting or passing blood, fainting, or thoughts of harming yourself. Call your local emergency number. These are not for home care, Ayurvedic or otherwise.' },
    placement: 'inline',
  },
  {
    id: 'herbal-products',
    title: { en: 'Herbal products need care too' },
    text: { en: '“Natural” does not mean safe for everyone. Some Ayurvedic products sold online have been found to contain lead, mercury or arsenic[^saper-2008], and herbs can interact with medicines. Buy from makers who publish independent test results, and tell your doctor what you take.' },
    placement: 'inline',
  },
  {
    id: 'digestive-red-flags',
    title: { en: 'Digestive warning signs' },
    text: { en: 'See a doctor promptly for **difficulty swallowing**, **weight loss you cannot explain**, **repeated vomiting**, **pain or heartburn that keeps coming back**, or **a lasting change in your bowel habit**. Get help the same day for **vomiting blood** or for **black, tarry or bloody stools**. Kitchen spices and habits are for everyday niggles, not for these.' },
    placement: 'inline',
  },
  {
    id: 'waste-changes',
    title: { en: 'When a change in stool, urine or sweat needs a doctor' },
    text: { en: 'See a doctor for **blood in your stool or urine**, even once[^nhs-blood-in-urine], for **a change in your bowel habit that lasts three weeks or more**[^nhs-bowel-symptoms], for **pale stools with dark urine or yellowing of the skin or eyes**, for **great thirst with much more urine than usual**, for **pain or burning when passing urine, with fever**, or for **night sweats that soak your bedding**. Get emergency help for **heavy bleeding from the bottom** or **black, tarry stools with dizziness**. Reading your wastes the Ayurvedic way is for everyday balance, not for these.' },
    placement: 'inline',
  },
  {
    id: 'persistent-signs',
    title: { en: 'Signs that need a doctor, not a diet change' },
    text: { en: 'Early signals are for gentle self-care. See a doctor instead when a symptom **lasts more than two or three weeks or keeps coming back**, gets **steadily worse**, or comes with **weight loss you cannot explain**, **a new lump**, **unusual bleeding**, **a fever that will not settle**, or **pain that wakes you at night**. Reading the doshas cannot rule out an illness that needs treatment.' },
    placement: 'inline',
  },
  {
    id: 'illustration-only',
    title: { en: 'Illustration only' },
    text: { en: 'Pulse and tongue reading take years of supervised training, and even trained practitioners often disagree. Nothing in this lesson can tell you what is wrong with you. For any symptom, see a qualified practitioner and your own doctor.' },
    placement: 'banner',
  },
];

export const SAFETY_BY_ID: Record<string, SafetyNote> = Object.fromEntries(SAFETY_NOTES.map((s) => [s.id, s]));
