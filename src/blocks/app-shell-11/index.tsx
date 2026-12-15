import { useEffect, useState, type ReactNode } from "react"
import {
  Bot,
  CircleHelp,
  Columns2,
  Columns3,
  Maximize2,
  Minimize2,
  PanelBottom,
  PanelLeft,
  PanelRight,
  SquarePen,
  X,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { CalendarRail, type CalendarAccount, type UpcomingEvent } from "./calendar"
import { Breadcrumb, Mark, PanelMenu, quiet, SearchDialog, type Action } from "./menus"
import { sampleNotices, type Notice } from "./notices-model"
import { Handle, MainPanel, SidePanel, WorkPanel } from "./panels"
import { Sidebar, type Operator } from "./sidebar"
import { TabBar } from "./tabs"
import "./workbench.css"

export type { Action, CalendarAccount, Notice, Operator, UpcomingEvent }

export interface OperationsWorkbenchProps {
  brand?: string
  /** The last organization is the one that is open at first. */
  organizations?: string[]
  operators?: Operator[]
  notices?: Notice[]
  /** The day that counts as today, as 2026-02-24. */
  today?: string
  /** Days with a dot, in the same notation. */
  marked?: string[]
  accounts?: CalendarAccount[]
  events?: UpcomingEvent[]
  timezone?: string
  /** Called with the name of every command: a page, a button, or a menu item. */
  onAction?: Action
  /** What the three panels show for a tab, instead of the placeholders. */
  renderPanel?: (panel: "main" | "side" | "work", tab: string) => ReactNode
}

const ORGANIZATIONS = ["Nova", "Vertex", "Orbit"]
const OPERATORS: Operator[] = [
  { name: "Mira Cruz", status: "online" },
  { name: "Evan Blake", status: "online" },
  { name: "Noel Shah", status: "away" },
  { name: "Ivy Luna", status: "online" },
  { name: "Sara Beltran", status: "online" },
  { name: "Leon Carter" },
]
const MARKED = [
  "2026-02-20",
  "2026-02-22",
  "2026-02-24",
  "2026-02-25",
  "2026-02-27",
  "2026-03-01",
  "2026-03-03",
  "2026-03-06",
]
const ACCOUNTS: CalendarAccount[] = [
  {
    email: "evan@studio.test",
    open: true,
    calendars: [
      { name: "Work", color: "#4f46e5", visible: true },
      { name: "Personal", color: "#16a34a", visible: true },
      { name: "Meetings", color: "#9333ea", visible: true },
    ],
  },
  {
    email: "evan@mail.test",
    calendars: [
      { name: "Personal", color: "#ea580c", visible: true },
      { name: "Family", color: "#e11d48", visible: false },
    ],
  },
]
const EVENTS: UpcomingEvent[] = [
  { title: "Weekly Team Standup", time: "9:00 AM to 9:30 AM", color: "#4f46e5", people: ["LC", "EB", "SB"] },
  { title: "Design Review · Component Library", time: "11:00 AM to 12:00 PM", color: "#9333ea", people: ["AP"] },
  { title: "Coffee with Ivy", time: "2:00 PM to 2:30 PM", color: "#ea580c", people: [] },
]

const HEADERS = 98
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

/** The size of the window: the number of tabs and of columns depends on it. */
function useWindowSize() {
  const read = () => [window.innerWidth, window.innerHeight]
  const [size, setSize] = useState(read)
  useEffect(() => {
    const update = () => setSize(read())
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])
  return size
}

export function OperationsWorkbench({
  brand = "Tally",
  organizations = ORGANIZATIONS,
  operators = OPERATORS,
  notices = sampleNotices,
  today = "2026-02-24",
  marked = MARKED,
  accounts = ACCOUNTS,
  events = EVENTS,
  timezone = "ET (-04:00) · America/New_York",
  onAction = () => {},
  renderPanel,
}: OperationsWorkbenchProps) {
  const [width, height] = useWindowSize()
  const phone = width < 768
  const stacked = width < 1024
  const wide = [640, 1024, 1280].filter((from) => width >= from).length

  const [organization, setOrganization] = useState(organizations[organizations.length - 1])
  const [searching, search] = useState(false)
  const [shown, setShown] = useState({ nav: true, side: true, calendar: true, work: true })
  const [drawer, setDrawer] = useState<"nav" | "calendar" | null>(null)
  const [full, setFull] = useState(false)
  const [hint, setHint] = useState(false)
  const [tabs, setTabs] = useState({ main: "Overview", side: "Details", work: "Settings" })
  // The shares of the main panel: of the width beside the details, of the height above them, and of the bench.
  const [share, setShare] = useState({ x: 0.62, y: 0.58, work: 0.64 })

  useEffect(() => {
    const open = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return
      event.preventDefault()
      search(true)
    }
    window.addEventListener("keydown", open)
    return () => window.removeEventListener("keydown", open)
  }, [])

  const toggle = (part: keyof typeof shown) => setShown({ ...shown, [part]: !shown[part] })
  const toggleNav = () => (phone ? setDrawer("nav") : toggle("nav"))
  const toggleCalendar = () => (phone ? setDrawer("calendar") : toggle("calendar"))
  const select = (panel: keyof typeof tabs) => (tab: string) => setTabs({ ...tabs, [panel]: tab })
  const focused = !Object.values(shown).some(Boolean)
  const focus = () => setShown({ nav: focused, side: focused, calendar: focused, work: focused })

  const center = width - (phone ? 0 : shown.nav ? 250 : 48) - (phone ? 0 : shown.calendar ? 280 : 1)
  const room = height - HEADERS
  // A divider is one pixel of its own between two panels; the shares divide what is left.
  const upper = shown.work ? (room - 1) * share.work : room
  const split = shown.side && !stacked
  const mainWidth = split ? (center - 1) * share.x : center

  const sidebar = (
    <Sidebar
      compact={!phone && !shown.nav}
      drawer={phone}
      brand={brand}
      organizations={organizations}
      organization={organization}
      onOrganization={setOrganization}
      operators={operators}
      notices={notices}
      onSearch={() => search(true)}
      action={onAction}
    />
  )
  const calendar = (
    <CalendarRail
      today={today}
      marked={marked}
      accounts={accounts}
      events={events}
      timezone={timezone}
      action={onAction}
    />
  )
  const folded = !phone && !shown.nav
  const railToggle = (
    <Tooltip open={hint} onOpenChange={setHint}>
      <TooltipTrigger
        closeOnClick={false}
        aria-label={folded ? "Expand the sidebar" : "Collapse the sidebar"}
        onClick={() => {
          setHint(false)
          if (phone) setDrawer(null)
          else toggle("nav")
        }}
        className="group/rail absolute top-1/2 -right-[18px] z-10 flex h-12 w-[18px] -translate-y-1/2 flex-col items-center justify-center outline-none *:h-2 *:w-0.5 *:bg-(--rail-grip) *:transition *:duration-200 hover:*:bg-muted-foreground"
      >
        <span
          className={cn("origin-bottom rounded-t-full", folded ? "group-hover/rail:-rotate-40" : "group-hover/rail:rotate-40")}
        />
        <span
          className={cn("origin-top rounded-b-full", folded ? "group-hover/rail:rotate-40" : "group-hover/rail:-rotate-40")}
        />
      </TooltipTrigger>
      <TooltipContent
        side="right"
        sideOffset={2}
        arrow={false}
        className="border px-[8.5px] py-0.5 text-[11px] leading-4 will-change-transform"
      >
        {folded ? "Expand" : "Collapse"}
      </TooltipContent>
    </Tooltip>
  )
  const searchDialog = <SearchDialog open={searching} onOpenChange={search} />
  const benchBar = (
    <TabBar
      kind="work"
      // The side padding of this bar is 4 px wider from 640 px on.
      width={(full ? width - 48 : center) - (width < 640 ? 0 : 8)}
      active={tabs.work}
      onSelect={select("work")}
    />
  )
  const benchBody = renderPanel?.("work", tabs.work) ?? <WorkPanel tab={tabs.work} wide={wide} />
  const benchButtons = (
    <div className="flex items-center gap-1 text-muted-foreground">
      <PanelMenu
        panel="bench"
        action={onAction}
        onReset={() => {
          setShare({ x: 0.62, y: 0.58, work: 0.64 })
          select("work")("Settings")
        }}
      />
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label={full ? "Restore the workbench" : "Maximize the workbench"}
        onClick={() => setFull(!full)}
      >
        {full ? <Minimize2 /> : <Maximize2 />}
      </Button>
      <Button
        size="icon-sm"
        variant="ghost"
        aria-label="Close the workbench"
        onClick={() => (full ? setFull(false) : toggle("work"))}
      >
        <X />
      </Button>
    </div>
  )
  const layout: [string, LucideIcon, () => void][] = [
    ["Toggle the sidebar", PanelLeft, toggleNav],
    ["Toggle the details", Columns2, () => toggle("side")],
    ["Toggle the calendar", PanelRight, toggleCalendar],
    ["Toggle the workbench", PanelBottom, () => toggle("work")],
    ["Focus mode", Columns3, focus],
  ]

  return (
    <main className="flex h-svh overflow-clip bg-background text-sm text-foreground">
      {!phone && (
        <aside
          style={{ width: shown.nav ? 250 : 48 }}
          className="relative shrink-0 transition-[width] duration-200 ease-linear motion-reduce:transition-none"
        >
          {sidebar}
          {railToggle}
        </aside>
      )}
      <section className="flex min-w-0 flex-1 flex-col overflow-clip">
        <header className="flex h-[50px] shrink-0 items-center justify-between overflow-hidden border-b px-4 max-sm:px-3">
          <div className="flex min-w-0 items-center">
            {phone && (
              <Button size="icon-sm" variant="ghost" aria-label="Open the sidebar" className="mr-2 -ml-1" onClick={toggleNav}>
                <PanelLeft />
              </Button>
            )}
            <Breadcrumb action={onAction} />
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              variant="ghost"
              className={cn(quiet, "max-xl:hidden")}
              onClick={() => onAction("Help")}
            >
              <CircleHelp data-icon="inline-start" />
              Help
            </Button>
            <Button variant="outline" onClick={() => onAction(`Ask ${brand}`)}>
              <Bot data-icon="inline-start" />
              <span>
                Ask<span className="max-xl:hidden"> {brand}</span>
              </span>
            </Button>
            <Button
              size="icon-sm"
              variant="ghost"
              aria-label="Calendar"
              className={cn(!phone && shown.calendar && "bg-muted dark:hover:bg-muted")}
              onClick={toggleCalendar}
            >
              <PanelRight />
            </Button>
          </div>
        </header>
        <header className="flex h-12 shrink-0 items-center gap-2 overflow-hidden border-b pr-4 pl-[18px] max-sm:pr-3 max-sm:pl-3.5">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <Mark index={organizations.indexOf(organization)} />
            <h1 className="text-xl tracking-[-0.01em] whitespace-nowrap will-change-transform">{organization}</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2 max-sm:gap-1.5">
            <Button
              variant="outline"
              className="max-sm:size-7 max-sm:px-0"
              aria-label="Add note"
              onClick={() => onAction("Add note")}
            >
              <SquarePen className="sm:-ml-0.5" />
              <span className="max-sm:hidden">Add note</span>
            </Button>
            <div className="flex">
              {layout.map(([name, Icon, run]) => (
                <Button
                  key={name}
                  size="icon"
                  variant="outline"
                  aria-label={name}
                  onClick={run}
                  className="rounded-none not-first:border-l-0 first:rounded-l-lg last:rounded-r-lg focus-visible:z-10"
                >
                  <Icon />
                </Button>
              ))}
            </div>
          </div>
        </header>
        <div className={cn("relative flex shrink-0", stacked && "flex-col")} style={{ height: upper }}>
          <div
            className="relative flex min-h-0 min-w-0 shrink-0 flex-col"
            style={{ width: split ? `calc((100% - 1px) * ${share.x})` : "100%", height: stacked && shown.side ? (upper - 1) * share.y : "100%" }}
          >
            <TabBar kind="main" width={mainWidth} active={tabs.main} onSelect={select("main")} />
            {renderPanel?.("main", tabs.main) ?? <MainPanel tab={tabs.main} wide={wide} />}
          </div>
          {shown.side && (
            <Handle
              axis={stacked ? "y" : "x"}
              resize={(by) =>
                setShare(
                  stacked
                    ? { ...share, y: clamp(share.y + by / upper, 0.2, 0.8) }
                    : { ...share, x: clamp(share.x + by / center, 0.25, 0.8) },
                )
              }
            />
          )}
          {shown.side && (
            <div className="flex min-h-0 min-w-0 flex-1 flex-col">
              <TabBar
                kind="side"
                width={stacked ? center : center - mainWidth}
                active={tabs.side}
                onSelect={select("side")}
              >
                <PanelMenu
                  panel="details"
                  action={onAction}
                  onReset={() => {
                    setShare({ ...share, x: 0.62, y: 0.58 })
                    select("side")("Details")
                  }}
                />
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Close the details"
                  className={quiet}
                  onClick={() => toggle("side")}
                >
                  <X />
                </Button>
              </TabBar>
              {renderPanel?.("side", tabs.side) ?? <SidePanel tab={tabs.side} />}
            </div>
          )}
        </div>
        {shown.work && (
          <Handle
            axis="y"
            resize={(by) => setShare({ ...share, work: clamp(share.work + by / room, 0.25, 0.8) })}
          />
        )}
        {shown.work && (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex h-10 shrink-0 items-center justify-between border-b px-4 font-semibold max-sm:px-3">
              Workbench
              {benchButtons}
            </div>
            {benchBody}
            {benchBar}
          </div>
        )}
      </section>
      {!phone && (
        <aside
          inert={!shown.calendar}
          style={{ width: shown.calendar ? 280 : 1 }}
          className="shrink-0 overflow-clip border-l transition-[width] duration-300 motion-reduce:transition-none"
        >
          <div className="h-full w-[279px] border-r border-transparent">{calendar}</div>
        </aside>
      )}
      <Sheet open={phone && drawer !== null} onOpenChange={(open) => !open && setDrawer(null)}>
        <SheetContent
          initialFocus={false}
          showCloseButton={false}
          side={drawer === "calendar" ? "right" : "left"}
          className="gap-0 bg-transparent data-[side=left]:w-72 data-[side=right]:w-[300px]"
        >
          <SheetTitle className="sr-only">{drawer === "calendar" ? "Calendar" : "Navigation"}</SheetTitle>
          {drawer === "calendar" ? calendar : sidebar}
          {drawer === "nav" && railToggle}
          {/* Inside the drawer the dialog counts as nested, so the drawer is not covered a second time. */}
          {searchDialog}
        </SheetContent>
      </Sheet>
      <Dialog open={full} onOpenChange={setFull}>
        <DialogContent
          showCloseButton={false}
          className="bench-dialog flex h-[calc(100%-48px)] w-[calc(100%-48px)] max-w-none flex-col gap-0 overflow-hidden p-0 sm:max-w-none"
        >
          <header className="flex h-12 shrink-0 items-center justify-between border-b bg-background px-5">
            <DialogTitle className="text-sm leading-5 font-semibold">Workbench</DialogTitle>
            {benchButtons}
          </header>
          {benchBody}
          <div className="bg-background">{benchBar}</div>
        </DialogContent>
      </Dialog>
      {!(phone && drawer) && searchDialog}
    </main>
  )
}
