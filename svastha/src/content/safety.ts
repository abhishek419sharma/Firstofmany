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
];

export const SAFETY_BY_ID: Record<string, SafetyNote> = Object.fromEntries(SAFETY_NOTES.map((s) => [s.id, s]));
