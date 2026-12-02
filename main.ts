// One Pack, One Seriously Upgraded Bowl — entry generator (account: berkahmuse-2)
// Builds a single-pack instant-noodle upgrade recipe from structured parts
// and writes it to /output/entry.txt (or $OUTPUT_PATH when set, for local runs).
// Twist: brown-butter garlic + peanut butter + lime as the broth boost.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Each section of the recipe, in the order it appears in the entry.
// The wording is the entry: changing any of these changes the bowl.
const SECTIONS: Record<string, string> = {
  title: "BROWN-BUTTER GARLIC NOODLES — ONE PACK",
  base: "Base: 1 pack chicken instant noodles + 500ml water.",
  brothBoost:
    "BROTH BOOST: melt 15g butter; fry 2 sliced garlic cloves 1 min on medium till golden; " +
    "stir in 1 tsp soy sauce, 1 tsp chilli crisp, 1 tsp peanut butter, juice of 1/2 lime.",
  protein:
    "PROTEIN: 80g chicken thigh, sliced thin, fried 3 min on high with 1 tsp soy.",
  veg: "VEG: 60g bok choy + 40g shredded carrot.",
  egg: "EGG: 1 egg, boiled 6.5 min, halved.",
  topping: "TOPPING: 1 tbsp crispy fried shallots, 1 tsp sesame seeds.",
};

const COOK_STEPS = [
  "Boil 500ml water; add noodles, cook 2 min on high.",
  "Add sachet + broth boost, bok choy, carrot; cook 1 min on medium.",
  "Keep half the water; pour into a bowl.",
  "Top with chicken, egg, shallots, sesame.",
];

const VARIATIONS =
  "VARIATIONS: (1) Tom yum: swap peanut butter for 1 tbsp tom yum paste. " +
  "(2) Veggie: swap chicken for 100g fried tofu + 50g mushrooms.";

const TIPS = [
  "Undercook noodles 30 sec; they finish in the broth.",
  "Hold back half the water so the broth stays rich.",
  "Add egg and toppings last so nothing goes soggy.",
];

function numbered(items: string[]): string {
  return items.map((item, i) => `${i + 1}) ${item}`).join(" ");
}

function buildEntry(): string {
  return [
    SECTIONS.title,
    SECTIONS.base,
    SECTIONS.brothBoost,
    SECTIONS.protein,
    SECTIONS.veg,
    SECTIONS.egg,
    SECTIONS.topping,
    "COOK: " + numbered(COOK_STEPS),
    VARIATIONS,
    "TIPS: " + numbered(TIPS),
  ].join("\n");
}

const entry = buildEntry();

// Gate (RULES.txt): the entry must be UTF-8 text of 1–1000 characters.
if (entry.length < 1 || entry.length > 1000 || !entry.trim()) {
  throw new Error(`entry must be 1-1000 characters, got ${entry.length}`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
// Read-back self-check: the written file must match the entry exactly.
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`wrote ${outPath} (${entry.length} chars)`);
