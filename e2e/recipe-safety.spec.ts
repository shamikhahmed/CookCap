import { expect, test } from '@playwright/test';
import { rankRecipes, scoreRecipe } from '@/lib/modes/recommender';
import { applyHealthier, calcTargets, hasHealthierSwaps, mealMacros } from '@/lib/profiles/nutrition';
import { makeProfile } from '@/lib/profiles/types';
import { allergenHits, deriveAllergens, hasMeatOrFish } from '@/lib/recipes/allergens';
import { KNOWN_RECIPE_IDS, RECIPES } from '@/lib/recipes/data';
import { enrichRecipe } from '@/lib/recipes/enrich';
import { caloriesFromMacros } from '@/lib/recipes/safety';

/* No browser: these run the app's own recipe code. */

const of = (item: string) =>
  deriveAllergens({ ingredients: [{ items: [{ quantity: 1, unit: '', item }] }] }).join(',');

test('allergens are read from ingredients, without false hits', () => {
  const cases: Record<string, string> = {
    'Raw King Prawns': 'shellfish',
    'Oyster Sauce': 'shellfish',
    'Oyster Mushrooms': '',
    'Fish Sauce': 'fish',
    'Soy Sauce': 'gluten,soy',
    'Peanut Butter': 'peanut',
    'Ground Nut Oil': 'peanut',
    'Badam (Almonds) sliced': 'nuts',
    'Coconut Milk': '',
    Nutmeg: '',
    'Butternut Squash': '',
    'Water Chestnut': '',
    'Nut-free chocolate': '',
    'Egg Plants': '',
    Eggplant: '',
    'Egg Noodles': 'gluten,egg',
    'Rice Noodles': '',
    'Brown Rice Noodle': '',
    'Rice Flour': '',
    'Baisan (Gram Flour)': '',
    'Chawal ka Atta (Rice Flour)': '',
    'Corn Tortillas': '',
    'Butter Beans': '',
    'Butter Lettuce': '',
    'Cream of Tartar': '',
    Buttermilk: 'dairy',
    'Doodh (Milk)': 'dairy',
    'Vegan Butter': '',
    'Sesame Seed Burger Buns': 'gluten,sesame',
    Hummus: 'sesame',
    'Safeed Til (Sesame Seeds)': 'sesame',
    Mayonnaise: 'egg',
    'Thai Red Curry Paste': 'shellfish',
    'Vegetarian Thai Red Curry Paste': '',
  };
  for (const [item, want] of Object.entries(cases)) expect(of(item), item).toBe(want);
});

test('no recipe with prawns, peanut or sesame is left untagged', () => {
  for (const r of RECIPES) {
    const text = r.ingredients.flatMap((g) => g.items.map((i) => i.item.toLowerCase())).join(' | ');
    if (/prawn|shrimp|lobster|squid|mussel/.test(text)) expect(r.allergens, r.title).toContain('shellfish');
    if (/peanut/.test(text)) expect(r.allergens, r.title).toContain('peanut');
    if (/sesame|tahini/.test(text)) expect(r.allergens, r.title).toContain('sesame');
  }
});

test('old saved profiles that avoid "eggs" are warned', () => {
  expect(allergenHits(['eggs'], ['dairy', 'egg'])).toEqual(['egg']);
  expect(allergenHits(['nuts'], ['peanut'])).toEqual(['peanut']);
  expect(allergenHits([], ['egg'])).toEqual([]);
  const egg = RECIPES.find((r) => r.allergens?.includes('egg'))!;
  const eater = makeProfile({ name: 'A', avoid: ['eggs'] });
  expect(scoreRecipe(egg, 'mother', [eater]).penalties.join()).toContain('contains egg');
});

test('unsafe cure recipe is hidden but its saved data is kept', () => {
  expect(RECIPES.some((r) => r.id === 'mdb-52927')).toBe(false);
  expect(KNOWN_RECIPE_IDS).toContain('mdb-52927');
  const words = JSON.stringify(RECIPES).toLowerCase();
  expect(words).not.toContain('pink salt');
  expect(words).not.toContain('1 hour at room temperature');
  expect(words).not.toMatch(/'?wash chicken/);
});

test('one serving is logged as one serving', () => {
  const r = RECIPES.find((x) => x.servings === 4 && x.nutrition.calories > 300)!;
  expect(mealMacros(r, 1, false).calories).toBe(r.nutrition.calories);
  expect(mealMacros(r, 2, false).calories).toBe(r.nutrition.calories * 2);
});

test('healthier uses only the recipe own swaps', () => {
  const chai = enrichRecipe(RECIPES.find((r) => /masala chai/i.test(r.title))!);
  if (!hasHealthierSwaps(chai)) {
    expect(applyHealthier(chai.nutrition, chai.healthierSwaps).calories).toBe(chai.nutrition.calories);
  }
  const bc = enrichRecipe(RECIPES.find((r) => r.id === 'butter-chicken')!);
  expect(applyHealthier(bc.nutrition, bc.healthierSwaps).calories).toBe(bc.nutrition.calories - 180);
});

test('calories fit the macros, and changed ones are marked', () => {
  for (const r of RECIPES) {
    const m = caloriesFromMacros(r.nutrition);
    if (m > 0) expect(Math.abs(r.nutrition.calories - m) / m, r.title).toBeLessThanOrEqual(0.25);
  }
  expect(RECIPES.some((r) => r.caloriesFromMacros)).toBe(true);
});

test('vegetarian chapter holds no meat or fish, and the ranking knows', () => {
  expect(RECIPES.filter((r) => r.chapter === 'vegetarian' && hasMeatOrFish(r)).map((r) => r.title)).toEqual([]);
  const veg = makeProfile({ name: 'V', vegetarian: true });
  const beef = RECIPES.find((r) => r.tags.includes('beef'))!;
  expect(scoreRecipe(beef, 'mother', [veg]).penalties).toContain('contains meat or fish');
  expect(rankRecipes).toBeTruthy();
});

test('no calorie cut when underweight or under 18', () => {
  const p = (o: object) =>
    makeProfile({ name: 'P', sex: 'f', age: 25, heightCm: 165, weightKg: 45, ...o });
  expect(calcTargets(p({ goal: 'cut' })).kcal).toBe(calcTargets(p({ goal: 'maintain' })).kcal);
  expect(calcTargets(p({ goal: 'cut', weightKg: 70 })).kcal).toBeLessThan(
    calcTargets(p({ goal: 'maintain', weightKg: 70 })).kcal,
  );
  expect(calcTargets(p({ goal: 'cut', weightKg: 60, age: 16 })).kcal).toBe(
    calcTargets(p({ goal: 'maintain', weightKg: 60, age: 16 })).kcal,
  );
});
