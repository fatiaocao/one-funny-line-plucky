// Entry for make.fun's "One Funny Line".
//
// The whole entry is one line, kept below as a constant: an activity
// log in which a fitness watch credits its owner with 2,000 calories
// and 14,203 steps while it sat on its charger guarding the biscuit
// tin. This program's only job is to
// write those exact bytes to /output/entry.txt, so every run -- the
// grader's included -- produces the identical file. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Activity log, Tuesday: my watch logged 2,000 calories burned and 14,203 steps — a personal best for a device that sat on its charger from 9:02 to 17:58, guarding the biscuit tin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 200 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} characters, outside 1..200`);
}
