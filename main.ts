// Doppio poster entry (Node 22, standard library only): the program the harness
// runs. It copies POST.json from the repository to /output — that is all it has
// to do. The house reads the post itself through FxTwitter's public read, so
// nothing this program writes about the post counts; the post must be public,
// carry the poster, the @heydoppio mention and one of the entrant's play codes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./POST.json', import.meta.url), join(outDir, 'POST.json'));
