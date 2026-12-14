import * as React from "react"
import { useIsMobile } from "@/hooks/use-mobile"

import { ShellContext } from "./shell-context"
import type { ShellState } from "./shell-context"
import { DEFAULT_ACTIVE } from "./shell-model"
import type { ShellData } from "./shell-model"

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

/** Owns the shell state: rail, drawer, active row, expanded parents and the current workspace. */
export function ShellProvider({
  data,
  onAction,
  children,
}: {
  data: ShellData
  onAction?: (id: string) => void
  children: React.ReactNode
}) {
  const isMobile = useIsMobile()
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [folded, setFolded] = React.useState(false)
  const [active, setActive] = React.useState<readonly string[]>(DEFAULT_ACTIVE)
  const [expanded, setExpanded] = React.useState(() => initialExpanded(data))
  const [workspaceId, chooseWorkspace] = React.useState(data.workspaces[0]?.id ?? "")

  const value: ShellState = {
    isMobile,
    mobileOpen,
    setMobileOpen,
    rail: !isMobile && folded,
    toggleRail: () => (isMobile ? setMobileOpen((open) => !open) : setFolded((value) => !value)),
    active,
    activate: (id) => {
      setActive([id])
      setMobileOpen(false)
    },
    expanded,
    setExpanded: (id, open) => setExpanded((current) => ({ ...current, [id]: open })),
    workspaceId,
    chooseWorkspace,
    run: (id) => onAction?.(id),
  }

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>
}
