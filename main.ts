// The One-Sentence Office Joke-Off — entry program.
//
// Writes exactly one original office-life joke, one sentence, under
// 200 characters, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The joke is written from scratch for this competition: the fire drill
// reframed as the one meeting that actually works.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "The fire drill is the only meeting where everyone shows up on time, leaves together, and nobody asks for the slides.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate guard: the entry must be 1-199 characters, a single sentence.
// Fail loudly instead of writing an invalid artifact.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`entry is ${JOKE.length} characters, must be 1-199`);
}
if (JOKE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
