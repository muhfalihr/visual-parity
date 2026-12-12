import * as React from "react"
import { useIsMobile } from "@/hooks/use-mobile"

import { DEFAULT_WIDTH, MAX_WIDTH, MIN_WIDTH, ShellContext } from "./shell-context"
import type { ShellState } from "./shell-context"
import { DEFAULT_ACTIVE, KEY, demoData } from "./shell-model"
import type { ShellData } from "./shell-model"

const clamp = (width: number) => Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(width)))

// localStorage can be missing or full (private mode, quota); the shell then simply starts fresh.
function read(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // not persisted
  }
}

function initialExpanded(data: ShellData): Record<string, boolean> {
  const expanded: Record<string, boolean> = {}
  for (const group of data.groups) {
    if (group.collapsible) expanded[group.id] = true
    for (const entry of group.entries) {
      if (entry.children?.length) expanded[entry.id] = entry.open ?? false
    }
  }
  return expanded
}

/** Owns the shell state: rail, width, active row, expanded parents and the current workspace. */
export function ShellProvider({
  data = demoData,
  children,
}: {
  data?: ShellData
  children: React.ReactNode
}) {
  const isMobile = useIsMobile()
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [folded, setFolded] = React.useState(() => read(KEY.rail, "false") === "true")
  const [width, setWidthState] = React.useState(() =>
    clamp(Number(read(KEY.width, String(DEFAULT_WIDTH))) || DEFAULT_WIDTH)
  )
  const [resizing, setResizing] = React.useState(false)
  const [active, setActive] = React.useState<readonly string[]>(DEFAULT_ACTIVE)
  const [expanded, setExpandedState] = React.useState<Record<string, boolean>>(() =>
    initialExpanded(data)
  )
  const [workspaceId, setWorkspaceId] = React.useState(data.workspaces[0]?.id ?? "")

  const setRail = React.useCallback((rail: boolean) => {
    setFolded(rail)
    write(KEY.rail, String(rail))
  }, [])
  const toggleRail = React.useCallback(() => setRail(!folded), [folded, setRail])
  const setWidth = React.useCallback((next: number) => {
    const clamped = clamp(next)
    setWidthState(clamped)
    write(KEY.width, String(clamped))
  }, [])
  const activate = React.useCallback((id: string) => {
    setActive([id])
    setMobileOpen(false)
  }, [])
  const setExpanded = React.useCallback((id: string, open: boolean) => {
    setExpandedState((current) => (current[id] === open ? current : { ...current, [id]: open }))
  }, [])

  const value = React.useMemo<ShellState>(
    () => ({
      isMobile,
      mobileOpen,
      setMobileOpen,
      rail: !isMobile && folded,
      setRail,
      toggleRail,
      width,
      setWidth,
      resizing,
      setResizing,
      active,
      activate,
      expanded,
      setExpanded,
      workspaceId,
      chooseWorkspace: setWorkspaceId,
    }),
    [
      isMobile,
      mobileOpen,
      folded,
      setRail,
      toggleRail,
      width,
      setWidth,
      resizing,
      active,
      activate,
      expanded,
      setExpanded,
      workspaceId,
    ]
  )

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>
}
