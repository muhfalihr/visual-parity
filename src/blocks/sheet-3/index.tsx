import { useState } from "react"
import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { defaultGroups, type ShortcutGroup } from "./commands"
import "./shortcuts.css"

export type { ShortcutGroup }
export interface KeyboardShortcutsProps {
  title?: string
  trigger?: string
  defaultOpen?: boolean
  groups?: ShortcutGroup[]
  onOpenChange?: (open: boolean) => void
}

export function KeyboardShortcuts({
  title = "Keyboard Shortcuts",
  trigger = "Open keyboard shortcuts",
  defaultOpen = true,
  groups = defaultGroups,
  onOpenChange,
}: KeyboardShortcutsProps) {
  const [query, setQuery] = useState("")
  const term = query.trim().toLowerCase()
  const matches = groups
    .map(({ title, shortcuts }) => ({
      title,
      shortcuts: shortcuts.filter(({ label, keys }) =>
        [title, label, ...keys.filter((key) => key !== "then")].some((value) =>
          value.toLowerCase().includes(term),
        ),
      ),
    }))
    .filter((group) => group.shortcuts.length)
  return (
    <main className="flex min-h-svh items-center justify-center bg-background text-black dark:text-white">
      <Sheet defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <SheetTrigger render={<Button variant="outline" className="h-9" />}>{trigger}</SheetTrigger>
        <SheetContent
          showCloseButton={false}
          className="gap-0 overflow-hidden rounded-[14px] data-[side=right]:inset-y-4 data-[side=right]:right-4 data-[side=right]:h-auto data-[side=right]:w-[min(448px,calc(100%-2rem))] data-[side=right]:sm:max-w-none"
        >
          <header className="space-y-4 px-4 pt-4 pb-3">
            <SheetTitle className="pr-7">{title}</SheetTitle>
            <InputGroup>
              <InputGroupInput
                aria-label="Search shortcuts"
                placeholder="Search shortcuts"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
            </InputGroup>
          </header>
          <ScrollArea className="mb-6 min-h-0 flex-1">
            <div className="space-y-5 px-5 pt-3 pb-4">
              {matches.length ? (
                matches.map((group) => (
                  <section key={group.title}>
                    <h3 className="mb-2 text-xs font-medium text-muted-foreground uppercase">
                      {group.title}
                    </h3>
                    <ul>
                      {group.shortcuts.map(({ label, keys }) => (
                        <li key={label} className="flex min-h-8 items-center justify-between gap-2">
                          <span>{label}</span>
                          <KbdGroup className="shrink-0">
                            {keys.map((key, i) =>
                              key === "then" ? (
                                <span key={i} className="px-0.5 font-sans text-xs text-muted-foreground">
                                  then
                                </span>
                              ) : (
                                <Kbd key={i}>{key}</Kbd>
                              ),
                            )}
                          </KbdGroup>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))
              ) : (
                <div className="flex h-[297px] flex-col items-center justify-center gap-2.5 text-center">
                  <p className="font-medium tracking-tight leading-[18px]">No shortcuts found</p>
                  <p className="text-muted-foreground">Try a command, destination, or key name.</p>
                  <Kbd className="mt-[7px]">Esc</Kbd>
                </div>
              )}
            </div>
          </ScrollArea>
          <SheetClose
            render={
              <Button
                aria-label="Close"
                size="icon-sm"
                variant="ghost"
                className="absolute top-2.5 right-2.5"
              />
            }
          >
            <X />
          </SheetClose>
        </SheetContent>
      </Sheet>
    </main>
  )
}
