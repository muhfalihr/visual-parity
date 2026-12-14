import { useState } from "react"
import { PlusIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { ScrollArea } from "@/components/ui/scroll-area"

import { EXAMPLE_APPS, type PickerApp } from "./apps"

import "./app-picker.css"

export interface AppPickerProps {
  title?: string
  description?: string
  apps?: readonly PickerApp[]
  defaultOpen?: boolean
  /** Called with the chosen app when Add app is pressed; the dialog closes by itself. */
  onAdd?: (app: PickerApp) => void
}

/** A dialog that offers the apps a workspace can connect: search, choose one, add it. */
export function AppPicker({
  title = "Add a workspace app",
  description = "Choose one source to connect.",
  apps = EXAMPLE_APPS,
  defaultOpen = true,
  onAdd,
}: AppPickerProps) {
  const [open, setOpen] = useState(defaultOpen)
  // the query and the choice outlive the dialog: it opens again the way it was closed
  const [query, setQuery] = useState("")
  const [chosenId, setChosenId] = useState<string | null>(null)

  const needle = query.trim().toLowerCase()
  const found = apps.filter((app) => `${app.name}\n${app.description}`.toLowerCase().includes(needle))
  const chosen = apps.find((app) => app.id === chosenId)

  function add() {
    if (!chosen) return
    onAdd?.(chosen)
    setOpen(false)
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-4 text-foreground dark:text-white">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" size="lg" className="active:translate-y-px" />}>Open app connector</DialogTrigger>
        <DialogContent className="max-w-[calc(100%-1.5rem)] sm:max-w-xl [&>[data-slot=dialog-close]]:top-3 [&>[data-slot=dialog-close]]:right-3">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>

          <InputGroup>
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="Search integrations"
              placeholder="Search integrations"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <InputGroupAddon align="inline-end">
              <Kbd className="tracking-wide">⌘K</Kbd>
            </InputGroupAddon>
          </InputGroup>

          {found.length > 0 ? (
            <ScrollArea className="min-w-0 *:data-[slot=scroll-area-viewport]:max-h-[70vh]">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {found.map((app) => (
                  <label
                    key={app.id}
                    className="flex min-w-0 cursor-pointer flex-col gap-3 rounded-[10px] border border-input bg-popover p-3 transition-colors hover:bg-muted/40 has-data-checked:bg-muted/40 dark:hover:bg-muted/35 dark:has-data-checked:bg-muted/35"
                  >
                    <span className="flex items-start justify-between">
                      <app.icon aria-hidden className={`size-5 ${app.iconClassName ?? ""}`} />
                      <Checkbox
                        className="size-5 rounded-full focus-visible:ring-0"
                        checked={app.id === chosenId}
                        onCheckedChange={(checked) => setChosenId(checked ? app.id : null)}
                      />
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="truncate leading-5 font-bold">{app.name}</span>
                      <span className="truncate text-xs leading-none text-muted-foreground">{app.description}</span>
                    </span>
                  </label>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <Empty className="h-80">
              <EmptyHeader>
                <EmptyTitle className="text-lg font-semibold">No apps match</EmptyTitle>
                <EmptyDescription>Try a broader search to keep exploring integrations.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}

          <DialogFooter>
            <Button className="w-full" disabled={!chosen} onClick={add}>
              <PlusIcon data-icon="inline-start" />
              Add app
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}
