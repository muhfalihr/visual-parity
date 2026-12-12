import * as React from "react"

export type Theme = "light" | "dark"

const KEY = "vp.theme"

const isTheme = (value: string | null): value is Theme => value === "light" || value === "dark"

/** `?theme=` wins over the saved choice, which wins over the system preference. */
function initialTheme(): Theme {
  const asked = new URLSearchParams(window.location.search).get("theme")
  if (isTheme(asked)) return asked
  try {
    const saved = window.localStorage.getItem(KEY)
    if (isTheme(saved)) return saved
  } catch {
    // storage unavailable
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

/** Light/dark switch for the whole gallery; sets the `dark` class on <html>. */
export function useTheme() {
  const [theme, setTheme] = React.useState<Theme>(initialTheme)

  React.useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    root.style.colorScheme = theme
    try {
      window.localStorage.setItem(KEY, theme)
    } catch {
      // not persisted
    }
  }, [theme])

  const toggle = React.useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"))
  }, [])

  return { theme, setTheme, toggle }
}
