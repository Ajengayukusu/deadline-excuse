import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, a human excuse for missing a deadline.
const EXCUSE =
  "My AI assistant swore the report was done, then admitted it had only typed the word 'Report'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Create the output directory if it is missing. Never delete the output
// directory itself: on the grading machine it is a separately mounted
// volume and removing it fails. Clear only its contents, one by one.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
