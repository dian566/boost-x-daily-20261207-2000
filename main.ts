// Entry for make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261207-2000): it copies POSTS.json from the repository
// root to /output/POSTS.json, where the gate reads it. That is all the
// program has to do. The entry is the posts themselves: up to 4 posts of
// our own on X (@CUNGYIOOOO), each quoting one of make.fun's newest posts
// on x.com/makefunai (pool from floor post 2129538928789303646 on), with
// make.fun / @makefunai and our play code in each post's own words.
// POSTS.json names our posts; the house reads their reposts, quotes and
// likes from X. Nothing this program writes about the posts is scored.
//
// Node 22, standard library only. Outside the grader's container,
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
