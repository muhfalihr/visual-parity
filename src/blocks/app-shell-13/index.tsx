import * as React from "react"

import { useIsMobile } from "@/hooks/use-mobile"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"

import "./feed-shell.css"
import { FeedHeader } from "./feed-header"
import type { FeedActionHandler } from "./feed-header"
import { FeedManageButton } from "./feed-manage"
import { DEFAULT_ACTIVE, demoFeed } from "./feed-model"
import type { FeedData } from "./feed-model"
import { FeedSidebarBody } from "./feed-sidebar"

export interface FeedShellProps {
  /** Page content. A page head and empty feed panels are shown when omitted. */
  children?: React.ReactNode
  /** Navigation, the signed-in user and the counters. Defaults to sample data. */
  data?: FeedData
  /** Where the brand leads. */
  homeHref?: string
  /** Called with the id of a command chosen in the top bar or its menus. */
  onAction?: FeedActionHandler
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
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 max-[489px]:mb-1">
      <div className="pb-1">
        <h1 className="text-base font-medium text-foreground">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  )
}

export { FeedManageButton }

/**
 * Community feed app shell: a navigation sidebar with grouped rows, plan chips and live dots; a
 * top bar with brand, search, create action and account; and a scrolling page of feed cards.
 * The sidebar collapses to a rail of icons; below 768px it becomes a drawer.
 */
export function FeedShell({
  children,
  data = demoFeed,
  homeHref = "#/",
  onAction,
}: FeedShellProps) {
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

  const select = (id: string) => {
    setActive(id)
    setDrawerOpen(false)
  }

  return (
    <div
      data-collapsed={collapsed || undefined}
      className="group flex h-svh flex-col overflow-hidden bg-background text-foreground"
    >
      <FeedHeader
        user={data.user}
        sidebarOpen={!collapsed}
        homeHref={homeHref}
        onAction={onAction}
        onToggleSidebar={() => (isMobile ? setDrawerOpen(true) : setCollapsed((value) => !value))}
      />

      {/* the top bar spans the full width; the navigation starts below it */}
      <div className="flex min-h-0 flex-1">
        <aside
          aria-label="Sidebar"
          className="hidden w-(--fd-sidebar) shrink-0 flex-col overflow-hidden border-r border-sidebar-border transition-[width] duration-200 ease-linear group-data-[collapsed]:w-(--fd-rail) md:flex"
        >
          <FeedSidebarBody data={data} active={active} rail={collapsed} onSelect={select} />
        </aside>

        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SheetContent
            side="left"
            showCloseButton={false}
            className="vp-feed-drawer gap-0 data-[side=left]:w-72 bg-sidebar p-0 text-sidebar-foreground"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>Navigation</SheetTitle>
            </SheetHeader>
            <FeedSidebarBody data={data} active={active} onSelect={select} />
          </SheetContent>
        </Sheet>

        <main className="no-scrollbar min-h-0 min-w-0 flex-1 overflow-y-auto px-4 pt-4 pb-5">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
            {children ?? (
              <>
                <FeedPageHeader
                  title="Community Feeds"
                  description="Manage your feed preferences and filters"
                  action={
                    <FeedManageButton pending={data.pending} saved={data.saved} onAction={onAction} />
                  }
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
