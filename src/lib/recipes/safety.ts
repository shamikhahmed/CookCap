import { mergeAllergens } from './allergens';
import type { Recipe } from './types';

/**
 * Recipes kept out of the book because a safe amount cannot be stated.
 * mdb-52927: cures beef with "pink salt" (sodium nitrite) but gives no amount.
 */
export const HIDDEN_RECIPE_IDS: ReadonlySet<string> = new Set(['mdb-52927']);

/** Calories worked out from the macros: 4 per g protein and carbs, 9 per g fat. */
export function caloriesFromMacros(n: Recipe['nutrition']): number {
  return Math.round(n.protein * 4 + n.carbs * 4 + n.fat * 9);
}

/**
 * Applied to every recipe at load. Adds allergens found in the ingredients, and
 * replaces a calorie figure that is more than 25% away from its own macros.
 */
export function withSafetyData(r: Recipe): Recipe {
  const fromMacros = caloriesFromMacros(r.nutrition);
  const stated = r.nutrition.calories;
  const mismatch = fromMacros > 0 && Math.abs(stated - fromMacros) / fromMacros > 0.25;
  return {
    ...r,
    allergens: mergeAllergens(r),
    ...(mismatch
      ? { nutrition: { ...r.nutrition, calories: fromMacros }, caloriesFromMacros: true }
      : {}),
  };
}
