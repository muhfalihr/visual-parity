#!/usr/bin/env node
// Finds the Lucide icons that best match the icons in a reference screenshot.
//
//   node tools/icon-match.mjs <reference.png> <x,y,w,h> [x,y,w,h ...] [--size 16] [--stroke 2] [--top 8]
//
// Every Lucide icon is rendered once, at the given size and stroke width, on a black page. Each
// region of the reference is then compared with all of them, moved up to one pixel in every
// direction. A region is the box the icon itself sits in; the two empty pixels around it are read
// as well. The most frequent colour in and around it counts as its background and the brightest
// pixel as its foreground, so the light and the dark theme both work.
//
// The score is the mean difference of ink coverage (0: identical). It stays low only for an icon
// with the same outlines: a wrong icon usually scores well above 0.05.
//
// Unlike the other tools this one uses dependencies of the project (lucide-react, react-dom), so
// run it from the repository root after `npm install`.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as Lucide from "lucide-react";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { openPage } from "./cdp.mjs";
import { readPng, pixel, histogram } from "./png.mjs";

const args = process.argv.slice(2);
/** Takes an option and its value out of the arguments. */
const option = (name, fallback) => {
  const at = args.indexOf(name);
  if (at === -1) return fallback;
  const [value] = args.splice(at + 1, 1);
  args.splice(at, 1);
  return value;
};
const size = Number(option("--size", 16));
const stroke = Number(option("--stroke", 2));
const shown = Number(option("--top", 8));
const [file, ...slots] = args;
if (!file || !slots.length) {
  console.error("usage: icon-match.mjs <reference.png> <x,y,w,h> [x,y,w,h ...] [--size 16] [--stroke 2] [--top 8]");
  process.exit(1);
}

const COLUMNS = 64;
/** Empty space around every icon, in the page and around every region of the reference. */
const PAD = 2;
const cell = size + PAD * 2;
const luma = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

// Aliases render the same outlines; every shape is listed once, under its first name.
const icons = [];
const shapes = new Set();
for (const [name, Icon] of Object.entries(Lucide)) {
  if (!name.endsWith("Icon")) continue;
  let markup;
  try {
    markup = renderToStaticMarkup(createElement(Icon, { size, strokeWidth: stroke }));
  } catch {
    // Not an icon but a helper that merely ends in "Icon".
    continue;
  }
  const shape = markup.slice(markup.indexOf(">") + 1);
  if (shapes.has(shape)) continue;
  shapes.add(shape);
  icons.push({ name: name.slice(0, -4), markup });
}

const pageFile = path.join(os.tmpdir(), `vp-icons-${process.pid}.html`);
const shotFile = path.join(os.tmpdir(), `vp-icons-${process.pid}.png`);
fs.writeFileSync(
  pageFile,
  `<!doctype html><meta charset="utf-8"><style>
    body { margin: 0; background: #000 }
    main { display: grid; grid-template-columns: repeat(${COLUMNS}, ${cell}px); padding: ${PAD}px }
    i { width: ${cell}px; height: ${cell}px; display: flex; align-items: center; justify-content: center; color: #fff }
    svg { display: block }
  </style><main>${icons.map(({ markup }) => `<i>${markup}</i>`).join("")}</main>`
);

let lab;
try {
  const rows = Math.ceil(icons.length / COLUMNS);
  // The page is padded too, so an icon at its edge can still be compared when moved by a pixel.
  const page = await openPage(pathToFileURL(pageFile).href, {
    width: COLUMNS * cell + PAD * 2,
    height: rows * cell + PAD * 2,
    wait: 0,
  });
  try {
    await page.screenshot(shotFile);
  } finally {
    await page.close();
  }
  lab = readPng(shotFile);
} finally {
  fs.rmSync(pageFile, { force: true });
  fs.rmSync(shotFile, { force: true });
}

const hexToRgb = (colour) => colour.match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16));

/** Ink coverage of the reference around a slot, relative to its own background and foreground. */
function referenceInk(img, x, y, w, h) {
  const width = w + PAD * 2;
  const height = h + PAD * 2;
  // The background is the most frequent colour of the window, which it always covers most of.
  const background = luma(hexToRgb(histogram(img, x - PAD, y - PAD, width, height, 1)[0][0]));
  const ink = new Float64Array(width * height);
  let reach = 1;
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      const value = luma(pixel(img, x - PAD + col, y - PAD + row)) - background;
      ink[row * width + col] = value;
      reach = Math.max(reach, Math.abs(value));
    }
  }
  // Ink darker than its background (the light theme) is turned around to compare with white on black.
  const sign = background < 128 ? 1 : -1;
  for (let i = 0; i < ink.length; i++) ink[i] = clamp((sign * ink[i]) / reach, 0, 1);
  return ink;
}

/** The pixel of the lab page at a point; outside the page there is only its black background. */
function labPixel(x, y) {
  if (x < 0 || y < 0 || x >= lab.width || y >= lab.height) return [0, 0, 0];
  return pixel(lab, x, y);
}

/** Ink coverage of icon `index`, moved by (`dx`, `dy`), around the box it sits in. */
function candidateInk(index, w, h, dx, dy) {
  const left = PAD + (index % COLUMNS) * cell;
  const top = PAD + Math.floor(index / COLUMNS) * cell;
  const ink = new Float64Array((w + PAD * 2) * (h + PAD * 2));
  for (let row = 0; row < h + PAD * 2; row++) {
    for (let col = 0; col < w + PAD * 2; col++) {
      ink[row * (w + PAD * 2) + col] = luma(labPixel(left + col - dx, top + row - dy)) / 255;
    }
  }
  return ink;
}

function difference(a, b) {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += Math.abs(a[i] - b[i]);
  return sum / a.length;
}

const reference = readPng(file);
console.log(`${icons.length} distinct Lucide icons at ${size}px, stroke ${stroke}`);
for (const slot of slots) {
  const [x, y, w, h] = slot.split(",").map(Number);
  const target = referenceInk(reference, x, y, w, h);
  const ranked = icons
    .map((icon, index) => {
      let best = { score: Infinity, dx: 0, dy: 0 };
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const score = difference(target, candidateInk(index, w, h, dx, dy));
          if (score < best.score) best = { score, dx, dy };
        }
      }
      return { name: icon.name, ...best };
    })
    .sort((a, b) => a.score - b.score);
  const solid = target.filter((value) => value >= 0.5).length;
  console.log(`\nslot ${slot}  ink ${solid} px above half coverage  (dx, dy: the icon box that fits best)`);
  for (const [rank, icon] of ranked.slice(0, shown).entries()) {
    console.log(`  ${String(rank + 1).padStart(2)}. ${icon.name.padEnd(28)} ${icon.score.toFixed(3)}  dx ${icon.dx}  dy ${icon.dy}`);
  }
}
