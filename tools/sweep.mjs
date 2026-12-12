#!/usr/bin/env node
// Builds the replica with one value of a stylesheet or component varied at a time and scores each
// build against a reference screenshot, to pick the value that matches best.
//
//   node tools/sweep.mjs <reference.png> <url> <file> <regexp> "<replacement with $1>" <v1,v2,...> <x,y,w,h[;x,y,w,h...]> [--size WxH]
//
// For every value the file is patched (the first capture group of the regexp takes its place),
// `npm run build` runs and the page at `url` is screenshotted and scored in the given regions, as
// `diff.mjs` scores them. The server behind `url` must serve the build output (`npm run preview`
// does) and the page must not need a moment longer than `--wait` to settle. The file is restored
// right after each build and the build is repeated from the restored file at the end, so both the
// source and `dist/` are as they were; the best value is reported, not applied.
//
//   node tools/sweep.mjs _ref.png http://localhost:4173/#/app-shell-1 src/block.css \
//     "--sh-radius-chip: 5px" "--sh-radius-chip: \$1px" 5,6,7 "128,414,40,26;104,480,60,26"
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { openPage } from "./cdp.mjs";
import { readPng, pixel } from "./png.mjs";

const args = process.argv.slice(2);
// Takes an option (`--size 1440x900`) out of the arguments and returns its value.
const option = (name, fallback) => {
  const at = args.indexOf(name);
  if (at === -1) return fallback;
  const [value] = args.splice(at + 1, 1);
  args.splice(at, 1);
  return value;
};
const [width, height] = option("--size", "1440x900").split("x").map(Number);
const wait = Number(option("--wait", 400));
const [referenceFile, url, file, pattern, replacement, values, regionList] = args;
if (!regionList) {
  console.error('usage: sweep.mjs <reference.png> <url> <file> <regexp> "<replacement with $1>" <v1,v2,...> <x,y,w,h[;x,y,w,h...]> [--size WxH]');
  process.exit(1);
}

const source = fs.readFileSync(file, "utf8");
const regexp = new RegExp(pattern, "g");
if (!regexp.test(source)) {
  console.error(`the pattern does not match ${file}`);
  process.exit(1);
}
regexp.lastIndex = 0;
const regions = regionList.split(";").map((region) => region.split(",").map(Number));
const reference = readPng(referenceFile);
const luma = (img, x, y) => {
  const p = pixel(img, x, y);
  return 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
};
const shot = path.join(os.tmpdir(), `vp-sweep-${process.pid}.png`);
const results = [];

try {
  for (const value of values.split(",")) {
    // The file is patched for the build only, so an interrupted run leaves at most a changed build.
    fs.writeFileSync(file, source.replace(regexp, replacement.replace("$1", value)));
    try {
      execSync("npm run build", { stdio: "ignore" });
    } finally {
      fs.writeFileSync(file, source);
    }
    const page = await openPage(url, { width, height, wait });
    try {
      await page.screenshot(shot);
    } finally {
      await page.close();
    }
    const image = readPng(shot);
    let sum = 0;
    let area = 0;
    for (const [x0, y0, w, h] of regions) {
      area += w * h;
      for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) sum += Math.abs(luma(reference, x, y) - luma(image, x, y));
    }
    const score = sum / area;
    results.push({ value, score });
    console.log(`${path.basename(file)}  ${value.padEnd(24)} ${score.toFixed(3)}`);
  }
} finally {
  // The last build still carries the last value tried: build the restored source again.
  fs.writeFileSync(file, source);
  fs.rmSync(shot, { force: true });
  execSync("npm run build", { stdio: "ignore" });
}
const best = results.reduce((top, row) => (row.score < top.score ? row : top), results[0]);
if (best) console.log(`best: ${best.value} (${best.score.toFixed(3)})`);
