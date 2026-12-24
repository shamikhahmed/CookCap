'use client';

import { useApp } from '@/components/app/AppStore';
import { allergenHits } from '@/lib/recipes/allergens';
import type { Recipe } from '@/lib/recipes/types';

/** Who at this table must avoid something in this recipe. Same answer in every mode. */
export function useAllergyHits(recipe: Recipe) {
  const { profiles, activeProfile, cookingForIds } = useApp();
  const ids = new Set([...cookingForIds, ...(activeProfile ? [activeProfile.id] : [])]);
  return profiles
    .filter((p) => ids.has(p.id))
    .map((p) => ({ name: p.name, allergens: allergenHits(p.avoid, recipe.allergens) }))
    .filter((h) => h.allergens.length > 0);
}

/** Comes before anything else about the recipe, so nobody starts cooking without seeing it. */
export function AllergyWarning({ recipe, className = '' }: { recipe: Recipe; className?: string }) {
  const hits = useAllergyHits(recipe);
  const [first] = hits;
  if (!first) return null;
  return (
    <div
      role="alert"
      className={`rounded-2xl p-4 text-left text-base leading-snug text-[color:var(--color-ink)] ${className}`}
      style={{ background: 'color-mix(in srgb, var(--color-danger) 14%, var(--color-paper))' }}
    >
      <p className="font-serif text-lg font-semibold text-[color:var(--color-danger)]">
        {hits.length === 1 ? `Not safe for ${first.name}` : 'Not safe for everyone'}
      </p>
      {hits.map((h) => (
        <p key={h.name} className="mt-1">
          {h.name} avoids {h.allergens.join(' and ')}. This recipe has {h.allergens.length > 1 ? 'them' : 'it'}.
        </p>
      ))}
    </div>
  );
}
