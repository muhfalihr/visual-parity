import { useState } from "react"
import {
  Bell,
  ChartColumn,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Ellipsis,
  Folder,
  LayoutDashboard,
  Layers,
  Search,
  SquareCheck,
  Users,
  type LucideIcon,
} from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { AccountMenu, Mark, OperatorMenu, PagesMenu, type Action } from "./menus"
import { Notices } from "./notices"
import type { Notice } from "./notices-model"

export interface Operator {
  name: string
  status?: "online" | "away"
}

const pages: { name: string; icon: LucideIcon; children?: string[] }[] = [
  { name: "Today", icon: LayoutDashboard },
  { name: "Handoffs", icon: Folder },
  { name: "Follow-ups", icon: SquareCheck },
  { name: "Brief Queue", icon: CircleDot, children: ["Unassigned", "Drafting", "Approved"] },
  { name: "Accounts", icon: Users, children: ["Segments", "Owners", "Permissions"] },
  { name: "Insights", icon: ChartColumn },
]

const focus = "outline-none focus-visible:ring-2 focus-visible:ring-ring"
const row = cn("flex h-8 w-full items-center gap-2 overflow-hidden rounded-md px-2 text-left whitespace-nowrap hover:bg-(--rail-hover)", focus)
const label = "flex h-8 w-full items-center px-2 text-xs font-medium text-foreground/70"

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")

export function Sidebar({
  compact,
  drawer,
  brand,
  organizations,
  organization,
  onOrganization,
  operators,
  notices,
  onSearch,
  action,
}: {
  /** Icons only. */
  compact: boolean
  /** Shown over the page of a phone. */
  drawer: boolean
  brand: string
  organizations: string[]
  organization: string
  onOrganization: (name: string) => void
  operators: Operator[]
  notices: Notice[]
  onSearch: () => void
  action: Action
}) {
  const [open, setOpen] = useState<string[]>([])
  const [listed, list] = useState(true)
  const [unread, setUnread] = useState(true)
  return (
    <div className={cn("flex h-full flex-col overflow-hidden text-sm whitespace-nowrap", drawer ? "bg-(--rail-solid)/60" : "border-r bg-(--rail)")}>
      <div className="flex h-[50px] shrink-0 items-center gap-2 border-b px-2.5 font-medium">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
          <Layers size={18} />
        </span>
        {!compact && <span className="will-change-transform">{brand}</span>}
      </div>
      <ScrollArea className="min-h-0 flex-1">
        <div className={cn("p-2", compact && "pr-[7px]")}>
          <button
            type="button"
            aria-label="Search"
            onClick={onSearch}
            className="flex h-8 w-full items-center gap-[7px] rounded-lg border border-input px-[7px] text-muted-foreground outline-none hover:bg-(--rail-search) hover:text-foreground focus-visible:bg-(--rail-search) focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Search size={14} className="shrink-0 text-muted-foreground" />
            {!compact && (
              <>
                Search...
                <kbd className="ml-auto grid h-5 place-items-center rounded-md border border-(--kbd-line) px-1 font-sans text-xs font-medium text-muted-foreground">
                  ⌘K
                </kbd>
              </>
            )}
          </button>
          <div className="mt-2">
            <Notices notices={notices} unread={unread} onRead={() => setUnread(false)} action={action}>
              <button type="button" aria-label="Notifications" className={row}>
                <span className="relative">
                  <Bell size={16} />
                  {unread && (
                    <span className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-(--rail-dot) ring-1 ring-(--rail-solid)" />
                  )}
                </span>
                {!compact && "Notifications"}
              </button>
            </Notices>
          </div>
          {compact ? <div className="h-2" /> : <h3 className={cn(label, "mt-2")}>Workspace</h3>}
          <div className="space-y-px">
            {pages.map(({ name, icon: Icon, children }, index) => {
              const expanded = open.includes(name)
              const button = (
                <button
                  type="button"
                  aria-label={name}
                  aria-expanded={children && !compact ? expanded : undefined}
                  className={cn(row, index === 0 && "bg-(--rail-hover) font-medium")}
                  onClick={() => {
                    if (!children) action(name)
                    else if (!compact) setOpen(expanded ? open.filter((v) => v !== name) : [...open, name])
                  }}
                >
                  <Icon size={16} />
                  {!compact && name}
                  {!compact && children && (
                    <ChevronRight
                      className={cn("ml-auto size-4 text-muted-foreground transition-transform", expanded && "rotate-90")}
                    />
                  )}
                </button>
              )
              return (
                <div key={name}>
                  {compact && children ? (
                    <PagesMenu name={name} pages={children} action={action} trigger={button} />
                  ) : (
                    button
                  )}
                  {!compact && children && expanded && (
                    <div className="ml-[15px] border-l pl-[9px]">
                      {children.map((page) => (
                        <button key={page} type="button" className={row} onClick={() => action(page)}>
                          {page}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          {!compact && (
            <>
              <button
                type="button"
                aria-expanded={listed}
                onClick={() => list(!listed)}
                className={cn(label, focus, "mt-4 justify-between rounded-md")}
              >
                Operators
                <ChevronDown className={cn("size-4 opacity-60 transition-transform duration-200", !listed && "-rotate-90")} />
              </button>
              {listed && (
                <div className="space-y-px">
                  {operators.map(({ name, status }) => (
                    <div key={name} className="group/operator relative">
                      <button type="button" className={row} onClick={() => action(name)}>
                        <span className="relative grid size-5 place-items-center rounded-full bg-muted text-[9px] font-medium">
                          {initials(name)}
                          {status && (
                            <span
                              className={cn(
                                "absolute right-0 bottom-0 size-2 scale-[.84] rounded-full ring-1 ring-(--rail-solid)",
                                status === "online" ? "bg-emerald-500" : "bg-amber-400",
                              )}
                            />
                          )}
                        </span>
                        {name}
                      </button>
                      <OperatorMenu name={name} action={action} />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </ScrollArea>
      {!compact && (
        <section
          className={cn(
            "mb-2 shrink-0 rounded-xl border bg-(--draft-top) text-xs will-change-transform",
            drawer ? "mx-2 [--start:8px]" : "mr-[9px] ml-2.5 min-w-[230px] [--start:7.5px]",
          )}
        >
          <h3 className="flex h-5 items-center pl-(--start) font-semibold">AI Drafts</h3>
          <div className="-mx-px -mb-px rounded-xl border bg-(--draft-card) pt-[7px] pr-[calc(16px-var(--start))] pb-1.5 pl-(--start)">
            <p className="leading-[17px] whitespace-normal text-muted-foreground">Credits fill up again when the next workspace cycle starts</p>
            <div className="mt-2 mb-1.5 h-1.5 overflow-hidden rounded-full bg-(--hatch-fill) bg-[repeating-linear-gradient(-45deg,var(--hatch)_0_1px,transparent_1px_4px)]">
              <div className="h-full w-[78%] bg-emerald-500" />
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span className="flex gap-1">
                <b className="font-semibold text-foreground">78%</b> Used
              </span>
              <span className="flex gap-1">
                <b className="font-semibold text-foreground">22%</b> Free
              </span>
            </div>
          </div>
        </section>
      )}
      <AccountMenu
        organizations={organizations}
        organization={organization}
        onOrganization={onOrganization}
        action={action}
      >
        <button
          type="button"
          aria-label="Organizations"
          className={cn(
            "flex h-11 w-full shrink-0 items-center gap-2 border-t px-3 font-medium hover:bg-(--rail-hover)",
            focus,
          )}
        >
          <Mark index={organizations.indexOf(organization)} className="size-6" />
          {!compact && (
            <>
              {organization}
              <Ellipsis className="mr-1 ml-auto size-4 text-muted-foreground" />
            </>
          )}
        </button>
      </AccountMenu>
    </div>
  )
}
