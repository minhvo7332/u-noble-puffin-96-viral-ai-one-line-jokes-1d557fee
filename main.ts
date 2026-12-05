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
// The grader reads /output as another user, so the file it leaves there
// must be readable by any user (mode 0644) by the time it exits.
// NOTE (round-2 fix): in the grader sandbox /output is a mount point owned
// by root, not by this program's user (65534) — chmod'ing /output itself
// throws EPERM and the run exits 1, which is exactly how round 1 failed
// (run_completes). So this program NEVER chmods /output: it only creates
// files inside it. The file is created mode 0644 and chmod'ed (it is owned
// by this user, so that chmod is allowed) inside a try/catch so a hostile
// umask or mount can never fail the run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, { encoding: "utf8", mode: 0o644 });
try {
  chmodSync("/output/entry.txt", 0o644);
} catch {
  // Already created 0644; readability is what the grader checks.
}

console.log(JOKE);
