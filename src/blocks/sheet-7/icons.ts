import { createLucideIcon } from "lucide-react"

/*
 * Five Lucide icons in the shape they had before version 1: the reference still uses those, and
 * at 16 px the newer ones sit half a pixel higher or carry another stroke.
 */
export const CalendarIcon = createLucideIcon("calendar", [
  ["path", { d: "M8 2v4", key: "left" }],
  ["path", { d: "M16 2v4", key: "right" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "page" }],
  ["path", { d: "M3 10h18", key: "line" }],
])

export const CircleCheckIcon = createLucideIcon("circle-check", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "circle" }],
  ["path", { d: "m9 12 2 2 4-4", key: "check" }],
])

export const CreditCardIcon = createLucideIcon("credit-card", [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "card" }],
  ["path", { d: "M2 10h20", key: "line" }],
])

export const LinkIcon = createLucideIcon("link", [
  ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", key: "top" }],
  ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71", key: "bottom" }],
])

export const SmileIcon = createLucideIcon("smile", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "face" }],
  ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "mouth" }],
  ["path", { d: "M9 9h.01", key: "left" }],
  ["path", { d: "M15 9h.01", key: "right" }],
])
