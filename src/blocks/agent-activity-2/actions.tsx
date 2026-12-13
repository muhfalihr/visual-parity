import { useEffect, useState } from "react"
import { Check, Copy, Download, Ellipsis, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { RunStep } from "./model"

export type Detail = "Summary" | "Detailed" | "Raw"

function useCopy() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])
  return [copied, async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }] as const
}

export function RunMenu({ detail, change, log, notify }: {
  detail: Detail
  change: (value: Detail) => void
  log: string
  notify: (message: string) => void
}) {
  const [copied, copy] = useCopy()
  const [pointerSelection, setPointerSelection] = useState(false)
  function download() {
    const url = URL.createObjectURL(new Blob([log], { type: "text/plain" }))
    const link = document.createElement("a")
    link.download = "run-log.txt"
    link.href = url
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    notify("Downloading run-log.txt")
  }
  return (
    <DropdownMenu onOpenChange={open => { if (!open) setPointerSelection(false) }}>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Run options" className={`text-foreground dark:aria-expanded:hover:bg-muted/50 ${pointerSelection ? "" : "aria-expanded:bg-transparent"}`} />}>
        <Ellipsis />
      </DropdownMenuTrigger>
      <DropdownMenuContent onPointerDown={() => setPointerSelection(true)} align="end" sideOffset={8} className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Detail</DropdownMenuLabel>
          {(["Summary", "Detailed", "Raw"] as const).map(value => (
            <DropdownMenuItem key={value} closeOnClick={false} onClick={() => change(value)}
              className="justify-between pr-2 text-[14.25px] leading-5 font-medium">
              {value}{value === detail && <Check />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Export</DropdownMenuLabel>
          <DropdownMenuItem closeOnClick={false} className="text-[14.25px] leading-5 font-medium" onClick={() => copy(log)}>
            {copied ? <><Check />Copied</> : <><Copy />Copy Transcript</>}
          </DropdownMenuItem>
          <DropdownMenuItem className="text-[14.25px] leading-5 font-medium" onClick={download}>
            <Download />Download Log
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function RowActions({ step, notify }: { step: RunStep, notify: (message: string) => void }) {
  const [copied, copy] = useCopy()
  const actions = [
    { title: "Copy " + (step.copy ?? "detail"), icon: copied ? Check : Copy,
      click: () => copy(step.tag ? step.tag + "." + (step.pending ?? step.label) : step.detail) },
    ...(step.open ? [{
      title: "Open " + step.open, icon: ExternalLink, click: () => notify("Opening " + step.detail),
    }] : []),
  ]
  return (
    <span className="-ml-1 flex shrink-0 gap-0.5 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-has-focus-visible:opacity-100">
      {actions.map(({ title, icon: Icon, click }) => (
        <Tooltip key={title}>
          <TooltipTrigger render={<Button variant="ghost" size="icon-xs" className="text-foreground" aria-label={title} onClick={click} />}>
            <Icon className="size-4" />
          </TooltipTrigger>
          <TooltipContent className="text-[12.375px] leading-4">{title}</TooltipContent>
        </Tooltip>
      ))}
    </span>
  )
}
