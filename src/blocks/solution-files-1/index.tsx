import { createPortal } from "react-dom"
import { Info, CircleCheck } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import {
  ChevronRight,
  Download,
  Folder,
  FolderPlus,
  Menu,
  Search,
  Share2,
  Trash2,
  Upload,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
  defaults,
  orders,
  views,
  type Options,
  ancestors,
  category,
  initialItems,
  inventory,
  kind,
  people,
  size,
  types,
  type DriveItem,
  type Entry,
} from "./model"
import { Toolbar, type Action } from "./controls"
import { Files, Suggestions } from "./files"
import { Navigation } from "./navigation"
import { Overlays, type Panel } from "./overlays"
import "./drive.css"

export type { DriveItem }
export interface DriveExplorerProps {
  title?: string
  initialFiles?: DriveItem[]
  onChange?: (files: DriveItem[]) => void
}

export function DriveExplorer({
  title = "Luma Drive",
  initialFiles = initialItems,
  onChange,
}: DriveExplorerProps) {
  const [files, setFiles] = useState(initialFiles)
  const [location, setLocation] = useState(() => {
    const id = new URLSearchParams(window.location.search).get("item")
    const item = initialFiles.find((f) => f.id === id)
    return item ? (item.folder ? item.id : item.parent) : "root"
  })
  const [mobile, setMobile] = useState(false)
  const [options, setOptions] = useState(defaults)
  const [sortKey, setSortKey] = useState("Name")
  const [descending, setDescending] = useState(false)
  const [selection, select] = useState<string[]>([])
  const [notice, show] = useState<{ message: string; info: boolean }>()
  useEffect(() => {
    if (!notice) return
    const timeout = setTimeout(() => show(undefined), 4260)
    return () => clearTimeout(timeout)
  }, [notice])
  function notify(message: string, info = false) {
    show({ message, info })
  }
  const [panel, setPanel] = useState<Panel>()
  const newFolder = useRef<HTMLButtonElement>(null)
  const upload = useRef<HTMLInputElement>(null)
  const all = inventory(files)
  const live = all.filter((f) => !ancestors(files, f.id).some((a) => a.trashed))
  const path = ancestors(files, location)
  const current = path.at(-1)?.name || (location === "root" ? "My Drive" : location)
  const parent = views.includes(location) ? "root" : location
  const source =
    location === "Bin"
      ? all.filter((f) => f.trashed)
      : live.filter((f) => {
          switch (location) {
            case "Shared":
              return f.shared
            case "Recent":
              return !f.folder && f.days <= 3
            case "Starred":
              return f.starred
            default:
              return f.parent === location
          }
        })
  const filtered = source.filter(
    (f) =>
      (options.type === types[0] || category(f) === options.type) &&
      f.name.toLowerCase().includes(options.query.trim().toLowerCase()),
  )
  const folders = filtered
    .filter((f) => f.folder)
    .sort((a, b) => a.days - b.days)
    .slice(0, 4)
  function compare(a: Entry, b: Entry) {
    switch (sortKey) {
      case "Owner":
        return a.owner.localeCompare(b.owner)
      case "Type":
        return kind(a).localeCompare(kind(b))
      case "Modified":
        return b.days - a.days
      case "Size":
        return a.bytes - b.bytes
      default:
        return a.name.localeCompare(b.name)
    }
  }
  const entries = filtered.sort(
    (a, b) => (descending ? -1 : 1) * compare(a, b) || a.name.localeCompare(b.name),
  )
  const chosen = entries.filter((f) => selection.includes(f.id))
  function go(id: string) {
    setLocation(id)
    select([])
    setMobile(false)
    setOptions({ ...options, query: "", type: types[0] })
  }
  function change(patch: Partial<Options>) {
    if (patch.order) {
      const index = orders.indexOf(patch.order)
      setSortKey(["Name", "Name", "Size", "Modified", "Type"][index])
      setDescending([1, 2, 3].includes(index))
    }
    if (patch.query !== undefined || patch.type) select([])
    setOptions({ ...options, ...patch })
  }
  function sort(c: string) {
    const reverse = sortKey === c && !descending
    setSortKey(c)
    setDescending(reverse)
    setOptions({
      ...options,
      order: c === "Name" ? orders[+reverse] : c === "Size" ? orders[2] : c === "Modified" ? orders[3] : c,
    })
  }
  function save(items: DriveItem[]) {
    setFiles(items)
    onChange?.(items)
    select([])
    setPanel(undefined)
  }
  function update(ids: string[], patch: Partial<DriveItem>) {
    save(files.map((f) => (ids.includes(f.id) ? { ...f, ...patch } : f)))
  }
  function create(name: string, file?: File): DriveItem {
    return {
      id: crypto.randomUUID(),
      name,
      parent,
      days: 0,
      owner: people[5],
      bytes: file?.size || 0,
      folder: !file,
      file,
    }
  }
  const act: Action = (name, f) => {
    const ids = name === "Download" && selection.includes(f.id) ? selection : [f.id]
    switch (name) {
      case "Open":
        if (f.folder && !f.trashed) go(f.id)
        else if (!f.trashed) notify("Opening " + f.name, true)
        return
      case "Star":
      case "Unstar":
        update([f.id], { starred: !f.starred })
        return
      case "Restore":
        update(ids, { trashed: false })
        return
      case "Copy Link": {
        const url = new URL(window.location.href)
        url.searchParams.set("item", f.id)
        if (navigator.clipboard)
          void navigator.clipboard.writeText(url.href).then(
            () => notify("Link copied"),
            () => notify("Clipboard unavailable", true),
          )
        else notify("Clipboard unavailable", true)
        return
      }
      case "Download":
        notify("Downloading " + f.name)
        for (const item of all.filter(
          (i) => i.file && ancestors(files, i.id).some((a) => ids.includes(a.id)),
        )) {
          const link = document.createElement("a")
          link.href = URL.createObjectURL(item.file!)
          link.download = item.name
          link.click()
          setTimeout(() => URL.revokeObjectURL(link.href), 1000)
        }
        return
      default:
        setPanel({ name, item: f, ids })
    }
  }
  const nav = (
    <Navigation
      storage={() => notify("Storage plans open here", true)}
      entries={live}
      location={location}
      go={go}
    />
  )
  return (
    <main className="h-dvh sm:filter-[opacity(1)] bg-background p-4 text-sm text-foreground md:p-6">
      {notice &&
        createPortal(
          <div
            role="status"
            className="fixed top-6 left-1/2 z-60 flex w-[356px] max-w-[92vw] -translate-x-1/2 items-center gap-2 border bg-popover px-3 py-2 text-[13px] leading-5 font-semibold shadow-lg rounded-lg drive-notice sm:filter-[opacity(1)]"
          >
            {notice.info ? (
              <Info className="size-4 text-sky-500" />
            ) : (
              <CircleCheck className="size-4 text-emerald-500" />
            )}
            {notice.message}
          </div>,
          document.body,
        )}
      <div className="flex h-full flex-col overflow-hidden rounded-xl bg-popover ring-1 ring-foreground/10">
        <header className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3">
          <div className="min-w-0">
            <h1 className="truncate text-base leading-4 font-semibold">{title}</h1>
            <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
              Shared studio files and folders
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              ref={newFolder}
              aria-label="New Folder"
              onClick={() => setPanel({ name: "New Folder", ids: [] })}
            >
              <FolderPlus data-icon="inline-start" />
              <span className="hidden sm:inline">New Folder</span>
            </Button>
            <Button aria-label="Upload" onClick={() => upload.current?.click()}>
              <Upload data-icon="inline-start" />
              <span className="hidden sm:inline">Upload</span>
            </Button>
            <input
              type="file"
              multiple
              hidden
              ref={upload}
              onChange={(e) => {
                const list = Array.from(e.target.files || [])
                if (list.length) save([...list.map((f) => create(f.name, f)), ...files])
                e.target.value = ""
              }}
            />
          </div>
        </header>
        <div className="flex min-h-0 flex-1">
          <aside className="hidden w-64 shrink-0 border-r lg:flex">{nav}</aside>
          <Sheet open={mobile} onOpenChange={setMobile}>
            <SheetContent side="left" className="max-w-72!">
              <SheetHeader className="border-b">
                <SheetTitle>{title}</SheetTitle>
                <SheetDescription>Pick a folder or a saved view</SheetDescription>
              </SheetHeader>
              {nav}
            </SheetContent>
          </Sheet>
          <section className="flex min-w-0 flex-1 flex-col">
            <div className="flex flex-col gap-2 border-b px-4 py-2.5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 items-center gap-2 overflow-x-auto py-1 -my-1 px-1 -mx-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Folders"
                  onClick={() => setMobile(true)}
                >
                  <Menu />
                </Button>
                {location !== "root" &&
                  [{ id: "root", name: "My Drive" }, ...path.slice(0, -1)].map((f) => (
                    <button
                      className="flex shrink-0 items-center gap-1 text-muted-foreground hover:text-foreground"
                      key={f.id}
                      onClick={() => go(f.id)}
                    >
                      {f.name}
                      <ChevronRight className="size-3.5" />
                    </button>
                  ))}
                <span className="shrink-0 truncate">{location === "Bin" ? "" : current}</span>
              </div>
              <Toolbar options={options} change={change} />
            </div>
            {!!chosen.length && (
              <div className="flex flex-wrap items-center gap-2 border-b bg-muted/30 px-4 py-2.5">
                <strong className="font-semibold">{chosen.length} selected</strong>
                <span className="mr-auto text-muted-foreground">
                  {size(chosen.reduce((a, f) => a + f.bytes, 0))}
                </span>
                {location !== "Bin" && (
                  <>
                    <Button size="sm" variant="outline" onClick={() => act("Download", chosen[0])}>
                      <Download data-icon="inline-start" />
                      Download
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => act("Share", chosen[0])}>
                      <Share2 data-icon="inline-start" />
                      Share
                    </Button>
                  </>
                )}
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    notify(
                      selection.length + " items " + (location === "Bin" ? "restored" : "moved to trash"),
                    )
                    update(selection, { trashed: location !== "Bin" })
                  }}
                >
                  <Trash2 data-icon="inline-start" />
                  {location === "Bin" ? "Restore" : "Remove"}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => select([])}>
                  Clear
                </Button>
              </div>
            )}
            {entries.length ? (
              <ScrollArea key={location} className="min-h-0 flex-1">
                <div className="pt-3 pb-4">
                  {!!folders.length && <Suggestions entries={folders} open={(f) => go(f.id)} />}
                  {location === "root" && (
                    <h3 className="mb-2 px-4 text-xs font-medium text-muted-foreground">Suggested Files</h3>
                  )}
                  <Files {...{ entries, options, selection, select, act, sort, sortKey, descending }} />
                </div>
              </ScrollArea>
            ) : (
              <Empty
                filtered={!!options.query || options.type !== types[0]}
                reset={() => change({ query: "", type: types[0] })}
                upload={() => upload.current?.click()}
              />
            )}
          </section>
        </div>
      </div>
      {panel && (
        <Overlays
          panel={panel}
          current={current}
          entries={live}
          close={() => {
            setPanel(undefined)
            if (panel.name === "New Folder") newFolder.current?.focus({ preventScroll: true })
          }}
          download={(v) => {
            if (panel.item?.file && v === 5) act("Download", panel.item)
            notify("Downloading v" + v)
          }}
          restore={(v) => {
            notify("Restored v" + v + " of " + panel.item?.name)
            setPanel(undefined)
          }}
          copy={() => panel.item && act("Copy Link", panel.item)}
          submit={(value) => {
            switch (panel.name) {
              case "New Folder":
                notify(value + " created")
                save([create(value), ...files])
                break
              case "Move":
                notify(
                  panel.item?.name + " moved to " + (live.find((f) => f.id === value)?.name || "My Drive"),
                )
                update(panel.ids, { parent: value })
                break
              case "Rename":
                notify("Renamed to " + value)
                update(panel.ids, { name: value })
                break
              case "Move To Trash":
                notify(panel.item?.name + " moved to trash")
                update(panel.ids, { trashed: true })
                break
              case "Delete Forever":
                save(files.filter((f) => !ancestors(files, f.id).some((a) => panel.ids.includes(a.id))))
                break
            }
          }}
        />
      )}
    </main>
  )
}

function Empty({ filtered, reset, upload }: { filtered: boolean; reset: () => void; upload: () => void }) {
  const Icon = filtered ? Search : Folder
  return (
    <div className={"flex flex-1 flex-col items-center justify-center gap-6 " + (filtered ? "" : "pb-1")}>
      <div className="flex h-20 items-center pr-1">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className="-ml-7 grid h-14 w-[43px] -skew-y-[25deg] place-items-center rounded-md border bg-background shadow-md dark:bg-[#0a0a0a] first:ml-0"
          >
            {i === 3 && <Icon className="size-5 text-muted-foreground" />}
          </span>
        ))}
      </div>
      <span className="font-normal">{filtered ? "No Matches" : "Folder Is Empty"}</span>
      <p
        className={
          "text-center text-muted-foreground " + (filtered ? "" : "max-w-48 -mt-1 mb-0 leading-[23px]")
        }
      >
        {filtered
          ? "Try a different name or clear the type filter."
          : "Upload files or move them here from another folder."}
      </p>
      <Button variant={filtered ? "outline" : "default"} onClick={filtered ? reset : upload}>
        {!filtered && <Upload data-icon="inline-start" />}
        {filtered ? "Clear Filters" : "Upload Files"}
      </Button>
    </div>
  )
}
