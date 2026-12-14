import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "cn"

import { useShell } from "./shell-context"

/** Half of the bar: one round end, and the arrow's leg under the pointer. */
const HALF =
  "h-2 w-0.5 bg-foreground/40 transition-all duration-150 group-hover/handle:scale-y-[1.125] group-hover/handle:bg-foreground/60"

/** The thin bar beside the sidebar. Under the pointer it bends into an arrow that points where the
 * sidebar will go; a click folds the sidebar into the rail or unfolds it. */
export function ShellHandle({ className }: { className?: string }) {
  const { rail, toggleRail } = useShell()

  return (
    <Tooltip>
      <TooltipTrigger
        delay={0}
        render={
          <button
            type="button"
            aria-label={rail ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!rail}
            onClick={toggleRail}
            className={cn(
              "group/handle absolute top-1/2 z-10 flex h-8 w-4 -translate-y-1/2 flex-col items-center justify-center outline-none focus-visible:rounded-md focus-visible:ring-3 focus-visible:ring-ring/50",
              className
            )}
          />
        }
      >
        <span
          className={cn(
            HALF,
            "rounded-t-full group-hover/handle:translate-y-[1.5px]",
            rail
              ? "group-hover/handle:-translate-x-0.5 group-hover/handle:-rotate-40"
              : "group-hover/handle:translate-x-0.5 group-hover/handle:rotate-40"
          )}
        />
        <span
          className={cn(
            HALF,
            "rounded-b-full group-hover/handle:-translate-y-[1.5px]",
            rail
              ? "group-hover/handle:-translate-x-0.5 group-hover/handle:rotate-40"
              : "group-hover/handle:translate-x-0.5 group-hover/handle:-rotate-40"
          )}
        />
      </TooltipTrigger>
      <TooltipContent
        side="right"
        sideOffset={3}
        arrow={false}
        className="border px-2 py-[3px] text-[11px] leading-[14px] font-medium will-change-transform"
      >
        {rail ? "Expand" : "Collapse"}
      </TooltipContent>
    </Tooltip>
  )
}
