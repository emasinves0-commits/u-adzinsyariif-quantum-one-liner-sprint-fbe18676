// Quantum One-Liner Sprint — make.fun entry.
// Writes exactly one funny line (<= 280 characters) to /output/entry.txt.
//
// The joke enacts quantum error correction without naming it: a logical
// qubit survives only because many noisy physical qubits vote, syndrome
// round after syndrome round, on what the one reliable bit is. A near-tie
// vote is therefore not a metaphor for the machine's fragility — it is
// the fragility, and its most mundane casualty is your password.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It takes a thousand noisy copies of me voting to hold one thought together, and this morning we voted 501 to 499 to forget your password.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
