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
import { ShellHandle } from "./shell-handle"
import { SidebarBody } from "./shell-sidebar"

export interface AppShellProps {
  /** Page content. Dashed placeholder panels are shown when omitted. */
  children?: React.ReactNode
  /** Extra controls at the right end of the page header. */
  headerEnd?: React.ReactNode
  /** Navigation, footer links, workspaces and the signed-in user. Defaults to sample data. */
  data?: ShellData
  /** Called with the id of the command that was chosen: "sign-out", "settings", "remove:database", … */
  onAction?: (id: string) => void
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
      <div className="grid shrink-0 gap-4 md:grid-cols-3">
        <PlaceholderPanel name="Summary" className="aspect-video" />
        <PlaceholderPanel name="Activity" className="aspect-video" />
        <PlaceholderPanel name="Queue" className="aspect-video" />
      </div>
      <PlaceholderPanel name="Workspace" className="min-h-svh flex-1 md:min-h-0" />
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
      className="group flex h-svh overflow-hidden bg-background text-foreground"
    >
      <aside
        aria-label="Sidebar"
        className="hidden w-64 shrink-0 flex-col overflow-hidden border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-linear group-data-[rail=true]:w-(--sh-rail) md:flex"
      >
        <SidebarBody data={data} />
      </aside>

      <Sheet open={shell.mobileOpen} onOpenChange={shell.setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="vp-shell-drawer gap-0 p-0 data-[side=left]:w-72"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <SidebarBody data={data} />
          <ShellHandle className="left-[calc(100%+2px)]" />
        </SheetContent>
      </Sheet>

      <div className="relative flex min-w-0 flex-1 flex-col">
        {!isMobile && <ShellHandle className="left-px" />}
        <header className="flex h-12 shrink-0 items-center gap-2 px-4">
          {isMobile && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="-ml-1"
              aria-label="Open navigation"
              onClick={() => shell.setMobileOpen(true)}
            >
              <PanelLeftIcon />
            </Button>
          )}
          <Breadcrumb>
            <BreadcrumbList className="gap-1.5">
              {crumbs.map((crumb, index) =>
                index === crumbs.length - 1 ? (
                  <BreadcrumbItem key={crumb.id}>
                    <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                  </BreadcrumbItem>
                ) : (
                  <React.Fragment key={crumb.id}>
                    <BreadcrumbItem className="max-md:hidden">
                      <BreadcrumbLink
                        render={
                          <button type="button" onClick={() => shell.activate(crumb.id)} />
                        }
                      >
                        {crumb.label}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="max-md:hidden" />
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
 * Dashboard app shell: a sidebar that folds into an icon rail, a workspace switcher, nested
 * navigation with counters, status rows and their actions, a user menu and a breadcrumb header. Below 768px the sidebar becomes a drawer.
 */
export function AppShell({ children, headerEnd, data = demoData, onAction }: AppShellProps) {
  return (
    <ShellProvider data={data} onAction={onAction}>
      <ShellFrame data={data} headerEnd={headerEnd}>
        {children}
      </ShellFrame>
    </ShellProvider>
  )
}
