import * as React from "react"
import { CommandIcon } from "lucide-react"

/** The mark of the product: Lucide's command glyph at Lucide's own weight, so that it reads as a
 * logo and not as an icon. */
export function BrandGlyph({ className }: { className?: string }) {
  return (
    <CommandIcon
      className={className}
      strokeWidth={2}
      nonScalingStroke
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

/** A payment card seen from the back: the outline and the stripe, nothing more. Drawn with
 * Lucide's own weight and round ends, like the other icons of the menus. */
export function CardIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="2" y="5" width="20" height="15" rx="2" />
      <path d="M2 10h20" />
    </svg>
  )
}

/** Three dots in a row on Lucide's 24-unit grid, a little larger than its ellipsis. */
export function DotsIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="5" cy="12" r="1.85" />
      <circle cx="12" cy="12" r="1.85" />
      <circle cx="19" cy="12" r="1.85" />
    </svg>
  )
}
