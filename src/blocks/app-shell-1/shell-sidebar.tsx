import {
  BlocksIcon,
  CheckIcon,
  CreditCardIcon,
  EllipsisIcon,
  LifeBuoyIcon,
  LogOutIcon,
  MonitorIcon,
  MoonIcon,
  PaletteIcon,
  PlusIcon,
  SettingsIcon,
  SunIcon,
  UserIcon,
} from "lucide-react"

import { BookOpenIcon } from "@/components/icons"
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
import { TooltipProvider } from "@/components/ui/tooltip"
import { useTheme } from "@/hooks/use-theme"

import { ShellLinks, ShellNav } from "./shell-nav"
import { useShell } from "./shell-context"
import type { ShellData, ShellUser, ShellWorkspace } from "./shell-model"

const RING = "outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"

const THEMES = [
  { id: "light", label: "Light", icon: SunIcon },
  { id: "dark", label: "Dark", icon: MoonIcon },
  { id: "system", label: "System", icon: MonitorIcon },
] as const

/** The whole row with the current workspace opens the list of workspaces. */
function WorkspaceSwitcher({ workspaces }: { workspaces: ShellWorkspace[] }) {
  const shell = useShell()
  const current =
    workspaces.find((workspace) => workspace.id === shell.workspaceId) ?? workspaces[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Workspace: ${current.name}`}
        className={`flex h-9 w-full min-w-0 items-center gap-2 overflow-hidden rounded-lg p-2 text-sidebar-foreground transition-[width,height,padding] hover:bg-(--sh-active) group-data-[rail=true]:size-8 group-data-[rail=true]:p-1 ${RING}`}
      >
        {/* the mark: a neutral tile with a generic icon */}
        <span className="flex size-6 shrink-0 items-center justify-center rounded-(--sh-radius-tile) bg-(--sh-tile) text-(--sh-tile-ink)">
          <BlocksIcon className="size-3.5" />
        </span>
        <span className="truncate text-sm font-semibold">{current.name}</span>
        <EllipsisIcon className="ml-auto size-4 shrink-0 text-sidebar-foreground/60" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
          {workspaces.map((workspace) => (
            <DropdownMenuItem
              key={workspace.id}
              onClick={() => shell.chooseWorkspace(workspace.id)}
            >
              <span
                data-tone={workspace.tone}
                className="vp-sh-initial flex size-6 shrink-0 items-center justify-center rounded-(--sh-radius-tile)"
              >
                {workspace.name[0]}
              </span>
              {workspace.name}
              {workspace.id === current.id && <CheckIcon className="ml-auto size-3.5" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => shell.run("new-workspace")}>
          <span className="flex size-6 shrink-0 items-center justify-center">
            <PlusIcon />
          </span>
          <span className="grid">
            New Workspace
            <span className="text-xs text-muted-foreground!">Collaborate with others.</span>
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

function UserAvatar({ name, className }: { name: string; className: string }) {
  return (
    <Avatar className={`rounded-(--sh-radius-tile) after:hidden ${className}`}>
      <AvatarFallback className="rounded-(--sh-radius-tile) bg-(--sh-tile) text-[10px] font-semibold text-(--sh-tile-ink)">
        {initialsOf(name)}
      </AvatarFallback>
    </Avatar>
  )
}

/** Account card at the bottom of the sidebar; opens the user menu. Choosing a theme keeps the menu
 * open. */
function UserCard({ user }: { user: ShellUser }) {
  const { isMobile, run } = useShell()
  const { choice, setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu: ${user.name}`}
        className={`flex h-[38px] w-full min-w-0 items-center gap-2 overflow-hidden rounded-lg border border-(--sh-user-card-border) bg-(--sh-user-card) p-1.5 text-sidebar-foreground shadow-sm transition-[width,height,padding] group-data-[rail=true]:size-8 group-data-[rail=true]:p-px ${RING}`}
      >
        <UserAvatar name={user.name} className="size-6 group-data-[rail=true]:size-7" />
        <span className="truncate text-sm font-semibold">{user.name}</span>
        <EllipsisIcon className="mr-1 ml-auto size-4 shrink-0 text-foreground/50" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={isMobile ? "top" : "right"}
        align="end"
        sideOffset={8}
        className="w-60"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-2.5 py-2 font-normal">
            <UserAvatar name={user.name} className="size-8" />
            <span className="grid min-w-0">
              <span className="truncate text-sm font-semibold text-foreground">{user.name}</span>
              <span className="truncate">{user.email}</span>
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => run("profile")}>
          <UserIcon />
          Profile
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => run("billing")}>
          <CreditCardIcon />
          Billing &amp; Usage
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => run("preferences")}>
          <SettingsIcon />
          Preferences
          <DropdownMenuShortcut>⌘</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => run("help")}>
          <LifeBuoyIcon />
          Help &amp; Support
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => run("api-reference")}>
          <BookOpenIcon />
          API Reference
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
        <DropdownMenuItem onClick={() => run("sign-out")}>
          <LogOutIcon />
          Sign Out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Header, navigation and footer of the sidebar, without the container it lives in. */
export function SidebarBody({ data }: { data: ShellData }) {
  return (
    <div className="flex size-full flex-col text-sidebar-foreground will-change-transform">
      <div className="shrink-0 p-2">
        <WorkspaceSwitcher workspaces={data.workspaces} />
      </div>
      {/* every tooltip waits its own 600ms, also when the pointer comes from another row */}
      <TooltipProvider delay={600} timeout={0}>
        <ShellNav groups={data.groups} />
        <ShellLinks links={data.links} />
      </TooltipProvider>
      <div className="shrink-0 px-2 pt-2 pb-3">
        <UserCard user={data.user} />
      </div>
    </div>
  )
}
