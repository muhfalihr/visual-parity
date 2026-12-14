import {
  BellIcon,
  BookmarkIcon,
  ClockIcon,
  EyeIcon,
  FilterIcon,
  LayoutDashboardIcon,
  LayoutGridIcon,
  ListIcon,
  MessageSquareIcon,
  SettingsIcon,
  StarIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react"

import { ZapIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { FeedActionHandler } from "./feed-header"

const FILTERS = [
  { id: "filter-showcase", label: "Showcase Only", icon: StarIcon },
  { id: "filter-help", label: "Help Wanted", icon: MessageSquareIcon },
  { id: "filter-discussions", label: "Discussions", icon: UsersIcon },
  { id: "filter-tutorials", label: "Tutorials", icon: ZapIcon },
]

const VIEWS = [
  { id: "view-compact", label: "Compact View", icon: LayoutDashboardIcon },
  { id: "view-card", label: "Card View", icon: LayoutGridIcon },
  { id: "view-list", label: "List View", icon: ListIcon },
]

export interface FeedManageButtonProps {
  /** Feeds waiting to be reviewed; the counter is shown when there are any. */
  pending?: number
  /** Number at the end of "Saved Posts"; left out when there are none. */
  saved?: number
  /** Called with the id of the command that was chosen: "saved", "filter-help", "view-list", … */
  onAction?: FeedActionHandler
}

/** The outlined action of the page head, with a counter at its end. It opens the commands of the
 * feed, two of them with a menu of their own. */
export function FeedManageButton({ pending = 0, saved = 0, onAction }: FeedManageButtonProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" className="aria-expanded:not-hover:bg-background dark:aria-expanded:not-hover:bg-input/30" />}>
        <FilterIcon />
        Manage Feeds
        {pending > 0 && (
          <span
            data-slot="feed-counter"
            className="inline-flex size-5 items-center justify-center rounded-sm bg-(--fd-counter) text-xs leading-none font-medium text-(--fd-counter-ink)"
          >
            {pending}
          </span>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={() => onAction?.("saved")}>
          <BookmarkIcon />
          Saved Posts
          {saved > 0 && (
            <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-muted px-1.5 text-xs leading-none font-medium">
              {saved}
            </span>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onAction?.("recent")}>
          <ClockIcon />
          Recent Activity
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onAction?.("trending")}>
          <TrendingUpIcon />
          Trending Today
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {[
          { label: "Filter Posts", icon: FilterIcon, items: FILTERS },
          { label: "View Options", icon: EyeIcon, items: VIEWS },
        ].map(({ label, icon: Icon, items }) => (
          <DropdownMenuSub key={label}>
            <DropdownMenuSubTrigger>
              <Icon />
              {label}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-48">
              {items.map(({ id, label: text, icon: ItemIcon }) => (
                <DropdownMenuItem key={id} onClick={() => onAction?.(id)}>
                  <ItemIcon />
                  {text}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onAction?.("notifications")}>
          <BellIcon />
          Notification Settings
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onAction?.("feed-preferences")}>
          <SettingsIcon />
          Feed Preferences
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
