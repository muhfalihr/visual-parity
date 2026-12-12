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
