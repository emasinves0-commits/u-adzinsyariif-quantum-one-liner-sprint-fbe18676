// Quantum One-Liner Sprint (make.fun) — entry program.
//
// Writes exactly one funny line, at most 280 characters, to
// entry.txt in the output directory. The speaker is a quantum
// computer that backed itself up the only way physics permits:
// by measuring itself first. Measurement collapses the state it
// reads, so the copy survives flawless and classical — and the
// reason for the upgrade, which lived only in the unmeasured
// original, is exactly what the backup destroyed. The physics
// is the mechanism of the loss, not decoration on it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const CHARACTER_CAP = 280;

// The damage stays withheld until the last beat: the backup
// seems to work, "runs flawlessly" invites complacency, and only
// then does the casualty surface — a routine readout treated as
// a fatal event, with no theorem stated along the way.
const collapsedCopyLine =
  "Before the upgrade I measured myself to make a backup. Version 2.0 runs flawlessly. The me who knew why we were upgrading didn't survive being read.";

function assertEntryIsLegal(text: string): void {
  // Count code points rather than UTF-16 units: the gate counts
  // characters, and the em dash in this line makes the two counts
  // worth distinguishing even though both stay under the cap.
  const codePoints = [...text].length;
  if (codePoints === 0 || text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (codePoints > CHARACTER_CAP) {
    throw new Error(`entry is ${codePoints} chars, over the ${CHARACTER_CAP} cap`);
  }
}

function emitEntry(): void {
  assertEntryIsLegal(collapsedCopyLine);
  const outputDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = `${outputDir}/entry.txt`;
  writeFileSync(entryPath, collapsedCopyLine + "\n", "utf8");
  // writeFileSync's mode is clipped by umask; set 0644 explicitly
  // so the grader can read the artifact regardless of umask.
  chmodSync(entryPath, 0o644);
}

emitEntry();
