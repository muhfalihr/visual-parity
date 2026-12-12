import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { useRail, useShell } from "./shell-context"
import type { ShellChild, ShellEntry, ShellGroup, ShellLink, ShellTone } from "./shell-model"

/** A 32px navigation row. */
const ROW =
  "flex h-8 w-full min-w-0 items-center gap-2 overflow-hidden rounded-(--sh-radius-item) px-2 text-sm font-[430] tracking-[0.15px] text-sidebar-foreground outline-none transition-colors hover:bg-(--sh-hover) focus-visible:ring-2 focus-visible:ring-ring data-active:bg-(--sh-active) data-active:font-medium data-active:tracking-[0.4px] data-active:text-(--sh-active-ink)"
/** The 16px slot at the start of a row; holds an icon or a status dot. */
const SLOT = "flex size-4 shrink-0 items-center justify-center [&>svg]:size-4"
/** Row text. Fades out when the sidebar folds into the icon rail. */
const LABEL =
  "min-w-0 truncate text-left transition-opacity duration-200 group-data-[rail=true]:opacity-0"
/** Adornments after the label: tag, counter, chevron. */
const END =
  "ml-auto flex shrink-0 items-center transition-opacity duration-200 group-data-[rail=true]:opacity-0"
/** A tag chip. Its 11px line box drops the text a pixel below where `leading-none` puts it, as in the reference. */
const TAG =
  "inline-flex h-[18px] shrink-0 items-center rounded-(--sh-radius-chip) border border-(--sh-tag-border) bg-(--sh-tag-bg) px-1 text-[10px] leading-[11px] font-medium text-(--sh-tag-text) transition-opacity duration-200 group-data-[rail=true]:opacity-0"
const COUNT =
  "inline-flex h-[18px] min-w-[23px] items-center justify-center rounded-(--sh-radius-chip) border border-(--sh-ok-border) bg-(--sh-ok-bg) px-1 text-[11px] leading-none font-normal tracking-normal tabular-nums text-(--sh-ok-text)"
const CHEVRON = "size-4 text-sidebar-foreground/60 transition-transform duration-200"

/** Section label above a group of rows. Folds away in the rail. */
const LABEL_ROW =
  "flex h-8 w-full items-center px-2 text-[13px] font-[565] tracking-[-0.045em] text-(--sh-label) outline-none transition-[margin,opacity] duration-200 group-data-[rail=true]:pointer-events-none group-data-[rail=true]:-mt-8 group-data-[rail=true]:opacity-0 focus-visible:ring-2 focus-visible:ring-ring"

/** A nested row: 28px, and its ink dims like the top-level rows when active. */
const SUB_ROW =
  "flex h-7 w-full min-w-0 items-center overflow-hidden rounded-(--sh-radius-item) px-2 text-sm font-[430] tracking-[0.15px] text-sidebar-foreground outline-none transition-colors hover:bg-(--sh-hover) focus-visible:ring-2 focus-visible:ring-ring data-active:bg-(--sh-active) data-active:text-(--sh-active-ink)"

const LINK_ROW =
  "flex h-7 w-full min-w-0 items-center gap-2 overflow-hidden rounded-(--sh-radius-item) px-2 text-xs font-normal tracking-[0.02em] text-sidebar-foreground outline-none transition-colors hover:bg-(--sh-hover) focus-visible:ring-2 focus-visible:ring-ring"

/** Collapsible panel that animates its height from 0. */
const PANEL =
  "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0"

function StatusDot({ tone }: { tone?: ShellTone }) {
  if (!tone) return null
  // The reference draws the dot one pixel right of the icon slot's centre.
  return <span data-tone={tone} className="vp-sh-dot translate-x-px" />
}

/** Shows a tooltip while the sidebar is an icon rail; renders nothing extra otherwise. */
export function RailTooltip({
  label,
  side = "right",
  hidden,
  children,
}: {
  label: string
  side?: "right" | "top"
  hidden?: boolean
  children: React.ReactElement
}) {
  const rail = useRail()
  if (!rail) return children
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent side={side} hidden={hidden}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

function EntryRow({ entry }: { entry: ShellEntry }) {
  const shell = useShell()
  const Icon = entry.icon
  const hasChildren = !!entry.children?.length
  const open = shell.expanded[entry.id] ?? false
  const isActive = shell.active.includes(entry.id)

  const row = (
    <button
      type="button"
      data-active={isActive || undefined}
      aria-current={isActive ? "page" : undefined}
      aria-expanded={hasChildren ? open : undefined}
      onClick={() => {
        if (hasChildren) shell.setExpanded(entry.id, !open)
        else shell.activate(entry.id)
      }}
      className={ROW}
    >
      <span className={SLOT}>{Icon ? <Icon /> : <StatusDot tone={entry.tone} />}</span>
      <span className={LABEL}>{entry.label}</span>
      {entry.tag && <span className={TAG}>{entry.tag}</span>}
      {(entry.badge || hasChildren) && (
        <span className={END}>
          {entry.badge && <span className={COUNT}>{entry.badge}</span>}
          {hasChildren && (
            <ChevronDownIcon className={cn(CHEVRON, !open && "-rotate-90")} />
          )}
        </span>
      )}
    </button>
  )

  return <RailTooltip label={entry.label}>{row}</RailTooltip>
}

/** In the rail a parent row opens its children in a flyout next to the icon. */
function RailFlyout({ entry, items }: { entry: ShellEntry; items: ShellChild[] }) {
  const shell = useShell()
  const [open, setOpen] = React.useState(false)
  const Icon = entry.icon

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tooltip>
        <PopoverTrigger
          render={
            <TooltipTrigger
              render={
                <button
                  type="button"
                  aria-label={entry.label}
                  aria-expanded={open}
                  className={ROW}
                >
                  <span className={SLOT}>
                    {Icon ? <Icon /> : <StatusDot tone={entry.tone} />}
                  </span>
                  <span className={LABEL}>{entry.label}</span>
                </button>
              }
            />
          }
        />
        <TooltipContent side="right" hidden={open}>
          {entry.label}
        </TooltipContent>
      </Tooltip>
      <PopoverContent side="right" align="start" sideOffset={8} className="w-52 gap-1 p-1">
        <div className="px-2 py-1.5 text-xs font-medium text-(--sh-quiet)">{entry.label}</div>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                data-active={shell.active.includes(item.id) || undefined}
                onClick={() => {
                  shell.activate(item.id)
                  setOpen(false)
                }}
                className={SUB_ROW}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

function SubList({ id, items }: { id: string; items: ShellChild[] }) {
  const shell = useShell()
  if (!items.length) return null
  return (
    <Collapsible
      open={shell.expanded[id] ?? false}
      onOpenChange={(open) => shell.setExpanded(id, open)}
    >
      <CollapsibleContent className={PANEL}>
        <ul className="mr-6 ml-[25px] flex flex-col gap-1 py-0.5">
          {items.map((item) => {
            const isActive = shell.active.includes(item.id)
            return (
              <li key={item.id}>
                <button
                  type="button"
                  data-active={isActive || undefined}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => shell.activate(item.id)}
                  className={SUB_ROW}
                >
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}

function NavEntry({ entry }: { entry: ShellEntry }) {
  const rail = useRail()
  const items = entry.children ?? []
  const flyout = rail && items.length > 0

  return (
    <li>
      {flyout ? <RailFlyout entry={entry} items={items} /> : <EntryRow entry={entry} />}
      {!rail && <SubList id={entry.id} items={items} />}
    </li>
  )
}

function NavGroup({ group }: { group: ShellGroup }) {
  const shell = useShell()
  const open = shell.expanded[group.id] ?? true
  // A "tight" group stacks its rows with 1px between them instead of the usual 4px.
  const list = (
    <ul className={cn("flex flex-col", group.tight ? "gap-px" : "gap-1")}>
      {group.entries.map((entry) => (
        <NavEntry key={entry.id} entry={entry} />
      ))}
    </ul>
  )

  return (
    <section className="p-2">
      {group.collapsible ? (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => shell.setExpanded(group.id, !open)}
          className={cn(LABEL_ROW, "cursor-pointer hover:text-sidebar-foreground")}
        >
          {group.label}
          <ChevronDownIcon
            className={cn(CHEVRON, "ml-auto text-(--sh-label)/60", !open && "-rotate-90")}
          />
        </button>
      ) : (
        <div className={LABEL_ROW}>{group.label}</div>
      )}
      {group.collapsible ? (
        <Collapsible
          open={open}
          onOpenChange={(next) => shell.setExpanded(group.id, next)}
        >
          <CollapsibleContent className={PANEL}>{list}</CollapsibleContent>
        </Collapsible>
      ) : (
        list
      )}
    </section>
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
  return (
    <ul className="flex flex-col p-2">
      {links.map((link) => {
        const Icon = link.icon
        const row = (
          <button type="button" className={LINK_ROW}>
            <Icon className="size-3.5 shrink-0" />
            <span className={LABEL}>{link.label}</span>
          </button>
        )
        return (
          <li key={link.id}>
            <RailTooltip label={link.label}>{row}</RailTooltip>
          </li>
        )
      })}
    </ul>
  )
}
