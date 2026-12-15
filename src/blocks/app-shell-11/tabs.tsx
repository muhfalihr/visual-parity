import type { KeyboardEvent, ReactNode } from "react"
import {
  Activity,
  ChevronDown,
  File,
  FileText,
  Folder,
  HeartPulse,
  LayoutDashboard,
  List,
  Mail,
  MessageSquare,
  RefreshCw,
  ScanSearch,
  Settings,
  SquareCheck,
  Webhook,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { quiet } from "./menus"

interface Tab {
  name: string
  icon: LucideIcon
  count?: number
  tone?: string
}

const AMBER = "border-(--amber-line) bg-(--amber-fill) text-(--amber-ink)"
const VIOLET = "border-(--violet-line) bg-(--violet-fill) text-(--violet-ink)"
const RED = "border-(--red-line) bg-(--red-fill) text-(--red-ink)"

/** Each bar with the panel widths from which one more tab fits; the rest goes into the "+N more" menu. */
const bars: Record<"main" | "side" | "work", { tabs: Tab[]; fits: number[] }> = {
  main: {
    tabs: [
      { name: "Overview", icon: LayoutDashboard },
      { name: "Activity", icon: Activity },
      { name: "Briefs", icon: Mail, count: 6 },
      { name: "Calls", icon: MessageSquare, count: 3 },
      { name: "Team", icon: RefreshCw },
      { name: "Notes", icon: File },
      { name: "Tasks", icon: SquareCheck },
      { name: "Files", icon: Folder },
    ],
    fits: [0, 342, 447, 550, 631, 685, 765, 765],
  },
  side: {
    tabs: [
      { name: "Details", icon: List },
      { name: "Comments", icon: MessageSquare, count: 4 },
    ],
    fits: [0, 289],
  },
  work: {
    tabs: [
      { name: "Settings", icon: Settings },
      { name: "Webhooks", icon: Webhook },
      { name: "Events", icon: Activity, count: 8, tone: AMBER },
      { name: "Logs", icon: FileText, count: 3, tone: VIOLET },
      { name: "Health", icon: HeartPulse, count: 12, tone: RED },
      { name: "Inspector", icon: ScanSearch },
    ],
    fits: [0, 332, 449, 557, 632, 639],
  },
}

const Count = ({ count, tone }: Tab) => (
  <span
    className={cn(
      "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full border border-(--count-line) bg-(--count-fill) px-1 pt-px text-[10px] leading-none font-medium text-(--count-ink) tabular-nums",
      tone,
    )}
  >
    {count}
  </span>
)

export function TabBar({
  kind,
  width,
  active,
  onSelect,
  children,
}: {
  kind: keyof typeof bars
  width: number
  active: string
  onSelect: (tab: string) => void
  children?: ReactNode
}) {
  const { tabs, fits } = bars[kind]
  const work = kind === "work"
  const shown = fits.filter((from) => width >= from).length
  const rest = tabs.slice(shown)
  const picked = rest.find((tab) => tab.name === active)

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: shown - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const target = (next + shown) % shown
    onSelect(tabs[target].name)
    event.currentTarget.parentElement?.querySelectorAll("button")[target]?.focus()
  }

  return (
    <div
      className={cn(
        "relative flex h-11 shrink-0 items-center",
        work
          ? "px-[17px] pt-px shadow-[inset_0_1px_var(--border)] max-sm:px-[13px]"
          : "px-[13px] pb-px shadow-[inset_0_-1px_var(--border)] [clip-path:inset(0_0_-4px)]",
      )}
    >
      <div role="tablist" aria-label={kind} className="flex h-full gap-[6px]">
        {tabs.slice(0, shown).map((tab, index) => {
          const selected = tab.name === active
          return (
            <button
              key={tab.name}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected || (picked && index === 0) ? 0 : -1}
              onKeyDown={(event) => move(event, index)}
              onClick={() => onSelect(tab.name)}
              className={cn(
                "relative flex shrink-0 items-center gap-1.5 -mx-0.5 -my-px rounded-md border border-transparent px-[7px] hover:[--count-ink:currentColor] aria-selected:[--count-ink:currentColor] font-medium whitespace-nowrap text-(--tab-ink) transition-colors outline-none hover:text-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50",
                "after:absolute after:inset-x-px after:h-0.5 after:bg-foreground after:opacity-0 after:transition-opacity",
                work ? "after:top-0" : "after:bottom-0",
                selected && "text-foreground after:opacity-100",
              )}
            >
              <tab.icon size={16} />
              {tab.name}
              {tab.count && <Count {...tab} />}
            </button>
          )
        })}
      </div>
      <div className={cn("absolute flex items-center gap-1", work ? "right-4 max-sm:right-3" : "right-3")}>
        {rest.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button
                  variant="ghost"
                  className={cn(
                    "relative px-2",
                    picked
                      ? "after:absolute after:-inset-x-px after:h-0.5 after:bg-foreground " +
                          (work ? "after:-top-[7px]" : "after:-bottom-[7px]")
                      : quiet,
                  )}
                />}
            >
              {picked ? (
                <>
                  <picked.icon />
                  {picked.name}
                </>
              ) : (
                `+${rest.length} more`
              )}
              <ChevronDown />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              {rest.map((tab) => (
                <DropdownMenuItem key={tab.name} className="gap-2" onClick={() => onSelect(tab.name)}>
                  <tab.icon />
                  {tab.name}
                  {tab.count && (
                    <span className="mr-0.5 ml-auto flex [--count-ink:currentColor] *:pt-0">
                      <Count {...tab} />
                    </span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {children}
      </div>
    </div>
  )
}
