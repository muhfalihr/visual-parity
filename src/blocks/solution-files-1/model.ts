export interface DriveItem {
  id: string
  parent: string
  name: string
  owner: string
  days: number
  bytes: number
  starred?: boolean
  shared?: boolean
  trashed?: boolean
  file?: File
  folder?: boolean
}

export const people = [
  "Tia Reed",
  "Koa Lim",
  "Aria Bell",
  "Mia Wells",
  "Jonah Mercer",
  "Lena Reid",
  "Eli Hayes",
  "Zara Monroe",
]
const kb = 1024,
  mb = kb * 1024,
  gb = mb * 1024
const seeds: [string, string, string, number, number, number?, boolean?, boolean?][] = [
  ["spring", "root", "Spring Campaign", 6, 0, 0, true],
  ["client", "root", "Client Deliverables", 2, 1, 0, true],
  ["ops", "root", "Studio Operations", 5, 2],
  ["brand", "root", "Brand Library", 0, 7],
  ["north", "client", "Northland Rebrand", 0, 1, 0, true],
  ["coffee", "client", "Willow Coffee", 7, 7],
  ["raw", "spring", "Raw Footage", 6, 0],
  ["stills", "spring", "Stills", 1, 3],
  ["logos", "brand", "Logos", 0, 7],
  ["type", "brand", "Typography", 7, 21],
  ["old", "brand", "Archive 2025", 4, 365],
  ["tokens", "root", "brand-tokens.json", 1, 7, 64 * kb],
  ["hire", "root", "New Hire Onboarding.pdf", 3, 21, 16 * mb, false, true],
  ["kit", "root", "Partner Media Kit.zip", 4, 14, 28 * gb, false, true],
  ["plan", "root", "Q3 Studio Plan.pdf", 5, 0, 11 * mb, true],
  ["reel", "root", "Studio Reel 2026.mp4", 6, 0, 64 * gb],
  ["brief", "spring", "Campaign Brief.docx", 2, 14, 6 * mb],
  ["hero", "spring", "Hero Cut v12.mp4", 6, 1, 92 * gb, true],
  ["track", "client", "Deliverable Tracker.xlsx", 2, 2, 4 * mb],
  ["crew", "ops", "Crew Roster.xlsx", 5, 2, 3 * mb],
  ["render", "ops", "render-pipeline.py", 1, 14, 42 * kb],
  ["contract", "ops", "Retainer Agreement.pdf", 2, 7, 9 * mb],
  ["backup", "ops", "Studio Backup 07.zip", 4, 3, 246 * gb],
  ["rules", "logos", "Logo Usage Rules.pdf", 7, 30, 18 * mb],
  ["mono", "logos", "Monochrome Set.zip", 3, 21, 38 * mb],
  ["logo", "logos", "Riverline Master Logo.svg", 0, 7, 142 * kb, true],
  ["sizes", "type", "type-tokens.json", 1, 30, 86 * kb],
  ["sample", "type", "Typeface Specimen.pdf", 7, 21, 46 * mb],
  ["cam1", "raw", "Coastline A Cam.mov", 6, 0, 402 * gb],
  ["cam2", "raw", "Coastline B Cam.mov", 6, 0, 362 * gb],
  ["drone", "raw", "Drone Pickups.mp4", 1, 2, 84 * gb],
  ["sheet", "stills", "Contact Sheet.pdf", 1, 7, 128 * mb],
  ["photos", "stills", "Press Kit Photos.zip", 3, 7, 46 * gb],
  ["psd", "stills", "Spring Campaign Hero.psd", 1, 3, 2140 * mb, true],
  ["guide", "north", "Brand Guidelines v4.pdf", 7, 3, 74 * mb],
  ["handoff", "north", "Client Handoff.zip", 2, 14, 12 * gb],
  ["film", "north", "Launch Film Master.mov", 6, 7, 468 * gb, true],
  ["deck", "north", "Northland Rebrand Deck.key", 0, 1, 486 * mb, true],
  ["lockup", "north", "Primary Mark Lockup.svg", 0, 7, 318 * kb],
  ["pack", "coffee", "Packaging Explorations.psd", 7, 7, 1420 * mb],
  ["season", "coffee", "Seasonal Menu Board.ai", 3, 14, 226 * mb],
  ["work", "coffee", "Statement Of Work.pdf", 2, 21, 2 * mb],
]
export const initialItems: DriveItem[] = seeds.map(
  ([id, parent, name, owner, days, bytes, starred, shared]) => ({
    id,
    parent,
    name,
    owner: people[owner],
    days,
    bytes: bytes || 0,
    folder: !bytes,
    starred,
    shared,
  }),
)
export const types = ["All types", "Folders", "Documents", "Images", "Video", "Archives", "Code", "Other"]
export function kind(item: DriveItem) {
  if (item.folder) return "Folder"
  const ext = item.name.split(".").pop()?.toLowerCase() || ""
  const labels: Record<string, string> = {
    py: "Python",
    docx: "Doc",
    xlsx: "Sheet",
    mov: "ProRes",
    key: "Keynote",
  }
  return labels[ext] || ext.toUpperCase() || "File"
}
export function category(item: DriveItem) {
  const k = kind(item)
  const index = [
    ["Folder"],
    ["Doc", "PDF", "Sheet", "Keynote", "TXT"],
    ["SVG", "AI", "PSD", "PNG", "JPG", "JPEG", "WEBP"],
    ["MP4", "ProRes", "WEBM"],
    ["ZIP", "RAR"],
    ["JSON", "Python", "JS", "TS"],
  ].findIndex((group) => group.includes(k))
  return types[index < 0 ? 7 : index + 1]
}
export function size(bytes: number) {
  const i = bytes ? Math.min(4, Math.floor(Math.log2(bytes) / 10)) : 0
  const n = bytes / 1024 ** i
  return n.toFixed(i === 0 ? 0 : n < 10 ? 2 : 1) + " " + ["B", "KB", "MB", "GB", "TB"][i]
}
export function date(days: number) {
  return (
    (
      {
        0: "Today",
        1: "Yesterday",
        7: "Last week",
        14: "2 weeks ago",
        21: "3 weeks ago",
        30: "Last month",
        365: "Last year",
      } as Record<number, string>
    )[days] || days + " days ago"
  )
}
export function ancestors(items: DriveItem[], id: string) {
  const path: DriveItem[] = []
  let current = items.find((f) => f.id === id)
  while (current && !path.includes(current)) {
    path.unshift(current)
    current = items.find((f) => f.id === current?.parent)
  }
  return path
}
export function inventory(items: DriveItem[]) {
  return items.map((f) => {
    const children = f.folder ? items.filter((c) => !c.trashed && ancestors(items, c.parent).includes(f)) : []
    return { ...f, bytes: children.reduce((sum, c) => sum + c.bytes, f.bytes), count: children.length }
  })
}
export type Entry = ReturnType<typeof inventory>[number]
export const properties = ["Owner", "Type", "Size", "Modified"]
export const orders = ["Name A to Z", "Name Z to A", "Largest First", "Recently Modified", "Type"]
export const defaults = {
  query: "",
  type: types[0],
  columns: properties,
  grid: false,
  density: "Compact",
  order: orders[0],
}
export type Options = typeof defaults
export const views = ["Shared", "Recent", "Starred", "Bin"]
