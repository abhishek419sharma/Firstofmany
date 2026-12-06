/**
 * The Vikriti check (lesson 4.3): 24 questions about the last 30 days. Each question offers a sign of each dosha
 * running high, after the classical signs of increase (Ashtanga Hridayam, Sutrasthana ch. 11), in everyday
 * language, plus a "none of these" option that scores nothing. With fewer than six dosha-scoring answers the
 * result reads "no clear imbalance right now" (engine/scoring.ts, STEADY_MIN_SIGNS). Signs that point to an
 * illness rather than an imbalance, such as yellow eyes or blood anywhere, are left out: they need a doctor.
 */
import type { AssessmentQuestion } from '../schema';

export const VIKRITI_VERSION = 1;

/** The option that scores nothing. The assessment keeps it last when it shuffles the others. */
export const STEADY_OPTION = 'n';

export const VIKRITI_QUESTIONS: AssessmentQuestion[] = [
  // ── Frame (2) ──────────────────────────────────────────────────────
  {
    id: 'vk-frame-01', set: 'vikriti', domain: 'frame',
    prompt: { en: 'In the last 30 days, your body has felt…' },
    options: [
      { id: 'a', text: { en: 'Light, restless and achy, with stiff or cracking joints.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Warm and inflamed, with sore or tender spots.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Heavy and puffy, especially in the morning.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Much as usual.' }, score: {} },
    ],
  },
  {
    id: 'vk-frame-02', set: 'vikriti', domain: 'frame',
    prompt: { en: 'Lately, your face and eyes have been…' },
    options: [
      { id: 'a', text: { en: 'Dry and tired-looking, with dry, gritty eyes.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Flushed, with red or burning eyes.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Puffy, with swollen eyelids in the morning.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'The same as ever.' }, score: {} },
    ],
  },
  // ── Skin and hair (3) ──────────────────────────────────────────────
  {
    id: 'vk-skin-hair-01', set: 'vikriti', domain: 'skin-hair',
    prompt: { en: 'Over the last month, your skin has been…' },
    options: [
      { id: 'a', text: { en: 'Drier and rougher than usual, with cracked lips or heels.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Red, hot or itchy, with rashes, spots or sunburn.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Oilier and more congested than usual, or cool and clammy.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Its usual self.' }, score: {} },
    ],
  },
  {
    id: 'vk-skin-hair-02', set: 'vikriti', domain: 'skin-hair',
    prompt: { en: 'Lately, you have been sweating…' },
    options: [
      { id: 'a', text: { en: 'Less than usual. My skin stays dry.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'More than usual, with a stronger smell.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Little, but my skin feels damp and cool.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'About as usual.' }, score: {} },
    ],
  },
  {
    id: 'vk-skin-hair-03', set: 'vikriti', domain: 'skin-hair',
    prompt: { en: 'In the last 30 days, your hair and scalp have been…' },
    options: [
      { id: 'a', text: { en: 'Dry and frizzy, with a flaky scalp.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Hot or itchy, with more hair falling than usual.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Greasy, with a heavy, oily scalp.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'No different from usual.' }, score: {} },
    ],
  },
  // ── Appetite and digestion (3) ─────────────────────────────────────
  {
    id: 'vk-appetite-digestion-01', set: 'vikriti', domain: 'appetite-digestion',
    prompt: { en: 'Over the last month, your appetite has been…' },
    options: [
      { id: 'a', text: { en: 'Erratic: ravenous one day, gone the next.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sharper than usual. I get irritable if a meal is late.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Low. I am rarely truly hungry, but I eat anyway.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Steady, and normal for me.' }, score: {} },
    ],
  },
  {
    id: 'vk-appetite-digestion-02', set: 'vikriti', domain: 'appetite-digestion',
    prompt: { en: 'After meals lately, you have often had…' },
    options: [
      { id: 'a', text: { en: 'Wind, bloating or a rumbling stomach.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Heartburn, acidity or a sour taste.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Heaviness, sleepiness or slight nausea.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'None of these. Meals sit well.' }, score: {} },
    ],
  },
  {
    id: 'vk-appetite-digestion-03', set: 'vikriti', domain: 'appetite-digestion',
    prompt: { en: 'In the mornings lately, your mouth has…' },
    options: [
      { id: 'a', text: { en: 'Felt dry, with a dry, rough tongue.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Tasted sour or bitter.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Felt sticky or sweet, with a thick white coating on the tongue.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Felt clean and fresh.' }, score: {} },
    ],
  },
  // ── Elimination (3) ────────────────────────────────────────────────
  {
    id: 'vk-elimination-01', set: 'vikriti', domain: 'elimination',
    prompt: { en: 'Over the last 30 days, your bowel movements have been…' },
    options: [
      { id: 'a', text: { en: 'Dry, hard or difficult to pass.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Loose or urgent, sometimes with a burning feeling.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slow and heavy, sometimes with mucus.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Comfortable and well formed.' }, score: {} },
    ],
  },
  {
    id: 'vk-elimination-02', set: 'vikriti', domain: 'elimination',
    prompt: { en: 'Lately, the timing of your bowel movements has been…' },
    options: [
      { id: 'a', text: { en: 'Unpredictable. A day or more can pass without one.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'More frequent than usual, two or three times a day.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Later and slower than usual, with sluggish mornings.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'The same as usual.' }, score: {} },
    ],
  },
  {
    id: 'vk-elimination-03', set: 'vikriti', domain: 'elimination',
    prompt: { en: 'In the last month, your nose and throat have been…' },
    options: [
      { id: 'a', text: { en: 'Dry, with a dry, tickly cough.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Hot, sore or inflamed.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Blocked, with thick mucus or a wet cough.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Clear, with nothing unusual.' }, score: {} },
    ],
  },
  // ── Sleep (2) ──────────────────────────────────────────────────────
  {
    id: 'vk-sleep-01', set: 'vikriti', domain: 'sleep',
    prompt: { en: 'Over the last month, your sleep has been…' },
    options: [
      { id: 'a', text: { en: 'Light and broken. I wake in the night, often in the small hours.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Short. I am too hot, or my mind will not stop working.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Long and heavy, and I still wake groggy.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Restful, as usual.' }, score: {} },
    ],
  },
  {
    id: 'vk-sleep-02', set: 'vikriti', domain: 'sleep',
    prompt: { en: 'Lately, your mornings have started…' },
    options: [
      { id: 'a', text: { en: 'Too early. I wake before I mean to and feel unrefreshed.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'In a rush. I wake already thinking about the day’s problems.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slowly. I want to stay in bed and feel dull until mid-morning.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Easily, as usual.' }, score: {} },
    ],
  },
  // ── Temperature (2) ────────────────────────────────────────────────
  {
    id: 'vk-temperature-01', set: 'vikriti', domain: 'temperature',
    prompt: { en: 'In the last 30 days, you have felt…' },
    options: [
      { id: 'a', text: { en: 'Colder than usual. I cannot get warm.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Hotter than usual, with burning in the stomach, eyes or skin.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Chilly and heavy, especially in damp weather.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Comfortable, as usual.' }, score: {} },
    ],
  },
  {
    id: 'vk-temperature-02', set: 'vikriti', domain: 'temperature',
    prompt: { en: 'Over the last month, your thirst has been…' },
    options: [
      { id: 'a', text: { en: 'Odd: my mouth is dry, but I forget to drink.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Strong. I keep wanting cold drinks.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Very low. I hardly drink at all.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Normal for me.' }, score: {} },
    ],
  },
  // ── Energy and activity (3) ────────────────────────────────────────
  {
    id: 'vk-energy-activity-01', set: 'vikriti', domain: 'energy-activity',
    prompt: { en: 'Your energy this past month has been…' },
    options: [
      { id: 'a', text: { en: 'Scattered: bursts of activity, then exhaustion.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Driven. I have pushed too hard and cannot switch off.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Low and heavy. I feel sluggish and unmotivated.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Steady, as usual.' }, score: {} },
    ],
  },
  {
    id: 'vk-energy-activity-02', set: 'vikriti', domain: 'energy-activity',
    prompt: { en: 'Lately, moving and exercising has been…' },
    options: [
      { id: 'a', text: { en: 'On and off. I cannot settle into a routine.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Overdone. I have been competitive, tense or sore.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Rare. It is hard to get going.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'About as usual.' }, score: {} },
    ],
  },
  {
    id: 'vk-energy-activity-03', set: 'vikriti', domain: 'energy-activity',
    prompt: { en: 'In the last month, your stamina has been…' },
    options: [
      { id: 'a', text: { en: 'Poor. I tire quickly and feel drained.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Fine by day, but I burn out by evening.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'There, but with no get-up-and-go.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Normal for me.' }, score: {} },
    ],
  },
  // ── Mind (2) ───────────────────────────────────────────────────────
  {
    id: 'vk-mind-01', set: 'vikriti', domain: 'mind',
    prompt: { en: 'This past month, your mind has been…' },
    options: [
      { id: 'a', text: { en: 'Racing and scattered. It is hard to focus.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Intense and critical. I cannot stop working on problems.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Foggy and slow. It is hard to get started.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Clear, as usual.' }, score: {} },
    ],
  },
  {
    id: 'vk-mind-02', set: 'vikriti', domain: 'mind',
    prompt: { en: 'Lately, when you have decisions to make, you…' },
    options: [
      { id: 'a', text: { en: 'Keep changing my mind.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Decide too fast, and judge others for being slow.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Put them off.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'Find them as easy as usual.' }, score: {} },
    ],
  },
  // ── Emotions (2) ───────────────────────────────────────────────────
  {
    id: 'vk-emotions-01', set: 'vikriti', domain: 'emotions',
    prompt: { en: 'The feeling that has come up most this month is…' },
    options: [
      { id: 'a', text: { en: 'Worry, fear or feeling overwhelmed.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Frustration, irritation or anger.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Sadness, apathy or wanting to withdraw.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'None stands out. I have felt fairly even.' }, score: {} },
    ],
  },
  {
    id: 'vk-emotions-02', set: 'vikriti', domain: 'emotions',
    prompt: { en: 'With other people lately, you have been…' },
    options: [
      { id: 'a', text: { en: 'Easily rattled, and quick to feel insecure.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Short-tempered or critical.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Withdrawn, or clinging to comfort.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'My usual self.' }, score: {} },
    ],
  },
  // ── Speech and memory (2) ──────────────────────────────────────────
  {
    id: 'vk-speech-memory-01', set: 'vikriti', domain: 'speech-memory',
    prompt: { en: 'Lately, when you talk, you have been…' },
    options: [
      { id: 'a', text: { en: 'Fast and scattered, losing my thread.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sharp, cutting or argumentative.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slow and quiet. I do not feel like talking.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'As I usually am.' }, score: {} },
    ],
  },
  {
    id: 'vk-speech-memory-02', set: 'vikriti', domain: 'speech-memory',
    prompt: { en: 'This past month, your memory has been…' },
    options: [
      { id: 'a', text: { en: 'Forgetful: names, keys and appointments slip away.' }, score: { vata: 1 } },
      { id: 'b', text: { en: 'Sharp, but stuck on mistakes and slights.' }, score: { pitta: 1 } },
      { id: 'c', text: { en: 'Slow, like wading through fog.' }, score: { kapha: 1 } },
      { id: 'n', text: { en: 'As good as usual.' }, score: {} },
    ],
  },
];
