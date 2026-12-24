import type { Recipe } from './types';
import { withSafetyData } from './safety';
import { SWAPS } from './healthier-swaps';

/** Attach healthierSwaps (and preserve estCostPerServing) for catalog consumers. */
export function enrichRecipe(input: Recipe): Recipe {
  /* Your own and imported recipes get the same allergen check as the catalog. */
  const r = withSafetyData(input);
  const swaps = SWAPS[r.id];
  if (!swaps && r.estCostPerServing != null) return r;
  return {
    ...r,
    healthierSwaps: swaps ?? r.healthierSwaps,
    estCostPerServing: r.estCostPerServing,
  };
}
