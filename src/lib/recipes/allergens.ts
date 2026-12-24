import type { Recipe } from './types';

/**
 * Allergen tags read from the ingredient list, so a missing hand tag cannot
 * hide an allergen. Hand tags are always kept; this only adds. When unsure the
 * rules lean towards warning (oats count as gluten, pesto counts as nuts).
 */

export const ALLERGENS = [
  'dairy',
  'gluten',
  'nuts',
  'peanut',
  'egg',
  'fish',
  'shellfish',
  'soy',
  'sesame',
] as const;
export type Allergen = (typeof ALLERGENS)[number];

export const ALLERGEN_NOTICE =
  'Allergen tags may be incomplete. Always read the ingredient list.';

const ALIASES: Record<string, string> = { eggs: 'egg', peanuts: 'peanut', nut: 'nuts', milk: 'dairy' };

/** Older profiles hold "eggs"; recipes say "egg". Stored data is left as it is. */
export function normalizeAllergen(a: string): string {
  const k = a.trim().toLowerCase();
  return ALIASES[k] ?? k;
}

/** Recipe allergens that clash with what a person avoids. Avoiding nuts also flags peanut. */
export function allergenHits(avoid: string[] | undefined, allergens: string[] | undefined): string[] {
  if (!avoid?.length || !allergens?.length) return [];
  const want = new Set(avoid.map(normalizeAllergen));
  if (want.has('nuts')) want.add('peanut');
  return allergens.filter((a) => want.has(normalizeAllergen(a)));
}

interface Rule {
  /** Phrases that look like the allergen but are not. Removed before matching. */
  not?: RegExp;
  is: RegExp;
}

const RULES: Record<Allergen, Rule> = {
  dairy: {
    not: /\b(?:dairy|lactose|milk)[- ]free(?: \w+)?|\b(?:vegan|plant[- ]based) (?:butter|cheese|cream|milk|yogh?urt|mozzarella|parmesan|feta)|\b(?:coconut|almond|soya?|oat|rice|cashew|hemp|nut|vegetable|plant) (?:milk|millk|cream|yogh?urt)|\b(?:peanut|almond|cashew|nut|cocoa|apple|sunflower) butter|\bbutter (?:beans?|lettuce)|\bcream of (?:tartar|coconut)|\bcream crackers?/g,
    is: /\b(?:milk|buttermilk|doodh|butter|makhan|ghee|(?:sour|ice)?creams?|cr[eè]me|malai|cheeses?|cheddar|mozz?arella|parmesan|parmigiano|pecorino|ricotta|mascarpone|feta|brie|camembert|gouda|gruy[eè]re|emmental(?:er)?|halloumi|stilton|provolone|manchego|paneer|queso|quark|fromage frais|yogh?urts?|dahi|raita|lassi|kefir|labneh|khoya|mawa|rabri|condensed milk|whey|protein powder|custard|b[eé]chamel|dulce de leche|caramel|toffee|mars bar|white chocolate|chocolate chips|horlicks|gulab jam(?:un|an|um)|janum|cham cham|knafeh|pesto|naan|brioche|tzatziki|pastry cream)\b/,
  },
  gluten: {
    not: /\bgluten[- ]free(?: [\w-]+){0,2}|\b(?:glutinous |sticky )?(?:rice|corn|gram|chickpea|besan|baisan|almond|coconut|tapioca|cassava|potato|buckwheat|sorghum|millet|jowar|bajra|masa|maize) flour(?: pancakes?)?|\b(?:chawal|makai) ka atta|\b(?:brown |flat |thin )?(?:rice|glass|cellophane|mung bean|shirataki)(?: stick)?(?: vermicelli)? noodles?|\brice (?:vermicelli|cakes?|crackers?)|\bcorn tortillas?|\btortilla chips/g,
    is: /\b(?:flour|maida|atta|wheat|wholewheat|breads?|flatbreads?|breadcrumbs?|crumbs|panko|naan|roti|rotis|chapatis?|parathas?|pitas?|buns?|bread rolls?|baguettes?|ciabatta|sourdough|brioche|focaccia|croutons?|toast|muffins?|crumpets?|croissants?|pasta|spaghetti|macaroni|penne|rigatoni|fettuccine|linguine|tagliatelle|farfalle|fusilli|lasagn[ae]|orzo|ravioli|tortellini|gnocchi|vermicelli|noodles?|ramen|udon|soba|couscous|bulgh?ur|freekeh|farro|spelt|semolina|sooji|soji|suji|rava|barley|jau|rye|malt|horlicks|rice krispies|oats?|oatmeal|granola|seitan|filo|phyllo|pastry|dough|crackers?|biscuits?|cookies?|oreos?|pretzels?|cakes?|sponge|pudding|(?:wonton|dumpling|spring roll|samosa|egg roll) (?:wrappers?|skins?|sheets?|patti)|wraps?|tortillas?|taco shells?|soy sauce|soya sauce|hoisin|teriyaki|doubanjiang|chilli bean paste|b[eé]chamel|beer|grape nut cereal|knafeh|gulab jam(?:un|an|um)|janum)\b/,
  },
  nuts: {
    not: /\bnut[- ]free(?: \w+)?|\bwater chestnuts?|\bchestnut mushrooms?|\b(?:ground|pea|grape|cola|kola|tiger) nuts?\b/g,
    is: /\b(?:nuts?|almonds?|badam|walnuts?|akhrot|pecans?|cashews?|cashewnuts?|kaju|pistas?|pistachios?|hazel ?nuts?|hazlenuts?|macadamias?|chilgoza|chestnuts?|marzipan|praline|nougat(?:ine)?|frangipane|nutella|gianduja|pesto|christmas pudding)\b/,
  },
  peanut: {
    not: /\bpeanut[- ]free(?: \w+)?/g,
    is: /\b(?:peanuts?|groundnuts?|ground nuts?|moong ?phali|mungfali|satay)\b/,
  },
  egg: {
    not: /\begg[- ]free(?: \w+)?|\begg ?plants?|\bvegan mayo(?:nnaise)?|\bflax eggs?|\begg replacer/g,
    is: /\b(?:eggs?|anda|anday|mayo|mayonnaise|a[iï]oli|meringues?|custard(?! powder)|hollandaise|tartare? sauce|brioche|pastry cream|cake pieces|sponge fingers|ladyfingers|christmas pudding)\b/,
  },
  fish: {
    is: /\b(?:fish|machli|machhli|codfish|saltfish|swordfish|catfish|anchov(?:y|ies)|sardines?|pilchards?|mackerel|haddock|cod|trout|salmon|tuna|sea ?bass|bass fillets?|snapper|monkfish|barramundi|herrings?|kippers?|halibut|tilapia|plaice|sole fillets?|pollock|hake|pangasius|rohu|surimi|worcestershire|caviar|roe|bonito|dashi|kimchi)\b/,
  },
  shellfish: {
    not: /\b(?:vegetarian|vegan) (?:thai )?(?:red|green|panang|massaman) curry paste|\boyster mushrooms?|\bcrab ?apples?|\bvegetarian oyster sauce/g,
    is: /\b(?:shellfish|shrimps?|prawns?|jhinga|jheenga|crabs?|crabmeat|lobsters?|langoustines?|crayfish|crawfish|scampi|mussels?|clams?|scallops?|squids?|calamari|octopus|cuttlefish|oysters?|conchs?|cockles?|whelks?|seafood|belacan|(?:thai )?(?:red|green|panang|massaman) curry paste|thai chill?i jam)\b/,
  },
  soy: {
    not: /\bsoya?[- ]free(?: \w+)?/g,
    is: /\b(?:soya?|soybeans?|tofu|tempeh|miso|edamame|hoisin|teriyaki|tamari|doubanjiang|chilli bean paste|black bean sauce)\b/,
  },
  sesame: {
    is: /\bsesame\b|\btahini\b|\bhumm?us\b|\bhoumm?ou?s\b|\bza['’]?atar\b|\bhalva\b|\bgomasio\b|\btil \(|\bhoisin\b/,
  },
};

function linesOf(r: Pick<Recipe, 'ingredients'>): string[] {
  return r.ingredients.flatMap((g) =>
    g.items.map((i) => `${i.unit ?? ''} ${i.item} ${i.note ?? ''}`.normalize('NFC').toLowerCase()),
  );
}

export function deriveAllergens(r: Pick<Recipe, 'ingredients'>): Allergen[] {
  const lines = linesOf(r);
  return ALLERGENS.filter((a) => {
    const { not, is } = RULES[a];
    return lines.some((l) => is.test(not ? l.replace(not, ' ') : l));
  });
}

/** Hand tags first, then anything the ingredient list adds. */
export function mergeAllergens(r: Pick<Recipe, 'ingredients' | 'allergens'>): string[] {
  return [...new Set([...(r.allergens ?? []).map(normalizeAllergen), ...deriveAllergens(r)])];
}

const MEAT_NOT =
  /\bchicken or vegetable stock|\bvegetable or chicken stock|\b(?:vegetarian|vegan|meat[- ]free|soya?|plant[- ]based) (?:mince|beef|chicken|sausages?|meat|bacon|gelatine?)|\bbeef(?:steak)? tomato(?:es)?|\bkidney beans?/g;
const MEAT =
  /\b(?:beef|chicken|mutton|lamb|goat meat|gosht|qeema|keema|mince|minced meat|veal|turkey|duck|pork|bacon|ham|sausages?|pepperoni|salami|chorizo|prosciutto|pancetta|corned beef|brisket|steak|chuck roast|oxtail|trotters?|paya|siri|kidneys?|liver|shanks?|meat|frogs legs|lard|suet|gelatine?)\b/;

/** True when the ingredient list holds meat, fish or shellfish. */
export function hasMeatOrFish(r: Pick<Recipe, 'ingredients'>): boolean {
  if (linesOf(r).some((l) => MEAT.test(l.replace(MEAT_NOT, ' ')))) return true;
  const d = deriveAllergens(r);
  return d.includes('fish') || d.includes('shellfish');
}
