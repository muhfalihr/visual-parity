import * as React from "react"

const MOBILE_BREAKPOINT = 768

let query: MediaQueryList | undefined
const getQuery = () => (query ??= window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`))

function subscribe(onChange: () => void) {
  const media = getQuery()
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

/** Whether the viewport is narrower than the breakpoint, so the layout switches to its mobile form. */
export function useIsMobile() {
  return React.useSyncExternalStore(subscribe, () => getQuery().matches, () => false)
}
