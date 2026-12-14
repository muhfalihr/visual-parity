import { createLucideIcon } from "lucide-react"

/*
 * Three Lucide icons in the shape they had before version 1, which the reference still uses: at
 * 16 px the newer ones sit half a pixel higher or carry another stroke.
 */
export const CalendarIcon = createLucideIcon("calendar", [
  ["path", { d: "M8 2v4", key: "left" }],
  ["path", { d: "M16 2v4", key: "right" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "page" }],
  ["path", { d: "M3 10h18", key: "line" }],
])

export const CalendarPlusIcon = createLucideIcon("calendar-plus", [
  ["path", { d: "M8 2v4", key: "left" }],
  ["path", { d: "M16 2v4", key: "right" }],
  ["path", { d: "M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8", key: "page" }],
  ["path", { d: "M3 10h18", key: "line" }],
  ["path", { d: "M16 19h6", key: "across" }],
  ["path", { d: "M19 16v6", key: "down" }],
])

export const LinkIcon = createLucideIcon("link", [
  ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", key: "top" }],
  ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71", key: "bottom" }],
])
