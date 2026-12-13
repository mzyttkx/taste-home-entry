// Taste of Home: One Line, One Trick
// Writes one home recipe line (dish + the one trick) to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Grandma's tomato-egg stir-fry: fry eggs in smoking lard till the edges lace and crisp, fold into jammy tomatoes with a pinch of sugar — she called it seasoning, we called it dessert for rice.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validate(line: string): string {
  // Count Unicode code points, not UTF-16 units, so astral characters
  // (emoji, rare CJK) count as one character each.
  const chars = [...line];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be one line (no CR/LF)");
  }
  // Reject other C0/C1 control characters that would corrupt the output file.
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  return line;
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, validate(LINE) + "\n", "utf8");
