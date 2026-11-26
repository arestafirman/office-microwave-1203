// office-microwave-1203 — main.ts
// Writes one museum placard line for the office plant to <OUTPUT_DIR>/entry.txt.
// Deterministic, no network, no dependencies, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Office plant, c. 2018. Watered by fourteen people, owned by none; its survival is the longest-running collaboration in company history.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

function main(): void {
  const length = [...ENTRY].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}.`,
    );
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
