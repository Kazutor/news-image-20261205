// THE WORLD TODAY — Saturday 5 December 2026.
// A news-image entry: the image is entry.png beside this file, and this
// program copies it to the output directory the grader provides.
// Runs on Node 22 with the standard library only, no network.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);

if (!existsSync(source)) {
  throw new Error('entry.png is missing from the repository');
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));

// Self-check against the gate's limits (PNG, at most 1 MiB, at most
// 1024 by 1024 pixels): read the copied file back and fail loudly if
// it is past any of them, so a bad image never slips through silently.
const written = join(outDir, 'entry.png');
const bytes = readFileSync(written);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((v, i) => bytes[i] === v)) {
  throw new Error('entry.png is not a PNG file');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const size = statSync(written).size;
if (size > 1048576) throw new Error(`entry.png is ${size} bytes (max 1048576)`);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
}
console.log(`wrote entry.png (${size} bytes, ${width}x${height})`);
