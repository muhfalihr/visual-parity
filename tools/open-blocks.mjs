// Lists the blocks of the master inventory that nobody has taken yet, in inventory order.
//
//   node tools/open-blocks.mjs [P1|P2|P3|P4] [Low|Med|High] [--limit 20]
//   node tools/open-blocks.mjs <id>          # is this one open? exit code 1 when it is not
//
// A block is taken when the README names it (finished, queued or held in reserve), when
// src/blocks/<id>/ exists, or when the title of an issue or pull request names it. Templates (P5)
// are left out: they are assembled from blocks that have to exist first.
import fs from "node:fs";
import path from "node:path";

const REPO = "muhfalihr/visual-parity";
const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const args = process.argv.slice(2);
const at = args.indexOf("--limit");
const limit = at >= 0 ? Number(args.splice(at, 2)[1]) : 20;

/** Whole ids only, so `stats-11` does not also take `stats-1`. */
const idsIn = (text) => new Set(text.match(/[a-z0-9]+(?:-[a-z0-9]+)+/g) ?? []);

const blocks = read("master-inventory.csv")
  .split(/\r?\n/)
  .slice(1)
  .filter(Boolean)
  .map((line) => [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1]))
  .map(([rank, tier, id, label, , , , , , level]) => ({ rank, tier, id, label, level }))
  .filter((block) => block.tier !== "P5");

const readme = idsIn(read("README.md"));
const built = new Set(fs.readdirSync(path.join(root, "src", "blocks")));
const claims = new Map();
try {
  // Issues and pull requests share this endpoint. A closed issue gives its claim up; a merged pull
  // request shows in src/blocks. ponytail: the 100 newest open ones, page through when there are more.
  const response = await fetch(`https://api.github.com/repos/${REPO}/issues?state=open&per_page=100`);
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  for (const { title, number } of await response.json()) for (const id of idsIn(title.toLowerCase())) claims.set(id, number);
} catch (error) {
  console.error(`Claims were NOT checked (${error.message}). Look at https://github.com/${REPO}/issues yourself.`);
}

const taken = ({ id }) =>
  (built.has(id) && "src/blocks has it") || (readme.has(id) && "the README names it") || (claims.has(id) && `claimed in #${claims.get(id)}`);
const line = ({ rank, tier, id, level, label }) =>
  `${rank.padStart(4)}  ${tier}  ${level.padEnd(4)}  ${id.padEnd(28)} ${label}  https://reui.io/preview/base/${id}`;

const asked = args.find((arg) => !/^(P\d|Low|Med|High)$/i.test(arg));
if (asked) {
  const block = blocks.find(({ id }) => id === asked);
  const reason = block ? taken(block) : "not a block in master-inventory.csv";
  console.log(reason ? `${asked}: not open, ${reason}` : `open\n${line(block)}`);
  process.exitCode = reason ? 1 : 0;
} else {
  const wanted = args.map((arg) => arg.toLowerCase());
  const open = blocks.filter((block) => !taken(block) && wanted.every((want) => [block.tier, block.level].some((value) => value.toLowerCase() === want)));
  for (const block of open.slice(0, limit)) console.log(line(block));
  console.log(`\n${open.length} open${open.length > limit ? `, the first ${limit} shown (--limit N for more)` : ""}`);
}
