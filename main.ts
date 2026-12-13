// Taste of Home: One Line, One Trick
// Writes one home recipe line (dish + the one trick) to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Grandma's tomato-egg stir-fry: fry eggs in smoking lard till the edges lace and crisp, fold into jammy tomatoes with a pinch of sugar — she called it seasoning, we called it dessert for rice.";

function validate(line: string): string {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be one line");
  }
  return line;
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, validate(LINE) + "\n", "utf8");
