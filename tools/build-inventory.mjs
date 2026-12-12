#!/usr/bin/env node
// Builds the Master Inventory of ReUI's paid catalog from the public listings bundled in the
// reui-complete skill: one row per Pro block and per Ultimate template, with a UI type, the free
// building blocks a replica needs, a complexity estimate and a work order.
//
//   node build-inventory.mjs <skill-data-dir> <out-dir>
//
// Everything here comes from what reui.io lists in public (name, description, the components a
// block is built from). No paid code is read: the point of the inventory is to plan look-alike
// pages written from scratch with free parts.
import fs from "node:fs";
import path from "node:path";

const [dataDir, outDir] = process.argv.slice(2).map((p) => path.resolve(p));
if (!dataDir || !outDir) {
  console.error("usage: node build-inventory.mjs <skill-data-dir> <out-dir>");
  process.exit(1);
}
const json = (name) => JSON.parse(fs.readFileSync(path.join(dataDir, name), "utf8"));

// ---- what a block is, in plain UI terms ----------------------------------------
const UI_TYPE = {
  "application/app-shell": "Layout · Shell",
  "application/navbar": "Navigation · Top bar",
  "application/auth": "Form · Auth",
  "application/card": "Card · Item",
  "application/dashboard": "Dashboard",
  "application/dialog": "Dialog · Modal",
  "application/empty-state": "Empty state",
  "application/event-calendar": "Calendar",
  "application/flow": "Diagram · Flow",
  "application/form": "Form",
  "application/gantt": "Gantt · Timeline",
  "application/kanban-board": "Board · Kanban",
  "application/list": "List",
  "application/onboarding": "Onboarding · Wizard",
  "application/profile": "Profile · Card",
  "application/rich-text-editor": "Editor",
  "application/schedule": "Schedule · Calendar",
  "application/settings": "Form · Settings",
  "application/sheet": "Drawer · Sheet",
  "application/stats": "Stats · KPI",
  "application/timeline": "Timeline",
  "application/whiteboard": "Canvas · Whiteboard",
  "application/wizard": "Wizard · Stepper",
  "ecommerce/category-card": "Card · Category",
  "ecommerce/checkout": "Form · Checkout",
  "ecommerce/comparison": "Table · Comparison",
  "ecommerce/coupon": "Card · Form",
  "ecommerce/filter-sidebar": "Sidebar · Filter",
  "ecommerce/product-card": "Card · Product",
  "ecommerce/product-detail": "Detail page",
  "ecommerce/product-grid": "Grid · Product",
  "ecommerce/receipt": "Document · Receipt",
  "ecommerce/review": "List · Review",
  "ecommerce/shop-hero": "Hero · Shop",
  "ecommerce/shopping-cart": "Cart · Table",
  "ecommerce/wishlist": "Grid · List",
  "marketing/blog": "Card grid · Blog",
  "marketing/compare": "Table · Comparison",
  "marketing/contact": "Form · Contact",
  "marketing/cta": "CTA section",
  "marketing/faq": "Accordion · FAQ",
  "marketing/hero": "Hero",
  "marketing/how-it-works": "Steps · Feature",
  "marketing/pricing": "Pricing",
  "ai-agents/ai-chat": "Chat",
  "ai-agents/agent-activity": "Feed · Timeline",
  "ai-agents/ai-usage": "Stats · Chart",
};
const CHART_LABEL = { "status-tracker": "Status tracker", "composed-chart": "Composed", "sankey-chart": "Sankey", "slope-chart": "Slope" };
const DOMAIN = { agents: "Agents", "ai-ops": "AI Ops", analytics: "Analytics", billing: "Billing", bookings: "Bookings", crm: "CRM", "dev-ops": "DevOps", "digital-twin": "3D scene", files: "Files", inventory: "Inventory", map: "Map", travel: "Travel", users: "Users" };
const uiType = (item) => {
  const key = `${item.group}/${item.category}`;
  if (UI_TYPE[key]) return UI_TYPE[key];
  if (item.group === "chart") return `Chart · ${CHART_LABEL[item.category] ?? item.category.replace("-chart", "")}`;
  if (key.startsWith("data-grid/")) return "Table · Data grid";
  if (item.group === "solutions") return `Screen · ${DOMAIN[item.category] ?? item.category.replaceAll("-", " ")}`;
  return `${item.group} · ${item.category}`;
};

// ---- the free parts a replica is built from -----------------------------------
// A registry name -> what stands in for it in plain HTML/CSS/JS with free libraries.
const FREE_PART = {
  "data-grid": "tabel + JS (sort, filter, halaman)",
  filters: "bilah filter + popover",
  kanban: "papan + drag-drop JS",
  gantt: "timeline CSS grid + drag JS",
  "event-calendar": "kalender grid + drag JS",
  chart: "Chart.js / Recharts",
  calendar: "date picker",
  table: "tabel HTML",
  sidebar: "aside + nav",
  navbar: "header + nav",
  dialog: "dialog",
  "alert-dialog": "dialog (konfirmasi)",
  sheet: "drawer",
  drawer: "drawer",
  "dropdown-menu": "menu popover + JS",
  popover: "popover + JS",
  tooltip: "tooltip",
  command: "palet perintah + JS",
  select: "select / listbox",
  "combobox": "combobox + JS",
  "multi-select": "multi-select + JS",
  "native-select": "select bawaan",
  "input-group": "input + tombol",
  field: "label + input + pesan",
  form: "form + validasi",
  input: "input",
  textarea: "textarea",
  checkbox: "checkbox",
  switch: "switch",
  slider: "range",
  tabs: "tab ARIA",
  "toggle-group": "segmented control",
  pagination: "navigasi halaman",
  breadcrumb: "breadcrumb",
  accordion: "accordion",
  collapsible: "collapse",
  carousel: "carousel + JS",
  resizable: "splitter + JS",
  "scroll-area": "area scroll",
  sonner: "toast + JS",
  toast: "toast + JS",
  skeleton: "skeleton",
  spinner: "spinner",
  empty: "empty state",
  alert: "alert",
  progress: "progress bar",
  rating: "rating bintang",
  stepper: "stepper",
  timeline: "timeline",
  tree: "tree list",
  sortable: "drag-drop JS",
  "file-upload": "dropzone + input file",
  editor: "editor (Tiptap, gratis)",
  item: "baris item",
  frame: "panel bergaris",
  card: "kartu",
  "icon-tile": "ubin ikon + Lucide",
  "icon-stack": "tumpukan ikon",
  "file-type": "ikon tipe file",
  avatar: "avatar",
  kbd: "kbd",
  label: "label",
  toggle: "toggle",
  "button-group": "grup tombol",
  "radio-group": "radio",
  "number-field": "input angka + stepper",
  cascader: "cascader + JS",
  autocomplete: "autocomplete + JS",
  "date-selector": "date picker + JS",
  "phone-input": "input telepon",
  "color-picker": "color picker bawaan",
  "signature-pad": "canvas tanda tangan",
  "code-block": "blok kode (Shiki, gratis)",
  "hover-card": "hover card + JS",
  "context-menu": "menu konteks + JS",
  "navigation-menu": "menu navigasi + JS",
  marker: "penanda / ikon",
  message: "bubble pesan",
  bubble: "bubble chat",
  "message-scroller": "daftar pesan + auto-scroll",
  attachment: "lampiran file",
  "aspect-ratio": "rasio tetap",
  questionnaire: "kuesioner",
};
// Parts worth naming first: they decide how the page is built. The rest are atoms.
const LEAD = ["data-grid", "filters", "kanban", "gantt", "event-calendar", "chart", "sidebar", "navbar", "editor", "command", "table", "calendar", "tree", "sortable", "timeline", "stepper", "carousel", "resizable", "form", "dialog", "alert-dialog", "sheet", "drawer", "tabs", "cascader", "date-selector", "signature-pad", "code-block", "color-picker", "file-upload"];

// ---- how hard a look-alike is -------------------------------------------------
// Points for the parts that carry behaviour, then for what the listing says the block does itself.
const PART_POINTS = {
  "data-grid": 3, filters: 2, kanban: 3, gantt: 4, "event-calendar": 3, chart: 2, table: 2, calendar: 2, form: 1.5, field: 1,
  dialog: 1, "alert-dialog": 1, sheet: 1, drawer: 1, command: 2, editor: 2, carousel: 1, resizable: 1.5, tree: 1.5, sortable: 2,
  tabs: 1, "dropdown-menu": 0.5, popover: 0.5, select: 0.5, combobox: 1, "multi-select": 1, "file-upload": 1, stepper: 1, timeline: 1,
  cascader: 1.5, "date-selector": 1.5, "signature-pad": 3, "color-picker": 2.5, "code-block": 1, autocomplete: 1, "phone-input": 1,
  "hover-card": 0.5, "context-menu": 0.5, "navigation-menu": 0.5, questionnaire: 1,
};
// [name, pattern, points]. The name is kept on the row, so an estimate can be explained. The
// patterns are worded narrowly on purpose: a collaborator avatar is not co-editing, "map your
// output" is not a map, and a repaint on window resize is not a resize handle.
const BEHAVIOUR = [
  ["3d", /\b3d\b|r3f|three\.js|webgl|isometric/i, 5],
  ["map", /maplibre|leaflet|openfreemap|\b(world|fleet|dispatch|seat|heat) ?map\b|\bon (the|a) map\b/i, 4],
  ["kolaborasi", /co-?edit|yjs|live cursor|multi-?player|\bpresence\b/i, 4],
  ["canvas", /excalidraw|whiteboard/i, 4],
  ["virtualisasi", /virtualiz|infinite scroll/i, 3],
  ["drag", /\bdrag|reorder|\bdnd\b/i, 2],
  ["live", /real-?time|\blive\b(?! (demo|site|event|chat))|stream|websocket/i, 1.5],
  ["chart khusus", /sankey|slope chart|heatmap/i, 2],
  ["resize", /resizable|resize (bar|handle|column|row|panel|window|line)s?\b|column resiz|row resiz/i, 1],
  ["async", /\basync|server[- ]side|api call|fetch\b|mock api/i, 1],
  ["editing", /inline edit|editable|\bcrud\b|bulk (edit|update|delete)|range edit/i, 1.5],
  ["undo", /optimistic|undo|rollback/i, 1],
  ["impor/ekspor", /upload|\bcsv\b/i, 1],
  ["multi-step", /wizard|multi[- ]step/i, 1],
  ["validasi", /validat/i, 0.5],
];

function complexity(item) {
  const parts = item.componentsUsed ?? [];
  // What the block itself does. "When not to use" describes other situations, so it is left out.
  const text = [item.description, item.longDescription, item.bestFor, ...(item.agentNotes ?? [])].filter(Boolean).join("\n");
  const signals = parts.filter((part) => PART_POINTS[part]).map((part) => `${part}+${PART_POINTS[part]}`);
  let score = Math.min(parts.length, 20) * 0.15;
  for (const part of parts) score += PART_POINTS[part] ?? 0;
  for (const [name, pattern, points] of BEHAVIOUR) {
    if (pattern.test(text)) {
      score += points;
      signals.push(`${name}+${points}`);
    }
  }
  score += Math.min(item.agentNotes?.length ?? 0, 6) * 0.4;
  score += Math.min(item.thirdParty?.length ?? 0, 4) * 1.5;
  if (item.kind === "template") return { score, level: "High", signals: ["template utuh"] };
  const level = score <= 4 ? "Low" : score <= 8.5 ? "Med" : "High";
  return { score: Math.round(score * 10) / 10, level, signals };
}

// ---- work order ---------------------------------------------------------------
// Tiers follow what an application needs first; within a tier the categories keep this order and
// advance together in waves (see below), so the skeleton of every page type exists early and the
// simpler blocks are always built before the hard ones of the same category.
const TIERS = [
  ["P1", ["application/app-shell", "application/navbar", "application/dashboard", "application/stats", "application/card", "data-grid/base", "data-grid/filtering", "data-grid/columns", "application/list", "application/auth", "application/empty-state"]],
  ["P2", ["application/form", "application/settings", "application/dialog", "application/sheet", "application/kanban-board", "application/event-calendar", "application/schedule", "application/gantt", "application/timeline", "application/wizard", "application/onboarding", "application/profile", "chart/*", "data-grid/editing", "data-grid/grouping", "data-grid/expansion", "data-grid/drag-drop", "data-grid/virtualization"]],
  ["P3", ["ecommerce/*", "ai-agents/*", "data-grid/advanced", "application/flow", "application/rich-text-editor", "application/whiteboard", "solutions/*"]],
  ["P4", ["marketing/*"]],
  ["P5", ["template"]],
];
const PLACE = new Map(TIERS.flatMap(([tier, slots]) => slots.map((slot, i) => [slot, { tier, i }])));
const placeOf = (item) => {
  const key = item.kind === "template" ? "template" : `${item.group}/${item.category}`;
  return PLACE.get(key) ?? PLACE.get(`${item.group}/*`) ?? { tier: "P4", i: 99 };
};

const ORDER = { Low: 0, Med: 1, High: 2 };
const easier = (a, b) => ORDER[a.level] - ORDER[b.level] || a.score - b.score || a.id.localeCompare(b.id, undefined, { numeric: true });
const blocks = json("blocks.json").map((b) => ({ ...b, kind: "block" }));
const templates = json("templates.json").map((t) => ({ ...t, kind: "template", slug: t.slug, name: t.name, group: "template", category: t.category ?? "", componentsUsed: [], agentNotes: [], description: t.description, thirdParty: t.keywords ?? [] }));
const rows = [...blocks, ...templates]
  .map((item) => {
    const { score, level, signals } = complexity(item);
    const { tier, i } = placeOf(item);
    const parts = [...new Set(item.componentsUsed ?? [])];
    const lead = LEAD.filter((p) => parts.includes(p));
    const rest = parts.filter((p) => !lead.includes(p));
    const shown = [...lead, ...rest].slice(0, 7).map((p) => FREE_PART[p] ?? p.replaceAll("-", " "));
    const label = item.kind === "template" ? `${item.name} (template: ${item.category})` : item.title;
    // A template is whole pages assembled from blocks, so what it needs is its stack plus those blocks.
    const needed = item.kind === "template" ? `stack ${(item.keywords ?? []).slice(0, 5).join(", ")} + blok P1-P4` : shown.length ? shown.join(", ") + (parts.length > 7 ? ` +${parts.length - 7}` : "") : "(statis)";
    return {
      kind: item.kind,
      name: item.slug ?? item.name,
      label,
      id: item.slug ?? item.name,
      type: item.kind === "template" ? `Template · ${item.category}` : uiType(item),
      parts: needed,
      partCount: parts.length,
      score,
      level,
      signals: signals.join(", "),
      tier,
      slot: i,
      category: item.kind === "template" ? "template" : `${item.group}/${item.category}`,
      group: item.kind === "template" ? "template" : item.group,
    };
  });
// Within a tier the categories advance together in waves: the two simplest blocks of every
// category come first (the skeleton of each page type), then the next two, then the rest.
const byCategory = new Map();
for (const row of rows) byCategory.set(row.category, [...(byCategory.get(row.category) ?? []), row]);
for (const list of byCategory.values()) {
  list.sort(easier);
  list.forEach((row, index) => (row.wave = Math.min(Math.floor(index / 2), 3)));
}
rows.sort((a, b) => a.tier.localeCompare(b.tier) || a.wave - b.wave || a.slot - b.slot || easier(a, b));
rows.forEach((row, index) => (row.rank = index + 1));

// ---- outputs ------------------------------------------------------------------
const cell = (text) => String(text).replaceAll("|", "\\|");
const count = (list, key) => list.reduce((out, row) => ((out[row[key]] = (out[row[key]] ?? 0) + 1), out), {});
const tally = (list) => `Low ${count(list, "level").Low ?? 0} · Med ${count(list, "level").Med ?? 0} · High ${count(list, "level").High ?? 0}`;

const TIER_NOTE = {
  P1: "fondasi aplikasi: shell, navbar, dashboard, KPI, kartu, data grid dasar, daftar, auth, empty state",
  P2: "alur kerja: form, settings, dialog, drawer, kanban, kalender, gantt, chart, data grid lanjutan",
  P3: "domain: e-commerce, AI & agents, data grid advanced, flow, editor, whiteboard, solutions",
  P4: "marketing: hero, pricing, FAQ, CTA, blog, contact",
  P5: "template utuh (dirakit dari blok-blok di atas)",
};
const byTier = count(rows, "tier");
const byGroup = count(rows.filter((r) => r.kind === "block"), "group");
const md = `# Master Inventory: replika visual katalog berbayar ReUI

Dibuat ${new Date().toLocaleDateString("en-CA")} dari daftar publik reui.io (nama, deskripsi, komponen penyusun) yang dibundel di skill \`reui-complete\`. Tidak ada kode berbayar yang dibaca: inventaris ini rencana untuk menulis halaman serupa dari nol dengan bagian gratis.

**${rows.length} baris:** ${blocks.length} blok Pro + ${templates.length} template Ultimate. Ikon Motion (667) tidak direplika; diganti library gratis (Lucide).

| Prioritas | Isi | Jumlah | Kompleksitas |
| --- | --- | --- | --- |
${TIERS.map(([tier]) => `| ${tier} | ${TIER_NOTE[tier]} | ${byTier[tier] ?? 0} | ${tally(rows.filter((r) => r.tier === tier))} |`).join("\n")}

- **Kategori UI**: bentuk halamannya dalam istilah umum (Form, Table, Card, dan seterusnya).
- **Komponen dasar gratis**: pengganti setiap bagian di HTML/CSS/JS biasa dengan library gratis.
- **Kompleksitas**: estimasi untuk replika visual dengan interaksi dasar, dari jumlah bagian interaktif dan perilaku yang disebut di daftar (drag, async, editing, 3D).
- **Urutan**: tier dulu. Di dalam tier, kategori maju bersama dalam gelombang: dua blok tersederhana dari tiap kategori lebih dulu, lalu dua berikutnya, lalu sisanya. Jadi #1 sampai sekitar #20 adalah satu kerangka untuk tiap tipe halaman inti.

| # | Nama Blok/Produk | Kategori UI | Komponen Dasar Gratis yang Diperlukan | Estimasi Kompleksitas | Prioritas |
| ---: | --- | --- | --- | --- | --- |
${rows.map((r) => `| ${r.rank} | \`${r.id}\` ${r.kind === "template" ? "" : `- ${cell(r.label)}`} | ${r.type} | ${r.parts} | ${r.level} | ${r.tier} · #${r.rank} |`).join("\n")}

## Ringkasan per kategori

| Prioritas | Kategori | Jumlah | Kompleksitas |
| --- | --- | ---: | --- |
${[...new Set(rows.map((r) => `${r.tier}\u0000${r.slot}\u0000${r.category}`))]
  .map((k) => k.split("\u0000"))
  .map(([tier, , category]) => {
    const list = rows.filter((r) => r.category === category);
    return `| ${tier} | ${category} | ${list.length} | ${tally(list)} |`;
  }).join("\n")}
`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "master-inventory.md"), md);
// The catalogue descriptions ReUI publishes are only read to derive `signals`; they are not written out.
const columns = ["rank", "tier", "id", "label", "type", "category", "group", "parts", "partCount", "level", "score", "signals"];
fs.writeFileSync(
  path.join(outDir, "master-inventory.csv"),
  `${columns.join(",")}\n` + rows.map((r) => columns.map((c) => `"${String(r[c] ?? "").replaceAll('"', '""')}"`).join(",")).join("\n") + "\n"
);

console.log(`${rows.length} rows -> ${path.join(outDir, "master-inventory.md")}`);
console.log(`per tier: ${JSON.stringify(byTier)}`);
console.log(`per group: ${JSON.stringify(byGroup)}`);
console.log(`complexity: ${tally(rows)}`);
for (const tier of Object.keys(byTier)) console.log(`  ${tier}: ${tally(rows.filter((r) => r.tier === tier))}`);
// INVENTORY_EXPLAIN=<id,id,...>: why each of these rows got its estimate.
for (const id of (process.env.INVENTORY_EXPLAIN ?? "").split(",").filter(Boolean)) {
  const row = rows.find((r) => r.id === id);
  console.log(`${id}: ${row ? `${row.level} (${row.score}) from ${row.signals || "static parts only"}` : "no such row"}`);
}
