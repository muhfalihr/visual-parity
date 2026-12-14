import * as React from "react"
import { format, parseISO } from "date-fns"
import { CalendarIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, CopyIcon, MinusIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { colorOf, daysBetween, daysOf, shiftDay, spanLabel, type GanttRow, type GanttTask } from "@/blocks/gantt-1/gantt-model"
import type { Timeline } from "@/blocks/gantt-1/use-timeline"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export const ROW_HEIGHT = 40
/** How far the pointer moves before a press on a bar becomes a drag. */
const DRAG_START = 4
/** Columns are drawn this far outside the view, so a fast scroll does not show a gap. */
const OVERSCAN = 400
/** How far an arrow runs out of a bar before it turns. */
const LINK_OUT = 10
/** How far under the middle of its bar an arrow turns back. */
const LINK_DROP = 13

interface Drag {
  id: string
  mode: "move" | "start" | "due"
  /** Where the pointer was pressed, and how far it has gone. */
  x: number
  dx: number
  moved: boolean
}

interface Placed {
  start: string
  due: string
}

export interface TimelineActions {
  open: (task: GanttTask) => void
  copyLink: (task: GanttTask) => void
  unschedule: (task: GanttTask) => void
  remove: (task: GanttTask) => void
  /** A bar was dropped on new days. */
  schedule: (task: GanttTask, placed: Placed, mode: Drag["mode"]) => void
}

/** The two header rows: the groups of columns and the columns. */
export function TimelineHeader({ timeline, now }: { timeline: Timeline; now: Date }) {
  const { scale, range, xOf, total, left, width } = timeline
  const groups = React.useMemo(() => scale.groups(range), [scale, range])
  const columns = React.useMemo(() => scale.columns(range), [scale, range])
  const inView = (from: Date, to: Date) => xOf(to) > left - OVERSCAN && xOf(from) < left + width + OVERSCAN

  return (
    <div ref={timeline.header} className="min-w-0 flex-1 overflow-hidden bg-background">
      <div className="relative h-8 border-b text-xs text-muted-foreground" style={{ width: total }}>
        {groups.map((group, index) =>
          inView(group.from, group.to) ? (
            <div
              key={group.from.getTime()}
              className="absolute inset-y-0 flex items-center border-r"
              style={{ left: xOf(group.from), width: xOf(group.to) - xOf(group.from) }}
            >
              {/* the label stays in view as long as its group does. In weeks it stands one pixel
               * further left for every group before it, as in the reference */}
              <span className="sticky left-3 pr-3 whitespace-nowrap" style={{ marginLeft: scale.id === "month" ? Math.max(4, 13 - index) : { day: 12, week: 12, month: 0, quarter: 22, year: 13 }[scale.id] }}>
                {group.label}
              </span>
            </div>
          ) : null,
        )}
      </div>
      <div className="relative h-[33px] border-b text-xs text-muted-foreground" style={{ width: total }}>
        {columns.map((column) =>
          inView(column.from, column.to) ? (
            <div
              key={column.from.getTime()}
              className={`absolute inset-y-0 flex items-center justify-center border-r pr-[5px] pl-1.5 ${column.weekend ? "bg-(--g1-weekend-head)" : ""}`}
              style={{ left: xOf(column.from), width: xOf(column.to) - xOf(column.from) }}
            >
              {column.from <= now && now < column.to ? (
                <span className="truncate rounded-full bg-(--g1-today) px-1.5 py-px font-medium text-foreground opacity-90">{column.label}</span>
              ) : (
                <span className={`whitespace-nowrap ${column.weekend ? "opacity-65" : ""}`}>{column.label}</span>
              )}
            </div>
          ) : null,
        )}
      </div>
    </div>
  )
}

/** The bars, the arrows between them and the grid behind them. */
export function TimelineBody({
  timeline,
  rows,
  tasks,
  now,
  height,
  hovered,
  selected,
  onHover,
  actions,
}: {
  timeline: Timeline
  rows: GanttRow[]
  tasks: GanttTask[]
  now: Date
  /** The height the grid fills: that of the rows, or that of the view when it is taller. */
  height: number
  hovered: string | null
  selected: Set<string>
  onHover: (id: string | null) => void
  actions: TimelineActions
}) {
  const { scale, range, xOf, total, left, width, dayWidth } = timeline
  const columns = React.useMemo(() => scale.columns(range), [scale, range])
  const [drag, setDrag] = React.useState<Drag | null>(null)
  const pan = React.useRef<{ x: number; left: number } | null>(null)

  const placedOf = (task: GanttTask): Placed | null => {
    if (!task.start || !task.due) return null
    if (drag?.id !== task.id) return { start: task.start, due: task.due }
    const days = Math.round(drag.dx / dayWidth)
    const longest = daysOf(task.start, task.due) - 1
    if (drag.mode === "move") return { start: shiftDay(task.start, days), due: shiftDay(task.due, days) }
    if (drag.mode === "start") return { start: shiftDay(task.start, Math.min(days, longest)), due: task.due }
    return { start: task.start, due: shiftDay(task.due, Math.max(days, -longest)) }
  }
  /** The stretch a span of days takes; `end` is the start of the day after. */
  const stretch = (placed: Placed) => ({ from: xOf(parseISO(placed.start)), to: xOf(parseISO(placed.due)) + dayWidth })

  const bars = rows.flatMap((row, index) => {
    if (row.kind === "list" || row.parent) return row.summary ? [{ row, index, ...stretch(row.summary), placed: row.summary as Placed }] : []
    const placed = placedOf(row.task)
    return placed ? [{ row, index, ...stretch(placed), placed }] : []
  })
  const barOf = new Map(bars.map((bar) => [bar.row.id, bar]))
  const linked = new Set(tasks.flatMap((task) => (task.start ? task.dependsOn : [])))

  const links = bars.flatMap((bar) => {
    if (bar.row.kind !== "task") return []
    const sources = bar.row.task.dependsOn.flatMap((id) => barOf.get(id) ?? [])
    // arrows into one task that do not have to turn back run down together
    const shared = Math.max(...sources.map((source) => source.to + LINK_OUT))
    return sources.map((source) => {
      const y = source.index * ROW_HEIGHT + ROW_HEIGHT / 2
      const end = bar.index * ROW_HEIGHT + ROW_HEIGHT / 2
      const out = shared <= bar.from - LINK_OUT ? shared : source.to + LINK_OUT
      const into = bar.from - LINK_OUT
      const turn = y + (end > y ? LINK_DROP : -LINK_DROP)
      const path =
        out <= into
          ? `M${source.to} ${y}H${out}V${end}H${bar.from - 6}`
          : `M${source.to} ${y}H${out}V${turn}H${into}V${end}H${bar.from - 6}`
      return { key: `${source.row.id}-${bar.row.id}`, path, x: bar.from, y: end, faint: drag?.moved && (drag.id === source.row.id || drag.id === bar.row.id) }
    })
  })

  const endDrag = (task: GanttTask) => {
    if (!drag) return
    const placed = placedOf(task)
    setDrag(null)
    if (!drag.moved) return actions.open(task)
    if (placed && (placed.start !== task.start || placed.due !== task.due)) actions.schedule(task, placed, drag.mode)
  }

  const nowAt = xOf(now)

  return (
    <div className="relative min-w-0 flex-1">
      <div
        ref={timeline.view}
        tabIndex={0}
        role="region"
        aria-label="Timeline"
        onScroll={timeline.onScroll}
        className="peer no-scrollbar h-full overflow-x-auto overflow-y-hidden outline-none"
      >
        <div
          className="g1-canvas relative overflow-hidden"
          style={{ width: total, height }}
          onPointerMove={(event) => {
            const row = rows[Math.floor((event.clientY - event.currentTarget.getBoundingClientRect().top) / ROW_HEIGHT)]
            onHover(row?.id ?? null)
            if (pan.current) timeline.view.current?.scrollTo({ left: pan.current.left - (event.clientX - pan.current.x), behavior: "instant" })
          }}
          onPointerLeave={() => onHover(null)}
          onPointerDown={(event) => {
            // an empty part of the grid drags the view. The menu of a bar lies elsewhere on the page,
            // but its events come through here as well
            if (!event.currentTarget.contains(event.target as Node)) return
            if (event.button !== 0 || event.pointerType === "touch" || !timeline.view.current) return
            pan.current = { x: event.clientX, left: timeline.view.current.scrollLeft }
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerUp={() => (pan.current = null)}
          onPointerCancel={() => (pan.current = null)}
        >
          {columns.map((column) => {
            const from = xOf(column.from)
            const to = xOf(column.to)
            if (to < left - OVERSCAN || from > left + width + OVERSCAN) return null
            const today = column.from <= now && now < column.to
            return (
              <div
                key={column.from.getTime()}
                className={`absolute inset-y-0 border-r ${today ? "bg-(--g1-today-column)" : column.weekend ? "g1-weekend" : ""}`}
                style={{ left: from, width: to - from }}
              />
            )
          })}

          {rows.map((row, index) => (
            <div
              key={row.id}
              className={`absolute inset-x-0 border-b ${
                selected.has(row.id) ? "bg-(--g1-row-selected)" : hovered === row.id ? "bg-(--g1-row-hover)" : ""
              }`}
              style={{ top: index * ROW_HEIGHT, height: ROW_HEIGHT }}
            />
          ))}
          <div className="absolute inset-x-0 border-b" style={{ top: rows.length * ROW_HEIGHT, height: ROW_HEIGHT }} />

          <svg className="pointer-events-none absolute inset-0" width={total} height={height} aria-hidden="true">
            {links.map((link) => (
              <g key={link.key} className="text-muted-foreground/70" opacity={link.faint ? 0.4 : 1}>
                <path d={link.path} fill="none" stroke="currentColor" strokeWidth={1.5} />
                <path d={`M${link.x - 6} ${link.y - 3.5}L${link.x} ${link.y}L${link.x - 6} ${link.y + 3.5}z`} fill="currentColor" />
              </g>
            ))}
          </svg>

          {bars.map(({ row, index, from, to, placed }) => {
            const top = index * ROW_HEIGHT
            if (row.kind === "list" || row.parent) {
              const progress = row.summary?.progress ?? 0
              return (
                <div key={row.id} className="pointer-events-none absolute flex items-center" style={{ top, left: from, width: to - from, height: ROW_HEIGHT - 1 }}>
                  <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted-foreground/20">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-muted-foreground/50" style={{ width: `${progress}%` }} />
                  </span>
                  <span className="absolute left-0 h-3 w-0.5 rounded-full bg-muted-foreground/50" />
                  <span className="absolute right-0 h-3 w-0.5 rounded-full bg-muted-foreground/50" />
                  <span className="absolute left-full ml-2 text-xs text-muted-foreground">{progress}%</span>
                </div>
              )
            }
            const task = row.task
            const dragged = drag?.id === task.id && drag.moved ? drag : null
            return (
              <React.Fragment key={row.id}>
                <Bar
                  task={task}
                  top={top}
                  from={dragged && dragged.mode !== "move" ? stretch({ start: task.start!, due: task.due! }).from : from}
                  to={dragged && dragged.mode !== "move" ? stretch({ start: task.start!, due: task.due! }).to : to}
                  drag={dragged}
                  placed={placed}
                  actions={actions}
                  onPress={(mode, x) => setDrag({ id: task.id, mode, x, dx: 0, moved: false })}
                  onDrag={(x) =>
                    setDrag((current) =>
                      current && { ...current, dx: x - current.x, moved: !task.locked && (current.moved || Math.abs(x - current.x) >= DRAG_START) },
                    )
                  }
                  onRelease={() => endDrag(task)}
                  onCancel={() => setDrag(null)}
                />
                {dragged && dragged.mode !== "move" && (
                  <Tooltip open>
                    <span
                      className="pointer-events-none absolute rounded-sm border border-dashed"
                      style={{
                        top: top + 10,
                        left: from,
                        width: to - from,
                        height: ROW_HEIGHT - 20,
                        borderColor: `color-mix(in srgb, ${colorOf(task.color)} 70%, transparent)`,
                        background: `color-mix(in srgb, ${colorOf(task.color)} 22%, transparent)`,
                      }}
                    >
                      <TooltipTrigger
                        tabIndex={-1}
                        render={<span />}
                        className={`absolute -inset-y-px w-0.5 ${dragged.mode === "start" ? "left-0" : "right-px"}`}
                        style={{ background: colorOf(task.color) }}
                      />
                    </span>
                    <TooltipContent sideOffset={6} className="px-2 py-1 font-medium">
                      {spanLabel(placed.start, placed.due)}
                      <span className="size-1 rounded-full bg-background/50" />
                      {daysOf(placed.start, placed.due)} {daysOf(placed.start, placed.due) === 1 ? "day" : "days"}
                    </TooltipContent>
                  </Tooltip>
                )}
                <span
                  className="pointer-events-none absolute flex items-center text-xs font-medium whitespace-nowrap text-foreground"
                  style={{
                    top,
                    left: (dragged?.mode === "move" ? stretch({ start: task.start!, due: task.due! }).to + dragged.dx : to) + (linked.has(task.id) && !dragged ? 16 : 8),
                    height: ROW_HEIGHT - 1,
                  }}
                >
                  {task.name}
                </span>
              </React.Fragment>
            )
          })}

          {nowAt >= 0 && nowAt <= total && <span className="pointer-events-none absolute inset-y-0 w-px bg-(--g1-now)/73" style={{ left: nowAt }} />}
        </div>
      </div>
      <span className="pointer-events-none absolute inset-0 z-10 inset-ring-ring/50 peer-focus-visible:inset-ring-2" />

      {/* a task that lies outside the view has a button at the edge it lies behind */}
      {bars.map(({ row, index, from, to, placed }) => {
        const side = to <= left ? "left" : from >= left + width ? "right" : null
        if (!side || to <= 0 || from >= total || !width) return null
        const name = row.kind === "list" ? row.list.name : row.task.name
        return (
          <Tooltip key={row.id}>
            <TooltipTrigger
              aria-label={`Show ${name}`}
              onClick={() => timeline.reveal(from, to)}
              className={`g1-float absolute flex size-5 items-center justify-center rounded-full bg-background text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 ${
                side === "left" ? "left-[9px]" : "right-3.5"
              }`}
              style={{ top: index * ROW_HEIGHT + 10 }}
            >
              {side === "left" ? <ChevronLeftIcon className="size-3" /> : <ChevronRightIcon className="size-3" />}
              <span
                className="absolute -top-px -right-px size-1.5 rounded-full ring-1 ring-background"
                style={{ background: row.kind === "list" || row.parent ? "var(--foreground)" : colorOf(row.task.color) }}
              />
            </TooltipTrigger>
            <TooltipContent side={side === "left" ? "right" : "left"}>
              <span className="font-medium">{name}</span>
              <span className="opacity-70">{format(parseISO(placed.start), "MMM d, yyyy")}</span>
            </TooltipContent>
          </Tooltip>
        )
      })}
    </div>
  )
}

/** One task on the timeline: a bar with its progress, a handle at each end, and a menu on a right click. */
function Bar({
  task,
  top,
  from,
  to,
  drag,
  placed,
  actions,
  onPress,
  onDrag,
  onRelease,
  onCancel,
}: {
  task: GanttTask
  top: number
  from: number
  to: number
  drag: Drag | null
  placed: Placed
  actions: TimelineActions
  onPress: (mode: Drag["mode"], x: number) => void
  onDrag: (x: number) => void
  onRelease: () => void
  onCancel: () => void
}) {
  const color = colorOf(task.color)
  const tint = (share: number) => `color-mix(in srgb, ${color} ${share}%, transparent)`
  const box = { top: top + 10, left: from + 1, width: Math.max(4, to - from - 2), height: ROW_HEIGHT - 20 }
  const moving = drag?.mode === "move"
  const done = task.status === "done"

  return (
    <>
      <ContextMenu>
        <Tooltip disabled={drag !== null} onOpenChange={(_, details) => details.reason === "trigger-focus" && details.cancel()}>
          <ContextMenuTrigger
            render={
              <TooltipTrigger
                aria-label={`${task.name}, ${spanLabel(placed.start, placed.due)}`}
                style={{ ...box, "--bar": color } as React.CSSProperties}
                className={`g1-bar group/bar absolute overflow-hidden rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/50 ${
                  moving ? "opacity-0" : drag ? "opacity-40" : ""
                } ${task.locked ? "" : "cursor-grab active:cursor-grabbing"}`}
                onPointerDown={(event) => {
                  if (event.button !== 0) return
                  event.stopPropagation()
                  const mode = (event.target as HTMLElement).dataset.edge as Drag["mode"] | undefined
                  event.currentTarget.setPointerCapture(event.pointerId)
                  onPress(task.locked ? "move" : (mode ?? "move"), event.clientX)
                }}
                onPointerMove={(event) => {
                  if (event.buttons & 1 && event.currentTarget.hasPointerCapture(event.pointerId)) onDrag(event.clientX)
                }}
                onPointerUp={(event) => {
                  if (event.button === 0) onRelease()
                }}
                onPointerCancel={onCancel}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    actions.open(task)
                  }
                }}
              />
            }
          >
            {task.progress > 0 && (
              <span className={`g1-progress absolute inset-y-0 left-0 ${task.progress < 100 ? "border-r" : ""}`} style={{ width: `${task.progress}%` }} />
            )}
            {done && <CheckIcon className="absolute top-1/2 left-1.5 size-2.5 -translate-y-1/2 text-foreground/80" />}
            {!task.locked && (
              <>
                <span data-edge="start" className="g1-edge absolute inset-y-0 left-0 w-2 cursor-ew-resize" />
                <span data-edge="due" className="g1-edge absolute inset-y-0 right-0 w-2 cursor-ew-resize" />
              </>
            )}
          </ContextMenuTrigger>
          <TooltipContent>
            <span className="font-medium">{task.name}</span>
            <span className="opacity-70">{spanLabel(placed.start, placed.due)}</span>
          </TooltipContent>
        </Tooltip>
        <ContextMenuContent className="w-44">
          <ContextMenuItem onClick={() => actions.open(task)}>
            <PencilIcon />
            Edit Task
          </ContextMenuItem>
          <ContextMenuItem onClick={() => actions.copyLink(task)}>
            <CopyIcon />
            Copy Task Link
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem disabled={task.locked} onClick={() => actions.unschedule(task)}>
            <CalendarIcon />
            Unschedule
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" disabled={task.locked} onClick={() => actions.remove(task)}>
            <Trash2Icon />
            Delete Task
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      {moving && (
        <>
          <span
            className="pointer-events-none absolute rounded-sm border border-dashed"
            style={{ ...box, left: from, width: to - from, borderColor: tint(50), background: tint(8) }}
          />
          <span
            className="pointer-events-none absolute z-10 rounded-sm border shadow-lg"
            style={{
              top: top + 9,
              height: ROW_HEIGHT - 18,
              // the bar itself stays with the pointer, the dashed one shows the days it will take
              left: from + drag.dx - daysBetween(parseISO(task.start!), parseISO(placed.start)) * ((to - from) / daysOf(placed.start, placed.due)),
              width: to - from,
              borderColor: `color-mix(in srgb, ${color} 55%, var(--card))`,
              background: `color-mix(in oklab, ${color} 22%, var(--background))`,
            }}
          />
        </>
      )}
    </>
  )
}

/** The two buttons over the corner of the timeline. On a narrow page they leave the edge to the markers of the bottom rows. */
export function ZoomControl({ timeline }: { timeline: Timeline }) {
  return (
    <div className="g1-float absolute right-[41px] bottom-1 sm:right-3 z-10 flex w-[22px] flex-col rounded-md bg-background text-muted-foreground">
      <Tooltip>
        <TooltipTrigger
          aria-label="Zoom in"
          disabled={!timeline.zoomIn}
          onClick={() => timeline.zoomBy(1)}
          className="relative flex h-5 items-center justify-center rounded-t-md border border-transparent bg-clip-padding outline-none hover:bg-muted/50 hover:text-foreground focus-visible:z-10 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
        >
          <PlusIcon className="size-3" />
        </TooltipTrigger>
        <TooltipContent side="left">Zoom in</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger
          aria-label="Zoom out"
          disabled={!timeline.zoomOut}
          onClick={() => timeline.zoomBy(-1)}
          className="relative flex h-5 items-center justify-center rounded-b-md border border-transparent bg-clip-padding outline-none hover:bg-muted/50 hover:text-foreground focus-visible:z-10 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
        >
          <MinusIcon className="size-3" />
        </TooltipTrigger>
        <TooltipContent side="left">Zoom out</TooltipContent>
      </Tooltip>
    </div>
  )
}
