import * as React from "react"
import { cn } from "cn"
import {
  BellIcon,
  ChevronDownIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Kbd } from "@/components/ui/kbd"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  Sidebar,
  useSidebar,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { BrandGlyph, DotsIcon } from "./console-icons"

import { useConsole } from "./console-context"
import { initialsOf } from "./console-model"
import type { ConsoleNavItem, ConsoleProject } from "./console-model"
import { AccountMenu, NotificationsPopover } from "./console-menus"

/** A 32px navigation row: a transparent frame that fills dark, shows a hairline and turns its icon,
 * label and chevron to the foreground colour when pointed. The group is named: the container of
 * the sidebar itself carries `group`, and with an unnamed group every row lit up as soon as the
 * pointer was anywhere over the sidebar. */
const ROW =
  "group/row h-8 rounded-md border border-transparent hover:border-(--cs-row-border) hover:bg-(--cs-row-hover)"
/** A project row is two pixels taller and nearly touches its neighbours. */
const PROJECT_ROW =
  "group/row h-8 rounded-md border border-transparent hover:border-(--cs-row-border) hover:bg-(--cs-row-hover)"
/** A row of the list under a navigation row. */
const SUB_ROW =
  "group/row h-[26px] rounded-md border border-transparent text-sm! font-normal text-(--cs-sub-text) hover:border-(--cs-row-border) hover:bg-(--cs-row-hover) hover:text-foreground"
const ICON = "size-4 shrink-0 text-(--cs-icon) transition-colors group-hover/row:text-foreground"
/** The name of a group of rows. */
const GROUP_LABEL =
  "flex h-8 w-full shrink-0 items-center rounded-md px-2 text-xs leading-4 font-medium text-(--cs-label) outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
/** The name of the projects is also the button that folds them: a shade smaller, a pixel lower. */
const FOLD_LABEL = cn(GROUP_LABEL, "pt-0.5")
/** The name of a row, a shade darker than a page title so that the icon and the name read as one. */
const NAV_TEXT = "truncate font-normal text-(--cs-nav-text) transition-colors group-hover/row:text-foreground"
const CHEVRON = "ml-auto size-4 shrink-0 text-(--cs-icon) transition-[color,rotate] duration-200 group-hover/row:text-foreground"

/** The mark of the product: a neutral tile with a generic glyph. */
function BrandTile() {
  return (
    <span
      aria-hidden="true"
      className="flex size-7 shrink-0 items-center justify-center rounded-[9px] bg-(--cs-tile) text-(--cs-tile-ink)"
    >
      <BrandGlyph className="size-4" />
    </span>
  )
}

/** The bell with its unread dot; opens the notifications. */
export function BellButton({ className }: { className?: string }) {
  return (
    <NotificationsPopover>
      <button
        type="button"
        aria-label="Notifications"
        data-console-key="bell"
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-md text-(--cs-bell) outline-none transition-colors focus-visible:border-(--sidebar-ring) focus-visible:ring-[3px] focus-visible:ring-(--sidebar-ring)/50 data-popup-open:bg-muted",
          className
        )}
      >
        <span className="relative">
          <BellIcon className="size-4" />
          <span className="vp-console-bell-dot" />
        </span>
      </button>
    </NotificationsPopover>
  )
}

/** The search field of the sidebar; it only opens the search dialog. */
function SearchTrigger() {
  const console = useConsole()

  return (
    <button
      type="button"
      aria-label="Search"
      data-console-key="search"
      onClick={() => console.setSearchOpen(true)}
      className="flex h-8 w-full items-center gap-[7px] rounded-lg border border-(--cs-field-border) bg-(--cs-field) px-[7px] text-left text-sm outline-none transition-colors hover:bg-(--cs-field-hover) focus-visible:ring-[3px] focus-visible:ring-(--sidebar-ring)/50"
    >
          <SearchIcon className="-mt-px size-3.5 shrink-0 text-(--cs-search-icon)" />
      <span className="flex-1 truncate text-(--cs-search-text)">Search...</span>
      <Kbd className="rounded-md bg-(--cs-kbd) text-[12px] font-medium text-(--cs-kbd-ink)">/</Kbd>
    </button>
  )
}

/** One navigation row; a row with links opens them under itself, one list at a time. */
function NavRow({ item }: { item: ConsoleNavItem }) {
  const console = useConsole()
  const open = console.openNav === item.id
  const Icon = item.icon
  const expandable = Boolean(item.links?.length)

  return (
    <Collapsible
      render={<SidebarMenuItem className="flex flex-col" />}
      open={open}
      onOpenChange={(next) => console.setOpenNav(next ? item.id : null)}
    >
      <SidebarMenuButton
        aria-expanded={expandable ? open : undefined}
        onClick={expandable ? () => console.setOpenNav(open ? null : item.id) : undefined}
        className={ROW}
      >
        <Icon className={ICON} />
        <span className={NAV_TEXT}>{item.label}</span>
        {expandable && (
          <ChevronDownIcon className={cn(CHEVRON, !open && "-rotate-90")} />
        )}
      </SidebarMenuButton>
      {item.links && (
        <CollapsibleContent>
          <SidebarMenuSub className="mx-0 mt-px mb-px gap-1.5 border-0 pr-6 pl-[25px]">
            {item.links.map((link) => (
              <SidebarMenuSubItem key={link}>
                <SidebarMenuSubButton render={<button type="button" />} className={SUB_ROW}>
                  {link}
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      )}
    </Collapsible>
  )
}

/** The ring beside a project: the used share of its budget. Its outline is 14.3 px wide inside the
 * 16 px box, with a stroke of 2.35 (read pixel by pixel on the reference at 1x and 2x). */
function ProjectRing({ used }: { used: number }) {
  const length = 2 * Math.PI * 6
  return (
    <svg aria-hidden="true" className="vp-console-ring shrink-0" viewBox="0 0 16 16">
      <circle className="vp-console-ring-track" cx="8" cy="8" r="6" />
      <circle
        className="vp-console-ring-arc"
        cx="8"
        cy="8"
        r="6"
        strokeDasharray={`${Math.max(used, 0.02) * length} ${length}`}
      />
    </svg>
  )
}

/** The projects of the workspace under a label that folds them away. */
function ProjectsGroup() {
  const console = useConsole()
  const [open, setOpen] = React.useState(true)

  return (
    <SidebarGroup className="pb-2">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger
          render={<button type="button" className={FOLD_LABEL} />}
        >
          Active Projects
          <ChevronDownIcon
            className={cn("ml-auto size-4 shrink-0 text-(--cs-chevron-dim) transition-transform duration-200", !open && "-rotate-90")}
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenu className="mt-px gap-px">
            {console.data.projects.map((project: ConsoleProject) => (
              <SidebarMenuItem key={project.id}>
                <SidebarMenuButton
                  className={cn(PROJECT_ROW, "gap-2")}
                  style={{ "--ring-tone": project.tone } as React.CSSProperties}
                >
                  <ProjectRing used={project.used} />
                  <span className="truncate text-sm font-normal text-(--cs-project-text) transition-colors group-hover/row:text-foreground">{project.label}</span>
                </SidebarMenuButton>
                <SidebarMenuAction showOnHover aria-label={`Options for ${project.label}`}>
                  <DotsIcon />
                </SidebarMenuAction>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </CollapsibleContent>
      </Collapsible>
    </SidebarGroup>
  )
}

/** How much of the spending limit is used. */
function SpendingCard() {
  const { spending } = useConsole().data
  const free = Math.round((1 - spending.used) * 100)
  const used = 100 - free

  return (
    <div className="mr-0.5 text-xs">
      <div data-slot="spending-title" className="flex h-[22px] items-center rounded-t-xl border border-(--cs-spend-head-border) bg-(--cs-spend-head) px-2 text-xs leading-4 font-semibold text-(--cs-amber)">
        {spending.title}
      </div>
      <div data-slot="spending-body" className="-mt-px rounded-b-xl border border-(--cs-spend-border) bg-(--cs-spend-body) px-2 pt-2">
        <p data-slot="spending-note" className="text-xs text-(--cs-quiet) leading-[16.5px]">{spending.description}</p>
        <div className="vp-console-meter mt-2 h-1.5 rounded-full">
          <span className="vp-console-meter-used" style={{ width: `${used}%` }} />
        </div>
        <div data-slot="spending-figures" className="mt-1.5 flex justify-between pb-1.5 text-xs leading-4">
          <span>
            <strong className="mr-1 text-xs font-semibold text-foreground">{used}%</strong>
            <span className="text-(--cs-quiet)">Used</span>
          </span>
          <span>
            <strong className="mr-1 text-xs font-semibold text-foreground">{free}%</strong>
            <span className="text-(--cs-quiet)">Free</span>
          </span>
        </div>
      </div>
    </div>
  )
}

/** The signed-in user with the workspace under the name. The whole row is the button of the
 * account menu; in the rail only the avatar remains. */
function UserRow({ compact = false }: { compact?: boolean }) {
  const { user } = useConsole().data
  const initials = initialsOf(user.name)

  return (
    <AccountMenu compact={compact}>
      {/* A rounded square in both shapes, as the reference draws it; the crumb and the notifications
       * have circles. */}
      <Avatar className={cn("shrink-0 rounded-[8px] after:border-0", compact ? "size-6" : "size-7")}>
        <AvatarFallback className="rounded-[8px] bg-(--cs-avatar) text-[11px] font-medium text-(--cs-avatar-ink)">
          {initials}
        </AvatarFallback>
      </Avatar>
      {!compact && (
        <div className="min-w-0 flex-1 pb-0.5">
          <div data-slot="user-name" className="truncate text-xs leading-4 font-medium text-foreground">
            {user.name}
          </div>
          <div data-slot="user-workspace" className="mt-px flex items-center gap-1 text-[10px] leading-3 text-(--cs-workspace)">
            <span className="vp-console-user-dot size-3 shrink-0 rounded-full" />
            <span className="truncate">{user.workspace}</span>
          </div>
        </div>
      )}
    </AccountMenu>
  )
}

/** The sidebar as a narrow rail of icons: it keeps the bell, the search, the new chat and the
 * navigation, each with its name in a tooltip, and the user at the bottom. The tooltip opens four
 * pixels right of the row, on the reference's rows and columns, with its arrow on the row. */
function ConsoleRail() {
  const console = useConsole()

  const tooltip = (label: string, element: React.ReactElement) => (
    <Tooltip>
      <TooltipTrigger render={element} />
      <TooltipContent side="right" className="font-medium">
        {label}
      </TooltipContent>
    </Tooltip>
  )

  return (
    <div className="flex h-full flex-col items-center pt-3.5 pb-2">
      <div className="-translate-x-px">
        <BrandTile />
      </div>
      {/* The bell of the rail is the bell of the header on its own line: 28px with a transparent
       * hairline, so that its focus ring is a line on the border and a 3px band outside it. */}
      <BellButton className="mt-3.5 size-7 -translate-x-[3px] rounded-[8px] border border-transparent bg-clip-padding" />
      {/* The search, like the bell, opens no tooltip when it is focused; the reference shows its
       * ring alone. */}
      <button
        type="button"
        aria-label="Search"
        data-console-key="search"
        onClick={() => console.setSearchOpen(true)}
        className="mt-4 flex size-8 -translate-x-px items-center justify-center rounded-lg border border-(--cs-rail-button-border) bg-(--cs-rail-button) text-(--cs-icon-faint) outline-none hover:bg-(--cs-rail-hover) focus-visible:ring-[3px] focus-visible:ring-ring"
      >
        <SearchIcon className="-translate-x-px size-3.5" />
      </button>
      {tooltip(
        "New Chat",
        <button
          type="button"
          aria-label="New Chat"
          className="mt-4 flex size-8 -translate-x-px items-center justify-center rounded-[8px] text-(--cs-plus) outline-none hover:bg-(--sidebar-accent) focus-visible:ring-2 focus-visible:ring-ring"
        >
          <PlusIcon className="size-4" />
        </button>
      )}
      <SidebarMenu className="mt-px items-center gap-px px-0">
        {console.data.nav.map((item) => {
          const Icon = item.icon
          return (
            <SidebarMenuItem key={item.id} className="-translate-x-px">
              {tooltip(
                item.label,
                <button
                  type="button"
                  aria-label={item.label}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-[8px] outline-none hover:bg-(--cs-rail-hover) focus-visible:ring-2 focus-visible:ring-ring",
                    item.links?.length ? "text-foreground" : "text-(--cs-icon) hover:text-foreground"
                  )}
                >
                  <Icon className="size-4" />
                </button>
              )}
            </SidebarMenuItem>
          )
        })}
      </SidebarMenu>
      {/* The user's button sits four pixels left of the other buttons of the rail, on the
       * reference's avatar. */}
      <div className="mt-auto -translate-x-[5px]">
        <UserRow compact />
      </div>
    </div>
  )
}

/** The sidebar with everything shown: mark and bell, search, navigation, projects, spending and
 * the user. */
function ConsoleSidebarBody() {
  const console = useConsole()
  const { brand } = console.data

  return (
    <>
      <SidebarHeader className="h-14 shrink-0 flex-row items-center justify-between gap-2 pr-[9px] pl-2.5 py-0">
        <div className="flex min-w-0 items-center gap-2">
          <BrandTile />
          <span data-slot="brand-name" className="truncate text-sm font-semibold text-foreground">
            {brand}
          </span>
        </div>
        {/* 28 px with a transparent hairline: the focus ring of the reference is a line on the
            border and a 3 px band outside it. The surface it fills when pointed is the 26 px
            inside, where it was before. */}
        <BellButton className="size-7 -mr-px rounded-[8px] border border-transparent bg-clip-padding hover:bg-(--cs-rail-button)" />
      </SidebarHeader>
      <SidebarContent>
        <div className="px-2 pt-2 pb-2">
          <SearchTrigger />
        </div>
        <SidebarGroup className="pb-[6.5px]">
          <SidebarGroupLabel className={GROUP_LABEL}>Workspace</SidebarGroupLabel>
          <SidebarMenu className="gap-px">
            <SidebarMenuItem>
              <SidebarMenuButton className={cn(ROW, "gap-2")}>
                <PlusIcon className="shrink-0 text-(--cs-plus)" />
                <span className="vp-console-gradient-text truncate text-sm font-medium">New Chat</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            {console.data.nav.map((item) => (
              <NavRow key={item.id} item={item} />
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <ProjectsGroup />
        <div className="mt-auto px-2 pt-7 pb-2">
          <SpendingCard />
        </div>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <UserRow />
      </SidebarFooter>
    </>
  )
}

/** Keyboard focus stays on the bell, the search and the user when the sidebar folds or unfolds:
 * the reference keeps their rings (the bell's on the bell of the rail, the user's on the avatar of
 * the rail, and back on the row). The rail is another tree, so without this the focused control is
 * unmounted and the focus falls back to the page. Each of the three carries its key in
 * `data-console-key`. The rows of the navigation have no counterpart in the rail: for them the
 * reference loses the focus too. */
function useFocusAcrossFold(folded: boolean) {
  const root = React.useRef<HTMLDivElement>(null)
  const focusedKey = React.useRef<string | null>(null)

  // The key is noted while the control still exists. A control that is removed sends either no
  // event or one after it has left the page, so its key lasts; the key is dropped when the focus
  // moves to something that stays in the page outside of the sidebar.
  const onFocus = React.useCallback((event: React.FocusEvent<HTMLElement>) => {
    focusedKey.current =
      (event.target as HTMLElement).closest<HTMLElement>("[data-console-key]")?.dataset.consoleKey ?? null
  }, [])
  const onBlur = React.useCallback((event: React.FocusEvent<HTMLElement>) => {
    const control = (event.target as HTMLElement).closest<HTMLElement>("[data-console-key]")
    if (control?.isConnected && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
      focusedKey.current = null
    }
  }, [])

  React.useLayoutEffect(() => {
    const key = focusedKey.current
    // The focus only fell back to the page when the control that held it is gone.
    if (key === null || document.activeElement !== document.body) return
    root.current?.querySelector<HTMLElement>(`[data-console-key="${CSS.escape(key)}"]`)?.focus()
  }, [folded])

  return { root, onFocus, onBlur }
}

/** The whole navigation sidebar: the full one, or the rail of icons once it is folded. On a phone
 * the sidebar is a drawer; while it is open, the bar of the seam stands beside its trailing edge,
 * as it does on the desktop. It is only a mark there: the drawer closes by a tap outside it. */
export function ConsoleSidebar() {
  const { state, isMobile } = useSidebar()
  const folded = state === "collapsed" && !isMobile
  const focus = useFocusAcrossFold(folded)

  return (
    <Sidebar variant="inset" collapsible="icon">
      <div ref={focus.root} className="contents" onFocus={focus.onFocus} onBlur={focus.onBlur}>
        {folded ? <ConsoleRail /> : <ConsoleSidebarBody />}
      </div>
      {isMobile && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-full ml-2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-(--cs-handle)"
        />
      )}
    </Sidebar>
  )
}
