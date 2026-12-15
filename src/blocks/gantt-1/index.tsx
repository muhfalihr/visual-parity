import * as React from "react"
import { addDays, format, parseISO } from "date-fns"
import { CheckIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ListChecksIcon, PlusIcon } from "lucide-react"

import {
  buildRows,
  GANTT_LISTS,
  GANTT_MEMBERS,
  GANTT_TASKS,
  moveRow,
  PRIORITY_OPTIONS,
  SCALES,
  shortDay,
  STATUS_OPTIONS,
  toDay,
  withSubtasks,
  type ColumnId,
  type GanttList,
  type GanttMember,
  type GanttTask,
  type ScaleId,
  type TaskDraft,
} from "@/blocks/gantt-1/gantt-model"
import { MemberAvatar, NoMember } from "@/blocks/gantt-1/parts"
import { Scrollbar } from "@/blocks/gantt-1/scrollbar"
import { ListForm, TaskForm } from "@/blocks/gantt-1/task-dialog"
import { TableHeader, TaskTable, type RowActions } from "@/blocks/gantt-1/task-table"
import { ROW_HEIGHT, TimelineBody, TimelineHeader, ZoomControl, type TimelineActions } from "@/blocks/gantt-1/timeline"
import { Toast, type ToastMessage } from "@/blocks/gantt-1/toast"
import { useScroll } from "@/blocks/gantt-1/use-scroll"
import { useTimeline } from "@/blocks/gantt-1/use-timeline"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import "./gantt.css"

export type { GanttList, GanttMember, GanttTask, ScaleId, TaskColor, TaskPriority, TaskStatus } from "@/blocks/gantt-1/gantt-model"

/** What was done to the tasks or the lists. */
export type GanttChange =
  | { type: "task-added" | "task-changed" | "task-removed" | "task-moved"; task: GanttTask }
  | { type: "list-added" | "list-renamed" | "list-removed" | "list-moved"; list: GanttList }

export interface ProjectTimelineProps {
  /** The lists, from top to bottom. Like `tasks`, this is what the page starts with. */
  lists?: GanttList[]
  tasks?: GanttTask[]
  members?: GanttMember[]
  /** The day the page opens on. Open tasks that are due before it are late. */
  date?: Date
  /** The moment of the red line and of the `Today` button. */
  now?: Date
  /** The first and the last day that the timeline reaches. */
  minDate?: Date
  maxDate?: Date
  scale?: ScaleId
  /** The address that `Copy Task Link` copies. */
  taskLink?: (task: GanttTask) => string
  /** Runs after each change, with all the lists and tasks as they are now. */
  onChange?: (data: { lists: GanttList[]; tasks: GanttTask[] }, change: GanttChange) => void
  onSelectionChange?: (taskIds: string[]) => void
}

const UNASSIGNED = "unassigned"
const PANE = { initial: 520, min: 180, max: 640, step: 16 }
/** How long a toast stays, and how long when it offers to take the change back. */
const TOAST_DURATION = 4000
const TOAST_UNDO_DURATION = 8000
const TOAST_EXIT = 200

type Form = { kind: "task"; task?: GanttTask; listId: string } | { kind: "list"; list?: GanttList }
type Removal = { task: GanttTask } | { list: GanttList }

const defaultLink = (task: GanttTask) => `${window.location.origin}/?task=${encodeURIComponent(task.id)}`

/** A project as a list of tasks beside a timeline, where bars are moved and stretched by hand. */
export function ProjectTimeline({
  lists: initialLists = GANTT_LISTS,
  tasks: initialTasks = GANTT_TASKS,
  members = GANTT_MEMBERS,
  date = new Date(2026, 6, 19, 12),
  now: givenNow,
  minDate = new Date(2026, 0, 1),
  maxDate = new Date(2027, 11, 31),
  scale = "month",
  taskLink = defaultLink,
  onChange,
  onSelectionChange,
}: ProjectTimelineProps) {
  const [data, setData] = React.useState({ lists: initialLists, tasks: initialTasks })
  const { lists, tasks } = data
  /** The data of the last change, for an `Undo` that comes after others. */
  const latest = React.useRef(data)
  const [now] = React.useState(() => givenNow ?? new Date())
  const [limits] = React.useState(() => ({ from: minDate, to: addDays(maxDate, 1) }))
  const [closed, setClosed] = React.useState<Set<string>>(new Set())
  const [hidden, setHidden] = React.useState<Set<string>>(new Set())
  const [columns, setColumns] = React.useState<Set<ColumnId>>(new Set(["status", "assignee", "due"]))
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [hovered, setHovered] = React.useState<string | null>(null)
  const [pane, setPane] = React.useState(PANE.initial)
  const [form, setForm] = React.useState<{ open: boolean; key: number; content: Form }>({ open: false, key: 0, content: { kind: "list" } })
  const [removal, setRemoval] = React.useState<{ open: boolean; target: Removal | null }>({ open: false, target: null })
  const { toast, showToast, dismissToast } = useToast()

  const timeline = useTimeline({ initialScale: scale, initialDate: date, now, limits })
  const body = useScroll()
  const table = useScroll()
  const tableHeader = React.useRef<HTMLDivElement>(null)
  const today = toDay(date)

  const rows = React.useMemo(
    () =>
      buildRows(lists, tasks, closed, (task) =>
        task.assignees.length > 0 ? task.assignees.some((id) => !hidden.has(id)) : !hidden.has(UNASSIGNED),
      ),
    [lists, tasks, closed, hidden],
  )
  const parents = new Set(tasks.map((task) => task.parentId))
  const height = Math.max((rows.length + 1) * ROW_HEIGHT, body.height)
  const draftDue = toDay(addDays(date, 2))

  const commit = (next: { lists?: GanttList[]; tasks?: GanttTask[] }, change: GanttChange) => {
    const result = { ...latest.current, ...next }
    latest.current = result
    setData(result)
    onChange?.(result, change)
  }
  const changeTask = (task: GanttTask, change: Partial<GanttTask>) => {
    const next = { ...task, ...change, updated: toDay(now) }
    commit({ tasks: tasks.map((entry) => (entry.id === task.id ? next : entry)) }, { type: "task-changed", task: next })
  }
  const toggled = (set: Set<string>, id: string, on = !set.has(id)) => {
    const next = new Set(set)
    if (on) next.add(id)
    else next.delete(id)
    return next
  }
  const openForm = (content: Form) => setForm((current) => ({ open: true, key: current.key + 1, content }))
  const closeForm = () => setForm((current) => ({ ...current, open: false }))
  const addTask = (listId?: string) => {
    const list = listId ?? lists[0]?.id
    // a task needs a list to stand in
    if (list) openForm({ kind: "task", listId: list })
    else openForm({ kind: "list" })
  }

  const saveTask = (draft: TaskDraft, task?: GanttTask) => {
    closeForm()
    if (task) return changeTask(task, draft)
    const added: GanttTask = { ...draft, id: crypto.randomUUID(), progress: 0, updated: toDay(now) }
    commit({ tasks: [...tasks, added] }, { type: "task-added", task: added })
    showToast({ title: "Task added", description: `"${added.name}" added to the list.`, tone: "success" })
  }
  const saveList = (name: string, list?: GanttList) => {
    closeForm()
    const next = list ? { ...list, name } : { id: crypto.randomUUID(), name }
    commit(
      { lists: list ? lists.map((entry) => (entry.id === list.id ? next : entry)) : [...lists, next] },
      { type: list ? "list-renamed" : "list-added", list: next },
    )
    showToast(
      list
        ? { title: "List renamed", description: `Renamed to "${name}".`, tone: "success" }
        : { title: "List added", description: `"${name}" was created.`, tone: "success" },
    )
  }

  const remove = (target: Removal) => {
    setRemoval((current) => ({ ...current, open: false }))
    closeForm()
    const gone = "task" in target ? withSubtasks(tasks, target.task.id) : new Set(tasks.filter((task) => task.listId === target.list.id).map((task) => task.id))
    const rest = tasks
      .filter((task) => !gone.has(task.id))
      .map((task) => (task.dependsOn.some((id) => gone.has(id)) ? { ...task, dependsOn: task.dependsOn.filter((id) => !gone.has(id)) } : task))
    if ("task" in target) commit({ tasks: rest }, { type: "task-removed", task: target.task })
    else commit({ tasks: rest, lists: lists.filter((list) => list.id !== target.list.id) }, { type: "list-removed", list: target.list })
    showToast({ title: "Removed", description: `"${"task" in target ? target.task.name : target.list.name}" was deleted.`, tone: "success" })
  }

  const rowActions: RowActions = {
    toggle: (id) => setClosed(toggled(closed, id)),
    select: (id, on) => {
      const next = toggled(selected, id, on)
      setSelected(next)
      onSelectionChange?.([...next])
    },
    addTask,
    editTask: (task) => openForm({ kind: "task", task, listId: task.listId }),
    removeTask: (task) => setRemoval({ open: true, target: { task } }),
    setStatus: (task, status) => {
      changeTask(task, { status })
      const label = STATUS_OPTIONS.find((option) => option.value === status)?.label
      showToast({ title: "Status updated", description: `"${task.name}" marked ${label}.`, tone: "success" })
    },
    setPriority: (task, priority) => {
      changeTask(task, { priority })
      const label = PRIORITY_OPTIONS.find((option) => option.value === priority)?.label
      showToast({ title: "Priority updated", description: `"${task.name}" set to ${label}.`, tone: "success" })
    },
    toggleAssignee: (task, member) => {
      const had = task.assignees.includes(member.id)
      changeTask(task, { assignees: had ? task.assignees.filter((id) => id !== member.id) : [...task.assignees, member.id] })
      showToast({ title: "Assignee updated", description: `${member.name} ${had ? "removed from" : "assigned to"} "${task.name}".`, tone: "success" })
    },
    renameList: (list) => openForm({ kind: "list", list }),
    removeList: (list) => setRemoval({ open: true, target: { list } }),
    reorder: (id, at) => {
      const next = moveRow(lists, tasks, rows, id, at)
      const list = lists.find((entry) => entry.id === id)
      const task = next.tasks.find((entry) => entry.id === id)
      if (next.lists === lists && next.tasks === tasks) return
      if (list) commit(next, { type: "list-moved", list })
      else if (task) commit(next, { type: "task-moved", task })
      showToast({ title: "Task reordered", description: `"${(list ?? task)?.name}" moved to a new position.`, tone: "info" })
    },
  }

  const barActions: TimelineActions = {
    open: rowActions.editTask,
    remove: rowActions.removeTask,
    copyLink: (task) => {
      navigator.clipboard?.writeText(taskLink(task)).then(
        () => showToast({ title: "Link copied", description: "Task link copied to your clipboard.", tone: "success" }),
        () => showToast({ title: "Link not copied", description: "The browser did not allow it.", tone: "info" }),
      )
    },
    unschedule: (task) => {
      changeTask(task, { start: undefined, due: undefined })
      showToast({ title: "Unscheduled", description: `"${task.name}" removed from the timeline.`, tone: "info" })
    },
    schedule: (task, placed, mode) => {
      changeTask(task, placed)
      showToast({
        title: mode === "move" ? "Task moved" : "Schedule updated",
        description:
          mode === "due"
            ? `"${task.name}" is due ${shortDay(placed.due)}.`
            : `"${task.name}" now starts ${format(parseISO(placed.start), "EEE, MMM d")}.`,
        tone: "success",
        // only the days go back, whatever else has changed since
        undo: () => {
          const current = latest.current.tasks
          const entry = current.find((other) => other.id === task.id)
          if (!entry) return
          const back = { ...entry, start: task.start, due: task.due }
          commit({ tasks: current.map((other) => (other.id === task.id ? back : other)) }, { type: "task-changed", task: back })
        },
      })
    },
  }

  const removed = removal.target
  const removedCount = removed && "list" in removed ? tasks.filter((task) => task.listId === removed.list.id).length : 0

  // the zoom buttons (40px high, 4px above the bottom) give way to a marker at the right edge that is level with them
  const edge = timeline.left + timeline.width
  const zoomAside = rows.some((row, index) => {
    const span = row.kind === "list" || row.parent ? row.summary : row.task.start ? row.task : undefined
    const from = span?.start ? timeline.xOf(parseISO(span.start)) : -1
    const top = index * ROW_HEIGHT + 10 - body.top
    return from >= edge && from < timeline.total && top < body.height - 4 && top + 20 > body.height - 44
  })

  return (
    <TooltipProvider delay={600}>
      <main className="flex h-dvh min-h-96 bg-background p-4 text-foreground" style={{ "--pane": `min(${pane}px, 100% - 201px)` } as React.CSSProperties}>
        {/* a layer of its own, as in the reference: text on it is smoothed without coloured edges */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10 will-change-transform">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
            <div className="flex items-center">
              <Hint text={format(now, "EEEE, MMMM d, yyyy")}>
                <Button variant="ghost" size="sm" className="mr-2" onClick={() => timeline.show(now)}>
                  Today
                </Button>
              </Hint>
              <DropdownMenu>
                <Hint text="Select view" hoverOnly>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />} className="mr-2 not-hover:aria-expanded:bg-transparent">
                    {timeline.scale.label}
                    <ChevronDownIcon className="size-4 text-muted-foreground" />
                  </DropdownMenuTrigger>
                </Hint>
                <DropdownMenuContent className="w-36">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Select view</DropdownMenuLabel>
                    {SCALES.map((entry) => (
                      <DropdownMenuItem key={entry.id} onClick={() => timeline.setScale(entry.id)}>
                        {entry.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
              <Hint text="Previous">
                <Button variant="ghost" size="icon-sm" aria-label={`Previous ${timeline.scale.label.toLowerCase()}`} onClick={() => timeline.step(-1)}>
                  <ChevronLeftIcon />
                </Button>
              </Hint>
              <Hint text="Next">
                <Button variant="ghost" size="icon-sm" aria-label={`Next ${timeline.scale.label.toLowerCase()}`} onClick={() => timeline.step(1)}>
                  <ChevronRightIcon />
                </Button>
              </Hint>
              <h1 className="ml-2 text-sm font-semibold whitespace-nowrap">{timeline.title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <AssigneeFilter members={members} hidden={hidden} onToggle={(id) => setHidden(toggled(hidden, id))} />
              <div className="flex">
                <Button className="rounded-r-none border-r-0 relative focus-visible:z-10" onClick={() => addTask()}>
                  <PlusIcon />
                  Add Task
                </Button>
                <span className="my-px w-px bg-(--g1-divider)" />
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label="More to add"
                    render={<Button size="icon" />}
                    className="w-7 rounded-l-none border-l-0 aria-expanded:bg-primary/80"
                  >
                    <ChevronDownIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-32">
                    <DropdownMenuItem onClick={() => addTask()}>
                      <PlusIcon />
                      New Task
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => openForm({ kind: "list" })}>
                      <ListChecksIcon />
                      New List
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          <div className="group/area relative flex min-h-0 flex-1 flex-col">
            {/* the focus of the timeline: a strip along its left edge, under the rows and the opaque header */}
            <span className="pointer-events-none absolute inset-y-0 left-(--pane) -z-10 -ml-0.5 hidden w-[3px] bg-ring/50 group-has-[[data-timeline]:focus-visible]/area:block" />
            <div className="flex h-[65px] shrink-0">
              <div className="w-(--pane) shrink-0">
                <TableHeader scroller={tableHeader} columns={columns} sortable={hidden.size === 0} onColumnsChange={setColumns} />
              </div>
              <span className="w-px shrink-0" />
              <TimelineHeader timeline={timeline} now={now} />
            </div>

            <div className="relative min-h-0 flex-1">
              <div ref={body.ref} onScroll={body.onScroll} className="no-scrollbar h-full overflow-x-hidden overflow-y-auto">
                <div className="flex" style={{ height }}>
                  <div
                    ref={table.ref}
                    onScroll={(event) => {
                      table.onScroll()
                      if (tableHeader.current) tableHeader.current.scrollLeft = event.currentTarget.scrollLeft
                    }}
                    className="no-scrollbar w-(--pane) shrink-0 overflow-x-auto overflow-y-hidden"
                  >
                    <TaskTable
                      rows={rows}
                      members={members}
                      columns={columns}
                      today={today}
                      sortable={hidden.size === 0}
                      hovered={hovered}
                      selected={selected}
                      onHover={setHovered}
                      onAddTask={() => addTask()}
                      actions={rowActions}
                    />
                  </div>
                  {/* the splitter and the zoom come before the timeline in the order of Tab, as in the reference */}
                  <Splitter value={pane} onChange={setPane} />
                  <ZoomControl timeline={timeline} aside={zoomAside} />
                  <span className="w-px shrink-0" />
                  <TimelineBody
                    timeline={timeline}
                    rows={rows}
                    tasks={tasks}
                    now={now}
                    height={height}
                    hovered={hovered}
                    selected={selected}
                    onHover={setHovered}
                    actions={barActions}
                  />
                </div>
              </div>
              <Scrollbar target={body.ref} axis="y" size={body.height} content={body.contentHeight} offset={body.top} className="absolute inset-y-px right-px z-20 w-[7px]" />
              <div className="pointer-events-none absolute -top-1 right-0 left-(--pane) ml-px h-1.5 overflow-hidden">
                <span className="absolute size-1.5 rounded-full bg-(--g1-now)" style={{ left: timeline.xOf(now) - timeline.left - 3 }} />
              </div>
            </div>

            <div className="flex h-4 shrink-0 border-t bg-background py-1">
              <div className="w-(--pane) shrink-0 px-0.5">
                <Scrollbar target={table.ref} axis="x" size={table.width} content={table.contentWidth} offset={table.left} className="h-[7px]" />
              </div>
              <span className="w-px shrink-0" />
              <div className="min-w-0 flex-1 px-0.5">
                <Scrollbar target={timeline.view} axis="x" size={timeline.width} content={timeline.total} offset={timeline.left} className="h-[7px]" />
              </div>
            </div>
            {/* the same strip shows over the footer */}
            <span className="pointer-events-none absolute bottom-0 left-(--pane) -ml-0.5 hidden h-4 w-0.5 bg-ring/50 group-has-[[data-timeline]:focus-visible]/area:block" />

          </div>
        </div>

        <Dialog open={form.open} onOpenChange={(open) => !open && closeForm()}>
          <DialogContent className="sm:max-w-md">
            {form.content.kind === "task" ? (
              <TaskForm
                key={form.key}
                task={form.content.task}
                initial={
                  form.content.task ?? {
                    name: "",
                    listId: form.content.listId,
                    status: "todo",
                    priority: "normal",
                    assignees: [],
                    dependsOn: [],
                    start: today,
                    due: draftDue,
                    color: "blue",
                  }
                }
                lists={lists}
                members={members}
                candidates={tasks.filter((task) => !parents.has(task.id) && task.id !== (form.content.kind === "task" && form.content.task?.id) && task.start)}
                onClose={closeForm}
                onSave={(draft) => saveTask(draft, form.content.kind === "task" ? form.content.task : undefined)}
                onDelete={() => form.content.kind === "task" && form.content.task && rowActions.removeTask(form.content.task)}
              />
            ) : (
              <ListForm
                key={form.key}
                name={form.content.list?.name}
                onClose={closeForm}
                onSave={(name) => saveList(name, form.content.kind === "list" ? form.content.list : undefined)}
              />
            )}
          </DialogContent>
        </Dialog>

        <AlertDialog open={removal.open} onOpenChange={(open) => !open && setRemoval((current) => ({ ...current, open }))}>
          <AlertDialogContent size="sm">
            <AlertDialogHeader>
              <AlertDialogTitle>{removed && "list" in removed ? "Delete List?" : "Delete Task?"}</AlertDialogTitle>
              <AlertDialogDescription>
                {removed && "list" in removed
                  ? `"${removed.list.name}"${removedCount > 0 ? ` and its ${removedCount} ${removedCount === 1 ? "task" : "tasks"}` : ""} will be permanently removed.`
                  : `"${removed?.task.name}" will be permanently removed.`}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={() => removed && remove(removed)}>
                {removed && "list" in removed ? "Delete List" : "Delete Task"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {toast && <Toast key={toast.key} message={toast} leaving={toast.leaving} onDismiss={dismissToast} />}
      </main>
    </TooltipProvider>
  )
}

/** A button with a tooltip under it. `hoverOnly` keeps the tooltip away when the button gets the focus. */
function Hint({ text, hoverOnly, children }: { text: string; hoverOnly?: boolean; children: React.ReactElement }) {
  return (
    <Tooltip onOpenChange={(_, details) => hoverOnly && details.reason === "trigger-focus" && details.cancel()}>
      <TooltipTrigger render={children} />
      <TooltipContent side="bottom">{text}</TooltipContent>
    </Tooltip>
  )
}

/** The people whose tasks are shown, as a stack of avatars that opens the list of all. */
function AssigneeFilter({ members, hidden, onToggle }: { members: GanttMember[]; hidden: Set<string>; onToggle: (id: string) => void }) {
  const options = [...members.map((member) => ({ id: member.id, name: member.name, member })), { id: UNASSIGNED, name: "Unassigned", member: undefined }]
  const shown = options.filter((option) => !hidden.has(option.id))
  const face = (option: (typeof options)[number], className: string) =>
    option.member ? <MemberAvatar member={option.member} className={className} /> : <NoMember className={className} />

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Filter by assignee" render={<Button variant="outline" />}>
        <span className="flex -space-x-1.5">
          {shown.slice(0, 4).map((option) => (
            <React.Fragment key={option.id}>{face(option, "size-5 rounded-full bg-background text-[8px] ring-2 ring-background")}</React.Fragment>
          ))}
          {shown.length > 4 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-muted text-[10px] text-muted-foreground ring-2 ring-background">+{shown.length - 4}</span>
          )}
          {shown.length === 0 && <span className="text-muted-foreground">None</span>}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Assignee</DropdownMenuLabel>
          {options.map((option) => (
            <DropdownMenuCheckboxItem key={option.id} checked={!hidden.has(option.id)} onCheckedChange={() => onToggle(option.id)} className="g1-check-item">
              <span
                className={`flex size-4 items-center justify-center rounded-[4px] border ${
                  hidden.has(option.id) ? "border-input dark:bg-input/30" : "border-primary bg-primary"
                }`}
              >
                {!hidden.has(option.id) && <CheckIcon className="g1-check size-3.5" />}
              </span>
              {face(option, "size-5 text-[8px]")}
              {option.name}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** The line between the table and the timeline. */
function Splitter({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const grab = React.useRef<{ x: number; value: number } | null>(null)
  const [dragging, setDragging] = React.useState(false)
  const set = (next: number) => onChange(Math.min(PANE.max, Math.max(PANE.min, next)))
  const release = () => {
    grab.current = null
    setDragging(false)
  }
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize the table"
      aria-valuemin={PANE.min}
      aria-valuemax={PANE.max}
      aria-valuenow={value}
      tabIndex={0}
      className="group/split absolute -top-[65px] -bottom-4 left-(--pane) z-20 -ml-[3px] w-[7px] cursor-col-resize touch-none outline-none"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") set(value - PANE.step)
        if (event.key === "ArrowRight") set(value + PANE.step)
      }}
      onPointerDown={(event) => {
        // a narrow window shows less than `value`: go on from what is seen
        const box = event.currentTarget.getBoundingClientRect()
        const start = box.left + 3 - (event.currentTarget.parentElement?.getBoundingClientRect().left ?? 0)
        grab.current = { x: event.clientX, value: start }
        setDragging(true)
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => grab.current && set(grab.current.value + event.clientX - grab.current.x)}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <span
        className={`absolute inset-y-0 left-[3px] w-px transition-colors ${
          dragging ? "bg-foreground" : "bg-border group-hover/split:bg-muted-foreground group-focus-visible/split:ring-2 group-focus-visible/split:ring-ring/50"
        }`}
      />
    </div>
  )
}

/** One message at a time; a new one takes the place of the last. */
function useToast() {
  const [toast, setToast] = React.useState<(ToastMessage & { key: number; leaving: boolean }) | null>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const key = React.useRef(0)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  const dismissToast = () => {
    clearTimeout(timer.current)
    setToast((current) => current && { ...current, leaving: true })
    timer.current = setTimeout(() => setToast(null), TOAST_EXIT)
  }
  const showToast = (message: ToastMessage) => {
    clearTimeout(timer.current)
    key.current += 1
    setToast({ ...message, key: key.current, leaving: false })
    timer.current = setTimeout(dismissToast, message.undo ? TOAST_UNDO_DURATION : TOAST_DURATION)
  }
  return { toast, showToast, dismissToast }
}
