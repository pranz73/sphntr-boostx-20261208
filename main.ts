// Boost-posts entry program (Node 22, standard library only).
// The entry itself is the list of X posts in POSTS.json; this program simply
// copies that file to the output directory and exits 0, deterministically.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`failed to copy POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}
