import type { ReactElement, ReactNode } from "react"
import { cn } from "cn"
import { ChevronDownIcon, CopyIcon, EllipsisIcon, ExternalLinkIcon, StarIcon, Trash2Icon } from "lucide-react"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { useShell } from "./shell-context"
import type { ShellEntry, ShellGroup, ShellLink, ShellTone } from "./shell-model"

const RING = "outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
/** A navigation row: 32px high, and a 32px square in the rail. */
const ROW = `flex h-8 w-full min-w-0 items-center gap-2 overflow-hidden rounded-lg p-2 text-left text-sm text-sidebar-foreground transition-[width,height,padding] hover:bg-(--sh-active) hover:text-(--sh-active-ink) data-active:bg-(--sh-active) data-active:font-medium data-active:text-(--sh-active-ink) group-data-[rail=true]:size-8 [&_svg]:size-4 [&_svg]:shrink-0 ${RING}`
const SUB_ROW = `flex h-7 w-full min-w-0 items-center overflow-hidden rounded-lg px-2 text-left text-sm text-sidebar-foreground hover:bg-(--sh-active) hover:text-(--sh-active-ink) data-active:bg-(--sh-active) data-active:text-(--sh-active-ink) ${RING}`
const LINK_ROW = `flex h-7 w-full min-w-0 items-center gap-2 overflow-hidden rounded-lg p-2 text-left text-xs text-sidebar-foreground transition-[width,height,padding] hover:bg-(--sh-active) hover:text-(--sh-active-ink) group-data-[rail=true]:size-8 [&_svg]:size-3.5 [&_svg]:shrink-0 ${RING}`
/** The label above a group; it folds away into the rail. */
const LABEL = `flex h-8 w-full shrink-0 items-center rounded-lg px-2 text-xs font-medium text-sidebar-foreground/70 transition-[margin,opacity] duration-200 ease-linear group-data-[rail=true]:-mt-8 group-data-[rail=true]:opacity-0 ${RING}`
const TAG =
  "inline-flex h-[18px] shrink-0 items-center rounded-(--sh-radius-chip) border border-(--sh-tag-border) bg-(--sh-tag-bg) px-1 text-[10px] leading-none font-medium"
const COUNT =
  "ml-auto inline-flex h-[18px] min-w-[23px] shrink-0 items-center justify-center rounded-(--sh-radius-chip) border border-(--sh-ok-border) bg-(--sh-ok-bg) px-1 text-[10px] leading-none font-medium tabular-nums text-(--sh-ok-text)"
const CHEVRON = "ml-auto size-4 shrink-0 opacity-60 transition-transform"

/** Names a row while only its icon is shown. */
function RailTooltip({ label, children }: { label: string; children: ReactElement }) {
  const { rail } = useShell()
  return (
    <Tooltip disabled={!rail}>
      <TooltipTrigger render={children} />
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

function StatusDot({ tone }: { tone?: ShellTone }) {
  return (
    <span className="flex size-4 shrink-0 items-center justify-center">
      <span data-tone={tone} className="vp-sh-dot translate-x-px" />
    </span>
  )
}

function RowContent({ entry }: { entry: ShellEntry }) {
  const Icon = entry.icon
  return (
    <>
      {Icon ? <Icon /> : <StatusDot tone={entry.tone} />}
      <span className="truncate">{entry.label}</span>
      {entry.tag && <span className={TAG}>{entry.tag}</span>}
      {entry.badge && <span className={COUNT}>{entry.badge}</span>}
    </>
  )
}

/** The three dots at the end of a row and the actions behind them. */
function RowActions({ entry }: { entry: ShellEntry }) {
  const { isMobile, run } = useShell()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Actions for ${entry.label}`}
        className={`absolute top-1.5 right-1 flex size-5 items-center justify-center rounded-lg text-sidebar-foreground hover:bg-(--sh-active) hover:text-(--sh-active-ink) max-md:opacity-100 md:opacity-0 md:group-focus-within/row:opacity-100 md:group-hover/row:opacity-100 [&_svg]:size-4 ${RING}`}
      >
        <EllipsisIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={isMobile ? "left" : "right"}
        align="start"
        className="w-40"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => run(`details:${entry.id}`)}>
            <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
            Details
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => run(`copy-link:${entry.id}`)}>
            <CopyIcon className="size-3.5 text-muted-foreground" />
            Copy Link
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => run(`pin:${entry.id}`)}>
            <StarIcon className="size-3.5 text-muted-foreground" />
            Pin to Favorites
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => run(`remove:${entry.id}`)}>
          <Trash2Icon className="size-3.5 opacity-60" />
          Remove
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function LeafRow({ entry }: { entry: ShellEntry }) {
  const { active, activate } = useShell()
  const isActive = active.includes(entry.id)
  return (
    <li className="group/row relative">
      <RailTooltip label={entry.label}>
        <button
          type="button"
          data-active={isActive || undefined}
          aria-current={isActive ? "page" : undefined}
          onClick={() => activate(entry.id)}
          className={ROW}
        >
          <RowContent entry={entry} />
        </button>
      </RailTooltip>
      {entry.actions && <RowActions entry={entry} />}
    </li>
  )
}

/** A row with children: they unfold under it, or in a menu beside its icon in the rail. */
function ParentRow({ entry }: { entry: ShellEntry }) {
  const { rail, active, activate, expanded, setExpanded } = useShell()
  const open = expanded[entry.id] ?? false

  if (rail)
    return (
      <li>
        <DropdownMenu>
          <RailTooltip label={entry.label}>
            <DropdownMenuTrigger className={ROW}>
              <RowContent entry={entry} />
            </DropdownMenuTrigger>
          </RailTooltip>
          <DropdownMenuContent side="right" align="start" sideOffset={8} className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>{entry.label}</DropdownMenuLabel>
              {entry.children?.map((item) => (
                <DropdownMenuItem key={item.id} onClick={() => activate(item.id)}>
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </li>
    )

  return (
    <Collapsible render={<li />} open={open} onOpenChange={(next) => setExpanded(entry.id, next)}>
      <CollapsibleTrigger className={ROW}>
        <RowContent entry={entry} />
        <ChevronDownIcon className={cn(CHEVRON, !open && "-rotate-90")} />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="mr-6 ml-[15px] flex flex-col gap-1 border-l border-(--sh-nest) py-0.5 pl-[9px]">
          {entry.children?.map((item) => {
            const isActive = active.includes(item.id)
            return (
              <li key={item.id}>
                <button
                  type="button"
                  data-active={isActive || undefined}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => activate(item.id)}
                  className={SUB_ROW}
                >
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}

function NavGroup({ group }: { group: ShellGroup }) {
  const { expanded, setExpanded } = useShell()
  const frame = cn("p-2", group.railHidden && "group-data-[rail=true]:hidden")
  const list: ReactNode = (
    <ul className={cn("flex flex-col", group.tight ? "gap-px" : "gap-1")}>
      {group.entries.map((entry) =>
        entry.children?.length ? (
          <ParentRow key={entry.id} entry={entry} />
        ) : (
          <LeafRow key={entry.id} entry={entry} />
        )
      )}
    </ul>
  )

  if (!group.collapsible)
    return (
      <section className={frame}>
        <div className={LABEL}>{group.label}</div>
        {list}
      </section>
    )

  const open = expanded[group.id] ?? true
  return (
    <Collapsible
      render={<section />}
      open={open}
      onOpenChange={(next) => setExpanded(group.id, next)}
      className={frame}
    >
      <CollapsibleTrigger className={LABEL}>
        {group.label}
        <ChevronDownIcon className={cn(CHEVRON, !open && "-rotate-90")} />
      </CollapsibleTrigger>
      <CollapsibleContent>{list}</CollapsibleContent>
    </Collapsible>
  )
}

export function ShellNav({ groups }: { groups: ShellGroup[] }) {
  return (
    <nav
      aria-label="Main"
      className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto"
    >
      {groups.map((group) => (
        <NavGroup key={group.id} group={group} />
      ))}
    </nav>
  )
}

/** Secondary links pinned to the bottom of the sidebar. */
export function ShellLinks({ links }: { links: ShellLink[] }) {
  const { run } = useShell()
  return (
    <ul className="flex flex-col p-2">
      {links.map(({ id, label, icon: Icon }) => (
        <li key={id}>
          <RailTooltip label={label}>
            <button type="button" onClick={() => run(id)} className={LINK_ROW}>
              <Icon />
              <span className="truncate">{label}</span>
            </button>
          </RailTooltip>
        </li>
      ))}
    </ul>
  )
}
