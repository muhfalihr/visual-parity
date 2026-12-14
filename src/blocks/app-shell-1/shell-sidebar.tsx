import {
  BlocksIcon,
  CheckIcon,
  CreditCardIcon,
  EllipsisIcon,
  LogOutIcon,
  PanelLeftIcon,
  PencilIcon,
  PlusIcon,
  SettingsIcon,
  UserRoundIcon,
  UsersIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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

import { RailTooltip, ShellLinks, ShellNav } from "./shell-nav"
import { useShell } from "./shell-context"
import type { ShellData, ShellWorkspace } from "./shell-model"

const HEADER = "flex h-[52px] shrink-0 items-center px-2"
/** Fades out when the sidebar folds into the rail, like the row labels do. */
const FADE = "transition-opacity duration-200 group-data-[rail=true]:opacity-0"
/** Disappears in the rail instead of fading, so it stops taking space. */
const HIDE = "group-data-[rail=true]:hidden"
const QUIET_ICON = "size-4 shrink-0 text-foreground/50"

/** The workspace mark: a neutral tile with a generic icon. */
function WorkspaceMark() {
  return (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-(--sh-radius-tile) bg-(--sh-tile) text-(--sh-tile-ink)">
      <BlocksIcon className="size-3.5" />
    </span>
  )
}

/** Logo tile plus workspace name; opens the list of workspaces. */
function WorkspaceSwitcher({ workspaces }: { workspaces: ShellWorkspace[] }) {
  const shell = useShell()
  const current =
    workspaces.find((workspace) => workspace.id === shell.workspaceId) ?? workspaces[0]

  return (
    <DropdownMenu>
      <RailTooltip label={current.name}>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              aria-label={`Workspace: ${current.name}`}
              className="flex h-9 min-w-0 items-center gap-2 rounded-lg px-2 outline-none transition-[padding] duration-200 hover:bg-(--sh-hover) focus-visible:ring-2 focus-visible:ring-ring group-data-[rail=true]:w-full group-data-[rail=true]:justify-center group-data-[rail=true]:px-0"
            >
              <WorkspaceMark />
              <span
                className={
                  FADE +
                  " truncate text-[15px] leading-none font-medium tracking-[-0.02em] text-sidebar-foreground"
                }
              >
                {current.name}
              </span>
            </button>
          }
        />
      </RailTooltip>
      <DropdownMenuContent align="start" sideOffset={6} className="w-60">
        {/* A group label only renders inside a group. */}
        <DropdownMenuGroup>
          <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
        </DropdownMenuGroup>
        {workspaces.map((workspace) => (
          <DropdownMenuItem
            key={workspace.id}
            onClick={() => shell.chooseWorkspace(workspace.id)}
          >
            <WorkspaceMark />
            {workspace.name}
            {workspace.id === current.id && <CheckIcon className="ml-auto" />}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <PlusIcon />
          Create workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The "…" button next to the workspace name. */
function WorkspaceOptions() {
  const shell = useShell()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Workspace options"
            className={
              HIDE +
              " ml-auto mr-[6px] flex size-5 shrink-0 items-center justify-center rounded-md text-sidebar-foreground/60 outline-none hover:bg-(--sh-hover) hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-ring"
            }
          >
            <EllipsisIcon className="size-4" />
          </button>
        }
      />
      <DropdownMenuContent align="end" sideOffset={6} className="w-52">
        <DropdownMenuItem>
          <PencilIcon />
          Rename workspace
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          Workspace settings
        </DropdownMenuItem>
        <DropdownMenuItem>
          <UsersIcon />
          Invite members
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={shell.toggleRail}>
          <PanelLeftIcon />
          Collapse sidebar
          <DropdownMenuShortcut>Ctrl B</DropdownMenuShortcut>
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

/** Account card at the bottom of the sidebar; opens the user menu. */
function UserCard({ name, email }: { name: string; email: string }) {
  return (
    <DropdownMenu>
      <RailTooltip label={name} side="top">
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              aria-label={`Account menu: ${name}`}
              className="flex h-[38px] w-full min-w-0 items-center gap-2 rounded-(--sh-radius-card) border border-(--sh-user-card-border) bg-(--sh-user-card) p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.06)] dark:shadow-[0_1px_2px_rgb(0_0_0/0.15)] outline-none transition-[height,padding] duration-200 focus-visible:ring-2 focus-visible:ring-ring group-data-[rail=true]:aspect-square group-data-[rail=true]:h-auto group-data-[rail=true]:justify-center group-data-[rail=true]:p-[2px]"
            >
              <Avatar className="size-6 rounded-(--sh-radius-tile) after:hidden">
                <AvatarFallback className="rounded-(--sh-radius-tile) bg-(--sh-tile) text-[10px] font-semibold text-(--sh-tile-ink)">
                  {initialsOf(name)}
                </AvatarFallback>
              </Avatar>
              <span
                className={
                  FADE +
                  " min-w-0 flex-1 truncate text-left text-sm font-semibold text-sidebar-foreground"
                }
              >
                {name}
              </span>
              <EllipsisIcon className={HIDE + " mr-[4px] " + QUIET_ICON} />
            </button>
          }
        />
      </RailTooltip>
      <DropdownMenuContent side="top" align="start" sideOffset={8} className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col items-start gap-0.5">
            <span className="text-sm text-popover-foreground">{name}</span>
            <span className="text-xs">{email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserRoundIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon />
          Billing
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          Preferences
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOutIcon />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Header, navigation and footer of the sidebar, without the container it lives in. */
export function SidebarBody({ data }: { data: ShellData }) {
  return (
    <div className="flex size-full flex-col bg-sidebar text-sidebar-foreground will-change-transform">
      <div className={HEADER}>
        <WorkspaceSwitcher workspaces={data.workspaces} />
        <WorkspaceOptions />
      </div>
      <ShellNav groups={data.groups} />
      <div className="shrink-0">
        <ShellLinks links={data.links} />
        <div className="px-2 pt-2 pb-3">
          <UserCard name={data.user.name} email={data.user.email} />
        </div>
      </div>
    </div>
  )
}
