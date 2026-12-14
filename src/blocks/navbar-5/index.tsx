import { useId, useRef, useState, type ReactNode } from "react"
import { ArrowLeft, Copy, Download, Ellipsis, History, Play, Share2, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import "./workflow.css"

const actions = [
  { id: "export", label: "Export JSON", Icon: Download },
  { id: "duplicate", label: "Duplicate", Icon: Copy },
  { id: "share", label: "Share", Icon: Share2 },
] as const

export type WorkflowAction = (typeof actions)[number]["id"] | "delete" | "back" | "history" | "test"

export interface WorkflowEditorProps {
  title?: string
  defaultActive?: boolean
  onActiveChange?: (active: boolean) => void
  onAction?: (action: WorkflowAction) => void
  children?: ReactNode
}

export function WorkflowEditor({
  title = "Workflows",
  defaultActive = true,
  onActiveChange,
  onAction,
  children,
}: WorkflowEditorProps) {
  const [active, setActive] = useState(defaultActive)
  const switchId = useId()
  // Escape after pointer highlighting leaves the trigger for the next Shift+Tab.
  const pointerItem = useRef(false)
  const status = active ? "Active" : "Inactive"

  return (
    <div className="min-h-svh bg-(--workflow-page) text-foreground">
      <header className="sticky top-0 z-10 flex h-12 items-center justify-between gap-2 text-black dark:text-white bg-background px-4 shadow-[inset_0_-1px_var(--workflow-line)]">
        <div className="flex min-w-0 items-center gap-1">
          <Button size="icon-sm" variant="ghost" aria-label="Back" onClick={() => onAction?.("back")}>
            <ArrowLeft />
          </Button>
          <span className="truncate text-sm text-muted-foreground">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor={switchId} className="hidden text-sm font-medium text-foreground md:block">
            {status}
          </label>
          <Switch
            size="sm"
            id={switchId}
            checked={active}
            aria-label={status}
            onCheckedChange={(value) => {
              setActive(value)
              onActiveChange?.(value)
            }}
          />
          <Separator
            orientation="vertical"
            className="bg-(--workflow-line) data-vertical:h-4 data-vertical:self-center"
          />
          <Button size="icon" variant="ghost" aria-label="History" onClick={() => onAction?.("history")}>
            <History />
          </Button>
          <Button aria-label="Test Run" onClick={() => onAction?.("test")}>
            <Play />
            <span className="hidden md:inline">Test Run</span>
          </Button>
          <DropdownMenu
            onOpenChange={(open) => {
              if (open) pointerItem.current = false
            }}
          >
            <DropdownMenuTrigger
              render={
                <Button
                  size="icon"
                  variant="ghost"
                  className="aria-expanded:not-hover:bg-transparent aria-expanded:not-hover:text-inherit"
                  aria-label="More actions"
                />
              }
            >
              <Ellipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-48"
              onPointerMove={() => {
                pointerItem.current = true
              }}
              onKeyDownCapture={(event) => {
                if (event.key !== "Escape") pointerItem.current = false
              }}
              finalFocus={() => !pointerItem.current}
            >
              {actions.map(({ id, label, Icon }) => (
                <DropdownMenuItem key={id} onClick={() => onAction?.(id)}>
                  <Icon className="opacity-60" />
                  {label}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={() => onAction?.("delete")}>
                <Trash2 />
                Delete workflow
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      {children ?? (
        <main className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="aspect-video rounded-lg border border-dashed border-(--workflow-dash) bg-card"
            />
          ))}
        </main>
      )}
    </div>
  )
}
