#!/usr/bin/env node
// Shrinks a screenshot the way ReUI's public thumbnails seem to have been made from theirs, so
// that a render of a replica can be compared with the thumbnail of the theme that has no
// full-size reference:
//
//   node tools/shrink.mjs <in.png> <out.png> <width>x<height>
//
// The filter is bicubic (Catmull-Rom) and widens with the reduction, as an anti-aliased
// resampling does. The public thumbnails are 1080x720 and match a 1440x960 capture taken with
// `--scale 2` shrunk to that size to within about 0.15 luma levels, but the usual filters all
// come that close, so the thumbnails' own filter is not known and thin lines come out the same
// only to within a few levels. Shrink a render of the dark theme too: its difference from the
// dark thumbnail shows how much of a difference is the shrinking itself.
import { readPng, writePng } from "./png.mjs";

const [input, output, size] = process.argv.slice(2);
if (!input || !output || !/^\d+x\d+$/.test(size ?? "")) {
  console.error("usage: shrink.mjs <in.png> <out.png> <width>x<height>");
  process.exit(1);
}
const [width, height] = size.split("x").map(Number);
const source = readPng(input);
if (width > source.width || height > source.height) {
  console.error("shrinking only: the result would be larger than the image");
  process.exit(1);
}

/** Weight of a sample that lies `distance` filter widths away (Catmull-Rom). */
const cubic = (distance) => {
  const d = Math.abs(distance);
  if (d < 1) return 1.5 * d * d * d - 2.5 * d * d + 1;
  if (d < 2) return -0.5 * d * d * d + 2.5 * d * d - 4 * d + 2;
  return 0;
};

/** For every pixel of the result along one axis, the pixels of the source it is made of and their
 * weights. A filter that reaches two pixels when it moves by one reaches further when it moves
 * by more, so that none of the source is skipped. */
function plan(from, to) {
  const scale = to / from;
  const reach = 2 / scale;
  return Array.from({ length: to }, (_, index) => {
    const centre = (index + 0.5) / scale;
    const weights = new Map();
    for (let pixel = Math.ceil(centre - reach - 0.5); pixel < centre + reach - 0.5; pixel++) {
      // Beyond the edge the image is taken to continue with its last pixel.
      const key = Math.min(from - 1, Math.max(0, pixel));
      weights.set(key, (weights.get(key) ?? 0) + cubic(((centre - (pixel + 0.5)) / reach) * 2));
    }
    const total = [...weights.values()].reduce((sum, value) => sum + value, 0);
    return [...weights].map(([pixel, weight]) => [pixel, weight / total]);
  });
}

const clamp = (value) => Math.max(0, Math.min(255, Math.round(value)));

// The source may carry an alpha channel, which the result does not need.
const data = Buffer.alloc(source.width * source.height * 3);
for (let index = 0; index < source.width * source.height; index++) {
  for (let channel = 0; channel < 3; channel++) data[index * 3 + channel] = source.pixels[index * source.channels + channel];
}

// Two passes: every line along the width, then every column of that along the height.
const midway = Buffer.alloc(width * source.height * 3);
const horizontal = plan(source.width, width);
for (let y = 0; y < source.height; y++) {
  for (const [x, pixels] of horizontal.entries()) {
    for (let channel = 0; channel < 3; channel++) {
      let value = 0;
      for (const [pixel, weight] of pixels) value += weight * data[(y * source.width + pixel) * 3 + channel];
      midway[(y * width + x) * 3 + channel] = clamp(value);
    }
  }
}
const rgb = Buffer.alloc(width * height * 3);
for (const [y, pixels] of plan(source.height, height).entries()) {
  for (let x = 0; x < width; x++) {
    for (let channel = 0; channel < 3; channel++) {
      let value = 0;
      for (const [row, weight] of pixels) value += weight * midway[(row * width + x) * 3 + channel];
      rgb[(y * width + x) * 3 + channel] = clamp(value);
    }
  }
}
writePng(output, width, height, rgb);
console.log(`${output} (${width}x${height}, from ${source.width}x${source.height})`);
