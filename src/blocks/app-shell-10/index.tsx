import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import {
  SidebarInset,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import "./console.css"
import { ConsoleContext, useConsole } from "./console-context"
import { ConsoleSearchDialog } from "./console-menus"
import { demoConsole } from "./console-model"
import type { ConsoleData } from "./console-model"
import { ConsoleSidebar } from "./console-sidebar"
import { ConsoleTopBar } from "./console-topbar"

export interface AgentsConsoleProps {
  /** Navigation, projects, spending and the signed-in user. Defaults to sample data. */
  data?: ConsoleData
  /** Page content; the empty cards of the reference layout are shown when omitted. */
  children?: React.ReactNode
}

/** The empty cards of the reference layout: three short ones over a tall one. */
export function ConsolePlaceholders({ labels = ["Activity", "Runs", "Usage"] }: { labels?: readonly string[] }) {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {labels.map((label) => (
          <div key={label} role="img" aria-label={`${label} panel`} className="vp-console-card aspect-video" />
        ))}
      </div>
      <div role="img" aria-label="Timeline panel" className="vp-console-card min-h-0 flex-1" />
    </>
  )
}

/** The bar in the seam between the sidebar and the page: it folds the sidebar to a rail of
 * icons and unfolds it again. Its name appears while it is pointed. */
function ConsoleHandle() {
  const { state, toggleSidebar } = useSidebar()
  const folded = state === "collapsed"
  const Arrow = folded ? ChevronRightIcon : ChevronLeftIcon

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            aria-label={folded ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!folded}
            onClick={toggleSidebar}
            className="group absolute top-1/2 -left-px z-10 flex h-12 w-7 -translate-y-1/2 items-center justify-start outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="absolute left-2 h-4 w-0.5 rounded-full bg-(--cs-handle) group-hover:hidden" />
            <Arrow className="hidden size-6 text-(--cs-handle-hover) group-hover:block" />
          </button>
        }
      />
      <TooltipContent side="right" sideOffset={-8} arrow={false} className="px-[9px] py-[3px] text-[11px] leading-4 font-medium">
        {folded ? "Expand" : "Collapse"}
      </TooltipContent>
    </Tooltip>
  )
}

function ConsoleBody({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <ConsoleSidebar />
      <SidebarInset>
        <ConsoleTopBar />
        <div className="flex min-h-0 flex-1 flex-col gap-4 p-4">
          {children ?? <ConsolePlaceholders />}
        </div>
        <ConsoleHandle />
      </SidebarInset>
      <ConsoleSearchDialog />
    </>
  )
}

/** Opens the search from the keyboard: Ctrl/Cmd+K, or "/" outside a field. */
function useSearchShortcut() {
  const console = useConsole()

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing = target?.closest("input, textarea, [contenteditable]")
      const chord = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)
      if (!typing && (chord || event.key === "/")) {
        event.preventDefault()
        console.setSearchOpen(true)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [console])
}

/** Owns the data and the state that the parts of the console share. */
function ConsoleProvider({
  data: initialData = demoConsole,
  children,
}: {
  data?: ConsoleData
  children: React.ReactNode
}) {
  const [data, setData] = React.useState(initialData)
  const [refresh, setRefresh] = React.useState(true)
  const [openNav, setOpenNav] = React.useState<string | null>(null)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const markAllRead = React.useCallback(() => {
    setData((current) => ({
      ...current,
      notifications: (current.notifications ?? []).map((item) =>
        item.unread ? { ...item, unread: false } : item
      ),
    }))
  }, [])

  const value = React.useMemo(
    () => ({ data, refresh, setRefresh, openNav, setOpenNav, searchOpen, setSearchOpen, markAllRead }),
    [data, refresh, openNav, searchOpen, markAllRead]
  )

  return <ConsoleContext.Provider value={value}>{children}</ConsoleContext.Provider>
}

function ConsoleShortcuts() {
  useSearchShortcut()
  return null
}

/**
 * AI agents console: a sidebar with search, navigation that opens sub-lists, projects, a
 * spending card and the user; a top bar with the breadcrumb and the page actions; and a page of
 * cards. The sidebar folds to a rail of icons from the bar in the seam or with Ctrl/Cmd+B, and
 * becomes a drawer below 768px.
 */
export function AgentsConsole({ data = demoConsole, children }: AgentsConsoleProps) {
  return (
    <SidebarProvider>
      <ConsoleProvider data={data}>
        <ConsoleShortcuts />
        <ConsoleBody>{children}</ConsoleBody>
      </ConsoleProvider>
    </SidebarProvider>
  )
}
