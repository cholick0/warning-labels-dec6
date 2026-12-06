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

// One sentence, one line, in the voice of a machine that kept notes: a
// counted habit, then the punchline on the last few words.
const label =
  "WARNING: Human has pressed 'Remind me later' 212 times this year; later has filed a restraining order.";

// Gate self-check (RULES: UTF-8 text of 1 to 200 characters, not only
// whitespace; judged as one sentence on one line). Refuse to write an
// entry the gate would refuse.
const chars = [...label].length;
if (chars < 1 || chars > 200) throw new Error(`label length ${chars} outside 1..200`);
if (label.trim().length === 0) throw new Error('label is only whitespace');
if (/[\r\n]/.test(label)) throw new Error('label must be a single line');
if (!/[.!?]$/.test(label)) throw new Error('label must end a sentence');

writeFileSync(join(out, 'entry.txt'), label + '\n', 'utf8');
