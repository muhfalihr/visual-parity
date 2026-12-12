#!/usr/bin/env node
// Fits the typography of a text against the reference screenshot: every combination of size,
// weight and letter-spacing is set on the page and scored, on several lines at once (one region
// per line), so a value is chosen on all of them together instead of on one:
//
//   node tools/textfit.mjs <reference.png> <url> <selector> "<x,y,w,h;x,y,w,h;...>" "<sizes>" "<weights>" ["<trackings>"] ["<extra declarations>"] [--size 1440x900] [--top 25]
//
// The lists are comma-separated; the trackings default to 0; the extra declarations are appended
// to the style of the element (a line height, for instance). Each region is one line of the text
// in both images, with its background colour in its top-left pixel. Three numbers come out per
// combination:
//   score  mean absolute luma difference over all regions (0: identical)
//   ink    ink of the replica over ink of the reference (1: the same weight)
//   words  how far apart, in pixels and summed over every word of every region, the start and the
//          end of each word are in the two images ("n" when they do not cut into as many words)
//
// Choose by words first (size and letter-spacing settle where each word ends), then by ink (the
// weight), and take the score last: it also depends on how the glyphs are anti-aliased, which no
// style sheet decides. The page has to be served (npm run dev or npm run preview) and may not
// change while this runs.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { openPage } from "./cdp.mjs";
import { readPng, pixel, hex, words } from "./png.mjs";

const USAGE =
  "usage: textfit.mjs <reference.png> <url> <selector> \"<x,y,w,h;x,y,w,h;...>\" \"<sizes>\" \"<weights>\" [\"<trackings>\"] [\"<extra declarations>\"] [--size 1440x900] [--top 25]";

const args = process.argv.slice(2);
/** Takes an option and its value out of the arguments. */
const option = (name, fallback) => {
  const at = args.indexOf(name);
  if (at === -1) return fallback;
  const [value] = args.splice(at + 1, 1);
  args.splice(at, 1);
  return value;
};
const [width, height] = option("--size", "1440x900").split("x").map(Number);
const shown = Number(option("--top", 25));
const [reference, url, selector, regionList, sizeList, weightList, trackingList = "0", extra = ""] = args;
if (!weightList) {
  console.error(USAGE);
  process.exit(1);
}

const regions = regionList.split(";").map((region) => region.split(",").map(Number));
const referenceImage = readPng(reference);
const luma = (p) => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
const shot = path.join(os.tmpdir(), `vp-textfit-${process.pid}.png`);

const page = await openPage(url, { width, height, wait: 600 });
const results = [];
try {
  for (const size of sizeList.split(",")) {
    for (const weight of weightList.split(",")) {
      for (const tracking of trackingList.split(",")) {
        const declaration = `font-size:${size}px;font-weight:${weight};letter-spacing:${tracking}px;${extra}`;
        await page.evaluate(
          ([selector, declaration]) => {
            document.querySelectorAll(selector).forEach((element) => {
              element.removeAttribute("style");
              element.style.cssText = declaration;
            });
          },
          [selector, declaration]
        );
        // A style sheet may animate between two states; the transition has to be over.
        await page.wait(100);
        await page.screenshot(shot);
        const replicaImage = readPng(shot);

        let sum = 0;
        let referenceInk = 0;
        let replicaInk = 0;
        let count = 0;
        let worst = 0;
        let drift = 0;
        let asMany = true;
        for (const [x, y, w, h] of regions) {
          const background = hex(pixel(referenceImage, x, y));
          const base = luma(pixel(referenceImage, x, y));
          let regionSum = 0;
          for (let row = y; row < y + h; row++) {
            for (let col = x; col < x + w; col++) {
              const a = luma(pixel(referenceImage, col, row));
              const b = luma(pixel(replicaImage, col, row));
              const difference = Math.abs(a - b);
              sum += difference;
              regionSum += difference;
              referenceInk += Math.abs(a - base);
              replicaInk += Math.abs(b - base);
            }
          }
          count += w * h;
          worst = Math.max(worst, regionSum / (w * h));
          const before = words(referenceImage, x, y, w, h, background, 24, 2);
          const after = words(replicaImage, x, y, w, h, background, 24, 2);
          if (before.length !== after.length) asMany = false;
          else for (let i = 0; i < before.length; i++) drift += Math.abs(before[i][0] - after[i][0]) + Math.abs(before[i][1] - after[i][1]);
        }
        results.push({
          size,
          weight,
          tracking,
          score: sum / count,
          worst,
          ink: replicaInk / referenceInk,
          words: asMany ? drift : Infinity,
        });
      }
    }
  }
} finally {
  await page.close();
  fs.rmSync(shot, { force: true });
}

const row = (r) =>
  `${r.size.padStart(6)} ${r.weight.padStart(7)} ${r.tracking.padStart(8)}  ${r.score.toFixed(4)}  ${r.worst.toFixed(3)}  x${r.ink.toFixed(3)}  ${
    Number.isFinite(r.words) ? r.words : "n"
  }`;
const table = (title, list) => {
  console.log(`\n${title}`);
  console.log("  size  weight  tracking   score   worst    ink  words");
  for (const r of list) console.log(row(r));
};
table(`best mean difference of ${results.length} combinations`, [...results].sort((p, q) => p.score - q.score).slice(0, shown));
table(
  "closest words, then ink nearest to 1",
  [...results]
    .sort(
      (p, q) =>
        (p.words - q.words) || Math.abs(p.ink - 1) - Math.abs(q.ink - 1) || p.score - q.score || p.worst - q.worst
    )
    .slice(0, shown)
);
