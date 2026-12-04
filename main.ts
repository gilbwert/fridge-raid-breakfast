// Fridge Raid Breakfast: The $5 Student Recipe Contest
// The whole entry is one recipe text. It is assembled here from its parts
// (name, protein line, ingredients, steps), checked against the contest
// gate (UTF-8 text of 1 to 1000 characters, not only whitespace) and
// written to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const name = "GREEN EGGS ON TOAST";
const proteinLine = "About 28g protein per serving";

const ingredients = [
  "2 eggs",
  "1 thick slice of bread",
  "40g frozen peas",
  "30g cheddar, grated",
  "2 tbsp Greek yogurt",
  "1 tsp butter or oil",
  "Salt, black pepper and chilli flakes",
];

const steps = [
  "Toast the bread. Stir the yogurt with a pinch of salt and half the chilli flakes and spread it thickly on the toast.",
  "Melt the butter in one pan over a medium heat. Add the peas straight from frozen and cook for 2 minutes, until bright green.",
  "Beat the eggs with a pinch of salt, pour them over the peas and stir slowly with a spatula for about 2 minutes, until just set and glossy.",
  "Scatter over the cheese, fold the eggs once, slide them onto the toast and finish with black pepper and the rest of the chilli flakes.",
];

function buildRecipe(): string {
  const shopping = ingredients.map((item) => item).join("\n");
  const method = steps.map((step, i) => `${i + 1}. ${step}`).join("\n");
  return [name, proteinLine, "", "You need:", shopping, "", "Steps:", method].join("\n");
}

const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = buildRecipe() + "\n";
const chars = [...text].length;
if (chars < 1 || chars > 1000 || text.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
