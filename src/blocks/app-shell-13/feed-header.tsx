import type { ReactNode } from "react"
import {
  FileTextIcon,
  InboxIcon,
  LogOutIcon,
  MailIcon,
  MonitorIcon,
  MoonIcon,
  PaletteIcon,
  PanelLeftIcon,
  PlusIcon,
  RssIcon,
  SearchIcon,
  SettingsIcon,
  SunIcon,
  UserIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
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
import { Input } from "@/components/ui/input"
import { useTheme } from "@/hooks/use-theme"
import type { ThemeChoice } from "@/hooks/use-theme"

import type { FeedUser } from "./feed-model"

/** Name of the fictional product this replica is branded as. */
export const BRAND = "Acme"

/** Called with the id of the command that was chosen: "create", "messages", "profile", … */
export type FeedActionHandler = (id: string) => void

const THEMES = [
  { id: "light", label: "Light", icon: SunIcon },
  { id: "dark", label: "Dark", icon: MoonIcon },
  { id: "system", label: "System", icon: MonitorIcon },
] as const satisfies readonly { id: ThemeChoice; label: string; icon: typeof SunIcon }[]

/** "AB" from a person's name. */
function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function UserAvatar({ name, className }: { name: string; className: string }) {
  return (
    <Avatar className={`${className} after:hidden`}>
      <AvatarFallback
        delay={0}
        className="bg-(--fd-avatar) text-[10px] leading-none font-medium text-(--fd-avatar-ink)"
      >
        {initialsOf(name)}
      </AvatarFallback>
    </Avatar>
  )
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      onClick={onClick}
      className="text-muted-foreground"
    >
      {children}
    </Button>
  )
}

/** The account: who is signed in, their pages, the theme and signing out. Choosing a theme keeps
 * the menu open. */
function AccountMenu({ user, onAction }: { user: FeedUser; onAction?: FeedActionHandler }) {
  const { choice, setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Account menu"
            className="relative ml-2.5 hover:bg-transparent aria-expanded:bg-transparent dark:hover:bg-transparent"
          />
        }
      >
        <UserAvatar name={user.name} className="size-7" />
        {/* presence: overhangs the avatar by two pixels */}
        <span
          aria-hidden="true"
          className="absolute -top-[3px] -right-[3px] size-2.5 rounded-full bg-(--fd-online) ring-2 ring-background"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-2.5 py-2 font-normal">
            <UserAvatar name={user.name} className="size-8" />
            <span className="grid min-w-0">
              <span className="truncate text-sm font-semibold text-foreground">
                {user.name}
              </span>
              <span className="truncate">{user.email}</span>
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onAction?.("profile")}>
          <UserIcon />
          Profile
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onAction?.("preferences")}>
          <SettingsIcon />
          Preferences
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onAction?.("inbox")}>
          <InboxIcon />
          Inbox
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {/* The row is an item, so the arrows reach it, but it is never highlighted: only the icons
            of its switch light up. */}
        <DropdownMenuItem closeOnClick={false} className="focus:bg-transparent">
          <PaletteIcon />
          Theme
          <span
            role="group"
            aria-label="Theme"
            // The row would take Enter and Space for itself, and the button under focus not react.
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") event.stopPropagation()
            }}
            className="ml-auto flex items-center gap-0.5 rounded-full bg-muted/60 p-0.5"
          >
            {THEMES.map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant="ghost"
                size="icon-xs"
                aria-label={label}
                aria-pressed={choice === id}
                onClick={() => setTheme(id)}
                className="rounded-full text-muted-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm dark:aria-pressed:hover:bg-background"
              >
                <Icon className="size-3.5" />
              </Button>
            ))}
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onAction?.("sign-out")}>
          <LogOutIcon />
          Sign Out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Top bar: brand with a toggle for the navigation, a search field centred in the remaining space,
 * a create action, three quiet icon buttons and the account with its presence. From 1024px up the
 * left part is as wide as the navigation and follows it: collapsed, the brand fades out and the
 * toggle slides to the middle of the rail. Below that the toggle and the mark stay side by side
 * and there is no search field.
 */
export function FeedHeader({
  user,
  onToggleSidebar,
  sidebarOpen,
  homeHref,
  onAction,
}: {
  user: FeedUser
  onToggleSidebar: () => void
  /** Whether the navigation is shown in full; read by the toggle's `aria-expanded`. */
  sidebarOpen: boolean
  /** Where the brand leads. */
  homeHref: string
  onAction?: FeedActionHandler
}) {
  return (
    <header className="vp-feed-header flex h-(--fd-header) shrink-0 items-center border-b border-(--fd-divider) pr-5">
      <div className="relative flex shrink-0 items-center gap-2 px-2 lg:w-(--fd-sidebar) lg:transition-[width] lg:duration-200 lg:ease-linear lg:group-data-[collapsed]:w-(--fd-rail)">
        <a
          href={homeHref}
          aria-label={BRAND}
          className="order-2 flex items-center gap-2 rounded-lg transition-opacity duration-200 ease-linear outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:order-none lg:group-data-[collapsed]:invisible lg:group-data-[collapsed]:opacity-0 lg:group-data-[collapsed]:[transition-property:opacity,visibility]"
        >
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-(--fd-radius-tile) bg-(--fd-tile) text-(--fd-tile-ink)"
          >
            <RssIcon className="size-4" strokeWidth={2.5} />
          </span>
          <span className="hidden text-sm font-medium text-foreground lg:inline">{BRAND}</span>
        </a>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Toggle navigation"
          aria-expanded={sidebarOpen}
          onClick={onToggleSidebar}
          className="aria-expanded:bg-transparent aria-expanded:hover:bg-muted lg:absolute lg:right-2 lg:text-muted-foreground lg:duration-200 lg:ease-linear lg:group-data-[collapsed]:right-1/2 lg:group-data-[collapsed]:translate-x-1/2 lg:aria-expanded:text-muted-foreground dark:aria-expanded:hover:bg-muted/50"
        >
          <PanelLeftIcon />
        </Button>
      </div>

      <div className="hidden min-w-0 flex-1 justify-center px-4 lg:flex">
        <div className="relative w-full max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            inputMode="search"
            aria-label="Search"
            placeholder={`Search ${BRAND}`}
            className="pl-8"
          />
        </div>
      </div>

      <div className="ml-auto flex shrink-0 items-center">
        <Button
          variant="ghost"
          aria-label="Create"
          onClick={() => onAction?.("create")}
        >
          <PlusIcon />
          <span className="max-sm:hidden">Create</span>
        </Button>
        <div className="ml-2.5 flex items-center gap-1">
          <IconButton label="Messages" onClick={() => onAction?.("messages")}>
            <MailIcon />
          </IconButton>
          <IconButton label="Drafts" onClick={() => onAction?.("drafts")}>
            <FileTextIcon />
          </IconButton>
          <IconButton label="Settings" onClick={() => onAction?.("settings")}>
            <SettingsIcon />
          </IconButton>
        </div>
        <AccountMenu user={user} onAction={onAction} />
      </div>
    </header>
  )
}
