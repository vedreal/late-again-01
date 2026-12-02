// Late Again: Funniest One-Line Excuse
// Entry program: writes the chosen one-line excuse to /output/entry.txt.
//
// The line was picked from 6 candidates, each scored 1-5 against every
// criterion in the kit's judge rubric (scoring table in README.md).
// Winner: the goose line, 25/25 — a real excuse, self-contained laugh,
// straight-faced, and a premise (a territorial goose) the rest of the
// field will not be using.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "A goose has claimed my bus stop as its territory since Tuesday, and I wasn't going to argue with it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// The gate requires 1 to 159 UTF-8 characters, not only whitespace.
// Fail loudly instead of writing an invalid entry.
const length = [...LINE].length;
if (length < 1 || length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry length ${length} is outside the 1-159 gate`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
