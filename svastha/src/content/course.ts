/**
 * The course: the generated outline of all 19 modules, plus the modules that are fully built.
 * Built modules load on demand, one chunk per module.
 */
import { COURSE_OUTLINE } from './course-outline';
import type { LessonOutline, LevelOutline, ModuleContent, ModuleOutline } from './schema';

export const LEVELS: LevelOutline[] = COURSE_OUTLINE;
export const MODULES: ModuleOutline[] = LEVELS.flatMap((l) => l.modules);
export const MODULE_BY_ID: Record<string, ModuleOutline> = Object.fromEntries(MODULES.map((m) => [m.id, m]));
export const LESSON_ORDER: string[] = MODULES.flatMap((m) => m.lessons.map((l) => l.id));
export const LESSON_OUTLINE: Record<string, LessonOutline & { module: string }> = Object.fromEntries(
  MODULES.flatMap((m) => m.lessons.map((l) => [l.id, { ...l, module: m.id }])),
);

const loaders: Record<string, () => Promise<{ default: ModuleContent }>> = {
  m1: () => import('./lessons/m01'),
  m2: () => import('./lessons/m02'),
  m3: () => import('./lessons/m03'),
  m4: () => import('./lessons/m04'),
  m5: () => import('./lessons/m05'),
  m6: () => import('./lessons/m06'),
  m7: () => import('./lessons/m07'),
  m8: () => import('./lessons/m08'),
  m9: () => import('./lessons/m09'),
  m10: () => import('./lessons/m10'),
  m11: () => import('./lessons/m11'),
  m12: () => import('./lessons/m12'),
  m13: () => import('./lessons/m13'),
  m14: () => import('./lessons/m14'),
  m15: () => import('./lessons/m15'),
  m16: () => import('./lessons/m16'),
  m17: () => import('./lessons/m17'),
  m18: () => import('./lessons/m18'),
  m19: () => import('./lessons/m19'),
};

export const BUILT_MODULES = Object.keys(loaders);
export const isBuilt = (moduleId: string) => moduleId in loaders;
export const moduleOf = (lessonId: string) => LESSON_OUTLINE[lessonId]?.module;
export const levelOf = (moduleId: string) => LEVELS.find((l) => l.modules.some((m) => m.id === moduleId));

const cache = new Map<string, ModuleContent>();
const pending = new Map<string, Promise<ModuleContent>>();

/** Something to load alongside each module, given its id: the app registers the module's Hindi text here. */
let companion: (id: string) => Promise<void> = () => Promise.resolve();
export function setModuleCompanion(load: (id: string) => Promise<void>) {
  companion = load;
}

export function getLoadedModule(id: string): ModuleContent | undefined {
  return cache.get(id);
}

export function loadModule(id: string): Promise<ModuleContent> {
  const hit = cache.get(id);
  if (hit) return Promise.resolve(hit);
  const inflight = pending.get(id);
  if (inflight) return inflight;
  const load = loaders[id];
  if (!load) return Promise.reject(new Error(`Module ${id} is in preparation`));
  const p = Promise.all([load(), companion(id)]).then(
    ([m]) => {
      cache.set(id, m.default);
      pending.delete(id);
      return m.default;
    },
    (e: unknown) => {
      pending.delete(id); // a later visit can try again, for example once the reader is back online
      throw e;
    },
  );
  pending.set(id, p);
  return p;
}

export function loadAllBuilt(): Promise<ModuleContent[]> {
  return Promise.all(BUILT_MODULES.map(loadModule));
}

/** Lessons that are built and therefore can be opened. */
export const BUILT_LESSONS: string[] = MODULES.filter((m) => isBuilt(m.id)).flatMap((m) => m.lessons.map((l) => l.id));
