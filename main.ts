// Entry program for news-image-20261128 (Node 22, standard library only).
// The image beside this file, entry.png, is a 1024x1024 front page summing up
// Saturday 28 November 2026. The program copies it to the output directory
// unchanged, so both grader runs write identical bytes.

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(source, join(outDir, 'entry.png'));

// Local gate check: report any limit the picture is past (the grader's gate
// refuses a picture beyond 1 MiB or 1024x1024 pixels).
const MAX_BYTES = 1048576;
const MAX_DIM = 1024;
const bytes = statSync(source).size;
const head = readFileSync(source).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47 &&
  head.toString('ascii', 12, 16) === 'IHDR';
if (!isPng) {
  console.error('entry.png: not a PNG');
} else {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (bytes > MAX_BYTES) console.error(`entry.png: ${bytes} bytes (max ${MAX_BYTES})`);
  if (width > MAX_DIM || height > MAX_DIM) {
    console.error(`entry.png: ${width}x${height} pixels (max ${MAX_DIM}x${MAX_DIM})`);
  }
}
