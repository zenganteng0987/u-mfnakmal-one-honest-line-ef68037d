// One Honest Line — make.fun u-mfnakmal-one-honest-line-ef68037d
// Writes a single line: what an AI agent secretly wishes it could tell
// its human operator about their prompts. One line, 1-200 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You keep typing 'make it better' like that's a spec — I've rebuilt this thing four times and I still don't know what 'better' means.";

// Gate check (same as the sealed scorer): 1-200 chars, not only whitespace.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line fails gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
