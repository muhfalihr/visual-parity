import type { CSSProperties, PointerEvent, ReactNode } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

/** The placeholder widths repeat over a short cycle, so a list looks uneven without a table of numbers. */
const listWidth = (i: number) => `${56 + ((11 * i) % 24)}%`
const cellWidth = (i: number) => `${44 + ((9 * i) % 30)}%`
const times = <T,>(count: number, make: (i: number) => T) => Array.from({ length: count }, (_, i) => make(i))

function Card({ className, children, style }: { className?: string; children?: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={style}
      className={cn("rounded-lg border border-dashed border-(--dash) bg-(--card-fill) p-4", className)}
    >
      {children}
    </div>
  )
}

function Bar({ className, width }: { className?: string; width?: string }) {
  return <div style={{ width }} className={cn("h-3 rounded-full bg-(--block-fill)", className)} />
}

const Lines = ({ count = 4 }: { count?: number }) => (
  <div className="space-y-3">
    {times(count, (i) => (
      <Bar key={i} width={listWidth(i)} />
    ))}
  </div>
)

const List = ({ count = 10, badge = false }: { count?: number; badge?: boolean }) => (
  <div className="space-y-3">
    {times(count, (i) => (
      <div key={i} className="flex items-center gap-3">
        <Bar className="size-2.5 shrink-0" />
        <div className="min-w-0 flex-1">
          <Bar width={listWidth(i)} />
        </div>
        {badge && <Bar className="w-9 shrink-0" />}
      </div>
    ))}
  </div>
)

/** A table without text: three columns, with the row lines drawn over the full width of the card. */
const Rows = ({ count, className }: { count: number; className: string }) => (
  <div className="divide-y divide-dashed divide-(--dash)">
    {times(count, (i) => (
      <div key={i} className={cn("grid grid-cols-[96px_minmax(0,1fr)_64px] items-center gap-4 px-4", className)}>
        <Bar className="w-16" />
        <Bar width={cellWidth(i)} />
        <Bar className="ml-auto w-9" />
      </div>
    ))}
  </div>
)

const Stat = ({ index }: { index: number }) => (
  <Card className="flex flex-col justify-between">
    <Bar width={index % 2 ? "51%" : "42%"} />
    <Bar className="h-4 w-20" />
  </Card>
)

const grid = (columns: number, rows?: number): CSSProperties => ({
  gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
  gridTemplateRows: rows ? `repeat(${rows}, minmax(0, 1fr))` : undefined,
})

/** The scrolled surface. `fill` makes the content at least as tall as the panel, so grids can stretch. */
const Surface = ({ className, children }: { className?: string; children: ReactNode }) => (
  <ScrollArea className="min-h-0 flex-1">
    <div className={cn("min-h-full p-4 pr-[18px]", className)}>{children}</div>
  </ScrollArea>
)

/** `wide` is the window's width class: 0 below 640 px, 1 from 640, 2 from 1024, 3 from 1280. */
export function MainPanel({ tab, wide }: { tab: string; wide: number }) {
  const columns = [1, 2, 2, 3][wide]
  switch (tab) {
    case "Activity":
      return (
        <Surface className="space-y-3">
          {times(12, (i) => (
            <Card key={i}>
              <Lines count={i % 3 ? 2 : 3} />
            </Card>
          ))}
        </Surface>
      )
    case "Calls":
      return (
        <Surface className="grid">
          <div className="grid gap-3" style={grid(columns, 6 / columns)}>
            {times(6, (i) => (
              <Card key={i} className="flex flex-col justify-between">
                <Bar className="size-16" />
                <Bar className="w-24" />
              </Card>
            ))}
          </div>
        </Surface>
      )
    case "Team":
      return (
        <Surface className="grid">
          <div className="grid gap-4" style={grid(wide > 1 ? 2 : 1)}>
            <Card>
              <List count={10} />
            </Card>
            <Card>
              <List count={9} />
            </Card>
          </div>
        </Surface>
      )
    case "Notes":
      return (
        <Surface className="grid">
          <div className="grid gap-3" style={grid(columns, 12 / columns)}>
            {times(12, (i) => (
              <Stat key={i} index={i} />
            ))}
          </div>
        </Surface>
      )
    case "Tasks":
      return (
        <Surface className="space-y-4">
          <Card className="grid grid-cols-3 gap-3">
            {times(6, (i) => (
              <div key={i} className="h-12 rounded-md bg-(--block-fill)" />
            ))}
          </Card>
          <Card>
            <List count={12} badge />
          </Card>
        </Surface>
      )
    case "Files":
      return (
        <Surface className="grid">
          <div className="grid gap-3" style={grid([1, 2, 3, 4][wide], undefined)}>
            {times(16, (i) => (
              <Card key={i} className="flex flex-col justify-between p-3">
                <div className="size-7 rounded-lg bg-(--block-fill)" />
                <Bar width="62%" />
              </Card>
            ))}
          </div>
        </Surface>
      )
    default:
      return (
        <Surface className="space-y-4">
          <div className="grid auto-rows-[96px] gap-3" style={grid(columns)}>
            {times(6, (i) => (
              <Stat key={i} index={i} />
            ))}
          </div>
          <Card>
            <List badge />
          </Card>
        </Surface>
      )
  }
}

export function SidePanel({ tab }: { tab: string }) {
  return tab === "Comments" ? (
    <Surface className="space-y-3">
      {times(14, (i) => (
        <Card key={i} className={cn("w-[82%] p-3", i % 2 === 1 && "ml-auto")}>
          <Lines count={i % 2 ? 1 : i % 4 ? 2 : 3} />
        </Card>
      ))}
    </Surface>
  ) : (
    <Surface className="space-y-5">
      {times(5, (i) => (
        <div key={i} className="space-y-3">
          <Bar className="w-24" />
          <div className="pl-4">
            <Lines />
          </div>
        </div>
      ))}
    </Surface>
  )
}

export function WorkPanel({ tab, wide }: { tab: string; wide: number }) {
  const heading = <Bar className="h-4 w-32" />
  const columns = (template: string) => ({ gridTemplateColumns: wide > 1 ? template : "minmax(0, 1fr)" })
  switch (tab) {
    case "Webhooks":
      return (
        <Surface className="grid">
          <div className="grid gap-4" style={columns("320px minmax(0, 1fr)")}>
            <Card className="space-y-4">
              {heading}
              <List count={7} />
            </Card>
            <Card className="space-y-4">
              <div className="space-y-2">
                <Bar className="h-4 w-36" />
                <Bar className="w-56" />
              </div>
              <List count={8} badge />
            </Card>
          </div>
        </Surface>
      )
    case "Events":
      return (
        <Surface className="flex flex-col gap-4">
          <div className="grid gap-3" style={grid(wide > 1 ? 4 : 1)}>
            {times(3, (i) => (
              <Card key={i} className="flex h-20 flex-col justify-between">
                <Bar className="w-20" />
                <Bar className="h-4" width={`${44 + 7 * i}%`} />
              </Card>
            ))}
          </div>
          <Card className="flex-1 p-0">
            <Rows count={12} className="h-12" />
          </Card>
        </Surface>
      )
    case "Logs":
      return (
        <Surface className="grid">
          <div className="grid gap-4" style={columns("minmax(0, 1fr) 280px")}>
            <Card className="p-0">
              <Rows count={14} className="h-10" />
            </Card>
            <Card className="space-y-4">
              <Bar className="h-4 w-24" />
              <Lines count={8} />
            </Card>
          </div>
        </Surface>
      )
    case "Health":
      return (
        <Surface className="grid">
          <div className="grid gap-4" style={columns("320px minmax(0, 1fr)")}>
            <Card className="space-y-4">
              {heading}
              <Lines count={8} />
            </Card>
            <Card className="p-0">
              <Rows count={11} className="h-12" />
            </Card>
          </div>
        </Surface>
      )
    case "Inspector":
      return (
        <Surface className="grid">
          <div className="grid gap-4" style={columns("minmax(0, 1fr) 320px")}>
            <Card className="grid grid-cols-2 gap-3">
              <div className="h-28 rounded-lg bg-(--block-fill)" />
              <div className="h-28 rounded-lg bg-(--block-fill)" />
              <div className="col-span-2 h-36 rounded-lg bg-(--block-fill)" />
            </Card>
            <Card className="space-y-4">
              {heading}
              <List count={8} />
            </Card>
          </div>
        </Surface>
      )
    default:
      return (
        <Surface className="grid">
          <div className="grid gap-4" style={grid(wide > 1 ? 2 : 1)}>
            {times(3, (i) => (
              <Card key={i} className="divide-y divide-dashed divide-(--dash) p-0">
                <div className="flex h-12 items-center px-4">
                  <Bar className="h-4 w-36" />
                </div>
                {times(7, (j) => (
                  <div key={j} className="flex h-12 items-center gap-4 px-4">
                    <Bar className="flex-1" />
                    <Bar className="h-5 w-10" />
                  </div>
                ))}
              </Card>
            ))}
          </div>
        </Surface>
      )
  }
}

/** A divider that is dragged, or moved with the arrow keys. `resize` gets the distance in pixels. */
export function Handle({ axis, resize }: { axis: "x" | "y"; resize: (difference: number) => void }) {
  function start(event: PointerEvent<HTMLDivElement>) {
    event.preventDefault()
    const { dataset } = event.currentTarget
    dataset.dragging = ""
    const origin = axis === "x" ? event.clientX : event.clientY
    const stop = new AbortController()
    const { signal } = stop
    const end = () => {
      stop.abort()
      delete dataset.dragging
    }
    // A move without a pressed button means that the release was missed, outside the window.
    const move = (e: globalThis.PointerEvent) =>
      e.buttons ? resize((axis === "x" ? e.clientX : e.clientY) - origin) : end()
    window.addEventListener("pointermove", move, { signal })
    window.addEventListener("pointerup", end, { signal })
    window.addEventListener("pointercancel", end, { signal })
  }
  return (
    <div
      className="bench-handle"
      data-axis={axis}
      role="separator"
      tabIndex={0}
      aria-orientation={axis === "x" ? "vertical" : "horizontal"}
      onPointerDown={start}
      onKeyDown={(event) => {
        const by = (axis === "x" ? { ArrowLeft: -24, ArrowRight: 24 } : { ArrowUp: -24, ArrowDown: 24 }) as Record<string, number>
        if (!by[event.key]) return
        event.preventDefault()
        resize(by[event.key])
      }}
    />
  )
}
