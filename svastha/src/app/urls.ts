/** URL helpers. Lessons live at /learn/<module number>/<lesson number>/<folio>, e.g. /learn/1/4/quiz-2. */
export const moduleNumber = (moduleId: string) => Number(moduleId.replace(/^m/, ''));
export const moduleUrl = (moduleId: string) => `/learn/${moduleNumber(moduleId)}`;
export const cheatSheetUrl = (moduleId: string) => `${moduleUrl(moduleId)}/cheat-sheet`;
export function lessonUrl(lessonId: string, folio?: string) {
  const [m, l] = lessonId.split('.');
  return `/learn/${m}/${l}${folio ? `/${folio}` : ''}`;
}
export const termUrl = (termId: string) => `/glossary/${termId}`;
/** Route params back to ids; null when they are not well formed. */
export function idsFromParams(module?: string, lesson?: string) {
  if (!module || !/^\d{1,2}$/.test(module)) return null;
  const moduleId = `m${Number(module)}`;
  if (lesson === undefined) return { moduleId, lessonId: undefined };
  if (!/^\d{1,2}$/.test(lesson)) return null;
  return { moduleId, lessonId: `${Number(module)}.${Number(lesson)}` };
}
