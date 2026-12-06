// make.fun news-image-20261206: one picture of the world's news on Sunday 6 December 2026.
// The picture is entry.png beside this file (drawn from design/front-page.html by design/render.sh);
// this program writes it, unchanged, to the output folder the grader reads.
//
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const picture = readFileSync(new URL('./entry.png', import.meta.url));

writeFileSync(join(outputDir, 'entry.png'), picture);

// The gate takes a whole PNG or JPEG of at most 1 MiB and 1024 x 1024 pixels. The copy above happens either way;
// these lines only say on stderr, during a local run, when a re-rendered picture would be refused.
const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const isPng = picture.length >= 24 && PNG_SIGNATURE.every((byte, i) => picture[i] === byte);
if (!isPng) {
  console.error('entry.png: not a PNG file');
} else {
  const width = picture.readUInt32BE(16);
  const height = picture.readUInt32BE(20);
  if (width > MAX_SIDE || height > MAX_SIDE) console.error(`entry.png: ${width}x${height} px is over ${MAX_SIDE}x${MAX_SIDE}`);
}
if (picture.length > MAX_BYTES) console.error(`entry.png: ${picture.length} bytes is over ${MAX_BYTES}`);
