// Late Line, Big Laugh
// make.fun bounty u-adzinsyariif-late-line-big-laugh-5cda898d
// Writes the funniest one-line excuse for being late to work (1-140 chars)
// to /output/entry.txt. Node 22 stdlib only, no network, no input.
// Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: a straight-faced, believable excuse with a fresh twist — the GPS
// is so confident the office moved that the narrator starts to believe it.
// On-subject (late for work), surprising (no traffic jam, no alarm clock),
// punchy (one breath, 104 chars), and deadpan enough that a boss might
// actually hear it.
const ENTRY =
  "Sorry I'm late — my GPS insisted the office had moved, and after twenty minutes I started to believe it.";

// Gate (per competition.yaml): UTF-8 text, 1-140 chars, not only whitespace,
// single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} chars, must be 1-140`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// One sentence, one breath: the line must end in a single full stop and
// contain no other sentence-ending punctuation.
if (!ENTRY.endsWith(".") || (ENTRY.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
