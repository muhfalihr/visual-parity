import * as React from "react"
import { addDays, addMinutes } from "date-fns"

import { daysBetween, extendRange, rangeAround, scaleOf, type ScaleId } from "@/blocks/gantt-1/gantt-model"

const ZOOM_MIN = 0.75
const ZOOM_MAX = 3
const ZOOM_STEP = 0.25
/** How near to an end the view may come before the next period is added there. */
const EDGE = 8
/** The room a task keeps from the edge of the view when a marker brings it in. */
const REVEAL_MARGIN = 24

export interface TimelineOptions {
  initialScale: ScaleId
  initialDate: Date
  now: Date
  /** The first moment and the one after the last that can be reached. */
  limits: { from: Date; to: Date }
}

/** The state of the timeline: its scale, its zoom, the range of days that is laid out, and the part
 * of it in view. The range holds the period in view and one more on each side, and grows when the
 * view comes to one of its ends. */
export function useTimeline({ initialScale, initialDate, now, limits }: TimelineOptions) {
  const [scaleId, setScaleId] = React.useState(initialScale)
  const [zoom, setZoom] = React.useState(1)
  const [range, setRange] = React.useState(() => rangeAround(scaleOf(initialScale), initialDate, limits))
  const [left, setLeft] = React.useState(0)
  const [width, setWidth] = React.useState(0)
  const [jump, setJump] = React.useState(0)
  const view = React.useRef<HTMLDivElement>(null)
  const header = React.useRef<HTMLDivElement>(null)
  /** A date that has to stand at a place in the view after the next layout. */
  const pending = React.useRef<{ date: Date; at: "center" | number } | null>({ date: initialDate, at: "center" })
  /** The date that was brought to the middle, and the scroll position that it took. */
  const [focus, setFocus] = React.useState({ date: initialDate, left: -1 })

  const scale = scaleOf(scaleId)
  const dayWidth = scale.dayWidth * zoom
  const total = daysBetween(range.from, range.to) * dayWidth
  const xOf = React.useCallback((date: Date) => daysBetween(range.from, date) * dayWidth, [range.from, dayWidth])
  const dateAt = (x: number) => {
    const days = x / dayWidth
    return addMinutes(addDays(range.from, Math.floor(days)), Math.round((days % 1) * 1440))
  }

  React.useLayoutEffect(() => {
    const element = view.current
    if (!element) return
    const measure = () => setWidth(element.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  React.useLayoutEffect(() => {
    const element = view.current
    const target = pending.current
    if (!element || !target || !width) return
    pending.current = null
    element.scrollLeft = xOf(target.date) - (target.at === "center" ? width / 2 : target.at)
    if (header.current) header.current.scrollLeft = element.scrollLeft
    setLeft(element.scrollLeft)
    if (target.at === "center") setFocus({ date: target.date, left: element.scrollLeft })
  }, [xOf, width, jump])

  const onScroll = () => {
    const element = view.current
    // a jump that has not been laid out yet decides the place itself
    if (!element || pending.current) return
    const at = element.scrollLeft
    if (header.current) header.current.scrollLeft = at
    setLeft(at)
    const side = at <= EDGE ? "before" : at + width >= total - EDGE ? "after" : null
    if (!side) return
    const longer = extendRange(scale, range, side, limits)
    if (longer === range) return
    pending.current = { date: dateAt(at), at: 0 }
    setRange(longer)
  }

  const show = (date: Date, next = scaleId) => {
    pending.current = { date, at: "center" }
    setScaleId(next)
    setRange(rangeAround(scaleOf(next), date, limits))
    setJump((count) => count + 1)
  }

  // a scroll position is a whole number of pixels, so until the user scrolls the date itself is better
  const center = left === focus.left ? focus.date : dateAt(left + width / 2)

  return {
    view,
    header,
    scale,
    range,
    left,
    width,
    total,
    dayWidth,
    xOf,
    dateAt,
    center,
    title: scale.title(center),
    onScroll,
    show,
    /** Changes the scale around the same date, or around now when that lies in the same period. */
    setScale: (next: ScaleId) => {
      const { from, to } = scaleOf(next).period(center)
      setZoom(1)
      show(from <= now && now < to ? now : center, next)
    },
    step: (by: number) => show(scale.step(center, by)),
    zoomIn: zoom < ZOOM_MAX,
    zoomOut: zoom > ZOOM_MIN,
    zoomBy: (steps: number) => {
      pending.current = { date: center, at: "center" }
      setZoom(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom + steps * ZOOM_STEP)))
      setJump((count) => count + 1)
    },
    /** Scrolls as far as it takes to bring a stretch of the timeline into view. */
    reveal: (from: number, to: number) => {
      const start = from - REVEAL_MARGIN
      const end = to + REVEAL_MARGIN - width
      view.current?.scrollTo({ left: left > start ? start : Math.min(start, end), behavior: "smooth" })
    },
  }
}

export type Timeline = ReturnType<typeof useTimeline>
