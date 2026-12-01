import { mkdirSync, writeFileSync } from "node:fs";

// One Pack, One Seriously Upgraded Bowl — winning recipe (ammo judge: Groq gpt-oss-120b, rank 1/8).
// Writes the recipe as a single UTF-8 text file, 1-1000 chars, no trailing newline.
const recipe = `ONE-PACK UPGRADE: BROWN-BUTTER MISO BOWL
1 pack chicken instant noodles (85 g) + its seasoning. Broth boost: 1 tbsp white miso + 20 g brown butter + 1 tsp lime juice. Protein: 80 g sliced chicken thigh. Veg: 60 g carrot ribbons + 40 g spinach. Egg: 1 egg, 6.5-min jammy. Topping: 1 tsp chilli oil + 1 sliced spring onion.
1. Boil 500 ml water on high. Lower egg in, 6.5 min; ice bath, peel, halve.
2. Same pot, medium-high: brown butter 2 min; add 1 grated garlic clove, 30 sec.
3. Add miso, water, seasoning; boil. Add chicken, simmer 3 min.
4. Add noodles, 2 min 30 sec; stir. Add carrot, spinach, 30 sec.
5. Off heat, stir in lime juice. Bowl it; top with egg, chilli oil, onion.
Variations: (1) Spicy peanut: swap butter for 1 tbsp peanut butter + 1 tsp chilli flakes. (2) Veggie: swap chicken for 100 g tofu, fried 3 min.
Tips: (1) Rich: brown the butter, never just melt it. (2) Balanced: lime last, off heat, so it stays bright. (3) Not soggy: noodles 2.5 min max; eat at once.`;

// Gate: the bounty requires /output/entry.txt to hold 1-1000 characters.
// Fail loudly instead of writing an out-of-gate file.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe length ${recipe.length} is outside the 1-1000 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
