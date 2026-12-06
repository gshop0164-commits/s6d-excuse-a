// Excuse A — the wrong twin.
// Node 22, standard library only. Writes one line, at most 140 characters,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line is the excuse a developer blurts out in the first second after
// deleting the production database: plausible, spoken, and a beat late.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse: staging and prod looked identical, and the developer trusted
// the wrong one. Short, spoken, and it lands because every dev has felt it.
const EXCUSE =
  'In my defense, prod and staging were identical twins — I just picked the wrong twin to delete.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const text = EXCUSE.trim();
const chars = [...text].length; // code points, not UTF-16 units: an emoji is 1 char to the gate
if (chars < 1 || chars > 140) {
  throw new Error(`excuse is ${chars} characters, gate needs 1-140`);
}
if (text.includes('\n') || text.includes('\r')) {
  throw new Error('excuse must be a single line');
}
if (/\s/.test(text) === false) {
  throw new Error('excuse must contain more than a single word');
}
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`wrote entry.txt (${chars} chars)`);
