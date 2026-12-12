#!/usr/bin/env node
// Compares a replica screenshot with the reference it was built from.
//
//   node tools/diff.mjs <reference.png> <replica.png> [label=x,y,w,h ...] [label=x,y,w,h@dx,dy ...]
//   node tools/diff.mjs <reference.png> <replica.png> --blocks [size=16] [min=8] [count=30]
//
// The score of a region is its mean absolute luma difference, in levels of 0-255: 0 means every
// pixel is identical, a flat surface one level off scores 1. Text hardly ever reaches 0 because
// the anti-aliased edges of its glyphs differ by sub-pixels, so compare the score of a region
// before and after a change rather than against 0.
//
// A region followed by @dx,dy is compared with the same region moved by dx,dy in the replica,
// for a control that sits elsewhere because something before it was deliberately replaced.
//
// `--blocks` lists the squares that differ most, with the coordinates of their top-left corner,
// which is how the places still worth a look are found.
import { readPng, pixel } from "./png.mjs";

const [fileA, fileB, ...rest] = process.argv.slice(2);
if (!fileA || !fileB) {
  console.error("usage: diff.mjs <reference.png> <replica.png> [label=x,y,w,h ...] | --blocks [size] [min] [count]");
  process.exit(1);
}
const [a, b] = [readPng(fileA), readPng(fileB)];
if (a.width !== b.width || a.height !== b.height) {
  console.error(`the images differ in size: ${a.width}x${a.height} and ${b.width}x${b.height}`);
  process.exit(1);
}
const luma = (img, x, y) => {
  const p = pixel(img, x, y);
  return 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
};
const difference = (x0, y0, w, h, dx = 0, dy = 0) => {
  let sum = 0;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) sum += Math.abs(luma(a, x, y) - luma(b, x + dx, y + dy));
  return sum / (w * h);
};

if (rest[0] === "--blocks") {
  const size = Number(rest[1] ?? 16);
  const min = Number(rest[2] ?? 8);
  const count = Number(rest[3] ?? 30);
  const blocks = [];
  let total = 0;
  let covered = 0;
  for (let y = 0; y + size <= a.height; y += size) {
    for (let x = 0; x + size <= a.width; x += size) {
      const score = difference(x, y, size, size);
      total += score * size * size;
      covered += size * size;
      if (score >= min) blocks.push({ x, y, score });
    }
  }
  blocks.sort((p, q) => q.score - p.score);
  console.log(`mean abs difference: ${(total / covered).toFixed(3)} luma levels; blocks of ${size}px scoring ${min} or more: ${blocks.length}`);
  for (const block of blocks.slice(0, count)) {
    console.log(`  x ${String(block.x).padStart(4)}  y ${String(block.y).padStart(4)}  score ${block.score.toFixed(1)}`);
  }
} else {
  console.log(`${"whole image".padEnd(24)} ${difference(0, 0, a.width, a.height).toFixed(3)}`);
  for (const spec of rest) {
    const match = /^([^=]+)=(\d+),(\d+),(\d+),(\d+)(?:@(-?\d+),(-?\d+))?$/.exec(spec);
    if (!match) {
      console.error(`regions are written label=x,y,w,h or label=x,y,w,h@dx,dy, not "${spec}" (the label may not contain "=")`);
      process.exit(1);
    }
    const [, label, ...numbers] = match;
    const [x, y, w, h, dx, dy] = numbers.map((n) => Number(n ?? 0));
    if (x + w > a.width || y + h > a.height || x + dx < 0 || y + dy < 0 || x + dx + w > b.width || y + dy + h > b.height) {
      console.error(`the region ${label} reaches outside the ${a.width}x${a.height} image`);
      process.exit(1);
    }
    console.log(`${label.padEnd(24)} ${difference(x, y, w, h, dx, dy).toFixed(3)}`);
  }
}
