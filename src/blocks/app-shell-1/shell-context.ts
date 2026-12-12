import { createContext, useContext } from "react"

export const MIN_WIDTH = 200
export const MAX_WIDTH = 384
export const DEFAULT_WIDTH = 256

type ExpandedMap = Readonly<Record<string, boolean>>

export interface ShellState {
  /** Below the desktop breakpoint the sidebar becomes a drawer. */
  isMobile: boolean
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  /** True when the desktop sidebar is folded into the icon rail. */
  rail: boolean
  setRail: (rail: boolean) => void
  toggleRail: () => void
  /** Expanded width in px. Persisted. */
  width: number
  setWidth: (width: number) => void
  /** True while the resize handle is being dragged; disables the width transition. */
  resizing: boolean
  setResizing: (resizing: boolean) => void
  /** Ids of the rows shown as active. */
  active: readonly string[]
  /** Makes one row (and only that row) active. */
  activate: (id: string) => void
  /** Open state of every expandable parent and collapsible group. */
  expanded: ExpandedMap
  setExpanded: (id: string, open: boolean) => void
  workspaceId: string
  chooseWorkspace: (id: string) => void
}

export const ShellContext = createContext<ShellState | null>(null)

/** State of the app shell. Throws when used outside `<AppShell>`. */
export function useShell(): ShellState {
  const shell = useContext(ShellContext)
  if (!shell) throw new Error("useShell must be used inside <AppShell>.")
  return shell
}

/** True while the desktop sidebar is folded into the icon rail. */
export function useRail(): boolean {
  return useShell().rail
}
