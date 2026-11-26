// What the Elevator Would Say — make.fun bounty
// u-eager-stork-81-9647-what-the-elevator-would-say-90844958
//
// The task: write the funniest one line a talking elevator could say, at
// most 120 characters, in the elevator's own voice. This program writes
// exactly one line to /output/entry.txt — no title, no explanation, no
// trailing newline — and self-checks the sealed gate (UTF-8 text, 1–120
// characters, not only whitespace, a single line) before it exits.
//
// Chosen line (106 characters, one line):
//   "I have one job: up, down, don't drop anyone. You press the button twice like that negotiates with gravity."
//
// Why this line: the first beat is the elevator's whole job in seven
// words — deadpan, instantly elevator, funny on the first read. The second
// beat turns on something every tired passenger has done: pressing the
// button twice, as if the extra press were a negotiation with physics.
// It could come from no other machine, because only an elevator has a
// button people press twice and a job that is literally up, down, and
// not dropping anyone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I have one job: up, down, don't drop anyone. You press the button twice like that negotiates with gravity.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function gateCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`gate failed: entry is ${chars} characters (must be 1-120)`);
  }
  if (!line.trim()) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
  // UTF-8 round-trip: the bytes the grader reads must decode back to this
  // exact line, so a stray unpaired surrogate can never slip through.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("gate failed: entry is not clean UTF-8 text");
  }
}

gateCheck(LINE);

mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the
// reviewed line, or the run fails loudly instead of submitting a drifted entry.
const onDisk = readFileSync(OUTPUT_FILE, "utf8");
if (onDisk !== LINE) {
  throw new Error("round-trip check failed: entry.txt does not match the reviewed line");
}

console.log(`wrote ${[...LINE].length} of max 120 characters to ${OUTPUT_FILE}`);
console.log(LINE);
