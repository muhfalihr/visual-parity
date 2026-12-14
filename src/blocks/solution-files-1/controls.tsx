import { useState } from "react"
import {
  Archive,
  Check,
  Code,
  Download,
  EllipsisVertical,
  FileText,
  Folder,
  FolderInput,
  History,
  Image,
  LayoutGrid,
  Link,
  List,
  Pen,
  Search,
  Settings2,
  Share2,
  Star,
  Trash2,
  Video,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectValue,
} from "@/components/ui/select"
import { orders, properties, type Options, category, types, type DriveItem, type Entry } from "./model"

export function FileIcon({ file, boxed = false }: { file: DriveItem; boxed?: boolean }) {
  const Icon =
    [FileText, Folder, FileText, Image, Video, Archive, Code][types.indexOf(category(file))] || FileText
  return boxed ? (
    <span className="grid size-10 shrink-0 place-items-center rounded-lg border-2 border-white bg-muted text-[#171717] shadow-sm dark:border dark:border-[#0a0a0a] dark:text-foreground">
      <Icon className="size-[18px]" />
    </span>
  ) : (
    <Icon className={"size-4 shrink-0 " + (file.folder ? "" : "text-muted-foreground")} />
  )
}

export function Person({
  name,
  small = false,
  big = false,
}: {
  name: string
  small?: boolean
  big?: boolean
}) {
  return (
    <span
      className={
        "inline-grid shrink-0 place-items-center rounded-full border bg-muted text-muted-foreground " +
        (big ? "size-8 text-xs" : small ? "size-3.5 text-[7px]" : "size-5 text-[9px]")
      }
    >
      {name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")}
    </span>
  )
}

export function Choice({
  value,
  options,
  onChange,
  label,
  main = false,
}: {
  value: string
  options: string[]
  onChange: (s: string) => void
  label: string
  main?: boolean
}) {
  return (
    <Select value={value} onValueChange={(s) => s && onChange(s)}>
      <SelectTrigger aria-label={label} size={main ? "default" : "sm"} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} className="min-w-0 sm:filter-[opacity(1)]">
        <SelectGroup>
          {options.map((v) => (
            <SelectItem value={v} key={v}>
              {v}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export function Toolbar({
  options: o,
  change,
}: {
  options: Options
  change: (patch: Partial<Options>) => void
}) {
  return (
    <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto">
      <label className="relative w-full lg:w-56">
        <Search className="absolute top-2 left-[9px] size-4 text-muted-foreground" />
        <Input
          aria-label="Search files"
          className="pl-[30px] font-normal"
          placeholder="Search files"
          value={o.query}
          onChange={(e) => change({ query: e.target.value })}
        />
      </label>
      <div className="min-w-[148px] lg:min-w-0 flex-1 lg:w-[132px]">
        <Choice main label="File type" value={o.type} options={types} onChange={(type) => change({ type })} />
      </div>
      <div role="radiogroup" aria-label="Layout" className="flex rounded-lg border w-[67px]">
        {[List, LayoutGrid].map((Icon, i) => (
          <Button
            key={i}
            aria-label={i ? "Grid" : "List"}
            role="radio"
            aria-checked={o.grid === !!i}
            tabIndex={o.grid === !!i ? 0 : -1}
            variant="ghost"
            size="icon"
            className={
              "h-[30px] last:ml-px first:rounded-r-none first:border-r-border last:rounded-l-none " +
              (o.grid === !!i ? "bg-muted" : "")
            }
            onClick={() => change({ grid: !!i })}
            onKeyDown={(e) => {
              if (e.key.startsWith("Arrow")) {
                e.preventDefault()
                change({ grid: !i })
                e.currentTarget.parentElement?.querySelectorAll("button")[1 - i].focus()
              }
            }}
          >
            <Icon />
          </Button>
        ))}
      </div>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          <Settings2 />
          View
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="w-[300px] max-w-[calc(100vw-2rem)] gap-0 p-0 sm:filter-[opacity(1)]"
        >
          <div className="space-y-2 border-b px-3.5 pt-3 pb-3.5">
            <p className="pb-1 text-xs font-medium text-muted-foreground">Layout</p>
            {["Density", "Sort by"].map((s, i) => (
              <div key={s} className="flex items-center justify-between font-medium">
                {s}
                <div className="w-[140px] font-normal">
                  <Choice
                    label={s}
                    value={i ? o.order : o.density}
                    options={i ? orders : ["Comfortable", "Compact"]}
                    onChange={(v) => change(i ? { order: v } : { density: v })}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="px-3.5 pt-[18px] pb-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">Display properties</p>
            <div className="flex flex-wrap gap-1.5">
              {properties.map((c) => (
                <Button
                  key={c}
                  size="sm"
                  className="rounded-full border-border"
                  variant={o.columns.includes(c) ? "secondary" : "outline"}
                  aria-pressed={o.columns.includes(c)}
                  onClick={() =>
                    change({
                      columns: o.columns.includes(c) ? o.columns.filter((v) => v !== c) : [...o.columns, c],
                    })
                  }
                >
                  {o.columns.includes(c) && <Check />}
                  {c}
                </Button>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export type Action = (name: string, item: Entry) => void
export function Actions({ item, act }: { item: Entry; act: Action }) {
  const [open, setOpen] = useState(false)
  if (item.trashed)
    return (
      <div className="flex gap-0.5">
        <Button variant="ghost" size="icon-sm" aria-label="Restore" onClick={() => act("Restore", item)}>
          <History />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Delete Forever"
          onClick={() => act("Delete Forever", item)}
        >
          <Trash2 />
        </Button>
      </div>
    )
  const actions = [
    "Share",
    "Copy Link",
    "Rename",
    item.starred ? "Unstar" : "Star",
    "Move",
    "Version History",
    "Download",
    "Move To Trash",
  ]
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            className="aria-expanded:not-hover:bg-transparent"
            aria-label={"Actions for " + item.name}
          />
        }
      >
        <EllipsisVertical />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 sm:filter-[opacity(1)]">
        {actions.map((a, i) => {
          const Icon = [Share2, Link, Pen, Star, FolderInput, History, Download, Trash2][i]
          const danger = i === actions.length - 1
          return (
            <div key={a}>
              {danger && <DropdownMenuSeparator />}
              <DropdownMenuItem variant={danger ? "destructive" : "default"} onClick={() => act(a, item)}>
                <Icon />
                {a}
              </DropdownMenuItem>
            </div>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
