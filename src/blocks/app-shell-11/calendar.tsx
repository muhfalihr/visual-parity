import { useRef, useState, type KeyboardEvent } from "react"
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CornerUpLeft,
  CornerUpRight,
  Ellipsis,
  Globe,
  Pencil,
  Plus,
  Share2,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { dateKey, monthDays, parseKey } from "./calendar-model"
import { quiet, type Action } from "./menus"

export interface CalendarSource {
  name: string
  color: string
  visible: boolean
}
export interface CalendarAccount {
  email: string
  open?: boolean
  calendars: CalendarSource[]
}
export interface UpcomingEvent {
  title: string
  time: string
  color: string
  people: string[]
}

const SWATCHES = [
  "#e11d48",
  "#dc2626",
  "#ea580c",
  "#eab308",
  "#16a34a",
  "#0d9488",
  "#2563eb",
  "#4f46e5",
  "#9333ea",
  "#c026d3",
  "#6b7280",
  "#1f2937",
]
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const STEP: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }

const Counter = ({ children }: { children: number }) => (
  <span className="grid size-[18px] shrink-0 place-items-center rounded-[6px] border border-(--count-line) bg-(--count-fill) pt-px text-[10px] leading-none font-medium text-foreground tabular-nums">
    {children}
  </span>
)

function Month({ today, marked }: { today: string; marked: string[] }) {
  const home = parseKey(today)
  const [shown, show] = useState({ year: home.getFullYear(), month: home.getMonth() })
  const [selected, select] = useState(today)
  const grid = useRef<HTMLDivElement>(null)
  const first = new Date(shown.year, shown.month, 1)
  const away = (shown.year - home.getFullYear()) * 12 + shown.month - home.getMonth()
  const days = monthDays(shown.year, shown.month)
  const entry = days.some((day) => dateKey(day) === selected) ? selected : dateKey(first)
  const turn = (by: number) => {
    const next = new Date(shown.year, shown.month + by, 1)
    show({ year: next.getFullYear(), month: next.getMonth() })
  }
  const pick = (day: Date) => {
    select(dateKey(day))
    show({ year: day.getFullYear(), month: day.getMonth() })
  }

  function move(event: KeyboardEvent, day: Date) {
    const by = STEP[event.key]
    if (!by) return
    event.preventDefault()
    pick(new Date(day.getFullYear(), day.getMonth(), day.getDate() + by))
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>("[aria-pressed=true]")?.focus())
  }

  return (
    <div className="border-b pr-0.5 pb-[7.6px] pl-1 max-md:pb-2 max-md:pr-1">
      <div className="flex h-10 items-center pt-1 max-md:h-[39px] pr-2 pl-2 font-medium">
        <span className="mr-auto">{first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
        {away !== 0 && (
          <Button
            size="icon-xs"
            variant="ghost"
            className="mr-[3px] size-[22px]"
            aria-label="Back to this month"
            onClick={() => pick(home)}
          >
            {away > 0 ? <CornerUpLeft /> : <CornerUpRight />}
          </Button>
        )}
        <Button size="icon-sm" variant="ghost" aria-label="Previous month" onClick={() => turn(-1)}>
          <ChevronLeft />
        </Button>
        <Button size="icon-sm" variant="ghost" className="ml-0.5" aria-label="Next month" onClick={() => turn(1)}>
          <ChevronRight />
        </Button>
      </div>
      <div className="grid h-[19.5px] grid-cols-7 text-center text-[0.8rem] leading-[19px] text-muted-foreground">
        {WEEKDAYS.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div ref={grid} className="mt-2 grid grid-cols-7 gap-y-2">
        {days.map((day) => {
          const key = dateKey(day)
          const outside = day.getMonth() !== shown.month
          return (
            <button
              key={key}
              type="button"
              aria-label={day.toDateString()}
              aria-pressed={selected === key}
              tabIndex={key === entry ? 0 : -1}
              onKeyDown={(event) => move(event, day)}
              onClick={() => (selected === key ? select("") : pick(day))}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-md pt-[7.3px] outline-none ring-ring/50 hover:bg-muted focus:ring-3 dark:hover:bg-muted/50",
                outside && "text-muted-foreground",
                key === today && "bg-muted dark:hover:bg-muted",
                selected === key && "bg-primary text-primary-foreground hover:bg-primary dark:hover:bg-primary",
              )}
            >
              {marked.includes(key) && !outside && (
                <span className="absolute top-[calc(50%-11.2px)] size-1 rounded-full bg-current opacity-70" />
              )}
              {day.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function SourceRow({
  source,
  onChange,
  onDelete,
  action,
}: {
  source: CalendarSource
  onChange: (change: Partial<CalendarSource>) => void
  onDelete: () => void
  action: Action
}) {
  return (
    <div className="group/source relative flex h-9 items-center gap-2 pr-1 pl-[19px]">
      <span className="size-2 rounded-full" style={{ background: source.color }} />
      <label className="flex items-center gap-2 font-medium">
        <Checkbox checked={source.visible} onCheckedChange={(visible) => onChange({ visible })} />
        <span className={cn(!source.visible && "text-muted-foreground line-through")}>{source.name}</span>
      </label>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              size="icon-xs"
              variant="ghost"
              aria-label={`Options for ${source.name}`}
              className="-mr-px ml-auto opacity-0 group-hover/source:opacity-100 focus-visible:opacity-100"
            />
          }
        >
          <Ellipsis className="size-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <div className="grid grid-cols-[repeat(7,18px)] gap-1.5 px-2 py-1.5">
            {SWATCHES.map((color) => (
              <DropdownMenuItem
                key={color}
                aria-label={color}
                onClick={() => onChange({ color })}
                className={cn(
                  "size-[18px] justify-center rounded-full p-0 outline-offset-0 focus:shadow-(--swatch-ring)",
                  color === source.color && "shadow-(--swatch-ring)",
                )}
                style={{ background: color }}
              >
                {color === source.color && <Check className="size-2.5 text-white!" strokeWidth={1.5} />}
              </DropdownMenuItem>
            ))}
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => action(`Rename ${source.name}`)}>
            <Pencil />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={onDelete}>
            <Trash2 />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function CalendarRail({
  today,
  marked,
  accounts,
  events,
  timezone,
  action,
}: {
  today: string
  marked: string[]
  accounts: CalendarAccount[]
  events: UpcomingEvent[]
  timezone: string
  action: Action
}) {
  const [list, setList] = useState(accounts)
  const change = (at: number, next: Partial<CalendarAccount>) =>
    setList(list.map((account, i) => (i === at ? { ...account, ...next } : account)))

  return (
    <ScrollArea className="h-full bg-background text-sm">
      <div className="flex min-h-svh flex-col max-md:[&>:not(:first-child)]:mr-0.5">
        <Month today={today} marked={marked} />
        <section className="border-b px-[9px] pt-[18px] pb-[7.9px] max-md:pt-[15px]">
          <h3 className="mb-[7.1px] px-[3px] text-xs leading-4 font-medium tracking-wide text-muted-foreground max-md:mb-[6.1px]">
            MY CALENDARS
          </h3>
          {list.map(({ email, open, calendars }, at) => (
            <div key={email} className="pb-0.5">
              <button
                type="button"
                aria-expanded={!!open}
                onClick={() => change(at, { open: !open })}
                className={cn(
                  "-m-px flex h-7 w-[calc(100%+2px)] items-center gap-1 rounded-md border border-transparent bg-clip-padding px-1.5 text-[0.8rem] font-medium outline-none hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                  open && "bg-muted",
                )}
              >
                {open ? (
                  <ChevronDown className="size-3.5" />
                ) : (
                  <ChevronRight className="size-3.5 text-muted-foreground" />
                )}
                <span className="mr-auto -mt-[1.6px]">{email}</span>
                <Counter>{calendars.length}</Counter>
              </button>
              {open && (
                <div className="pt-[3px] pb-px">
                  {calendars.map((source, i) => (
                    <SourceRow
                      key={source.name}
                      source={source}
                      action={action}
                      onChange={(next) =>
                        change(at, { calendars: calendars.map((c, j) => (j === i ? { ...c, ...next } : c)) })
                      }
                      onDelete={() => change(at, { calendars: calendars.filter((_, j) => j !== i) })}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => action("Add account")}
            className="-mx-[3px] mt-[3px] flex h-7 w-[calc(100%+6px)] items-center gap-1 rounded-md border border-transparent px-2 font-medium text-muted-foreground outline-none hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Plus className="size-3.5" />
            Add account
          </button>
        </section>
        <section className="border-b px-1.5 pt-[12.1px] pb-2">
          <h3 className="mb-1 flex items-center justify-between px-1.5 text-xs font-medium tracking-wide text-muted-foreground">
            UP NEXT
            <Counter>{events.length}</Counter>
          </h3>
          <div className="space-y-0.5">
            {events.map(({ title, time, color, people }) => (
              <button
                key={title}
                type="button"
                onClick={() => action(title)}
                className="flex h-[55px] w-full gap-2.5 rounded-lg border border-transparent px-3 py-2 text-left outline-none hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="w-1 shrink-0 rounded-full" style={{ background: color }} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-4">
                    <span className="mr-auto truncate font-medium">{title}</span>
                    <span className="mr-0.5 -ml-0.5 flex shrink-0">
                      {people.map((initials) => (
                        <span
                          key={initials}
                          className="grid size-4 place-items-center rounded-full bg-muted text-[7px] font-medium"
                        >
                          {initials}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="mt-[1.3px] block text-xs font-medium text-muted-foreground">{time}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
        <div className="space-y-1 p-3 pt-[12.3px]">
          <Button size="sm" className="w-full justify-start" onClick={() => action("New Event")}>
            <Plus className="size-4" />
            New Event
          </Button>
          <Button
            size="sm"
            variant="outline"
            className={cn("w-full justify-start", quiet)}
            onClick={() => action("Share Availability")}
          >
            <Share2 />
            Share Availability
          </Button>
        </div>
        <footer className="mt-auto flex h-11 shrink-0 items-center gap-2 border-t px-3 text-xs text-muted-foreground will-change-transform">
          <Globe className="size-4" />
          <div>
            <div className="text-[11px] leading-[17px] font-medium opacity-65">Your timezone</div>
            <div className="leading-4">{timezone}</div>
          </div>
        </footer>
      </div>
    </ScrollArea>
  )
}
