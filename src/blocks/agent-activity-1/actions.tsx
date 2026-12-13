import { useEffect, useState } from "react"
import { Check, Copy, Ellipsis, ExternalLink, RotateCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { Step } from "./model"

export interface Options {
  paths: boolean
  notes: boolean
  fold: boolean
  compact: boolean
}

function useCopy(text: string) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])
  return [copied, async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }] as const
}

const item = "text-[14.25px] leading-5 font-[475]"

export function OptionsMenu({ options, change, restart, log }: {
  options: Options
  change: (options: Options) => void
  restart: () => void
  log: string
}) {
  const [copied, copy] = useCopy(log)
  function choice(label: string, key: keyof Options, value?: boolean) {
    return (
      <DropdownMenuItem className={item + " justify-between pr-2"} closeOnClick={false}
        onClick={() => change({ ...options, [key]: value ?? !options[key] })}>
        {label}{options[key] === (value ?? true) && <Check aria-label="Selected" />}
      </DropdownMenuItem>
    )
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button className="text-foreground dark:aria-expanded:bg-muted/50" variant="ghost" size="icon-sm" aria-label="Run options" />}>
        <Ellipsis />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          {choice("File Paths", "paths")}
          {choice("Step Notes", "notes")}
          {choice("Fold Finished Steps", "fold")}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Density</DropdownMenuLabel>
          {choice("Comfortable", "compact", false)}
          {choice("Compact", "compact", true)}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Run</DropdownMenuLabel>
          <DropdownMenuItem closeOnClick={false} className={item} onClick={copy}>
            {copied ? <><Check />Copied</> : <><Copy />Copy Summary</>}
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" className={item} onClick={restart}>
            <RotateCw />Restart Run
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function Actions({ step, notify }: { step: Step, notify: (text: string) => void }) {
  const [copied, copy] = useCopy(step.detail)
  const actions = [
    { label: "Copy " + (step.open === "file" ? "path" : step.tag ? "name" : step.open ?? "value"), Icon: copied ? Check : Copy, click: copy },
    ...(step.open ? [{ label: "Open " + (step.open === "tool" ? "console" : step.open), Icon: ExternalLink, click: () => notify("Opening " + step.detail) }] : []),
  ]
  return (
    <span className="flex shrink-0 gap-0.5 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:has-focus-visible:opacity-100">
      {actions.map(({ label, Icon, click }) => (
        <Tooltip key={label}>
          <TooltipTrigger render={<Button variant="ghost" size="icon-xs" aria-label={label} onClick={click} />}>
            <Icon className="size-4" />
          </TooltipTrigger>
          <TooltipContent className={step.open ? "text-[12.5px] leading-4" : "min-w-22 text-[12.625px] leading-4"}>
            {label}
          </TooltipContent>
        </Tooltip>
      ))}
    </span>
  )
}
