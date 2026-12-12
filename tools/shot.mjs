#!/usr/bin/env node
// Takes a screenshot of a page with headless Edge (or Chrome), for the visual QA of the replicas.
//
//   node tools/shot.mjs <url> <out.png> [--size 1440x900] [--scale 1|2] [--wait 400]
//
// The screenshot is taken once the page has loaded, its fonts are ready and `--wait` real
// milliseconds have passed, so a text is never captured in its fallback typeface. Each run uses a
// throwaway browser profile, so localStorage and cookies never leak between screenshots.
import path from "node:path";

import { openPage } from "./cdp.mjs";
import { readPng } from "./png.mjs";

const [url, out, ...flags] = process.argv.slice(2);
if (!url || !out) {
  console.error("usage: node tools/shot.mjs <url> <out.png> [--size WxH] [--scale 1|2] [--wait ms]");
  process.exit(1);
}

const option = (name, fallback) => {
  const at = flags.indexOf(name);
  return at === -1 ? fallback : flags[at + 1];
};
const [width, height] = option("--size", "1440x900").split("x").map(Number);
const scale = Number(option("--scale", 1));
const wait = Number(option("--wait", 400));

const page = await openPage(url, { width, height, scale, wait });
try {
  await page.screenshot(out);
} finally {
  await page.close();
}
const image = readPng(path.resolve(out));
console.log(`${path.resolve(out)} (${image.width}x${image.height})`);
