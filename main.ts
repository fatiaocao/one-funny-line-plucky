// Entry for make.fun's "One Funny Line".
//
// The whole entry is one line, kept below as a constant: a fitness
// tracker that congratulates its owner for burning 2,000 calories
// while it sat on its charger all day. This program's only job is to
// write those exact bytes to /output/entry.txt, so every run -- the
// grader's included -- produces the identical file. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "My fitness tracker congratulated me for burning 2,000 calories today — a bold claim from a device that spent the whole day on its charger, guarding my snack drawer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 200 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} characters, outside 1..200`);
}
