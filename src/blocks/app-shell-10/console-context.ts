import { createContext, useContext } from "react"

import type { ConsoleData } from "./console-model"

export interface ConsoleState {
  data: ConsoleData
  /** Whether "Auto Refresh" is switched on. */
  refresh: boolean
  setRefresh: (value: boolean) => void
  /** The navigation row whose links are open; null when they are all closed. */
  openNav: string | null
  setOpenNav: (id: string | null) => void
  /** Whether the search dialog is shown. */
  searchOpen: boolean
  setSearchOpen: (value: boolean) => void
  /** Marks every notification as read. */
  markAllRead: () => void
}

export const ConsoleContext = createContext<ConsoleState | null>(null)

/** The data of the console and the state its parts share. Throws when used outside the console. */
export function useConsole(): ConsoleState {
  const context = useContext(ConsoleContext)
  if (!context) {
    throw new Error("useConsole must be used inside the console.")
  }
  return context
}
