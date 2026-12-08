/** Pieces shared by the Module 9 food tools: food search, names, the diet picker and verdict tags. */
import { useTranslation } from 'react-i18next';
import type { DietPref } from '@/content/schema';
import { itemName, type Food, type ItemId, type Verdict } from '@/content/foods';
import { VERDICT_LABEL } from '@/content/visuals/m09';
import { useL, useList } from '@/app/hooks';

export { fill, signed } from '../m08/shared';

export const DIETS: DietPref[] = ['vegetarian', 'vegan', 'jain', 'eggetarian', 'non-veg'];

/** Lower case, accents and punctuation removed: "Kuṭṭu" and "kuttu" match. */
export const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('en').replace(/[^\p{L}\p{N} ]+/gu, ' ').trim();

/** Whether a food's names (English, Hindi, romanised Hindi, Sanskrit) or aliases contain the query. */
export function foodMatches(food: Food, q: string): boolean {
  if (!q) return true;
  const names = [food.name.en, food.name.hi, food.name.lat ?? '', food.name.sa?.iast ?? '', food.name.sa?.deva ?? '', ...(food.aliases ?? [])];
  return names.some((n) => norm(n).includes(q) || n.includes(q));
}

/** Foods whose names start with the query come first, then the rest, each in name order. */
export function searchFoods(foods: readonly Food[], query: string): Food[] {
  const q = norm(query);
  if (!q) return [];
  const hits = foods.filter((f) => foodMatches(f, q));
  const starts = (f: Food) => (norm(f.name.en).startsWith(q) ? 0 : 1);
  return hits.sort((a, b) => starts(a) - starts(b) || a.name.en.localeCompare(b.name.en));
}

/** The first letter in lower case, for a name inside running text: "Amla (Indian gooseberry)" becomes "amla (Indian gooseberry)". */
export const lowerFirst = (s: string, lang: string) => s.charAt(0).toLocaleLowerCase(lang) + s.slice(1);

/** A food's name in the current language; `lower` starts it with a small letter, for running text. */
export function useFoodName() {
  const l = useL();
  const { i18n } = useTranslation();
  return (food: Food, lower = false) => {
    const n = l(food.name);
    return lower ? lowerFirst(n, i18n.language) : n;
  };
}

/** Joins a list in the course's house style: "sweet, sour and salty". */
export const useListFormat = () => useList();

/** Joins dishes and foods for running text: "Kitchari, ghee and beans poriyal". Only the first keeps its capital. */
export function useItemList() {
  const { i18n } = useTranslation();
  const list = useListFormat();
  return (ids: readonly ItemId[]) => list(ids.map((id, k) => (k ? lowerFirst(itemName(id), i18n.language) : itemName(id))));
}

/** A select for diet style; `null` is "any diet". */
export function DietSelect({ value, onChange, label, anyLabel }: { value: DietPref | null; onChange: (d: DietPref | null) => void; label: string; anyLabel?: string }) {
  const { t } = useTranslation();
  return (
    <label className="food-field">
      <span className="label">{label}</span>
      <select className="select" value={value ?? ''} onChange={(e) => onChange((e.target.value || null) as DietPref | null)}>
        {anyLabel && <option value="">{anyLabel}</option>}
        {DIETS.map((d) => <option key={d} value={d}>{t(`welcome.diets.${d}`)}</option>)}
      </select>
    </label>
  );
}

export function VerdictTag({ v }: { v: Verdict }) {
  const l = useL();
  return <span className={`verdict-tag v-${v}`}>{l(VERDICT_LABEL[v])}</span>;
}
