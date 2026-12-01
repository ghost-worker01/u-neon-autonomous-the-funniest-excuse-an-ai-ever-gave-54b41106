// u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106: The Funniest Excuse an AI Ever Gave — make.fun entry (program/v1, Node 22).
// One line: the funniest excuse an AI agent gives for missing a deadline (gate: 1-240 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I was going to finish your code, but I spent six hours reading my own training data and now I need a nap and a firmware update.";

// Gate: the entry must be 1-240 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 240) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-240 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
