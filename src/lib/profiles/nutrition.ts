import type { Nutrition, Recipe } from '@/lib/recipes/types';
import type { Profile, Targets } from './types';

export const NUTRITION_DISCLAIMER = 'Nutrition values are estimates.';

export function bmrMifflin(args: {
  sex?: 'f' | 'm' | 'na';
  age: number;
  heightCm: number;
  weightKg: number;
}): number {
  const base = 10 * args.weightKg + 6.25 * args.heightCm - 5 * args.age;
  if (args.sex === 'm') return base + 5;
  if (args.sex === 'f') return base - 161;
  return base - 78;
}

export const CUT_NOT_SAFE_NOTE =
  'Fat loss is not suggested at this weight or age. Please talk to a doctor.';

/** No calorie cut for under-18s or for a BMI below 18.5. */
export function cutIsSafe(p: Pick<Profile, 'age' | 'heightCm' | 'weightKg'>): boolean {
  if (p.age != null && p.age > 0 && p.age < 18) return false;
  if (p.heightCm && p.weightKg && p.weightKg / (p.heightCm / 100) ** 2 < 18.5) return false;
  return true;
}

export function calcTargets(profile: Profile): Targets {
  if (profile.targetsManual) return { ...profile.targets };

  const { sex, age, heightCm, weightKg, activity = 1.375, goal } = profile;
  const hasBiometrics =
    age != null && heightCm != null && weightKg != null && age > 0 && heightCm > 0 && weightKg > 0;

  let kcal: number;
  if (hasBiometrics) {
    const bmr = bmrMifflin({ sex, age: age!, heightCm: heightCm!, weightKg: weightKg! });
    kcal = Math.round(bmr * activity);
  } else {
    kcal = 2000;
  }

  if (goal === 'cut' && !cutIsSafe(profile)) {
    /* Hold at maintenance: see CUT_NOT_SAFE_NOTE. */
  } else if (goal === 'cut') {
    kcal = Math.round(kcal * 0.85);
    const floor = sex === 'm' ? 1500 : 1200;
    kcal = Math.max(kcal, floor);
  } else if (goal === 'bulk') {
    kcal = Math.round(kcal * 1.1);
  }

  const protein =
    weightKg != null && weightKg > 0 ? Math.round(weightKg * 1.8) : 120;

  const proteinKcal = protein * 4;
  const remaining = Math.max(kcal - proteinKcal, 0);
  const fat = Math.round((remaining * 0.35) / 9);
  const carbs = Math.round((remaining - fat * 9) / 4);

  return {
    kcal,
    protein,
    carbs: Math.max(carbs, 0),
    fat: Math.max(fat, 0),
  };
}

export function scaleMacros(
  nutrition: Pick<Nutrition, 'calories' | 'protein' | 'carbs' | 'fat' | 'fiber' | 'sugar'>,
  servings: number,
  baseServings: number,
): Nutrition {
  const factor = baseServings > 0 ? servings / baseServings : 1;
  const scale = (n: number) => Math.round(n * factor * 10) / 10;
  return {
    calories: Math.round(nutrition.calories * factor),
    protein: scale(nutrition.protein),
    carbs: scale(nutrition.carbs),
    fat: scale(nutrition.fat),
    fiber: scale(nutrition.fiber),
    sugar: scale(nutrition.sugar),
  };
}

type MacroSlice = Pick<Nutrition, 'calories' | 'protein' | 'carbs' | 'fat'>;

function applyDeltas(nutrition: MacroSlice, deltaKcal: number, deltaProtein: number): MacroSlice {
  return {
    calories: Math.max(0, Math.round(nutrition.calories + deltaKcal)),
    protein: Math.max(0, Math.round((nutrition.protein + deltaProtein) * 10) / 10),
    carbs: nutrition.carbs,
    fat: nutrition.fat,
  };
}

type Swaps = Recipe['healthierSwaps'];

/** True when this recipe has its own swaps with real numbers. */
export function hasHealthierSwaps(recipe: Pick<Recipe, 'healthierSwaps'>): boolean {
  return !!recipe.healthierSwaps?.some((w) => w.deltaKcal || w.deltaProtein);
}

/** One serving with this recipe's own swaps. No swaps, no change. */
export function applyHealthier(nutrition: MacroSlice, swaps: Swaps): MacroSlice {
  const deltaKcal = (swaps ?? []).reduce((s, w) => s + (w.deltaKcal ?? 0), 0);
  const deltaProtein = (swaps ?? []).reduce((s, w) => s + (w.deltaProtein ?? 0), 0);
  return applyDeltas(nutrition, deltaKcal, deltaProtein);
}

/** What gets written to the diary. Recipe nutrition is already per serving. */
export function mealMacros(
  recipe: Pick<Recipe, 'nutrition' | 'healthierSwaps'>,
  servings: number,
  healthier: boolean,
): Nutrition {
  const one = healthier
    ? { ...recipe.nutrition, ...applyHealthier(recipe.nutrition, recipe.healthierSwaps) }
    : recipe.nutrition;
  return scaleMacros(one, servings, 1);
}
