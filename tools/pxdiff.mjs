#!/usr/bin/env node
// Side-by-side pixel dumps of the same region in two screenshots (reference and replica), to
// compare a corner, an icon or a glyph without opening an image viewer.
//
//   node tools/pxdiff.mjs <a.png> <b.png> <x,y,w,h> [tolerance] [bg]
//
// Each pixel becomes a character: " " no ink, "." faint, "+" mid, "#" solid; tolerance is how far a
// pixel may differ from the background (default: taken from the first pixel of a.png) to count as
// ink. Prints a.png, then b.png, then a diff where "x" marks pixels that differ in ink.
import { readPng, pixel, hex } from "./png.mjs";

const [fileA, fileB, region, toleranceArg, background] = process.argv.slice(2);
if (!fileA || !fileB || !region) {
  console.error("usage: pxdiff.mjs <a.png> <b.png> <x,y,w,h> [tolerance] [bg]");
  process.exit(1);
}
const [x, y, w, h] = region.split(",").map(Number);
const a = readPng(fileA);
const b = readPng(fileB);
const bg = (background ?? hex(pixel(a, x, y))).match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16));
const tolerance = Number(toleranceArg ?? 24);

const level = (img, col, row) => {
  if (col >= img.width || row >= img.height) return -1;
  const [r, g, bl] = pixel(img, col, row);
  return Math.max(Math.abs(r - bg[0]), Math.abs(g - bg[1]), Math.abs(bl - bg[2]));
};
const mark = (value) => (value < 0 ? "?" : value <= tolerance ? " " : value < 64 ? "." : value < 160 ? "+" : "#");

const rows = [[], [], []];
for (let dy = 0; dy < h; dy++) {
  let lineA = `${String(y + dy).padStart(4)} `;
  let lineB = `${String(y + dy).padStart(4)} `;
  let diff = "     ";
  for (let dx = 0; dx < w; dx++) {
    const va = level(a, x + dx, y + dy);
    const vb = level(b, x + dx, y + dy);
    const ma = mark(va);
    const mb = mark(vb);
    lineA += ma;
    lineB += mb;
    diff += ma === mb ? (ma === " " ? " " : "·") : "x";
  }
  rows[0].push(lineA);
  rows[1].push(lineB);
  rows[2].push(diff);
}
console.log(`a: ${fileA}   bg ${hex(bg)}   tolerance ${tolerance}`);
console.log(rows[0].join("\n"));
console.log(`b: ${fileB}`);
console.log(rows[1].join("\n"));
console.log("diff (x = ink differs, · = same ink)");
console.log(rows[2].join("\n"));
