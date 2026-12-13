import * as React from "react"

export type Theme = "light" | "dark"
/** What the visitor asked for: a theme, or "system" to follow the operating system. */
export type ThemeChoice = Theme | "system"

const KEY = "vp.theme"
const DARK = "(prefers-color-scheme: dark)"

const isTheme = (value: string | null): value is Theme => value === "light" || value === "dark"
const isChoice = (value: string | null): value is ThemeChoice => value === "system" || isTheme(value)

const systemTheme = (): Theme => (window.matchMedia(DARK).matches ? "dark" : "light")

/** `?theme=` wins over the saved choice, which wins over the operating system. */
function initialChoice(): ThemeChoice {
  const asked = new URLSearchParams(window.location.search).get("theme")
  if (isChoice(asked)) return asked
  try {
    const saved = window.localStorage.getItem(KEY)
    if (isChoice(saved)) return saved
  } catch {
    // storage unavailable
  }
  return "system"
}

/** The choice is kept outside the components, so that the gallery's toolbar and a block's own
 * theme switch show and change the same thing. */
let current: ThemeChoice | undefined
const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const snapshot = (): ThemeChoice => {
  if (current === undefined) current = initialChoice()
  return current
}

/** Light/dark switch for the whole gallery; sets the `dark` class on <html>. */
export function useTheme() {
  const choice = React.useSyncExternalStore(subscribe, snapshot, (): ThemeChoice => "system")
  const [system, setSystem] = React.useState(systemTheme)

  React.useEffect(() => {
    const preference = window.matchMedia(DARK)
    const follow = (event: MediaQueryListEvent) => setSystem(event.matches ? "dark" : "light")
    preference.addEventListener("change", follow)
    return () => preference.removeEventListener("change", follow)
  }, [])

  const theme: Theme = choice === "system" ? system : choice

  React.useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    root.style.colorScheme = theme
    try {
      window.localStorage.setItem(KEY, choice)
    } catch {
      // not persisted
    }
  }, [theme, choice])

  const setTheme = React.useCallback((next: ThemeChoice) => {
    if (next === snapshot()) return
    current = next
    listeners.forEach((listener) => listener())
  }, [])

  const toggle = React.useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark")
  }, [setTheme, theme])

  return { theme, choice, setTheme, toggle }
}
