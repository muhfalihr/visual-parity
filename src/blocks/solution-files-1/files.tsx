import type { CSSProperties } from "react"
import { ArrowDown, ArrowUp, ChevronsUpDown, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Actions, FileIcon, Person, type Action } from "./controls"
import { properties, type Options, date, kind, size, type Entry } from "./model"

function Count({ item }: { item: Entry }) {
  return (
    <>
      {item.count} {item.count === 1 ? "item" : "items"}
    </>
  )
}

export function Suggestions({ entries, open }: { entries: Entry[]; open: (f: Entry) => void }) {
  return (
    <section className="mb-5 px-4">
      <h3 className="mb-2 text-xs font-medium text-muted-foreground">Suggested Folders</h3>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map((f) => (
          <Button
            key={f.id}
            variant="outline"
            className="h-auto justify-start gap-2.5 px-2.5 py-2 text-left font-normal"
            onClick={() => open(f)}
          >
            <FileIcon file={f} boxed />
            <span className="min-w-0">
              <span className="block truncate font-medium">{f.name}</span>
              <span className="mt-0.5 flex items-center gap-1.5 text-xs tabular-nums text-muted-foreground">
                {size(f.bytes)}
                <span className="size-1 rounded-full bg-muted-foreground/40" />
                <Count item={f} />
              </span>
            </span>
          </Button>
        ))}
      </div>
    </section>
  )
}

interface FilesProps {
  entries: Entry[]
  options: Options
  selection: string[]
  select: (ids: string[]) => void
  act: Action
  sort: (key: string) => void
  sortKey: string
  descending: boolean
}
export function Files({ entries, options, selection, select, act, sort, sortKey, descending }: FilesProps) {
  const show = (c: string) => options.columns.includes(c)
  const columns = ["Name", ...properties.filter(show)]
  const widths = [
    32,
    300,
    ...properties.flatMap((c, i) => (show(c) ? [[160, 84, 92, 128][i]] : [])),
    entries[0]?.trashed ? 96 : 56,
  ]
  const style = {
    "--drive-width": widths.reduce((a, b) => a + b) + "px",
    "--drive-columns": widths.map((n) => n + "fr").join(" "),
  } as CSSProperties
  const mark = (f: Entry) => (
    <Button
      size="icon-sm"
      variant="ghost"
      className={
        f.starred
          ? "text-yellow-500 hover:text-yellow-500"
          : "opacity-0 group-hover/row:opacity-50 hover:opacity-100! focus-visible:opacity-100"
      }
      aria-label={f.starred ? "Unstar" : "Star"}
      onClick={() => act("Star", f)}
    >
      <Star className={f.starred ? "size-3.5 fill-current" : "size-3.5"} />
    </Button>
  )
  const check = (f: Entry) => (
    <Checkbox
      aria-label={"Select " + f.name}
      checked={selection.includes(f.id)}
      onCheckedChange={(v) => select(v ? [...selection, f.id] : selection.filter((id) => id !== f.id))}
    />
  )
  const badge = (f: Entry) => (
    <span className="inline-flex h-5 items-center rounded-[5px] border bg-clip-padding px-[5px] text-xs font-normal dark:bg-input/30 dark:border-white/[0.135]">
      {kind(f)}
    </span>
  )
  const owner = (f: Entry, small = false) => (
    <span
      className={"flex items-center truncate " + (small ? "gap-1 text-xs text-muted-foreground" : "gap-2")}
    >
      <Person name={f.owner} small={small} />
      {f.owner}
    </span>
  )
  const name = (f: Entry) => (
    <button
      className={
        "truncate rounded-sm outline-none hover:underline focus-visible:ring-1 focus-visible:ring-ring " +
        (f.folder ? "font-semibold" : "font-medium")
      }
      onClick={() => act("Open", f)}
    >
      {f.name}
    </button>
  )
  if (options.grid)
    return (
      <div className="grid gap-3 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {entries.map((f) => (
          <article key={f.id} className="group/row overflow-hidden rounded-lg border">
            <div className="relative grid h-28 place-items-center bg-muted/30">
              <button onClick={() => act("Open", f)} aria-label={"Open " + f.name}>
                <FileIcon file={f} boxed />
              </button>
              <div className="absolute top-2 left-2">{check(f)}</div>
              <div className="absolute top-1 right-1 opacity-0 group-hover/row:opacity-100 focus-within:opacity-100 has-aria-expanded:opacity-100">
                <Actions item={f} act={act} />
              </div>
            </div>
            <div className="p-3">
              <div className="flex h-10 items-start gap-1">
                {name(f)}
                <span className="-mt-1">{mark(f)}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                {show("Type") && badge(f)}
                {show("Size") && size(f.bytes)}
                {show("Size") && f.folder && (
                  <>
                    {" "}
                    · <Count item={f} />
                  </>
                )}
              </div>
            </div>
            <footer className="flex items-center justify-between border-t px-3 py-2 text-xs text-muted-foreground">
              {show("Owner") && owner(f)}
              {show("Modified") && date(f.days)}
            </footer>
          </article>
        ))}
      </div>
    )
  return (
    <div className="overflow-x-auto" style={style}>
      <div className="drive-columns grid h-8 items-center border-b text-foreground/80">
        <div className="pl-4">
          <Checkbox
            aria-label="Select all"
            checked={selection.length === entries.length}
            indeterminate={!!selection.length && selection.length !== entries.length}
            onCheckedChange={() =>
              select(selection.length === entries.length ? [] : entries.map((f) => f.id))
            }
          />
        </div>
        {columns.map((c) => {
          const Icon = sortKey === c ? (descending ? ArrowDown : ArrowUp) : ChevronsUpDown
          return (
            <div key={c} className={c === "Name" ? "" : "hidden sm:block"}>
              <Button
                variant="ghost"
                size="xs"
                className="text-sm font-normal gap-1.5"
                onClick={() => sort(c)}
              >
                {c}
                <Icon className="size-[13px]" />
              </Button>
            </div>
          )
        })}
      </div>
      {entries.map((f) => (
        <div
          key={f.id}
          className={
            "drive-columns group/row grid items-center border-b last:border-transparent hover:bg-muted/40 " +
            (selection.includes(f.id) ? "bg-muted/50 " : "") +
            (options.density === "Compact" ? "h-[41px] sm:h-[51px]" : "h-[45px] sm:h-[55px]")
          }
        >
          <div className="pl-4">{check(f)}</div>
          <div className="flex min-w-0 items-center gap-2 px-2">
            <FileIcon file={f} />
            <div className="flex min-w-0 items-center gap-1">
              {name(f)}
              {mark(f)}
            </div>
          </div>
          {show("Owner") && <div className="hidden px-2 sm:block">{owner(f)}</div>}
          {show("Type") && <div className="hidden px-2 sm:block">{badge(f)}</div>}
          {show("Size") && (
            <div className="hidden px-2 tabular-nums sm:block">
              {size(f.bytes)}
              {f.folder && (
                <div className="mt-0.5 text-xs text-muted-foreground">
                  <Count item={f} />
                </div>
              )}
            </div>
          )}
          {show("Modified") && (
            <div className="hidden space-y-0.5 px-2 sm:block">
              <div>{date(f.days)}</div>
              {owner(f, true)}
            </div>
          )}
          <div className={f.trashed ? "flex justify-end pr-4" : "pl-2"}>
            <Actions item={f} act={act} />
          </div>
        </div>
      ))}
    </div>
  )
}
