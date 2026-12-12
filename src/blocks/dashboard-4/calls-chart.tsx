import * as React from "react"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Area, CartesianGrid, ComposedChart, Line, Tooltip, XAxis, YAxis } from "recharts"

import type { ChartPoint } from "./dashboard-model"

/** The space around the plot: the days start at the left edge of the content and end eight
 * pixels short of the right one, so the last label stays inside the card. */
const MARGIN = { top: 28, right: 8, bottom: 28, left: 0 }

/** The steps a gridline may be apart: the first one that is not smaller than the rough step. */
const NICE_STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]

/** The share of the series' range left free above its largest and below its smallest point. */
const PADDING = 0.2

/** The chart's gridlines: one on the bottom of the scale and above it as many multiples of a
 * rounded step as fit below the top, where there is none. A fifth of the range is left free
 * under the smallest and over the largest point, but never below zero. */
function chartScale(series: ChartPoint[]) {
  let lowest = Infinity
  let highest = -Infinity
  for (const point of series) {
    lowest = Math.min(lowest, point.value)
    highest = Math.max(highest, point.value)
  }
  if (lowest === highest) {
    lowest -= 1
    highest += 1
  }
  const free = (highest - lowest) * PADDING
  const bottom = Math.max(0, lowest - free)
  const top = highest + free
  const rough = (top - bottom) / 4
  const magnitude = 10 ** Math.floor(Math.log10(rough))
  const step = (NICE_STEPS.find((candidate) => candidate >= rough / magnitude - 1e-9) ?? 10) * magnitude
  const ticks = [bottom]
  for (let value = bottom + step; value < top - step * 1e-6; value += step) ticks.push(value)
  return { ticks, bottom, top }
}

/** A label under the chart. The first and the last one are kept inside the chart by anchoring
 * them to its edges; the others hang from their point. `tickFormatter` turns the point's label
 * into the text the axis writes: the name of a day, even where the point is an hour of it. */
function DayTick({
  x,
  y,
  payload,
  tickFormatter,
  index,
  edges,
  className,
}: {
  x?: number
  y?: number
  payload?: { value: string; coordinate?: number }
  tickFormatter?: (value: string, index: number) => string
  index?: number
  /** The labels of the first and the last point. */
  edges: [string, string]
  /** The class Recharts gives its ticks: it reads the font of the first one to measure the rest. */
  className?: string
}) {
  const first = payload?.value === edges[0]
  const last = payload?.value === edges[1]
  const text = payload ? (tickFormatter ? tickFormatter(payload.value, index ?? 0) : payload.value) : ""
  // the first and the last label hang from their point, wherever the axis moved them to keep
  // them inside
  const at = payload?.coordinate ?? x ?? 0
  return (
    <text
      className={className}
      x={last ? at + MARGIN.right : first ? at : x}
      y={y}
      dy="0.71em"
      textAnchor={first ? "start" : last ? "end" : "middle"}
      style={{ fill: "var(--d4-axis)", fontSize: "var(--d4-axis-size)" }}
    >
      {text}
    </text>
  )
}

/** What Recharts hands to the tooltip for the point under the pointer. */
interface TooltipEntry {
  payload?: ChartPoint
  name?: string
}

/** The space Recharts leaves between the point and its tooltip. */
const TOOLTIP_GAP = 10

/** The tolerance, in milliseconds, between the stamps of a pointer's move and its arrival. */
const MOVE_STAMP_TOLERANCE = 5

/** How much higher the tooltip stands while the keyboard drives it. Recharts parks it in the middle
 * of its own box, which reaches past the plot to the labels; the reference's stands 201 pixels
 * under the top of the plot (row 470 under a plot that starts at row 269), and keeps that row
 * under the arrow keys. */
const KEYBOARD_LIFT = 18

/** The chart reacts to a pointer that moves. When something appears under a pointer that stands
 * still — a dialog closing over the chart — the browser only announces what the pointer is over,
 * without a move, and the reference's tooltip then waits for the pointer to move; so those
 * announcements are kept from the chart. A pointer that moves arrives in the same instant: the
 * browser gives its move and its arrival the same stamp. */
function useMovesOnly(ref: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    let lastMove = -Infinity
    const note = (event: MouseEvent) => {
      lastMove = event.timeStamp
    }
    const gate = (event: MouseEvent) => {
      if (ref.current?.contains(event.target as Node) && Math.abs(event.timeStamp - lastMove) > MOVE_STAMP_TOLERANCE) {
        event.stopPropagation()
      }
    }
    document.addEventListener("mousemove", note, true)
    document.addEventListener("mouseover", gate, true)
    return () => {
      document.removeEventListener("mousemove", note, true)
      document.removeEventListener("mouseover", gate, true)
    }
  }, [ref])
}

/** The figure of the day under the pointer: its date, a rule, and the measure with its value.
 * The tooltip stands to the right of its point, and turns over to the left of it when its right
 * edge would come within a gap of the chart's right edge, as the reference's does: of the labels
 * that long, the one of the sixth day no longer fits. Recharts is told not to move it (it would
 * turn it over two pixels later); the turn is made here, once the box is measured. */
function CallsTooltip({
  active,
  payload,
  coordinate,
  format,
}: {
  active?: boolean
  payload?: ReadonlyArray<TooltipEntry>
  coordinate?: { x: number; y: number }
  format: (value: number) => string
}) {
  const point = payload?.[0]?.payload
  const box = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const element = box.current
    const chart = element?.closest(".recharts-wrapper")
    if (!element || !chart || !coordinate) return
    const over = coordinate.x + 2 * TOOLTIP_GAP + element.offsetWidth - chart.clientWidth
    // a pointer over the chart moves the tooltip, whatever has the focus; the keyboard's focus
    // (the surface of the chart is the tab stop) is what lifts it
    const focused = document.activeElement
    const keyboard = !!focused && chart.contains(focused) && focused.matches(":focus-visible") && !chart.matches(":hover")
    const turn = over > 0 ? `translateX(${-element.offsetWidth - 2 * TOOLTIP_GAP}px)` : ""
    const lift = keyboard ? `translateY(${-KEYBOARD_LIFT}px)` : ""
    element.style.transform = `${turn} ${lift}`.trim()
  })
  if (!active || !point) return null
  return (
    <div className="d4-chart-tooltip" ref={box}>
      <div className="font-medium">{point.label}</div>
      <div className="d4-chart-tooltip-rule" />
      <div className="flex items-center gap-1.5">
        <span className="size-2.5 shrink-0 rounded-full bg-(--color-value)" />
        <span className="flex-1 text-muted-foreground">{payload?.[0]?.name}</span>
        {/* thirteen pixels from the label, as in the reference; the tooltip grows with both, and
         * its figures are as wide one as another, so that a day of narrow digits is no narrower */}
        <span className="ml-[7px] tabular-nums">{format(point.value)}</span>
      </div>
    </div>
  )
}

export interface CallsChartProps {
  points: ChartPoint[]
  /** The name of the measure, written in the tooltip. */
  name: string
  format: (value: number) => string
  smooth: boolean
  area: boolean
}

/** The line of a series with a hatched fill under it, dashed gridlines, and a tooltip that
 * follows the pointer. Its height is fixed; the page's width sets the length of a day. The line is
 * not animated: in the reference it stands in its new place on the first frame after a change.
 * The fill is Recharts' own animated area, 1500ms in the `ease` curve: drawn in from the left
 * when the chart is first drawn and whenever another figure is selected, and morphed from its
 * previous shape when the toolbar changes the series under the same figure. */
export function CallsChart({ points, name, format, smooth, area }: CallsChartProps) {
  const patternId = React.useId().replace(/:/g, "")
  const root = React.useRef<HTMLDivElement>(null)
  useMovesOnly(root)
  const { ticks, bottom, top } = React.useMemo(() => chartScale(points), [points])
  const config = React.useMemo<ChartConfig>(() => ({ value: { label: name, color: "var(--d4-series)" } }), [name])
  // an hourly chart names its days under the chart and keeps the hours between them unlabelled
  const tickOf = new Map(points.map((point) => [point.label, point.tick]))
  const dayTicks = points.filter((point) => point.tick).map((point) => point.label)
  return (
    <ChartContainer id="calls" ref={root} config={config} className="d4-chart">
      {/* a composed chart: a line chart of Recharts only draws lines, not the area under them */}
      <ComposedChart data={points} margin={MARGIN}>
        <defs>
          {/* the fill: a faint tint of the line's colour, crossed by thin diagonal lines */}
          <pattern id={patternId} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="translate(2 0)">
            <rect width="6" height="6" fill="var(--d4-area-tint)" />
            <path d="M-1 7L7 -1M5 13L13 5" stroke="var(--d4-series)" strokeOpacity="var(--d4-area-hatch)" strokeWidth="1" />
          </pattern>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--d4-grid)" strokeDasharray="3 3" />
        {/* a point scale spreads the points from the left edge of the plot to its right one; of an
         * hourly chart only the first hour of a day gets a label; of a longer range a day is
         * left out when its label would come within 4.3 pixels of the one before: the gap the
         * reference keeps between "30 Jul" and "31 Jul", more than the one before "10 Aug" */}
        <XAxis
          dataKey="label"
          scale="point"
          axisLine={false}
          tickLine={false}
          interval={dayTicks.length ? 0 : points.length > 14 ? "preserveStartEnd" : 0}
          ticks={dayTicks.length ? dayTicks : undefined}
          tickFormatter={(label) => tickOf.get(label) ?? label}
          minTickGap={4.3}
          tick={<DayTick edges={[points[0].label, points.at(-1)!.label]} />}
          tickMargin={13.6}
          tickSize={0}
          height={38}
        />
        <YAxis hide width={0} domain={[bottom, top]} ticks={ticks} allowDataOverflow />
        {/* the tooltip glides with Recharts' own transition, 400 ms in the `ease` curve: the
         * reference's travel, read frame by frame for a pointer's move and for the keyboard's
         * focus, is that curve to within a pixel */}
        <Tooltip
          content={<CallsTooltip format={format} />}
          cursor={{ stroke: "var(--d4-cursor)", strokeWidth: 1 }}
          allowEscapeViewBox={{ x: true }}
        />
        <Line
          type={smooth ? "natural" : "linear"}
          dataKey="value"
          name={name}
          stroke="var(--color-value)"
          strokeWidth={1}
          dot={false}
          activeDot={{ r: 3, strokeWidth: 2, stroke: "var(--color-value)", fill: "var(--d4-inset)" }}
          isAnimationActive={false}
        />
        {/* a new figure mounts a new area, which Recharts draws in from the left; a change of the
            toolbar keeps this one, whose shape it morphs into the new series. Both were read from
            the reference, frame by frame: the sweep takes 1500ms in the `ease` curve from the first
            point to the last, and a change of the curve or of the fill draws at once, as Recharts
            does when only those props change */}
        <Area
          key={name}
          type={smooth ? "natural" : "linear"}
          dataKey="value"
          name={name}
          stroke="none"
          fill={area ? `url(#${patternId})` : "transparent"}
          dot={false}
          activeDot={false}
        />
      </ComposedChart>
    </ChartContainer>
  )
}
