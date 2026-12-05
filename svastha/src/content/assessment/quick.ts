/**
 * The Quick Dosha Quiz: 10 questions, one per domain, about lifelong tendencies.
 * Scored without domain weights and always labelled provisional (docs/04-architecture.md § 7.4).
 * The traits follow the classical portraits of the three constitutions (Charaka Samhita, Vimana Sthana ch. 8),
 * put into everyday language.
 */
import type { AssessmentQuestion } from '../schema';

export const QUICK_QUIZ_VERSION = 1;

export const QUICK_QUIZ: AssessmentQuestion[] = [
  {
    id: 'qq-frame-01', set: 'quick', domain: 'frame',
    prompt: { en: 'For most of your life, your build has been…' },
    options: [
      { id: 'a', text: { en: 'Slim and light-boned. I find it hard to put on weight.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Medium and fairly muscular. I gain or lose weight without much trouble.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Broad and solid. I gain weight easily and lose it slowly.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-skin-hair-01', set: 'quick', domain: 'skin-hair',
    prompt: { en: 'Left to itself, your skin tends to be…' },
    options: [
      { id: 'a', text: { en: 'Dry, thin and cool; rough or flaky in cold weather.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Warm and sensitive; flushes easily, with freckles, moles or rashes.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Thick, smooth, cool and slightly oily.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-appetite-digestion-01', set: 'quick', domain: 'appetite-digestion',
    prompt: { en: 'Your appetite is usually…' },
    options: [
      { id: 'a', text: { en: 'Changeable: ravenous one day, forgetting to eat the next.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Strong and sharp. I get irritable if a meal is late.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Steady but modest. I can skip a meal without much trouble.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-elimination-01', set: 'quick', domain: 'elimination',
    prompt: { en: 'Your bowel movements are usually…' },
    options: [
      { id: 'a', text: { en: 'Irregular, often dry or hard. Constipation is familiar.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Regular and soft, sometimes loose, especially after spicy food.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Regular and well formed, if a little slow.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-sleep-01', set: 'quick', domain: 'sleep',
    prompt: { en: 'Your sleep is usually…' },
    options: [
      { id: 'a', text: { en: 'Light. I wake easily and often lie awake in the night.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sound but not long. I can manage on less when I need to.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Deep and long. I am slow to get going in the morning.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-temperature-01', set: 'quick', domain: 'temperature',
    prompt: { en: 'Which weather do you find hardest?' },
    options: [
      { id: 'a', text: { en: 'Cold, dry and windy.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Hot, with strong sun.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Cold, damp and grey.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-energy-activity-01', set: 'quick', domain: 'energy-activity',
    prompt: { en: 'Your energy and pace are usually…' },
    options: [
      { id: 'a', text: { en: 'Quick bursts, then I tire. I walk and talk fast.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Purposeful and intense. I push hard towards a goal.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Steady. I am slow to start but have plenty of stamina.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-mind-01', set: 'quick', domain: 'mind',
    prompt: { en: 'Your mind is usually…' },
    options: [
      { id: 'a', text: { en: 'Lively and restless, full of ideas, easily distracted.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Focused, sharp and analytical.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Calm, steady and hard to rush.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-emotions-01', set: 'quick', domain: 'emotions',
    prompt: { en: 'Under stress, you tend to become…' },
    options: [
      { id: 'a', text: { en: 'Anxious, worried or scattered.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Irritable, impatient or critical.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Withdrawn and stubborn; I dig in and wait it out.' }, score: { kapha: 1 } },
    ],
  },
  {
    id: 'qq-speech-memory-01', set: 'quick', domain: 'speech-memory',
    prompt: { en: 'When you learn something new…' },
    options: [
      { id: 'a', text: { en: 'I pick it up quickly and forget it quickly.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'I understand it sharply and remember it clearly.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'I learn slowly, but once I know it, I rarely forget.' }, score: { kapha: 1 } },
    ],
  },
];
