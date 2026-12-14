import * as React from "react"
import { cn } from "cn"
import {
  ActivityIcon,
  ArchiveIcon,
  CopyIcon,
  ExternalLinkIcon,
  FlagIcon,
  CalendarIcon,
  CheckCheckIcon,
  CheckIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  DownloadIcon,
  LinkIcon,
  LogOutIcon,
  MessageSquareIcon,
  MonitorIcon,
  MoonIcon,
  PaletteIcon,
  PaperclipIcon,
  PlusIcon,
  RefreshCwIcon,
  RocketIcon,
  SearchIcon,
  SettingsIcon,
  ShieldAlertIcon,
  SmileIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  ThumbsUpIcon,
  UserIcon,
  UserPlusIcon,
  UsersIcon,
  XIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { SidebarMenuAction } from "@/components/ui/sidebar"
import { useTheme } from "@/hooks/use-theme"
import type { ThemeChoice } from "@/hooks/use-theme"

import { useConsole } from "./console-context"
import { CardIcon, DotsIcon } from "./console-icons"
import type { ConsoleNavItem, ConsoleNoticeIcon, ConsoleProject, ConsoleNotification, ConsoleTone } from "./console-model"

/** The texts of the menus: each was fitted against the reference, see console.css. */
const MENU_TEXT = "font-normal"
const LABEL_TEXT = "font-normal leading-4"
/** The icons of the whole console keep Lucide's own weight and round ends: fitted against the
 * reference, each of them matched closest to the pixel that way. */
/** The frame of a menu row that is not a command: the same inset and text as the items, but it
 * does not highlight when pointed. */
const ROW_FRAME =
  "relative flex items-center gap-1.5 rounded-md px-1.5 py-1 text-sm [&_svg:not([class*='size-'])]:size-4"

/** The theme switch of the account menu: light, dark, or follow the system. */
const THEME_OPTIONS = [
  { id: "light", label: "Light", icon: SunIcon },
  { id: "dark", label: "Dark", icon: MoonIcon },
  { id: "system", label: "System", icon: MonitorIcon },
] as const satisfies readonly { id: ThemeChoice; label: string; icon: typeof SunIcon }[]

/** The round mark of an organization: a gradient through its three tones. */
function OrgDot({ tone }: { tone: readonly [string, string, string] }) {
  return (
    <span
      aria-hidden="true"
      className="vp-console-org-dot size-5 shrink-0 rounded-full"
      style={{ "--dot-from": tone[0], "--dot-via": tone[1], "--dot-to": tone[2] } as React.CSSProperties}
    />
  )
}

/** The theme switch at the end of the "Theme" row: a pill of three cells, the one in use sits on
 * a round seat. Choosing one keeps the menu open. */
function ThemeOptions() {
  const { choice, setTheme } = useTheme()

  return (
    <span
      role="radiogroup"
      aria-label="Theme"
      onClick={(event) => event.stopPropagation()}
      className="ml-auto flex h-7 w-20 shrink-0 items-stretch rounded-full bg-(--cs-segment) px-px"
    >
      {THEME_OPTIONS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={choice === id}
          aria-label={label}
          data-theme={id}
          onClick={() => setTheme(id)}
          className="vp-console-theme-option flex flex-1 cursor-pointer items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Icon className="size-3.5" />
        </button>
      ))}
    </span>
  )
}

/** The account menu: organizations, account pages and signing out. Its button is the row of the
 * signed-in user, as wide as the content and four pixels to the left of it. Pointed, focused or
 * open, the row looks as it does at rest: the dots at its end only say that it opens something. In
 * the rail the button is 32px square with the avatar eight pixels from its left, as the reference's
 * focus ring shows (36px with its ring). */
export function AccountMenu({ children, compact = false }: { children: React.ReactNode; compact?: boolean }) {
  const { data } = useConsole()
  const organizations = data.organizations ?? []

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Account menu"
            data-console-key="user"
            className={cn(
              "flex shrink-0 items-center rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-(--sidebar-ring)",
              compact ? "size-8 justify-start pl-2" : "-ml-1 h-8 w-full gap-2 pr-1 pl-2"
            )}
          >
            {children}
            {!compact && <DotsIcon className="ml-auto size-4 shrink-0 text-(--cs-account)" />}
          </button>
        }
      />
      {/* Eight pixels from the row: with six the menu started two pixels left of where the
          reference's starts. */}
      <DropdownMenuContent side="right" align="end" sideOffset={8} className={cn("w-[240px]", MENU_TEXT)}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className={LABEL_TEXT}>Organizations</DropdownMenuLabel>
          <DropdownMenuItem>
            <OrgDot tone={["#6366f1", "#8b5cf6", "#ec4899"]} />
            {data.user.workspace}
            <CheckIcon className="-mr-px ml-auto text-(--cs-quiet)" strokeWidth={1.67} />
          </DropdownMenuItem>
          {organizations.map((organization) => (
            <DropdownMenuItem key={organization.name}>
              <OrgDot tone={organization.tone} />
              {organization.name}
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem>
            <PlusIcon className="size-5 shrink-0 p-0.5" />
            New Organization
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="bg-(--cs-menu-separator)" />
        <DropdownMenuGroup>
          <DropdownMenuLabel className={LABEL_TEXT}>Account</DropdownMenuLabel>
          <DropdownMenuItem>
            <UserIcon />
            Profile
            <DropdownMenuShortcut className="text-(--cs-quiet)">⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CardIcon />
            Billing
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon />
            Preferences
          </DropdownMenuItem>
          <div role="presentation" className={ROW_FRAME}>
            <PaletteIcon />
            Theme
            <ThemeOptions />
          </div>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="bg-(--cs-menu-separator)" />
        <DropdownMenuItem>
          <LogOutIcon />
          Sign Out
          <DropdownMenuShortcut className="text-(--cs-quiet)">⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const PROJECT_ACTIONS = [
  ["Open Project", ExternalLinkIcon],
  ["Assign Members", UserPlusIcon],
  ["Set Milestone", FlagIcon],
  ["Duplicate", CopyIcon],
] as const

/** The preview closes the menu on selection without changing the project list. */
export function ProjectMenu({ project }: { project: ConsoleProject }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <SidebarMenuAction
            className="hover:bg-(--cs-rail-hover) md:opacity-0 md:group-hover/menu-item:opacity-100 md:group-has-[:focus-visible]/menu-item:opacity-100"
            aria-label={`Options for ${project.label}`}
          >
            <DotsIcon />
          </SidebarMenuAction>
        }
      />
      <DropdownMenuContent side="right" align="start" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="leading-4">Actions</DropdownMenuLabel>
          {PROJECT_ACTIONS.map(([label, Icon]) => (
            <DropdownMenuItem key={label} className="focus:bg-(--cs-rail-hover)">
              <Icon className="size-3.5 opacity-60" />
              {label}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator className="bg-(--cs-menu-separator)" />
          <DropdownMenuItem variant="destructive">
            <ArchiveIcon className="size-3.5 opacity-60" />
            Archive
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function RailMenu({ item, children }: { item: ConsoleNavItem; children: React.ReactElement }) {
  const [open, setOpen] = React.useState(false)
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <Tooltip disabled={open}>
        <TooltipTrigger delay={600} render={<DropdownMenuTrigger render={children} />} />
        <TooltipContent side="right" className="font-medium">{item.label}</TooltipContent>
      </Tooltip>
      <DropdownMenuContent side="right" sideOffset={8} align="start" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="leading-4">{item.label}</DropdownMenuLabel>
          {item.links?.map(link => (
            <DropdownMenuItem key={link} className="focus:bg-(--cs-rail-hover)">
              {link}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The "…" at the end of the top bar: actions for the page. */
export function PageMenu({ className }: { className?: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Page options"
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-[8px] border border-transparent bg-clip-padding text-(--cs-bar-icon) outline-none hover:bg-(--cs-bar-button) hover:text-foreground focus-visible:border-(--sidebar-ring) focus-visible:ring-[3px] focus-visible:ring-(--sidebar-ring)/50 data-popup-open:bg-(--cs-bar-button) data-popup-open:text-foreground",
              className
            )}
          >
            <DotsIcon className="size-4" />
          </button>
        }
      />
      <DropdownMenuContent align="end" alignOffset={0} sideOffset={4} className={cn("w-[176px]", MENU_TEXT)}>
        <DropdownMenuItem>
          <RefreshCwIcon />
          Refresh
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DownloadIcon />
          Export
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-(--cs-menu-separator)" />
        <DropdownMenuItem>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The marks that stand beside a notification which is not about one person, and the colours
 * they and the values of a notification can take. */
const NOTICE_ICONS: Record<ConsoleNoticeIcon, React.ComponentType<{ className?: string }>> = {
  check: CircleCheckIcon,
  users: UsersIcon,
  smile: SmileIcon,
  calendar: CalendarIcon,
  "user-plus": UserPlusIcon,
  link: LinkIcon,
  card: CardIcon,
  star: StarIcon,
  "shield-alert": ShieldAlertIcon,
  "thumbs-up": ThumbsUpIcon,
  sparkles: SparklesIcon,
  message: MessageSquareIcon,
  rocket: RocketIcon,
  activity: ActivityIcon,
  alert: CircleAlertIcon,
}
const NOTICE_TONES: Record<ConsoleTone, string> = {
  violet: "text-(--cs-violet)",
  amber: "text-(--cs-amber)",
  green: "text-(--cs-green)",
  red: "text-(--cs-red)",
}
const VALUE_TONES: Record<ConsoleTone, string> = {
  violet: "text-(--cs-violet)",
  amber: "text-(--cs-amber-text)",
  green: "text-(--cs-green)",
  red: "text-(--cs-red)",
}

/** The lines under the first one: they wrap at the width of the column. */
const NOTE_BODY = "text-xs leading-4 text-(--cs-quiet)"
/** The time of a notification, and what follows it: a labelled value in a colour. */
const NOTE_TIME =
  "vp-console-note-time flex items-center gap-[7px] text-[11.5px] leading-[18px] text-(--cs-quiet)"

/** What stands at the left of a notification: a member's initials, or a mark in a colour. */
function NoticeLead({ lead }: { lead: ConsoleNotification["lead"] }) {
  if ("icon" in lead) {
    const Icon = NOTICE_ICONS[lead.icon]
    return (
      <span className={cn("flex size-6 shrink-0 items-center justify-center", NOTICE_TONES[lead.tone])}>
        <Icon className="size-4" />
      </span>
    )
  }
  return (
    <Avatar className="mt-px size-6 shrink-0 after:border-0">
      <AvatarFallback
        className="text-[9px] font-medium text-white"
        style={{ background: lead.tone }}
      >
        {lead.initials}
      </AvatarFallback>
    </Avatar>
  )
}

/** A small outlined pill: the count after an emoji, or an amount. */
function NoticeBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="vp-console-note-chip vp-console-note-row self-center inline-flex h-[18px] shrink-0 items-center gap-1 px-1.5 text-xs font-medium text-foreground">
      {children}
    </span>
  )
}

/** A labelled value in a colour, in a pill of two cells. */
function NoticeMeta({ label, value, tone }: { label: string; value: string; tone: ConsoleTone }) {
  return (
    <span className="vp-console-note-meta mt-0.5 flex h-[18px] shrink-0 items-stretch">
      <span className="vp-console-note-meta-label">{label}</span>
      <span className={cn("flex items-center px-1.5 text-[11px] font-medium tracking-[-0.1px]", VALUE_TONES[tone])}>
        {value}
      </span>
    </span>
  )
}

/** One notification: a first line, the lines that explain it, and the time. */
function NotificationItem({ item }: { item: ConsoleNotification }) {
  const rating = item.rating

  return (
    <li
      data-slot="notification"
      className="relative flex gap-[7px] border-b border-(--cs-note-separator) px-2 py-2"
    >
      <NoticeLead lead={item.lead} />
      <div className="min-w-0 flex-1">
        <div className="flex h-5 items-start justify-between gap-2">
          <p data-probe="title" className="min-w-0 text-xs font-semibold leading-4 text-foreground">
            {item.title.map((run, index) => (
              <span
                key={index}
                className={run.link ? "text-foreground/90" : undefined}
              >
                {run.text}
              </span>
            ))}
          </p>
          {item.badge && <NoticeBadge>{item.badge}</NoticeBadge>}
        </div>
        {item.text && <p className={cn(item.badge ? "mt-[3px]" : "mt-px", NOTE_BODY)}>{item.text}</p>}
        {item.quote && (
          <p data-probe="quote" className={cn("vp-console-note-quote", NOTE_BODY, "mt-0.5")}>
            {item.quote}
          </p>
        )}
        {rating && (
          <span
            className="vp-console-note-stars flex h-4 items-center gap-[3px]"
            aria-label={`${rating.of} out of ${rating.out}`}
          >
            {Array.from({ length: rating.out }, (_, index) => (
              <StarIcon
                key={index}
                className={cn(
                  "size-3.5",
                  index < rating.of ? "vp-console-note-star-on" : "text-(--cs-star-off)",
                )}
              />
            ))}
          </span>
        )}
        {item.actions && (
          <div className="vp-console-note-row mt-2 flex items-center gap-1">
            <button type="button" className="vp-console-note-button vp-console-note-button-primary">
              {item.actions[0]}
            </button>
            <button type="button" className="vp-console-note-button">
              {item.actions[1]}
            </button>
          </div>
        )}
        {item.file && (
          <span className="vp-console-note-chip vp-console-note-row inline-flex h-6 items-stretch">
            <span className="flex items-center gap-1 pl-[9px] pr-2">
              <PaperclipIcon className="size-3" />
              <span className="font-medium">{item.file.name}</span>
              <span className="text-(--cs-quiet)">({item.file.size})</span>
            </span>
            <span className="vp-console-note-chip-part flex w-6 items-center justify-center">
              <DownloadIcon className="size-3" />
            </span>
          </span>
        )}
        {item.event && (
          <span className="vp-console-note-chip vp-console-note-row inline-flex h-[26px] items-center gap-1.5">
            <CalendarIcon className="size-3.5 text-(--cs-quiet)" />
            <span className="font-medium">{item.event.date}</span>
            <span className="text-(--cs-quiet)">{item.event.time}</span>
          </span>
        )}
        {item.stack && (
          <span className="vp-console-note-stack flex items-center -space-x-1">
            {item.stack.map((member, index) => (
              <span
                key={index}
                className="vp-console-note-face flex size-5 items-center justify-center rounded-full text-[8px] font-medium text-white"
                style={{ background: member.tone }}
              >
                {member.initials}
              </span>
            ))}
            {item.more ? <span className="vp-console-note-face vp-console-note-more inline-flex h-5 items-center rounded-full">+{item.more}</span> : null}
          </span>
        )}
        {item.meter !== undefined && (
          <span
            className={cn(
              "vp-console-note-row vp-console-meter block h-1 rounded-full",
              item.meter === 1 && "bg-(--cs-green)",
            )}
          >
            {item.meter < 1 ? (
              <span
                className="block h-full rounded-full bg-(--cs-amber)"
                style={{ width: `${item.meter * 100}%` }}
              />
            ) : null}
          </span>
        )}
        <div className={NOTE_TIME}>
          <span>{item.when}</span>
          {item.meta && <NoticeMeta {...item.meta} />}
        </div>
      </div>
      {item.unread ? (
        <span aria-label="Unread" className="absolute right-[5px] top-3 size-1.5 rounded-full bg-primary" />
      ) : null}
    </li>
  )
}

/** How far the thumb of a scroll area is from its top and how long it is. */
function thumbOf(element: HTMLElement) {
  const { scrollTop, scrollHeight, clientHeight } = element
  // The thumb keeps a pixel free at both ends of the track.
  const track = clientHeight - 2
  return {
    top: 1 + Math.round((scrollTop * track) / scrollHeight),
    height: Math.round((track * clientHeight) / scrollHeight),
  }
}

/** The notifications in a scroll area of its own: the native scrollbar is hidden and a thin
 * round thumb stands in for it, so that it looks the same in every browser. */
function NotificationList({ items }: { items: readonly ConsoleNotification[] }) {
  const list = React.useRef<HTMLUListElement>(null)
  const [thumb, setThumb] = React.useState({ top: 0, height: 0 })

  React.useLayoutEffect(() => {
    const element = list.current
    if (!element) return
    const place = () => setThumb(thumbOf(element))
    place()
    element.addEventListener("scroll", place, { passive: true })
    const observer = new ResizeObserver(place)
    observer.observe(element)
    return () => {
      element.removeEventListener("scroll", place)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="relative">
      <ul
        ref={list}
        tabIndex={0}
        aria-label="Notifications"
        className="vp-console-note-list m-0 max-h-80 w-full list-none overflow-y-auto p-0 pr-[7px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {items.map((item) => (
          <NotificationItem key={item.id} item={item} />
        ))}
      </ul>
      {thumb.height < 320 ? (
        <span
          aria-hidden="true"
          className="absolute right-px w-[7px] rounded-full bg-(--cs-scroll-thumb)"
          style={{ top: thumb.top, height: thumb.height }}
        />
      ) : null}
    </div>
  )
}

/** The notifications behind the bell. The trigger is given by the caller. The double check in
 * the corner marks them all as read; the count beside the title counts the unread ones. */
export function NotificationsPopover({ children }: { children: React.ReactElement }) {
  const { data, markAllRead } = useConsole()
  const [open, setOpen] = React.useState(false)
  const items = data.notifications ?? []
  const unread = items.filter((item) => item.unread).length

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={children} />
      <PopoverContent
        align="start"
        alignOffset={0}
        sideOffset={8}
        className="w-[320px] flex-col gap-0 p-0"
      >
        <div className="flex h-[49px] items-center gap-[9px] border-b border-(--cs-note-head) px-4">
          <span data-probe="head" className="text-sm font-semibold leading-none text-foreground">Notifications</span>
          {unread > 0 ? (
            <span className="vp-console-note-badge flex size-4 items-center justify-center rounded-full text-[10px] font-semibold leading-none">
              {unread}
            </span>
          ) : null}
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  aria-label="Mark all as read"
                  onClick={() => markAllRead()}
                  className="mr-px ml-auto flex h-6 w-[22px] items-center justify-center rounded-md text-(--cs-quiet) outline-none hover:bg-(--cs-note-hover) hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <CheckCheckIcon className="size-3.5" />
                </button>
              }
            />
            <TooltipContent side="top" sideOffset={4} className="font-medium">
              Mark all as read
            </TooltipContent>
          </Tooltip>
        </div>
        <NotificationList items={items} />
        <div className="border-t border-(--cs-note-separator)">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-9 w-full items-center justify-center text-xs font-medium text-foreground outline-none hover:bg-(--cs-menu-focus) focus-visible:ring-2 focus-visible:ring-ring"
          >
            View all notifications
          </button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

/** The search dialog: a mark, a field and a close button in a small box over the dimmed and
 * softened page. The field takes the focus when the dialog opens. */
export function ConsoleSearchDialog() {
  const console = useConsole()

  return (
    <Dialog open={console.searchOpen} onOpenChange={console.setSearchOpen}>
      <DialogHeader className="sr-only">
        <DialogTitle>Search</DialogTitle>
        <DialogDescription>Search the workspace.</DialogDescription>
      </DialogHeader>
      <DialogContent
        showCloseButton={false}
        className="top-1/2 w-[448px] max-w-[calc(100%-2rem)] gap-0 rounded-2xl p-2 sm:max-w-[calc(100%-2rem)]"
      >
        <div className="flex items-center">
          <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center text-(--cs-quiet)">
            <SearchIcon className="size-4" />
          </span>
          <div className="vp-console-search-field mr-2 flex h-10 min-w-0 flex-1 items-center rounded-[10px]">
            <input
              data-probe="search-input"
              aria-label="Search"
              placeholder="Type to search…"
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-(--cs-quiet)"
            />
            <button
              type="button"
              aria-label="Close search"
              onClick={() => console.setSearchOpen(false)}
              className="flex size-5 shrink-0 items-center justify-center text-(--cs-quiet) outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <XIcon className="size-4" />
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
