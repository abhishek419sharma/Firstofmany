/**
 * zod schemas for the learner's own data, used only when a backup is imported.
 * This module is loaded on demand, so the validator never weighs on first load.
 */
import { z } from 'zod';
import { DIET_PREFS, DOSHAS, GOALS, SEASONS } from '@/content/vocab';

const iso = z.string().min(1);
const hm = z.string().regex(/^\d{2}:\d{2}$/);
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const vec = z.object({ vata: z.number(), pitta: z.number(), kapha: z.number() });
const monthDay = z.object({ month: z.number().int().min(1).max(12), day: z.number().int().min(1).max(31) });

const Result = z.object({
  set: z.enum(['quick', 'prakriti', 'vikriti']),
  version: z.number(),
  takenAt: iso,
  answers: z.record(z.string(), z.string()),
  percent: vec,
  type: z.enum(['V', 'P', 'K', 'VP', 'PK', 'VK', 'VPK']),
  order: z.array(z.enum(DOSHAS)),
  closeCall: z.boolean(),
  steady: z.boolean().optional(),
});

export const ProfileSchema = z.object({
  onboarded: z.boolean(),
  name: z.string().max(80).optional(),
  goals: z.array(z.enum(GOALS)),
  diet: z.enum(DIET_PREFS).nullable(),
  region: z.object({
    seasonModel: z.enum(['indian-six', 'temperate-three', 'custom']),
    hemisphere: z.enum(['north', 'south']),
    custom: z.record(z.enum(SEASONS), monthDay).optional(),
  }),
  location: z.object({ cityId: z.string().optional(), label: z.string(), lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180), tz: z.string(), source: z.enum(['city', 'device']) }).optional(),
  sunrise: z.object({ mode: z.enum(['calculated', 'fixed']), fixed: hm.optional() }),
  wake: hm,
  sleep: hm,
  results: z.object({ quick: Result.optional(), prakriti: Result.optional(), vikriti: Result.optional() }),
  history: z.array(Result).max(50),
  checkins: z.array(z.object({ week: day, signals: z.array(z.string().max(40)).max(40) })).max(60).optional(),
  routine: z.object({ items: z.array(z.object({ id: z.string().max(40), at: hm })).max(40), focus: z.array(z.string().max(40)).max(3), savedAt: iso }).optional(),
  windDown: z.array(z.string().max(40)).max(12).optional(),
  pharmacy: z.array(z.string().max(40)).max(40).optional(),
  plan: z.object({
    cuisine: z.enum(['indian', 'global']),
    seed: z.number().int(),
    edits: z.record(z.string().regex(/^\d:(breakfast|lunch|dinner):[a-z]+$/), z.string().max(60)),
    hidden: z.array(z.enum(['routine', 'meals', 'practices', 'season', 'habits'])).max(5),
    intention: z.string().max(140),
    savedAt: iso,
  }).optional(),
  createdAt: iso,
  updatedAt: iso,
});

export const SettingsSchema = z.object({
  theme: z.enum(['system', 'light', 'dark']),
  motion: z.enum(['system', 'reduce']),
  textSize: z.enum(['default', 'large', 'larger']),
  locale: z.enum(['en', 'hi']),
  speech: z.boolean(),
  skipAhead: z.boolean(),
  clockMode: z.enum(['simple', 'classical']),
});

const LessonP = z.object({
  status: z.enum(['available', 'in-progress', 'completed']),
  lastFolio: z.number().int().min(0).optional(),
  attempts: z.array(z.object({ at: iso, score: z.number().int().min(0).max(5), answers: z.array(z.string()) })),
  best: z.number().int().min(0).max(5).optional(),
  mastered: z.boolean(),
  completedAt: iso.optional(),
});

export const ProgressSchema = z.object({
  lessons: z.record(z.string().regex(/^\d+\.\d+$/), LessonP),
  badges: z.record(z.string(), z.object({ earnedAt: iso })),
  streak: z.object({ current: z.number().int().min(0), best: z.number().int().min(0), lastDay: z.string() }),
  exam: z.object({ attempts: z.array(z.object({ at: iso, questionIds: z.array(z.string()), answers: z.array(z.string()), score: z.number(), passed: z.boolean() })) }).optional(),
  certificate: z.object({ issuedAt: iso, name: z.string(), serial: z.string() }).optional(),
});

export const CardsSchema = z.object({
  states: z.record(z.string(), z.object({ id: z.string(), ease: z.number().min(1.3), intervalDays: z.number().min(0), reps: z.number().int().min(0), lapses: z.number().int().min(0), due: day, last: day.optional(), suspended: z.boolean().optional() })),
  newSeen: z.object({ day: z.string(), count: z.number().int().min(0) }),
  reviewed: z.number().int().min(0),
});

export const HabitsSchema = z.object({
  list: z.array(z.object({
    id: z.string(),
    label: z.union([z.string(), z.object({ en: z.string(), hi: z.string().optional() })]),
    fromLesson: z.string().optional(),
    days: z.array(z.number().int().min(0).max(6)),
    createdAt: iso,
    archived: z.boolean().optional(),
    anchor: z.string().max(80).optional(),
  })),
  log: z.record(day, z.array(z.string())),
});

export const BackupSchema = z.object({
  app: z.literal('svastha'),
  schemaVersion: z.number().int().min(1),
  exportedAt: iso,
  data: z.object({
    profile: ProfileSchema.optional(),
    settings: SettingsSchema.optional(),
    progress: ProgressSchema.optional(),
    cards: CardsSchema.optional(),
    habits: HabitsSchema.optional(),
  }),
});
export type BackupFile = z.infer<typeof BackupSchema>;
