#!/usr/bin/env node
// Re-saves an image that the browser can read but tools/png.mjs cannot (webp, avif) as a PNG of
// its natural size. ReUI's public thumbnails are webp; this is how they become readable:
//
//   node tools/read-image.mjs <source> <out.png>
//
// The image is shown by the browser on a page of its own and captured at exactly its size, so
// the PNG holds what the browser made of the file, colours included.
import path from "node:path";
import { pathToFileURL } from "node:url";

import { openPage } from "./cdp.mjs";

const [source, out] = process.argv.slice(2);
if (!source || !out) {
  console.error("usage: read-image.mjs <source> <out.png>");
  process.exit(1);
}

const page = await openPage(pathToFileURL(path.resolve(source)).href, { width: 1080, height: 720, wait: 800 });
try {
  // The browser shows a bare image centred on a dark page; its own size is read off the element.
  const [width, height] = await page.evaluate(() => {
    const image = document.querySelector("img");
    return [image.naturalWidth, image.naturalHeight];
  });
  await page.setViewport(width, height);
  await page.evaluate(() => {
    document.body.style.margin = "0";
    document.querySelector("img").style.margin = "0";
  });
  await page.wait(300);
  await page.screenshot(out);
  console.log(`${path.resolve(out)} (${width}x${height})`);
} finally {
  await page.close();
}
