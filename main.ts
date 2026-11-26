// The Most Boring Object, Reviewed in One Line
// Deterministically writes one review line to /output/entry.txt.
// Node 22+, stdlib only, no network, no randomness, no secrets, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The doorstop spends its whole life being kicked by the door it holds open, and it has never once complained — the only thing in this office with a worse job than me.";

const MAX_CHARS = 200;

// Throws when the line is empty, spans more than one line, or exceeds
// the competition's 200-character limit. Kept separate from writing so
// the rules are testable on their own.
function validateLine(line: string): void {
  if (line.length === 0 || line.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry line is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
}

function writeEntry(line: string): string {
  validateLine(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (outDir.trim().length === 0) {
    throw new Error("output directory must not be empty");
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function main(): void {
  writeEntry(LINE);
}

main();
