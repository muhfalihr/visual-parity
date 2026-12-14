import { createContext, useContext } from "react"

type ExpandedMap = Readonly<Record<string, boolean>>

export interface ShellState {
  /** Below the desktop breakpoint the sidebar becomes a drawer. */
  isMobile: boolean
  mobileOpen: boolean
  setMobileOpen: (open: boolean) => void
  /** True when the desktop sidebar is folded into the icon rail. */
  rail: boolean
  /** Folds or unfolds the sidebar; in the drawer it closes it. */
  toggleRail: () => void
  /** Ids of the rows shown as active. */
  active: readonly string[]
  /** Makes one row (and only that row) active. */
  activate: (id: string) => void
  /** Open state of every expandable parent and collapsible group. */
  expanded: ExpandedMap
  setExpanded: (id: string, open: boolean) => void
  workspaceId: string
  chooseWorkspace: (id: string) => void
  /** Reports a command that was chosen, e.g. "sign-out" or "remove:database". */
  run: (id: string) => void
}

export const ShellContext = createContext<ShellState | null>(null)

/** State of the app shell. Throws when used outside `<AppShell>`. */
export function useShell(): ShellState {
  const shell = useContext(ShellContext)
  if (!shell) throw new Error("useShell must be used inside <AppShell>.")
  return shell
}
