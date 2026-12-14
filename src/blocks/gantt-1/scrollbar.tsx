import * as React from "react"

/** A thin scrollbar that stands apart from the area it moves, so it can lie in the footer of the
 * page. The area keeps the wheel, the touch and the keyboard; this is the pointer's way only. */
export function Scrollbar({
  target,
  axis,
  size,
  content,
  offset,
  className = "",
}: {
  target: React.RefObject<HTMLDivElement | null>
  axis: "x" | "y"
  /** The visible length of the area, and the length of what it holds. */
  size: number
  content: number
  offset: number
  className?: string
}) {
  const track = React.useRef<HTMLDivElement>(null)
  const grab = React.useRef<{ at: number; offset: number } | null>(null)
  if (!size || content <= size + 1) return null

  const place = (value: number) => target.current?.scrollTo({ [axis === "x" ? "left" : "top"]: value, behavior: "instant" })
  const pointer = (event: React.PointerEvent) => (axis === "x" ? event.clientX : event.clientY)
  // long enough to grab, however long the content is
  const length = `max(16px, ${(size / content) * 100}%)`
  const thumb = { [axis === "x" ? "left" : "top"]: `calc((100% - ${length}) * ${offset / (content - size)})`, [axis === "x" ? "width" : "height"]: length }

  return (
    <div
      ref={track}
      aria-hidden="true"
      className={`touch-none select-none ${className}`}
      onPointerDown={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        const length = axis === "x" ? box.width : box.height
        const at = ((pointer(event) - (axis === "x" ? box.left : box.top)) / length) * content
        // a press beside the thumb brings its middle there
        const from = at < offset || at > offset + size ? at - size / 2 : offset
        place(from)
        grab.current = { at: pointer(event), offset: from }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        if (!grab.current || !track.current) return
        const length = axis === "x" ? track.current.clientWidth : track.current.clientHeight
        place(grab.current.offset + ((pointer(event) - grab.current.at) / length) * content)
      }}
      onPointerUp={() => (grab.current = null)}
      onPointerCancel={() => (grab.current = null)}
    >
      <div className="relative size-full">
        <div className="absolute inset-0 rounded-full bg-border" style={{ ...(axis === "x" ? { right: "auto" } : { bottom: "auto" }), ...thumb }} />
      </div>
    </div>
  )
}
