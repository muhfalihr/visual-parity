import { useState } from "react"
import { ChevronRight, Clock, Folder, Star, Trash2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { size, views, type Entry } from "./model"

export function Navigation({
  storage,
  entries,
  location,
  go,
}: {
  storage: () => void
  entries: Entry[]
  location: string
  go: (v: string) => void
}) {
  const [expanded, setExpanded] = useState(["root", "client"])
  const [focus, setFocus] = useState("root")
  const folders = entries
    .filter((i) => i.folder && !i.trashed)
    .sort(
      (a, b) =>
        ["client", "brand", "spring", "ops"].indexOf(a.id) -
        ["client", "brand", "spring", "ops"].indexOf(b.id),
    )
  const tree: { id: string; name: string; parent: string; level: number; branch: boolean }[] = []
  function visit(id: string, name: string, parent: string, level: number) {
    const children = folders.filter((i) => i.parent === id)
    tree.push({ id, name, parent, level, branch: !!children.length })
    if (expanded.includes(id)) children.forEach((f) => visit(f.id, f.name, id, level + 1))
  }
  visit("root", "My Drive", "", 1)
  const toggle = (id: string) => setExpanded((v) => (v.includes(id) ? v.filter((k) => k !== id) : [...v, id]))
  const used = entries.filter((f) => !f.folder).reduce((s, f) => s + f.bytes, 0)
  const percent = Math.min(100, Math.round((used / 2 ** 41) * 100))
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-0.5 p-2" role="tree" aria-label="Drive folders">
          {tree.map(({ id, name, parent, level, branch }, i) => (
            <button
              key={id}
              role="treeitem"
              aria-level={level}
              aria-selected={location === id}
              aria-expanded={branch ? expanded.includes(id) : undefined}
              tabIndex={tree.some((f) => f.id === focus) ? (focus === id ? 0 : -1) : i === 0 ? 0 : -1}
              style={{ marginLeft: (level - 1) * 20, width: "calc(100% - " + (level - 1) * 20 + "px)" }}
              className="flex h-9 items-center gap-1 rounded-md px-2 text-left font-normal outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 aria-selected:bg-muted"
              onFocus={() => setFocus(id)}
              onClick={() => {
                if (branch) toggle(id)
                go(id)
              }}
              onKeyDown={(e) => {
                let dest = i
                switch (e.key) {
                  case "ArrowDown":
                    dest++
                    break
                  case "ArrowUp":
                    dest--
                    break
                  case "Home":
                    dest = 0
                    break
                  case "End":
                    dest = tree.length - 1
                    break
                  case "ArrowRight":
                    if (branch) {
                      if (expanded.includes(id)) dest++
                      else toggle(id)
                    }
                    break
                  case "ArrowLeft":
                    if (expanded.includes(id)) toggle(id)
                    else dest = tree.findIndex((f) => f.id === parent)
                    break
                  default:
                    return
                }
                e.preventDefault()
                const target = e.currentTarget.parentElement?.children[dest] as HTMLElement | undefined
                target?.focus()
              }}
            >
              <ChevronRight
                className={
                  "size-4 shrink-0 text-muted-foreground " +
                  (!branch ? "invisible" : expanded.includes(id) ? "rotate-90" : "")
                }
              />
              <Folder className="size-4 shrink-0" />
              <span className="truncate">{name}</span>
            </button>
          ))}
        </div>
      </ScrollArea>
      <div className="space-y-0.5 border-t p-2">
        {[Users, Clock, Star, Trash2].map((Icon, i) => (
          <Button
            key={i}
            variant="ghost"
            className={
              "w-full justify-start gap-2 px-2 font-normal " +
              (location === views[i] ? "bg-muted hover:bg-[#e7e7e7] dark:hover:bg-[#2f2f2f]" : "")
            }
            onClick={() => go(views[i])}
          >
            <Icon />
            {i === 0 ? "Shared With Me" : views[i]}
          </Button>
        ))}
      </div>
      <div className="border-t p-3 text-xs">
        <div className="flex justify-between font-semibold">
          Storage<span className="text-yellow-500">{percent}% full</span>
        </div>
        <div className="my-2 h-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary" style={{ width: percent + "%" }} />
        </div>
        <p className="text-muted-foreground tabular-nums">{size(used)} of 2.00 TB used</p>
        <Button onClick={storage} variant="outline" className="mt-3 w-full" size="sm">
          Get More Storage
        </Button>
      </div>
    </div>
  )
}
