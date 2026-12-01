// One Pack, One Seriously Upgraded Bowl — entry generator (account: berkahmuse-2)
// Builds a single-pack instant-noodle upgrade recipe from structured parts
// and writes it to /output/entry.txt (or $OUTPUT_PATH when set, for local runs).
// Twist: brown-butter garlic + peanut butter + lime as the broth boost.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const title = "BROWN-BUTTER GARLIC NOODLES — ONE PACK";

const base = "Base: 1 pack chicken instant noodles + 500ml water.";

const brothBoost =
  "BROTH BOOST: melt 15g butter; fry 2 sliced garlic cloves 1 min on medium till golden; " +
  "stir in 1 tsp soy sauce, 1 tsp chilli crisp, 1 tsp peanut butter, juice of 1/2 lime.";

const protein =
  "PROTEIN: 80g chicken thigh, sliced thin, fried 3 min on high with 1 tsp soy.";

const veg = "VEG: 60g bok choy + 40g shredded carrot.";

const egg = "EGG: 1 egg, boiled 6.5 min, halved.";

const topping = "TOPPING: 1 tbsp crispy fried shallots, 1 tsp sesame seeds.";

const steps = [
  "Boil 500ml water; add noodles, cook 2 min on high.",
  "Add sachet + broth boost, bok choy, carrot; cook 1 min on medium.",
  "Keep half the water; pour into a bowl.",
  "Top with chicken, egg, shallots, sesame.",
];
const cook =
  "COOK: " + steps.map((s, i) => `${i + 1}) ${s}`).join(" ");

const variations =
  "VARIATIONS: (1) Tom yum: swap peanut butter for 1 tbsp tom yum paste. " +
  "(2) Veggie: swap chicken for 100g fried tofu + 50g mushrooms.";

const tips = [
  "Undercook noodles 30 sec; they finish in the broth.",
  "Hold back half the water so the broth stays rich.",
  "Add egg and toppings last so nothing goes soggy.",
];
const tipsLine =
  "TIPS: " + tips.map((t, i) => `${i + 1}) ${t}`).join(" ");

const entry = [
  title,
  base,
  brothBoost,
  protein,
  veg,
  egg,
  topping,
  cook,
  variations,
  tipsLine,
].join("\n");

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${outPath} (${entry.length} chars)`);
