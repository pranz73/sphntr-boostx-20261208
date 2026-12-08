// Boost-posts entry program (Node 22, standard library only).
// The entry itself is the list of X posts in POSTS.json; this program simply
// copies that file to the output directory and exits 0, deterministically.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const parsed: unknown = JSON.parse(readFileSync(join(sourceDir, 'POSTS.json'), 'utf8'));
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json must list between 1 and 4 post addresses');
  }
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`failed to copy POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}
