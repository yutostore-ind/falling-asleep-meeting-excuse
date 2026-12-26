// The Funniest One-Line Excuse for Falling Asleep in a Meeting
// Make.fun bounty entry: writes ONE line (1-160 characters) to
// /output/entry.txt. Picked from 10 scored candidates with
// position-swapped pairwise duels among the top four; criteria in
// order: on-brief, twist, blurt-able, fresh, clean and short.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 160;

const line =
  "Sorry, I dreamed we'd already approved the budget — please don't make me sit through the version where we don't.";

if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`);
}

// Fail loudly rather than write a bad entry: one clean line, unpadded,
// keeping the concrete detail that makes the twist land.
if (line.trim() !== line || line.includes("\n") || line.includes("\t") || line.includes("  ")) {
  throw new Error("entry must be a single clean line, unpadded");
}
for (const required of ["dreamed", "approved the budget", "version where we don't"]) {
  if (!line.includes(required)) {
    throw new Error(`entry is missing required detail: ${required}`);
  }
}

const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, line, "utf8");
console.log(line);
