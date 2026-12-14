import { Download } from "lucide-react"
import { useState } from "react"
import { Folder, Globe, History, Link, Pen, Search, Share2, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Choice, FileIcon, Person } from "./controls"
import { ancestors, date, people, size, type Entry } from "./model"

export interface Panel {
  name: string
  item?: Entry
  ids: string[]
}
interface Props {
  panel: Panel
  current: string
  entries: Entry[]
  close: () => void
  submit: (value: string) => void
  copy: () => void
  download: (v: number) => void
  restore: (v: number) => void
}

export function Overlays({
  panel: { name, item },
  current,
  entries,
  close,
  submit,
  copy,
  download,
  restore,
}: Props) {
  const rename = name === "Rename"
  const [text, setText] = useState(rename ? item?.name || "" : "")
  const [tab, setTab] = useState("Suggested")
  const [search, setSearch] = useState(false)
  const [target, setTarget] = useState(item?.parent || "root")
  const share = name === "Share"
  const editing = rename || name === "New Folder"
  if (item && (share || name === "Version History"))
    return (
      <Sheet
        defaultOpen
        onOpenChangeComplete={(v) => {
          if (!v) close()
        }}
      >
        <SheetContent
          className={
            "gap-0 data-[side=right]:inset-y-4 data-[side=right]:right-4 data-[side=right]:h-auto data-[side=right]:w-[calc(100%-2rem)] rounded-xl " +
            (share ? "max-w-[480px]!" : "max-w-md!")
          }
        >
          <div className="flex items-center gap-2 border-b px-4 py-3.5">
            {!share && <FileIcon file={item} boxed />}
            <div>
              <SheetTitle className="text-sm font-semibold">
                {share ? "Share with people and teams" : item.name}
              </SheetTitle>
              <SheetDescription className="text-xs mt-0.5">
                {share ? item.name : "5 revisions"}
              </SheetDescription>
            </div>
          </div>
          {share ? (
            <Access item={item} copy={copy} />
          ) : (
            <>
              <Versions item={item} download={download} restore={restore} />
              <div className="mt-auto border-t px-4 py-3">
                <Button variant="outline" className="w-full" onClick={() => download(5)}>
                  <Download />
                  Download Current
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    )
  if (item && name === "Move") {
    const options = entries.filter(
      (f) =>
        f.folder &&
        !ancestors(entries, f.id).some((a) => a.id === item.id) &&
        (tab !== "Starred" || f.starred) &&
        f.name.toLowerCase().includes(text.toLowerCase()),
    )
    if (tab === "Suggested") options.sort((a, b) => b.bytes - a.bytes)
    return (
      <Dialog
        defaultOpen
        onOpenChangeComplete={(v) => {
          if (!v) close()
        }}
      >
        <DialogContent className="max-h-[90dvh] gap-0 overflow-auto sm:max-w-lg">
          <DialogTitle className="font-semibold">Move {item.name}</DialogTitle>
          <DialogDescription className="mt-3.5 text-xs">
            Current location{" "}
            <span className="ml-1 inline-flex h-5 items-center gap-1 rounded border bg-muted px-[5px] font-medium text-foreground">
              <Folder className="size-3" />
              {current}
            </span>
          </DialogDescription>
          <div className="-mx-4 mt-3 flex items-center gap-3 border-b px-4">
            {["Suggested", "Starred", "All Locations"].map((s) => (
              <button
                key={s}
                className={
                  "h-[39px] px-2 text-sm font-medium " +
                  (tab === s ? "border-b-2 border-foreground" : "text-muted-foreground")
                }
                onClick={() => setTab(s)}
              >
                {s}
              </button>
            ))}
            <Button
              aria-label="Search folders"
              variant="ghost"
              size="icon"
              className="ml-auto"
              onClick={() => {
                setSearch(!search)
                setText("")
              }}
            >
              <Search />
            </Button>
          </div>
          {search && (
            <Input placeholder="Search folders" value={text} onChange={(e) => setText(e.target.value)} />
          )}
          <div className="-mx-4 h-[297px] overflow-y-auto pt-[7px] pb-2">
            {tab === "All Locations" && (
              <Button variant="ghost" onClick={() => setTarget("root")}>
                <Folder />
                My Drive
              </Button>
            )}
            {options.map((f) => (
              <button
                key={f.id}
                onClick={() => setTarget(f.id)}
                className={
                  "flex h-[52px] w-full items-center gap-2.5 px-4 text-left hover:bg-muted " +
                  (target === f.id ? "bg-muted" : "")
                }
              >
                <Folder className="size-4 text-muted-foreground" />
                <span className="font-medium">
                  {f.name}
                  <span className="block text-xs font-normal text-muted-foreground">
                    {["My Drive", ...ancestors(entries, f.parent).map((p) => p.name)].join(" / ")}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <p className="-mx-4 border-t bg-muted/30 px-4 py-2.5 text-xs text-muted-foreground">
            Destination{" "}
            <strong className="ml-1 text-foreground">
              {entries.find((f) => f.id === target)?.name || "My Drive"}
            </strong>
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button onClick={() => submit(target)}>Move Here</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }
  return (
    <Dialog
      defaultOpen
      onOpenChangeComplete={(v) => {
        if (!v) close()
      }}
    >
      <DialogContent
        showCloseButton={editing}
        className={editing ? "sm:max-w-md" : ""}
        initialFocus={editing ? undefined : false}
      >
        <DialogHeader className={editing ? undefined : "gap-1"}>
          <DialogTitle className={editing ? "font-semibold" : "font-semibold leading-6"}>{name}</DialogTitle>
          <DialogDescription>
            {rename
              ? "Choose a new name for this item."
              : editing
                ? "Creates a folder inside " + current + "."
                : name === "Delete Forever"
                  ? "Permanently delete " + item?.name + "?"
                  : item?.name +
                    (item?.folder ? " and everything inside it" : "") +
                    " moves to trash. You can restore it for 30 days."}
          </DialogDescription>
        </DialogHeader>
        {editing && (
          <label className="grid gap-2 leading-none font-semibold">
            Name
            <Input
              autoFocus
              className="font-normal"
              placeholder="Untitled folder"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && text.trim()) submit(text.trim())
              }}
            />
          </label>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={close}>
            Cancel
          </Button>
          <Button disabled={editing && !text.trim()} onClick={() => submit(text.trim())}>
            {name === "New Folder" ? "Create" : name}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const roles = ["Can edit", "Can comment", "Can view"]
function Access({ item, copy }: { item: Entry; copy: () => void }) {
  const [invite, setInvite] = useState(false)
  const [email, setEmail] = useState("")
  const [access, setAccess] = useState<Record<string, string>>({})
  const [members, setMembers] = useState([
    item.owner,
    ...people.filter((n) => n !== item.owner).slice(4, 5),
    people[2] === item.owner ? people[0] : people[2],
  ])
  const role = (id: string, value: string) => (
    <div className="w-[136px]">
      <Choice
        value={access[id] || value}
        label={id}
        options={roles}
        onChange={(v) => setAccess({ ...access, [id]: v })}
      />
    </div>
  )
  return (
    <>
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {[members, ["Design", "Post Production", "Client Services"]].map((list, i) => (
          <section key={i} className="mb-4">
            <div className="flex h-7 items-center gap-2 text-xs text-muted-foreground">
              <span className="mr-auto font-semibold tracking-wide">
                {i ? "TEAMS" : "PEOPLE"} WITH ACCESS
              </span>
              {list.length} {i ? "teams" : "people"}
              {!i && (
                <Button
                  size="sm"
                  variant="outline"
                  className="text-foreground"
                  onClick={() => setInvite(!invite)}
                >
                  <UserPlus />
                  Invite
                </Button>
              )}
            </div>
            {!i && invite && (
              <form
                className="my-2 flex items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  if (members.includes(email)) return
                  setMembers([...members, email])
                  setAccess({ ...access, [email]: access.Invitation || "Can view" })
                  setEmail("")
                  setInvite(false)
                }}
              >
                <Input
                  type="email"
                  required
                  placeholder="name@luma.example"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {role("Invitation", "Can view")}
                <Button size="sm" disabled={!email}>
                  Share
                </Button>
              </form>
            )}
            <div className="mt-1.5">
              {list.map((n, j) => (
                <div key={n} className="flex h-[50px] items-center gap-2">
                  <div className="flex w-11 shrink-0 justify-center -space-x-2">
                    {i ? (
                      people.slice(j, j + 3).map((person) => <Person name={person} key={person} />)
                    ) : (
                      <Person big name={n} />
                    )}
                  </div>
                  <div className="mr-auto min-w-0 truncate font-semibold">
                    {n}
                    <p className="truncate text-xs font-normal text-muted-foreground">
                      {i
                        ? [12, 8, 6][j] + " members"
                        : n.includes("@")
                          ? n
                          : n.toLowerCase().replace(" ", ".") + "@luma.example"}
                    </p>
                  </div>
                  {!i && !j ? (
                    <span className="rounded border bg-muted px-1 text-xs font-semibold">Owner</span>
                  ) : (
                    role(n, i ? roles[j] : j === 1 ? roles[0] : roles[2])
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <footer className="flex items-center gap-2 border-t bg-muted px-4 py-3">
        <Globe className="size-4 text-muted-foreground" />
        <div className="w-[152px]">
          <Choice
            label="Link access"
            options={["Restricted", "Anyone with link"]}
            value={access.link || "Restricted"}
            onChange={(v) => setAccess({ ...access, link: v })}
          />
        </div>
        <Button className="ml-auto" onClick={copy}>
          <Link />
          Copy Link
        </Button>
      </footer>
    </>
  )
}

function Versions({ item, restore, download }: Pick<Props, "restore" | "download"> & { item: Entry }) {
  return (
    <div className="overflow-auto pl-3 pr-4 py-4">
      {[
        "Replaced the folder contents",
        "Shared with the studio",
        "Restored an earlier revision",
        "Reworked the layout",
        "Applied the new type scale",
      ].map((label, i) => {
        const Icon = [Pen, Share2, History, Pen, Pen][i]
        const name = [item.owner, people[7], people[6], people[2], people[1]][i]
        return (
          <div key={label} className="flex h-[94px] gap-4 text-muted-foreground">
            <Icon className="size-6 shrink-0 rounded-full border bg-background p-1" />
            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs">
                <strong className="text-sm text-foreground">v{5 - i}</strong>
                {!i && <span className="rounded border bg-muted px-1 text-foreground">Current</span>}
                <span className="ml-auto">{size(item.bytes * [1, 0.94, 0.9, 0.72, 0.62][i])}</span>
              </div>
              <p className="mt-0.5">{label}</p>
              <div className="mt-2 flex items-center gap-1 text-xs">
                <Person name={name} />
                {name} · {date([item.days, 1, 3, 7, 14][i])}
                <Button className="ml-auto" variant="outline" size="xs" onClick={() => download(5 - i)}>
                  Download
                </Button>
                {!!i && (
                  <Button size="xs" variant="outline" onClick={() => restore(5 - i)}>
                    Restore
                  </Button>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
