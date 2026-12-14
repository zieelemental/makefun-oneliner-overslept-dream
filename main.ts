// The Funniest Excuse You Overslept With — make.fun entry.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Node 22+, standard library only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I overslept because my dream self hit snooze, then complained that the real me was disturbing our sleep.";
const MAX_CHARS = 120;

if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry length ${ENTRY.length} outside 1..${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single text block without newlines");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
