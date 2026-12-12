#!/usr/bin/env node
// Small dependency-free PNG helper for visual QA of the replicas: read a screenshot, sample the
// colors at given points, and write a cropped, enlarged copy of a region so details can be seen.
//
//   node png.mjs size   <image.png>
//   node png.mjs sample <image.png> <x,y> [<x,y> ...]              colors at points (hex)
//   node png.mjs crop   <image.png> <x,y,w,h> <scale> <out.png>     enlarged crop
//   node png.mjs scanx  <image.png> <y> [x0 x1]                      colour runs along a row
//   node png.mjs scany  <image.png> <x> [y0 y1]                      colour runs along a column
//   node png.mjs hist   <image.png> <x,y,w,h> [n]                   most frequent colours in a region
//   node png.mjs ink    <image.png> <x,y,w,h> [bg] [tolerance]      ink box of what is drawn on bg
//   node png.mjs words  <image.png> <x,y,w,h> [bg] [tolerance] [gap]  where each word of a text line starts and ends
//   node png.mjs bands  <image.png> <x,y,w,h> [bg] [tolerance]      runs of rows with ink, each with its x range
//   node png.mjs dump   <image.png> <x,y,w,h>                       region drawn as text, one char per pixel
//   node png.mjs bar    <image.png> <x,y,w,h> [bg] [tolerance]      ink count per column, as one line
//   node png.mjs grid   <image.png> <x,y,w,h> [bg]                  luma above the background, one number per pixel
//
// `dump` and `pxdiff.mjs` show a shape; `grid` shows how solid each pixel is, so two renders of the
// same corner or glyph can be compared number by number (run it once per image).
//
// Reads 8-bit RGB/RGBA, non-interlaced PNG (what headless browsers write).
import fs from "node:fs";
import zlib from "node:zlib";
import { pathToFileURL } from "node:url";

function readPng(file) {
  const buf = fs.readFileSync(file);
  const sig = buf.subarray(0, 8).toString("hex");
  if (sig !== "89504e470d0a1a0a") throw new Error(`${file} is not a PNG`);
  let pos = 8;
  let width;
  let height;
  let type;
  const idat = [];
  while (pos < buf.length) {
    const length = buf.readUInt32BE(pos);
    const name = buf.subarray(pos + 4, pos + 8).toString("latin1");
    const data = buf.subarray(pos + 8, pos + 8 + length);
    if (name === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      const depth = data[8];
      type = data[9];
      if (depth !== 8 || data[12] !== 0) throw new Error(`unsupported PNG: ${depth}-bit, interlace ${data[12]}`);
    } else if (name === "IDAT") idat.push(data);
    else if (name === "IEND") break;
    pos += 12 + length;
  }
  const channels = { 2: 3, 6: 4, 0: 1, 4: 2 }[type];
  if (!channels) throw new Error(`unsupported PNG color type ${type}`);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const pixels = Buffer.alloc(height * stride);
  const paeth = (a, b, c) => {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
  };
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const left = x >= channels ? pixels[y * stride + x - channels] : 0;
      const up = y ? pixels[(y - 1) * stride + x] : 0;
      const corner = y && x >= channels ? pixels[(y - 1) * stride + x - channels] : 0;
      const value = line[x];
      const out =
        filter === 0 ? value
        : filter === 1 ? value + left
        : filter === 2 ? value + up
        : filter === 3 ? value + ((left + up) >> 1)
        : value + paeth(left, up, corner);
      pixels[y * stride + x] = out & 255;
    }
  }
  return { width, height, channels, pixels };
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (data) => {
  let crc = 0xffffffff;
  for (const byte of data) crc = crcTable[(crc ^ byte) & 255] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
};

/** Writes an RGB PNG from a buffer of width*height*3 bytes. */
function writePng(file, width, height, rgb) {
  const chunk = (name, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(name, "latin1"), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
  };
  const raw = Buffer.alloc(height * (width * 3 + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (width * 3 + 1)] = 0;
    rgb.copy(raw, y * (width * 3 + 1) + 1, y * width * 3, (y + 1) * width * 3);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 2;
  fs.writeFileSync(
    file,
    Buffer.concat([
      Buffer.from("89504e470d0a1a0a", "hex"),
      chunk("IHDR", header),
      chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
      chunk("IEND", Buffer.alloc(0)),
    ])
  );
}

const pixel = (img, x, y) => {
  if (x < 0 || y < 0 || x >= img.width || y >= img.height) {
    throw new RangeError(`pixel (${x}, ${y}) is outside the ${img.width}x${img.height} image`);
  }
  const i = y * img.width * img.channels + x * img.channels;
  if (img.channels === 1) return [img.pixels[i], img.pixels[i], img.pixels[i]];
  if (img.channels === 2) return [img.pixels[i], img.pixels[i], img.pixels[i]];
  return [img.pixels[i], img.pixels[i + 1], img.pixels[i + 2]];
};
const hex = ([r, g, b]) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");

// Prints the colour runs along one row (scanx) or one column (scany), e.g. `scanx a.png 108` or
// `scany a.png 120 0 400`. Edges between runs are where borders, paddings and row heights sit.
function scan(img, fixed, from, to, alongX) {
  const at = (n) => (alongX ? pixel(img, n, fixed) : pixel(img, fixed, n));
  const label = (n) => (alongX ? `x=${n}` : `y=${n}`);
  let start = from;
  let color = at(from);
  for (let n = from + 1; n <= to + 1; n++) {
    const next = n <= to ? at(n) : null;
    if (next && hex(next) === hex(color)) continue;
    console.log(`${label(start).padEnd(9)}-${label(n - 1).padEnd(8)} ${String(n - start).padStart(5)}  ${hex(color)}`);
    if (!next) break;
    start = n;
    color = next;
  }
}

// Lists the most frequent colours inside a region: the first is usually the background and the next
// ones the fill of whatever is drawn there (text core colour, dot colour, border, ...).
function histogram(img, x, y, w, h, top) {
  const counts = new Map();
  for (let row = y; row < y + h; row++) {
    for (let col = x; col < x + w; col++) {
      const key = hex(pixel(img, col, row));
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return [...counts].sort((a, b) => b[1] - a[1]).slice(0, top);
}

// Counts, per row (and per column), the pixels of a region that differ from a background colour.
// The rows with a high count are the core of the text or icon, the sparse ones its ascenders and
// descenders, so this gives the ink box of whatever is drawn there.
function profile(img, x, y, w, h, background, tolerance) {
  const bg = background.match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16));
  const rows = [];
  const cols = [];
  for (let dy = 0; dy < h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const [r, g, b] = pixel(img, x + dx, y + dy);
      if (Math.max(Math.abs(r - bg[0]), Math.abs(g - bg[1]), Math.abs(b - bg[2])) <= tolerance) continue;
      rows.push(dy);
      cols.push(dx);
    }
  }
  const span = (list) => {
    if (!list.length) return "none";
    let min = Infinity;
    let max = -Infinity;
    for (const value of list) {
      if (value < min) min = value;
      if (value > max) max = value;
    }
    return `${min}..${max} (${list.length} px)`;
  };
  return { rows: span(rows), cols: span(cols) };
}

// Lists the horizontal bands of ink in a region: each run of rows that differ from the background
// colour, with the x range of its ink. The lines of a text column, their height and their spacing
// can be read off this way without a crop.
function bands(img, x, y, w, h, background, tolerance) {
  const bg = background.match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16));
  const extents = [];
  for (let dy = 0; dy < h; dy++) {
    let min = Infinity;
    let max = -Infinity;
    for (let dx = 0; dx < w; dx++) {
      const [r, g, b] = pixel(img, x + dx, y + dy);
      if (Math.max(Math.abs(r - bg[0]), Math.abs(g - bg[1]), Math.abs(b - bg[2])) <= tolerance) continue;
      if (dx < min) min = dx;
      if (dx > max) max = dx;
    }
    extents.push(min === Infinity ? null : [min, max]);
  }
  let start = -1;
  for (let dy = 0; dy <= h; dy++) {
    const hasInk = dy < h && extents[dy];
    if (hasInk && start === -1) start = dy;
    if (!hasInk && start !== -1) {
      let min = Infinity;
      let max = -Infinity;
      for (let row = start; row < dy; row++) {
        min = Math.min(min, extents[row][0]);
        max = Math.max(max, extents[row][1]);
      }
      console.log(`y=${y + start}..${y + dy - 1} (${String(dy - start).padStart(3)} rows)  x=${x + min}..${x + max}`);
      start = -1;
    }
  }
}

// Where each word of a line of text starts and ends: a run of columns with ink, cut at `gap` empty
// columns in a row. A reference and a replica are compared word by word this way, which tells a
// right size and letter-spacing from a right weight better than the mean difference of the pixels
// does (that one also depends on how the glyphs are anti-aliased).
function words(img, x, y, w, h, background, tolerance, gap) {
  const bg = background.match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16));
  const inked = [];
  for (let dx = 0; dx < w; dx++) {
    let ink = false;
    for (let dy = 0; dy < h && !ink; dy++) {
      const [r, g, b] = pixel(img, x + dx, y + dy);
      ink = Math.max(Math.abs(r - bg[0]), Math.abs(g - bg[1]), Math.abs(b - bg[2])) > tolerance;
    }
    inked.push(ink);
  }
  const spans = [];
  let start = -1;
  let empty = 0;
  for (let dx = 0; dx <= w; dx++) {
    if (dx < w && inked[dx]) {
      if (start === -1) start = dx;
      empty = 0;
    } else if (start !== -1 && ++empty >= gap) {
      spans.push([x + start, x + dx - empty + 1]);
      start = -1;
    }
  }
  if (start !== -1) spans.push([x + start, x + w]);
  return spans;
}

// Draws a small region as text (one character per pixel, darker pixels first) to see the exact
// shape of an icon, a corner or a glyph without opening an image viewer.
const RAMP = " .:-=+*#%@";
function dump(img, x, y, w, h) {
  for (let row = y; row < y + h; row++) {
    let line = `${String(row).padStart(4)} `;
    for (let col = x; col < x + w; col++) {
      const [r, g, b] = pixel(img, col, row);
      const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      line += RAMP[Math.min(RAMP.length - 1, Math.round(luma * (RAMP.length - 1)))];
    }
    console.log(line);
  }
}

// Prints a region as numbers: the luma of each pixel above (or below) the background colour, so the
// coverage of an anti-aliased corner or a glyph stem can be compared between two screenshots.
function grid(img, x, y, w, h, background) {
  const [br, bgc, bb] = background.match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16));
  const bg = 0.2126 * br + 0.7152 * bgc + 0.0722 * bb;
  for (let row = y; row < y + h; row++) {
    let line = `${String(row).padStart(5)} `;
    for (let col = x; col < x + w; col++) {
      const [r, g, b] = pixel(img, col, row);
      line += Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b - bg).toString().padStart(4);
    }
    console.log(line);
  }
  console.log(`${"".padEnd(5)} ${Array.from({ length: w }, (_, i) => String(x + i).padStart(4)).join("")}   (columns; luma above ${background})`);
}

// Column profile of a region: one character per column with the number of ink pixels in that
// column (0-9, then A for 10 up to F for 15, + beyond). A barcode of where the glyphs sit, which
// tells the gaps between words, icons and their neighbours.
function barcode(img, x, y, w, h, background, tolerance) {
  const bg = background.match(/[0-9a-f]{2}/gi).map((v) => parseInt(v, 16));
  const digits = "0123456789ABCDEF";
  let line = "";
  let rows = "";
  for (let dx = 0; dx < w; dx++) {
    let count = 0;
    for (let dy = 0; dy < h; dy++) {
      const [r, g, b] = pixel(img, x + dx, y + dy);
      if (Math.max(Math.abs(r - bg[0]), Math.abs(g - bg[1]), Math.abs(b - bg[2])) > tolerance) count++;
    }
    line += count > 15 ? "+" : digits[count];
    rows += `${String(x + dx).padStart(4)} ${line[dx]}  ${count}\n`;
  }
  console.log(line);
  return rows;
}

const USAGE =
  "usage: png.mjs size <png> | sample <png> x,y ... | crop <png> x,y,w,h <scale> <out.png> | scanx <png> <y> [x0 x1] | scany <png> <x> [y0 y1] | hist <png> x,y,w,h [n] | ink <png> x,y,w,h [bg] [tolerance] | words <png> x,y,w,h [bg] [tolerance] [gap] | bands <png> x,y,w,h [bg] [tolerance] | bar <png> x,y,w,h [bg] [tolerance] | dump <png> x,y,w,h | grid <png> x,y,w,h [bg]";

function main([mode, file, ...args]) {
  if (!file) {
    console.error(USAGE);
    process.exitCode = 1;
    return;
  }
  const img = readPng(file);
  if (mode === "size") {
    console.log(`${img.width}x${img.height}`);
  } else if (mode === "bar") {
    const [x, y, w, h] = args[0].split(",").map(Number);
    const detail = barcode(img, x, y, w, h, args[1] ?? hex(pixel(img, x, y)), Number(args[2] ?? 24));
    if (args[3] === "detail") process.stdout.write(detail);
  } else if (mode === "bands") {
    const [x, y, w, h] = args[0].split(",").map(Number);
    bands(img, x, y, w, h, args[1] ?? hex(pixel(img, x, y)), Number(args[2] ?? 16));
  } else if (mode === "words") {
    const [x, y, w, h] = args[0].split(",").map(Number);
    const spans = words(img, x, y, w, h, args[1] ?? hex(pixel(img, x, y)), Number(args[2] ?? 24), Number(args[3] ?? 2));
    console.log(spans.map(([start, end]) => `${start}-${end}(${end - start})`).join("  "));
  } else if (mode === "dump") {
    dump(img, ...args[0].split(",").map(Number));
  } else if (mode === "grid") {
    const [x, y, w, h] = args[0].split(",").map(Number);
    grid(img, x, y, w, h, args[1] ?? hex(pixel(img, x, y)));
  } else if (mode === "ink") {
    const [x, y, w, h] = args[0].split(",").map(Number);
    const { rows, cols } = profile(img, x, y, w, h, args[1] ?? hex(pixel(img, x, y)), Number(args[2] ?? 24));
    console.log(`rows y+${rows}   cols x+${cols}`);
  } else if (mode === "hist") {
    const [x, y, w, h] = args[0].split(",").map(Number);
    for (const [color, count] of histogram(img, x, y, w, h, Number(args[1] ?? 6))) {
      console.log(`${color}  ${count}`);
    }
  } else if (mode === "scanx" || mode === "scany") {
    const alongX = mode === "scanx";
    const fixed = Number(args[0]);
    const from = args[1] === undefined ? 0 : Number(args[1]);
    const to = args[2] === undefined ? (alongX ? img.width : img.height) - 1 : Number(args[2]);
    scan(img, fixed, from, to, alongX);
  } else if (mode === "sample") {
    for (const pair of args) {
      const [x, y] = pair.split(",").map(Number);
      console.log(`${x},${y}`.padEnd(12), hex(pixel(img, x, y)));
    }
  } else if (mode === "crop") {
    const [x, y, w, h] = args[0].split(",").map(Number);
    const scale = Number(args[1]);
    const out = Buffer.alloc(w * scale * h * scale * 3);
    for (let row = 0; row < h * scale; row++) {
      for (let col = 0; col < w * scale; col++) {
        const [r, g, b] = pixel(img, x + Math.floor(col / scale), y + Math.floor(row / scale));
        const i = (row * w * scale + col) * 3;
        out[i] = r;
        out[i + 1] = g;
        out[i + 2] = b;
      }
    }
    writePng(args[2], w * scale, h * scale, out);
  } else {
    console.error(USAGE);
    process.exitCode = 1;
  }
}

// The commands above run only when this file is the script; imported, it is just a library.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    // A coordinate outside the image is a slip of the hand, not a stack trace worth reading.
    console.error(error instanceof RangeError ? error.message : error);
    process.exitCode = 1;
  }
}

export { readPng, writePng, pixel, hex, histogram, profile, scan, words };
