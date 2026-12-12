import * as React from "react"
import { cn } from "cn"
import { PanelLeftIcon } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"

import "./app-shell.css"
import { useShell } from "./shell-context"
import { demoData } from "./shell-model"
import type { ShellData } from "./shell-model"
import { ShellProvider } from "./shell-provider"
import { ShellResizeHandle } from "./shell-resize-handle"
import { SidebarBody } from "./shell-sidebar"

export interface AppShellProps {
  /** Page content. Dashed placeholder panels are shown when omitted. */
  children?: React.ReactNode
  /** Extra controls at the right end of the page header. */
  headerEnd?: React.ReactNode
  /** Navigation, footer links, workspaces and the signed-in user. Defaults to sample data. */
  data?: ShellData
}

interface Crumb {
  id: string
  label: string
}

const ROOT_CRUMB: Crumb = { id: "root", label: "Dashboard" }

/** Breadcrumb of the active row: its parent, or the root, then the row itself. */
function crumbsFor(data: ShellData, active: readonly string[]): Crumb[] {
  const [first] = active
  for (const group of data.groups) {
    for (const entry of group.entries) {
      if (entry.id === first) return [ROOT_CRUMB, { id: entry.id, label: entry.label }]
      const child = entry.children?.find((item) => item.id === first)
      if (child) {
        return [
          { id: entry.id, label: entry.label },
          { id: child.id, label: child.label },
        ]
      }
    }
  }
  return [ROOT_CRUMB]
}

function PlaceholderPanel({ name, className }: { name: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`${name} placeholder`}
      className={cn(
        "shrink-0 rounded-(--sh-radius-panel) border border-dashed border-(--sh-panel-border) bg-(--sh-panel)",
        className
      )}
    />
  )
}

/** The empty panels a page is composed of, as in the reference layout. */
export function ShellPlaceholders() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <PlaceholderPanel name="Summary" className="h-40 md:h-[210px]" />
        <PlaceholderPanel name="Activity" className="h-40 md:h-[210px]" />
        <PlaceholderPanel name="Queue" className="h-40 md:h-[210px]" />
      </div>
      <PlaceholderPanel name="Workspace" className="min-h-64 flex-1 md:min-h-0" />
    </>
  )
}

function ShellFrame({
  children,
  headerEnd,
  data,
}: {
  children?: React.ReactNode
  headerEnd?: React.ReactNode
  data: ShellData
}) {
  const shell = useShell()
  const { toggleRail, isMobile } = shell

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isMobile || event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      toggleRail()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isMobile, toggleRail])

  const crumbs = crumbsFor(data, shell.active)

  return (
    <div
      data-rail={shell.rail}
      data-resizing={shell.resizing}
      className="group flex h-svh overflow-hidden bg-background text-foreground"
    >
      <aside
        aria-label="Sidebar"
        style={{ "--sh-width": `${shell.width}px` } as React.CSSProperties}
        className="hidden w-(--sh-width) shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-linear group-data-[rail=true]:w-(--sh-rail) group-data-[resizing=true]:transition-none md:flex"
      >
        <SidebarBody data={data} />
      </aside>

      <Sheet open={shell.mobileOpen} onOpenChange={shell.setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="gap-0 border-r border-sidebar-border bg-sidebar p-0 text-sidebar-foreground"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <SidebarBody data={data} />
        </SheetContent>
      </Sheet>

      <div className="relative flex min-w-0 flex-1 flex-col">
        {!isMobile && <ShellResizeHandle />}
        <header className="flex h-12 shrink-0 items-center gap-2 px-4">
          {isMobile && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="-ml-2"
              aria-label="Open navigation"
              onClick={() => shell.setMobileOpen(true)}
            >
              <PanelLeftIcon />
            </Button>
          )}
          <Breadcrumb>
            <BreadcrumbList className="gap-1.5 text-(--sh-quiet)">
              {crumbs.map((crumb, index) =>
                index === crumbs.length - 1 ? (
                  <BreadcrumbItem key={crumb.id}>
                    <BreadcrumbPage className="font-[450] tracking-[0.3px] text-sidebar-foreground">
                      {crumb.label}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                ) : (
                  <React.Fragment key={crumb.id}>
                    <BreadcrumbItem>
                      <BreadcrumbLink
                        render={
                          <button type="button" onClick={() => shell.activate(crumb.id)} />
                        }
                        className="tracking-[0.3px] hover:text-sidebar-foreground"
                      >
                        {crumb.label}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="text-foreground/60" />
                  </React.Fragment>
                )
              )}
            </BreadcrumbList>
          </Breadcrumb>
          {headerEnd && <div className="ml-auto flex items-center gap-2">{headerEnd}</div>}
        </header>
        <main className="no-scrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4">
          {children ?? <ShellPlaceholders />}
        </main>
      </div>
    </div>
  )
}

/**
 * Dashboard app shell: a sidebar that folds into an icon rail and can be dragged wider, a
 * workspace switcher, nested navigation with counters and status rows, a user menu and a
 * breadcrumb header. Below 768px the sidebar becomes a drawer.
 */
export function AppShell({ children, headerEnd, data = demoData }: AppShellProps) {
  return (
    <ShellProvider data={data}>
      <ShellFrame data={data} headerEnd={headerEnd}>
        {children}
      </ShellFrame>
    </ShellProvider>
  )
}
