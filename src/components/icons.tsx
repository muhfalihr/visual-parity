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

/** Lucide's "zap" as it was drawn before version 1 (ISC): wider, with round corners. The
 * references still show it. */
export const ZapIcon: LucideIcon = React.forwardRef<SVGSVGElement, LucideProps>(
  function ZapIcon({ color = "currentColor", size = 24, ...props }, ref) {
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
        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
      </svg>
    )
  }
)
