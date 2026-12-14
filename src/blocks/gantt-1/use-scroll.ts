import * as React from "react"

/** Where a scrolling area stands, and how much of its content it shows. The first child has to be
 * the content: its size is watched along with that of the area. */
export function useScroll() {
  const ref = React.useRef<HTMLDivElement>(null)
  const [state, setState] = React.useState({ left: 0, top: 0, width: 0, height: 0, contentWidth: 0, contentHeight: 0 })
  const measure = React.useCallback(() => {
    const area = ref.current
    if (!area) return
    setState({
      left: area.scrollLeft,
      top: area.scrollTop,
      width: area.clientWidth,
      height: area.clientHeight,
      contentWidth: area.scrollWidth,
      contentHeight: area.scrollHeight,
    })
  }, [])

  React.useLayoutEffect(() => {
    const area = ref.current
    if (!area) return
    const observer = new ResizeObserver(measure)
    observer.observe(area)
    if (area.firstElementChild) observer.observe(area.firstElementChild)
    measure()
    return () => observer.disconnect()
  }, [measure])

  return { ...state, ref, onScroll: measure }
}
