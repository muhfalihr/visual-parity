import * as React from "react"

import { DEFAULT_WIDTH, MAX_WIDTH, MIN_WIDTH, useShell } from "./shell-context"

const clamp = (width: number) => Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(width)))

/** Notes a click and tells whether it came quickly after the previous one. */
function isSecondClick(lastClick: React.MutableRefObject<number>) {
  const now = performance.now()
  const second = now - lastClick.current < 350
  lastClick.current = second ? 0 : now
  return second
}

/**
 * The thin bar between the sidebar and the page.
 *
 * - drag: resizes the sidebar between MIN_WIDTH and MAX_WIDTH
 * - click: folds it into the icon rail, or unfolds it
 * - ← / →: resize by 16px; Enter or Space: fold/unfold
 * - double-click: back to the default width, unfolded
 */
export function ShellResizeHandle() {
  const shell = useShell()
  const drag = React.useRef<{ pointerId: number; startX: number; startWidth: number } | null>(
    null
  )
  const moved = React.useRef(false)
  /** Set by a press that started in the rail, where there is nothing to drag. */
  const unfold = React.useRef(false)
  /** Time of the last click, to leave the second click of a double-click to its handler. */
  const lastClick = React.useRef(0)

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    if (shell.rail) {
      unfold.current = true
      return
    }
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startWidth: shell.width }
    moved.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current
    if (!state || state.pointerId !== event.pointerId) return
    const delta = event.clientX - state.startX
    // A few pixels of slack so that a click never turns into a resize.
    if (!moved.current && Math.abs(delta) < 4) return
    if (!moved.current) {
      moved.current = true
      shell.setResizing(true)
    }
    const next = clamp(state.startWidth + delta)
    if (next !== shell.width) shell.setWidth(next)
  }

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (unfold.current) {
      unfold.current = false
      if (!isSecondClick(lastClick)) shell.setRail(false)
      return
    }
    const state = drag.current
    if (!state || state.pointerId !== event.pointerId) return
    drag.current = null
    if (moved.current) shell.setResizing(false)
    else if (!isSecondClick(lastClick)) shell.setRail(true)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      shell.toggleRail()
      return
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    if (shell.rail) {
      shell.setRail(false)
      return
    }
    const step = event.key === "ArrowLeft" ? -16 : 16
    shell.setWidth(clamp(shell.width + step))
  }

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Sidebar"
      aria-valuenow={shell.rail ? MIN_WIDTH : shell.width}
      aria-valuemin={MIN_WIDTH}
      aria-valuemax={MAX_WIDTH}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      onDoubleClick={() => {
        shell.setWidth(DEFAULT_WIDTH)
        shell.setRail(false)
      }}
      className="group/handle absolute inset-y-0 left-px z-10 flex w-4 cursor-col-resize items-center justify-center outline-none"
    >
      <span className="h-4 w-0.5 rounded-full bg-(--sh-handle) transition-colors group-hover/handle:bg-sidebar-foreground group-focus-visible/handle:bg-sidebar-foreground" />
    </div>
  )
}
