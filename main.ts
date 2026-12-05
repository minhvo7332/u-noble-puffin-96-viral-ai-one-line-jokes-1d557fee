// Viral AI One-Line Jokes — u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
//
// The entry is one original one-line joke, written as plain text to
// /output/entry.txt (a single line, at most 280 characters).
//
// The joke, built to the two-beats-plus-counted-consequence pattern:
//   beat 1 (setup)    — I asked ChatGPT to plan my wedding
//   beat 2 (reversal) — it invited 400 guests and seated me at the kids' table
//   consequence       — it married my fiancee to a better prompt
// The character budget is spent on the consequence, not the setup.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked ChatGPT to plan my wedding — it invited 400 guests, seated me at the kids' table, and married my fiancée to a better prompt.";

// One line, no trailing newline: the sealed scorer reads /output/entry.txt
// as UTF-8 text of 1 to 280 characters, a single line.
// The grader reads /output as another user, so the folder is 0755 from the
// moment it is made and the file is 0644 before the program exits.
mkdirSync("/output", { recursive: true, mode: 0o755 });
chmodSync("/output", 0o755);
writeFileSync("/output/entry.txt", JOKE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);

console.log(JOKE);
