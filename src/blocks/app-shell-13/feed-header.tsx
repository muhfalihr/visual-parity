import {
  DownloadIcon,
  FileTextIcon,
  LogOutIcon,
  MailIcon,
  PanelLeftIcon,
  PlusIcon,
  RssIcon,
  SearchIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

import type { FeedUser } from "./feed-model"

/** Name of the fictional product this replica is branded as. */
export const BRAND = "Acme"

const QUIET_ICON = "text-(--fd-quiet) hover:text-foreground"
const GHOST =
  "outline-none transition-colors hover:bg-(--fd-hover) dark:hover:bg-(--fd-hover) focus-visible:ring-2 focus-visible:ring-ring aria-expanded:bg-(--fd-hover)"

/** "AB" from a person's name. */
function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

function CreateMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            aria-label="Create"
            className={`${GHOST} h-8 gap-[7px] px-2.5 text-[14.5px] font-normal text-foreground max-md:size-8 max-md:px-0`}
          />
        }
      >
        <PlusIcon className="size-4" />
        <span className="max-md:hidden">Create</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={6} className="w-48">
        <DropdownMenuItem>
          <FileTextIcon />
          New post
        </DropdownMenuItem>
        <DropdownMenuItem>
          <UsersIcon />
          New community
        </DropdownMenuItem>
        <DropdownMenuItem>
          <DownloadIcon />
          Import feed
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function AccountMenu({ user }: { user: FeedUser }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            aria-label="Account menu"
            className={`ml-2 outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex size-8 shrink-0 items-center justify-center rounded-lg`}
          >
            <span className="relative size-7">
              <Avatar className="size-7 after:hidden">
                <AvatarFallback
                  delay={0}
                  className="bg-(--fd-avatar) text-[10px] leading-none font-medium text-(--fd-avatar-ink)"
                >
                  {initialsOf(user.name)}
                </AvatarFallback>
              </Avatar>
              {/* presence: overhangs the avatar by two pixels */}
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-(--fd-online) ring-2 ring-background"
              />
            </span>
          </button>
        }
      />
      <DropdownMenuContent align="end" sideOffset={6} className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="grid gap-px">
            <span className="text-foreground">{user.name}</span>
            <span className="truncate">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/**
 * Top bar: brand with a toggle for the navigation, a search field centred in the remaining space
 * (from 768px up), a create action, three quiet icon buttons and the account with its presence.
 */
export function FeedHeader({
  user,
  onToggleSidebar,
  sidebarOpen,
}: {
  user: FeedUser
  onToggleSidebar: () => void
  /** Whether the navigation is shown; read by the toggle's `aria-expanded`. */
  sidebarOpen: boolean
}) {
  return (
    <header className="vp-feed-header flex h-(--fd-header) shrink-0 items-center border-b border-(--fd-divider) pr-[18px]">
      <div className="flex shrink-0 items-center gap-2 pr-2 pl-2 md:w-(--fd-sidebar) md:flex-row-reverse md:justify-between md:gap-0">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Toggle navigation"
          aria-expanded={sidebarOpen}
          onClick={onToggleSidebar}
          className="text-foreground hover:bg-(--fd-hover) aria-expanded:bg-transparent aria-expanded:hover:bg-(--fd-hover) dark:hover:bg-(--fd-hover) aria-expanded:text-foreground md:text-(--fd-quiet) md:aria-expanded:text-(--fd-quiet)"
        >
          <PanelLeftIcon />
        </Button>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-(--fd-radius-tile) bg-(--fd-tile) text-(--fd-tile-ink)"
          >
            <RssIcon className="size-4" strokeWidth={2.5} />
          </span>
          <span className="hidden translate-y-px text-[14.5px] leading-none font-medium text-foreground md:inline">
            {BRAND}
          </span>
        </div>
      </div>

      <div className="hidden min-w-0 flex-1 justify-center px-4 md:flex">
        <div className="relative ml-px w-full max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-[10px] size-4 -translate-y-1/2 text-(--fd-quiet)" />
          <Input
            type="text"
            inputMode="search"
            aria-label="Search"
            placeholder={`Search ${BRAND}`}
            className="border-(--fd-field-border) bg-(--fd-field) pl-[32px] pr-2.5 text-[14.5px] font-normal text-foreground placeholder:text-(--fd-quiet) dark:bg-(--fd-field)"
          />
        </div>
      </div>

      <div className="ml-auto flex shrink-0 items-center">
        <CreateMenu />
        <div className="ml-2.5 flex items-center gap-1 max-md:ml-[13px]">
          <Button variant="ghost" size="icon" aria-label="Messages" className={QUIET_ICON}>
            <MailIcon />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Drafts" className={QUIET_ICON}>
            <FileTextIcon />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Settings" className={QUIET_ICON}>
            <SettingsIcon />
          </Button>
        </div>
        <AccountMenu user={user} />
      </div>
    </header>
  )
}
