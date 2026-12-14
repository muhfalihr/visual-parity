import * as React from "react"
import {
  ChevronDownIcon,
  GripVerticalIcon,
  ListChecksIcon,
  LockIcon,
  MoreHorizontalIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react"

import {
  COLUMNS,
  GRIP_WIDTH,
  keyTarget,
  NAME_WIDTH,
  PRIORITY_OPTIONS,
  shortDay,
  STATUS_OPTIONS,
  tableWidth,
  type ColumnId,
  type GanttList,
  type GanttMember,
  type GanttRow,
  type GanttTask,
  type TaskPriority,
  type TaskStatus,
} from "@/blocks/gantt-1/gantt-model"
import { MemberAvatar, NoMember, PriorityFlag, ProgressRing, StatusDot } from "@/blocks/gantt-1/parts"
import { ROW_HEIGHT } from "@/blocks/gantt-1/timeline"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

/** How much further in a subtask stands. */
const INDENT = 14

const ICON_BUTTON =
  "flex size-6 shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-muted-foreground outline-none hover:bg-muted/50 hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

export interface RowActions {
  toggle: (id: string) => void
  select: (id: string, selected: boolean) => void
  addTask: (listId: string) => void
  editTask: (task: GanttTask) => void
  removeTask: (task: GanttTask) => void
  setStatus: (task: GanttTask, status: TaskStatus) => void
  setPriority: (task: GanttTask, priority: TaskPriority) => void
  toggleAssignee: (task: GanttTask, member: GanttMember) => void
  renameList: (list: GanttList) => void
  removeList: (list: GanttList) => void
  /** Drops a row between two others: `at` counts the rows above it. */
  reorder: (id: string, at: number) => void
}

/** The header of the table, with the menu that chooses its columns. */
export function TableHeader({
  scroller,
  columns,
  sortable,
  onColumnsChange,
}: {
  scroller: React.RefObject<HTMLDivElement | null>
  columns: Set<ColumnId>
  sortable: boolean
  onColumnsChange: (columns: Set<ColumnId>) => void
}) {
  return (
    <div className="relative h-full bg-background">
      <div ref={scroller} className="h-8 overflow-hidden border-b">
        <div className="flex h-full items-center text-xs font-medium text-muted-foreground" style={{ width: tableWidth(columns) }}>
          <span className="shrink-0" style={{ width: NAME_WIDTH, paddingLeft: 36 + (sortable ? GRIP_WIDTH : 0) }}>
            Name
          </span>
          {COLUMNS.filter((column) => columns.has(column.id)).map((column) => (
            <span key={column.id} className="shrink-0 truncate" style={{ width: column.width }}>
              {column.label}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute top-0 right-0 flex h-[31px] items-center bg-linear-to-l from-background from-70% to-transparent pr-2.5 pl-6">
        <DropdownMenu>
          <Tooltip>
            <TooltipTrigger render={<DropdownMenuTrigger aria-label="Columns" className={`${ICON_BUTTON} not-hover:aria-expanded:bg-muted`} />}>
              <PlusIcon className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="bottom">Add or remove columns</TooltipContent>
          </Tooltip>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Columns</DropdownMenuLabel>
              {COLUMNS.map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={columns.has(column.id)}
                  onCheckedChange={(checked) => {
                    const next = new Set(columns)
                    if (checked) next.add(column.id)
                    else next.delete(column.id)
                    onColumnsChange(next)
                  }}
                >
                  {column.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export function TaskTable({
  rows,
  members,
  columns,
  today,
  sortable,
  hovered,
  selected,
  onHover,
  onAddTask,
  actions,
}: {
  rows: GanttRow[]
  members: GanttMember[]
  columns: Set<ColumnId>
  /** The day that decides whether a task is late. */
  today: string
  /** Rows can be dragged to another place. */
  sortable: boolean
  hovered: string | null
  selected: Set<string>
  onHover: (id: string | null) => void
  onAddTask: () => void
  actions: RowActions
}) {
  const [drag, setDrag] = React.useState<{ id: string; y: number; dy: number } | null>(null)
  const dragged = drag ? rows.findIndex((row) => row.id === drag.id) : -1
  const dropAt = drag ? Math.min(rows.length, Math.max(0, Math.round(dragged + 0.5 + drag.dy / ROW_HEIGHT))) : 0

  const cells = (row: GanttRow) => (
    <RowCells
      row={row}
      members={members}
      columns={columns}
      today={today}
      sortable={sortable}
      active={hovered === row.id || selected.has(row.id) || drag?.id === row.id}
      selected={selected.has(row.id)}
      actions={actions}
      grip={{
        onPointerDown: (event) => {
          if (event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          setDrag({ id: row.id, y: event.clientY, dy: 0 })
        },
        onPointerMove: (event) => setDrag((current) => current && { ...current, dy: event.clientY - current.y }),
        onPointerUp: () => {
          setDrag(null)
          if (drag && dropAt !== dragged && dropAt !== dragged + 1) actions.reorder(row.id, dropAt)
        },
        onPointerCancel: () => setDrag(null),
        onKeyDown: (event) => {
          if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
          event.preventDefault()
          actions.reorder(row.id, keyTarget(rows, row.id, event.key === "ArrowUp" ? -1 : 1))
        },
      }}
    />
  )

  return (
    <div
      className="relative min-w-full"
      style={{ width: tableWidth(columns) }}
      onPointerLeave={() => onHover(null)}
      // the menu of a row lies elsewhere on the page: the pointer has left the row when it is there
      onPointerOver={(event) => !event.currentTarget.contains(event.target as Node) && onHover(null)}
    >
      {rows.map((row) => (
        <div
          key={row.id}
          onPointerEnter={() => onHover(row.id)}
          className={`flex items-center border-b text-xs ${
            selected.has(row.id) ? "bg-(--g1-row-selected)" : hovered === row.id ? "bg-(--g1-row-hover)" : ""
          } ${drag?.id === row.id && drag.dy ? "*:opacity-40" : ""}`}
          style={{ height: ROW_HEIGHT }}
        >
          {cells(row)}
        </div>
      ))}
      <button
        type="button"
        onClick={onAddTask}
        onPointerEnter={() => onHover(null)}
        className="flex w-full items-center gap-[7px] border-b text-xs text-muted-foreground outline-none inset-ring-ring/50 hover:bg-(--g1-row-hover) hover:text-foreground focus-visible:inset-ring-2"
        style={{ height: ROW_HEIGHT, paddingLeft: 15 + (sortable ? GRIP_WIDTH : 0) }}
      >
        <PlusIcon className="size-3.5" />
        Add task
      </button>
      {drag && drag.dy !== 0 && dragged >= 0 && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 z-10 flex items-center bg-(--g1-lifted) text-xs shadow-md"
            style={{ top: dragged * ROW_HEIGHT + drag.dy, height: ROW_HEIGHT }}
          >
            {cells(rows[dragged])}
          </div>
          <div className="pointer-events-none absolute inset-x-0 z-20 h-px bg-foreground" style={{ top: dropAt * ROW_HEIGHT }}>
            <span className="absolute -top-1 left-0.5 border-y-4 border-l-8 border-y-transparent border-l-foreground" />
          </div>
        </>
      )}
    </div>
  )
}

function RowCells({
  row,
  members,
  columns,
  today,
  sortable,
  active,
  selected,
  actions,
  grip,
}: {
  row: GanttRow
  members: GanttMember[]
  columns: Set<ColumnId>
  today: string
  sortable: boolean
  active: boolean
  selected: boolean
  actions: RowActions
  grip: React.ComponentProps<"button">
}) {
  const name = row.kind === "list" ? row.list.name : row.task.name
  const start = (sortable ? GRIP_WIDTH : 0) + (row.kind === "list" ? 12 : 26 + row.depth * INDENT)

  return (
    <>
      <div className="relative flex h-full shrink-0 items-center" style={{ width: NAME_WIDTH, paddingLeft: start }}>
        {sortable && (
          <button
            type="button"
            {...grip}
            aria-label={`Move ${name}`}
            className={`absolute top-1/2 left-1.5 flex h-[calc(100%-1px)] w-3 -translate-y-1/2 cursor-grab touch-none items-center text-muted-foreground outline-none hover:text-foreground focus-visible:h-2.5 focus-visible:rounded-[2px] focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50 active:cursor-grabbing ${
              active ? "" : "opacity-0"
            }`}
          >
            <GripVerticalIcon className="size-3 shrink-0" />
          </button>
        )}
        <span className="flex w-6 shrink-0 items-center">
          {row.kind === "list" || row.parent ? (
            <button
              type="button"
              aria-label={row.open ? `Collapse ${name}` : `Expand ${name}`}
              aria-expanded={row.open}
              onClick={() => actions.toggle(row.id)}
              className="flex size-5 items-center justify-center rounded-md border border-transparent text-muted-foreground outline-none hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <ChevronDownIcon className={`size-3.5 transition-transform duration-200 ${row.open ? "" : "-rotate-90"}`} />
            </button>
          ) : (
            <Checkbox aria-label={`Select ${name}`} checked={selected} onCheckedChange={(checked) => actions.select(row.id, checked)} className={`size-3.5 focus-visible:opacity-100 ${active ? "" : "opacity-0"}`} />
          )}
        </span>
        {row.kind === "list" ? <ListChecksIcon className="mr-1.5 size-3.5 shrink-0 text-muted-foreground" /> : <StatusDot status={row.task.status} className="mr-1.5" />}
        <span className={`truncate ${row.kind === "list" || row.parent ? "font-medium" : ""}`}>{name}</span>
        {row.kind === "task" && row.task.locked && <LockIcon className="ml-1.5 size-3 shrink-0 text-muted-foreground" />}
        {row.summary && (row.kind === "list" || row.parent) && (
          <Tooltip>
            <TooltipTrigger render={<span />} className="ml-[9px] shrink-0">
              <ProgressRing value={row.summary.progress} />
            </TooltipTrigger>
            <TooltipContent sideOffset={5}>{row.summary.progress}% complete</TooltipContent>
          </Tooltip>
        )}
      </div>
      {COLUMNS.filter((column) => columns.has(column.id)).map((column) => (
        <div key={column.id} className="flex h-full shrink-0 items-center text-muted-foreground" style={{ width: column.width }}>
          {row.kind === "task" && <Cell column={column.id} task={row.task} members={members} today={today} />}
        </div>
      ))}
      {row.kind === "list" ? <ListMenu list={row.list} actions={actions} /> : <TaskMenu task={row.task} members={members} actions={actions} />}
    </>
  )
}

function Cell({ column, task, members, today }: { column: ColumnId; task: GanttTask; members: GanttMember[]; today: string }) {
  if (column === "status") {
    return (
      <span className="g1-status inline-flex h-5 items-center rounded-full border px-[5px] font-medium" data-status={task.status}>
        {STATUS_OPTIONS.find((option) => option.value === task.status)?.label}
      </span>
    )
  }
  if (column === "assignee") {
    const people = task.assignees.flatMap((id) => members.find((member) => member.id === id) ?? [])
    return (
      <Tooltip>
        <TooltipTrigger render={<span />} className="flex -space-x-1.5">
          {people.length > 0 ? (
            people.map((member) => <MemberAvatar key={member.id} member={member} className="size-5 text-[8px] ring-2 ring-background" />)
          ) : (
            <NoMember />
          )}
        </TooltipTrigger>
        <TooltipContent>{people.length > 0 ? people.map((member) => member.name).join(", ") : "Unassigned"}</TooltipContent>
      </Tooltip>
    )
  }
  if (column === "due") {
    if (!task.due) return null
    return <span className={task.status !== "done" && task.due < today ? "text-destructive" : ""}>{shortDay(task.due)}</span>
  }
  if (column === "priority") {
    return (
      <span className="flex items-center gap-1.5">
        <PriorityFlag priority={task.priority} className="size-3" />
        {PRIORITY_OPTIONS.find((option) => option.value === task.priority)?.label}
      </span>
    )
  }
  return <span>{shortDay(task.updated)}</span>
}

function ListMenu({ list, actions }: { list: GanttList; actions: RowActions }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`Actions for ${list.name}`} className={ICON_BUTTON}>
        <MoreHorizontalIcon className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => actions.addTask(list.id)}>
          <PlusIcon />
          Add Task
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => actions.renameList(list)}>
          <PencilIcon />
          Rename List
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => actions.removeList(list)}>
          <Trash2Icon />
          Delete List
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** An icon column of 16 px, so that a dot lines up with the icons of the other items. */
function DotIcon({ status }: { status: TaskStatus }) {
  return (
    <span className="flex size-4 items-center justify-center">
      <StatusDot status={status} />
    </span>
  )
}

function TaskMenu({ task, members, actions }: { task: GanttTask; members: GanttMember[]; actions: RowActions }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={`Actions for ${task.name}`} className={ICON_BUTTON}>
        <MoreHorizontalIcon className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => actions.editTask(task)}>
          <PencilIcon />
          {task.start ? "Edit Task" : "Schedule Task"}
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger disabled={task.locked}>
            <UsersIcon />
            Assignee
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-48">
            {members.map((member) => (
              <DropdownMenuCheckboxItem key={member.id} checked={task.assignees.includes(member.id)} onCheckedChange={() => actions.toggleAssignee(task, member)}>
                <MemberAvatar member={member} className="size-4 text-[7px]" />
                {member.name}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger disabled={task.locked}>
            <DotIcon status={task.status} />
            Status
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-40">
            {STATUS_OPTIONS.map((option) => (
              <DropdownMenuCheckboxItem key={option.value} checked={task.status === option.value} onCheckedChange={() => actions.setStatus(task, option.value)}>
                <DotIcon status={option.value} />
                {option.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger disabled={task.locked}>
            <PriorityFlag priority={task.priority} className="size-4" />
            Priority
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-40">
            {PRIORITY_OPTIONS.map((option) => (
              <DropdownMenuCheckboxItem key={option.value} checked={task.priority === option.value} onCheckedChange={() => actions.setPriority(task, option.value)}>
                <PriorityFlag priority={option.value} className="size-4" />
                {option.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" disabled={task.locked} onClick={() => actions.removeTask(task)}>
          <Trash2Icon />
          Delete Task
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
