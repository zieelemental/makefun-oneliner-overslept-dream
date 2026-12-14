// Overslept excuse entry: the dream self is the real culprit.
// Deterministic, offline, Node standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const culprit = "my dream self hit snooze";
const complaint = "then complained that the real me was disturbing our sleep";
const line = `I overslept because ${culprit}, ${complaint}.`;

const limit = 120;
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry must be one non-empty line");
}
if (line.length > limit) {
  throw new Error(`line is ${line.length} characters, over the ${limit} cap`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), line, "utf8");
