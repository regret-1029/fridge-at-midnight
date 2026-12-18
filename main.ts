// One Line: The Fridge at Midnight
// Writes the single entry line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: no randomness, no clock,
// no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for comic timing: cut "night" (midnight already says it) and
// contract "I am" so the fridge's wounded deadpan lands faster.
const LINE =
  "Every midnight he opens me, stares at the same leftovers he ignored at dinner, and closes me slowly, like I'm the one who let him down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
