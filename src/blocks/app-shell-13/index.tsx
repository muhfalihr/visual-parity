import * as React from "react"
import { FilterIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useIsMobile } from "@/hooks/use-mobile"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"

import "./feed-shell.css"
import { FeedHeader } from "./feed-header"
import { DEFAULT_ACTIVE, demoFeed } from "./feed-model"
import type { FeedData } from "./feed-model"
import { FeedSidebarBody } from "./feed-sidebar"

export interface FeedShellProps {
  /** Page content. A page head and empty feed panels are shown when omitted. */
  children?: React.ReactNode
  /** Navigation, the signed-in user and the counters. Defaults to sample data. */
  data?: FeedData
}

/** The empty panels a page is composed of, as in the reference layout. */
export function FeedPlaceholders({ cards = demoFeed.cards }: { cards?: FeedData["cards"] }) {
  const panel = "rounded-xl bg-card ring-1 ring-(--fd-card-ring)"
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.id}
            role="img"
            aria-label={`${card.label} feed`}
            className={`${panel} aspect-video`}
          />
        ))}
      </div>
      <div role="img" aria-label="Community stream" className={`${panel} h-[520px]`} />
    </>
  )
}

export interface FeedPageHeaderProps {
  title: string
  description: string
  /** Main action of the page, at the right end of the head. */
  action?: React.ReactNode
}

/** Title and description of the page, with its action at the right; the action drops below the
 * title when the two do not fit side by side. */
export function FeedPageHeader({ title, description, action }: FeedPageHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 max-md:mb-1">
      <div className="pb-1">
        <h1 className="text-[16.5px] leading-6 font-[475] text-foreground">{title}</h1>
        <p className="text-[14.6875px] leading-5 font-[390] text-(--fd-quiet)">{description}</p>
      </div>
      {action}
    </div>
  )
}

export interface FeedManageButtonProps {
  /** Feeds waiting to be reviewed; the counter is shown when there are any. */
  pending?: number
  onClick?: () => void
}

/** The outlined action of the page head, with a counter at its end. */
export function FeedManageButton({ pending = 0, onClick }: FeedManageButtonProps) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className="h-8 gap-1.5 rounded-lg border-(--fd-button-border) bg-(--fd-button) px-2.5 text-[14.5px] font-[450] text-foreground hover:bg-(--fd-hover) hover:text-foreground dark:border-(--fd-button-border) dark:bg-(--fd-button) dark:hover:bg-(--fd-hover)"
    >
      <FilterIcon />
      Manage Feeds
      {pending > 0 && (
        <span
          data-slot="feed-counter"
          className="inline-flex size-5 items-center justify-center rounded-sm bg-(--fd-counter) text-xs leading-none font-medium text-(--fd-counter-ink) tabular-nums"
        >
          {pending}
        </span>
      )}
    </Button>
  )
}

/**
 * Community feed app shell: a navigation sidebar with grouped rows, plan chips and live dots; a
 * top bar with brand, search, create action and account; and a scrolling page of feed cards.
 * Below 768px the sidebar becomes a drawer.
 */
export function FeedShell({ children, data = demoFeed }: FeedShellProps) {
  const [active, setActive] = React.useState(DEFAULT_ACTIVE)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const [collapsed, setCollapsed] = React.useState(false)
  const isMobile = useIsMobile()

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isMobile || event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      setCollapsed((value) => !value)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isMobile])

  const sidebar = (
    <FeedSidebarBody
      data={data}
      active={active}
      onSelect={(id) => {
        setActive(id)
        setDrawerOpen(false)
      }}
    />
  )

  return (
    <div
      data-collapsed={collapsed || undefined}
      className="group flex h-svh flex-col overflow-hidden bg-background text-foreground"
    >
      <FeedHeader
        user={data.user}
        sidebarOpen={!collapsed}
        onToggleSidebar={() => (isMobile ? setDrawerOpen(true) : setCollapsed((value) => !value))}
      />

      {/* the top bar spans the full width; the navigation starts below it */}
      <div className="flex min-h-0 flex-1">
        <aside
          aria-label="Sidebar"
          className="hidden w-(--fd-sidebar) shrink-0 flex-col border-r border-sidebar-border bg-sidebar group-data-[collapsed=true]:hidden md:flex"
        >
          {sidebar}
        </aside>

        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SheetContent
            side="left"
            showCloseButton={false}
            className="w-(--fd-sidebar) max-w-none gap-0 border-r border-sidebar-border bg-sidebar p-0 text-sidebar-foreground sm:max-w-none"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>Navigation</SheetTitle>
            </SheetHeader>
            {sidebar}
          </SheetContent>
        </Sheet>

        <main className="no-scrollbar min-h-0 min-w-0 flex-1 overflow-y-auto px-4 pt-4 pb-5">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
            {children ?? (
              <>
                <FeedPageHeader
                  title="Community Feeds"
                  description="Manage your feed preferences and filters"
                  action={<FeedManageButton pending={data.pending} />}
                />
                <FeedPlaceholders cards={data.cards} />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
