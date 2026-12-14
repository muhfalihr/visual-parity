import * as React from "react"
import type { LucideIcon, LucideProps } from "lucide-react"

/**
 * Filled lightning bolt, the classic "zap" glyph. Drawn stroke-only like the other icons, from
 * the open-source Feather outline (MIT), so it sits in a `LucideIcon` slot.
 */
export const BoltIcon: LucideIcon = React.forwardRef<SVGSVGElement, LucideProps>(
  function BoltIcon({ color = "currentColor", size = 24, ...props }, ref) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    )
  }
)

/** Draws one path the way Lucide draws its icons. */
const Outline = React.forwardRef<SVGSVGElement, LucideProps & { d: string }>(function Outline(
  { d, color = "currentColor", size = 24, ...props },
  ref
) {
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={d} />
    </svg>
  )
})

/* Icons that Lucide (ISC) has redrawn since; the references still show the older outline. */

/** "zap": wider than the current one, with round corners. */
export const ZapIcon: LucideIcon = React.forwardRef<SVGSVGElement, LucideProps>(
  function ZapIcon(props, ref) {
    return <Outline ref={ref} d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" {...props} />
  }
)

/** "book-open": with square corners at the foot. */
export const BookOpenIcon: LucideIcon = React.forwardRef<SVGSVGElement, LucideProps>(
  function BookOpenIcon(props, ref) {
    return <Outline ref={ref} d="M12 7v14M2 3h6a4 4 0 0 1 4 4 4 4 0 0 1 4-4h6v15h-7a3 3 0 0 0-3 3 3 3 0 0 0-3-3H2z" {...props} />
  }
)

/** "calendar": a pixel lower, with longer rings. */
export const CalendarIcon: LucideIcon = React.forwardRef<SVGSVGElement, LucideProps>(
  function CalendarIcon(props, ref) {
    return <Outline ref={ref} d="M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18" {...props} />
  }
)

/** "calendar-days": the same older frame with its six days. */
export const CalendarDaysIcon: LucideIcon = React.forwardRef<SVGSVGElement, LucideProps>(
  function CalendarDaysIcon(props, ref) {
    return <Outline ref={ref} d="M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" {...props} />
  }
)

/** "circle-check": with a smaller check. */
export const CircleCheckIcon: LucideIcon = React.forwardRef<SVGSVGElement, LucideProps>(
  function CircleCheckIcon(props, ref) {
    return <Outline ref={ref} d="M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M9 12l2 2 4-4" {...props} />
  }
)

/** "link": the two rings reach through each other. */
export const LinkIcon: LucideIcon = React.forwardRef<SVGSVGElement, LucideProps>(
  function LinkIcon(props, ref) {
    return <Outline ref={ref} d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" {...props} />
  }
)
