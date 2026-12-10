/**
 * Regenerates the static brand files in /public from the source iconmark in
 * public/brand/logo-mark.svg (the charkha, from the Bullah Labs brand kit,
 * "Logo files without spacing/Bullah Labs_01.svg"):
 *
 *   public/brand/logo-mark.png        512, iconmark on a Soft Blush plate
 *   public/brand/logo-mark-ring.png   512, same with a Dusty Rose ring (favicon frame B)
 *   public/icon.png (512), public/icon-192.png, public/icon-64.png, public/icon-64-ring.png
 *   public/apple-icon.png (180)
 *
 * The iconmark's light details (outer petals, ring, centre) are knocked out
 * of the artwork, so they take the plate colour. Soft Blush matches the
 * guideline's light treatment.
 *
 * Colours come from src/styles/colors.ts, loaded with Node's type stripping.
 *
 * Run after replacing the artwork or changing the colours:
 *   node --experimental-strip-types scripts/build-brand-assets.mjs
 */
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

import { hex } from '../src/styles/colors.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(root, 'public/brand/logo-mark.svg');

/** Dusty Rose. */
const RING = hex('brand');
/** Soft Blush. */
const PLATE = hex('background');

const source = await readFile(SOURCE, 'utf8');
const viewBox = source.match(/viewBox="([^"]+)"/)?.[1];
const body = source.match(/<svg[^>]*>([\s\S]*)<\/svg>/)?.[1];
if (!viewBox || !body) throw new Error(`Could not read ${SOURCE}`);
const [, , vbW, vbH] = viewBox.split(/\s+/).map(Number);

/** The iconmark centred on a blush plate, inset so it clears icon masks. */
function plate(size, { ring = false } = {}) {
  const inset = size * 0.1;
  const inner = size - inset * 2;
  const scale = inner / Math.max(vbW, vbH);
  const dx = (size - vbW * scale) / 2;
  const dy = (size - vbH * scale) / 2;
  const width = Math.max(2, Math.round(size / 16));
  const half = width / 2;
  const ringRect = ring
    ? `<rect x="${half}" y="${half}" width="${size - width}" height="${size - width}" fill="none" stroke="${RING}" stroke-width="${width}"/>`
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${PLATE}"/>
  <g transform="translate(${dx} ${dy}) scale(${scale})">${body}</g>
  ${ringRect}
</svg>`;
  return sharp(Buffer.from(svg), { density: 300 }).resize(size, size);
}

const plain = {
  'public/brand/logo-mark.png': 512,
  'public/icon.png': 512,
  'public/icon-192.png': 192,
  'public/icon-64.png': 64,
  'public/apple-icon.png': 180,
};
for (const [file, size] of Object.entries(plain)) {
  await plate(size).png().toFile(join(root, file));
}

const ringed = {
  'public/brand/logo-mark-ring.png': 512,
  'public/icon-64-ring.png': 64,
};
for (const [file, size] of Object.entries(ringed)) {
  await plate(size, { ring: true }).png().toFile(join(root, file));
}

console.log('Brand assets written.');
