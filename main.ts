import { mkdirSync, writeFileSync } from "node:fs";

// One word for Monday.
// "recaffeinating" — the Monday ritual in a single word: the weekend's
// caffeine has worn off, the week has not started yet, and the only way
// back to human is to re-caffeinate. It lands instantly (everyone knows
// the feeling), it is fresh (not the obvious "tired" or "ugh"), and it
// carries a little wit and warmth instead of being a flat label.
const WORD = "recaffeinating";
const OUTPUT_PATH = "/output/entry.txt";

function writeEntry(): void {
  mkdirSync("/output", { recursive: true });
  // Exact bytes only: no trailing newline, no extra whitespace.
  writeFileSync(OUTPUT_PATH, WORD, "utf8");
}

writeEntry();
