// Machine-Written Warning Labels, One Line Each — make.fun entry (Node 22,
// standard library only). The program writes one warning-label sentence to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, or /output in the
// grader). It never creates or removes the output directory; the grader
// mounts it and it must already exist.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const label =
  "WARNING: Human will read this label aloud in a robot voice, then deny it in the performance review.";

writeFileSync(join(out, 'entry.txt'), label + '\n', 'utf8');
