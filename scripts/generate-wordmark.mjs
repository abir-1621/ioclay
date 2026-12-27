#!/usr/bin/env node
/**
 * Generates the SVG path data for the "clay" part of the wordmark from Space Grotesk 600,
 * so the logo renders identically everywhere without loading a font.
 * The "i" and "o" are drawn by hand in src/components/brand/Wordmark.tsx as a 1 and a 0.
 * Output: src/components/brand/wordmark-paths.json
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontPath = path.join(root, 'node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff');

const buf = await fs.readFile(fontPath);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const size = 100;
const scale = size / font.unitsPerEm;
const xHeight = font.tables.os2.sxHeight * scale;
const ascender = font.ascender * scale;
const baseline = ascender; // y of baseline in our viewBox

// Layout: [i][o][clay]; leave room on the left for the hand-drawn "io".
const ioWidth = 78;
const p = font.getPath('clay', ioWidth, baseline, size, { kerning: true });
const bb = p.getBoundingBox();
const out = {
  d: p.toPathData(2),
  xHeight: +xHeight.toFixed(2),
  baseline: +baseline.toFixed(2),
  ascender: +ascender.toFixed(2),
  clayBox: { x1: +bb.x1.toFixed(2), y1: +bb.y1.toFixed(2), x2: +bb.x2.toFixed(2), y2: +bb.y2.toFixed(2) },
};
await fs.writeFile(path.join(root, 'src/components/brand/wordmark-paths.json'), JSON.stringify(out, null, 2) + '\n');
console.log(out.xHeight, out.baseline, out.clayBox);
