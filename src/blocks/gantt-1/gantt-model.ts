import {
  addDays,
  addMonths,
  addQuarters,
  addWeeks,
  addYears,
  differenceInCalendarDays,
  endOfDay,
  endOfMonth,
  endOfQuarter,
  endOfWeek,
  endOfYear,
  format,
  getWeek,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfQuarter,
  startOfWeek,
  startOfYear,
} from "date-fns"

export type TaskStatus = "todo" | "progress" | "review" | "done"
export type TaskPriority = "urgent" | "high" | "normal" | "low"
export type TaskColor = "blue" | "emerald" | "violet" | "rose" | "amber" | "cyan" | "orange" | "pink" | "teal" | "indigo"

/** A person that tasks can be given to. `tint` is the fill of the initials' circle. */
export interface GanttMember {
  id: string
  name: string
  role: string
  initials: string
  tint: string
}

/** A list that tasks stand in, e.g. a project. */
export interface GanttList {
  id: string
  name: string
}

/** A task. Dates are local days, "2026-07-15"; a task without both of them is not on the timeline.
 * A task with subtasks takes its span and its progress from them. */
export interface GanttTask {
  id: string
  name: string
  listId: string
  parentId?: string
  status: TaskStatus
  priority: TaskPriority
  /** Ids of the people. */
  assignees: string[]
  start?: string
  /** The last day of the task. */
  due?: string
  /** 0 to 100. */
  progress: number
  color: TaskColor
  /** Ids of the tasks that must end first; each is drawn as an arrow. */
  dependsOn: string[]
  /** A locked task can be opened but not changed. */
  locked?: boolean
  updated: string
}

/** What the task dialog and the bars hand over. */
export type TaskDraft = Pick<
  GanttTask,
  "name" | "listId" | "status" | "priority" | "assignees" | "dependsOn" | "start" | "due" | "color"
>

export const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "todo", label: "To Do" },
  { value: "progress", label: "In Progress" },
  { value: "review", label: "In Review" },
  { value: "done", label: "Done" },
]

export const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "normal", label: "Normal" },
  { value: "low", label: "Low" },
]

/** The colours a bar can have, in the order of the dialog. gantt.css gives each its value. */
export const TASK_COLORS: TaskColor[] = [
  "blue",
  "emerald",
  "violet",
  "rose",
  "amber",
  "cyan",
  "orange",
  "pink",
  "teal",
  "indigo",
]

export const colorOf = (color: TaskColor) => `var(--g1-${color})`

/* ------------------------------------------------------------------ sample data */

export const GANTT_MEMBERS: GanttMember[] = [
  { id: "mara", name: "Mara Quinn", role: "Engineering", initials: "MQ", tint: "#9f1239" },
  { id: "luca", name: "Luca Hart", role: "Design", initials: "LH", tint: "#1e40af" },
  { id: "ines", name: "Ines Cole", role: "QA", initials: "IC", tint: "#0f766e" },
  { id: "omar", name: "Omar Reid", role: "Product", initials: "OR", tint: "#57534e" },
]

export const GANTT_LISTS: GanttList[] = [
  { id: "bugs", name: "Bug Tracking" },
  { id: "release", name: "Release 2.4" },
]

const task = (
  id: string,
  name: string,
  listId: string,
  status: TaskStatus,
  priority: TaskPriority,
  assignees: string[],
  days: [start: number, due: number] | null,
  progress: number,
  color: TaskColor,
  updated: number,
  more: Partial<GanttTask> = {},
): GanttTask => ({
  id,
  name,
  listId,
  status,
  priority,
  assignees,
  // days count from 1 July 2026
  start: days ? toDay(new Date(2026, 6, days[0])) : undefined,
  due: days ? toDay(new Date(2026, 6, days[1])) : undefined,
  progress,
  color,
  dependsOn: [],
  updated: toDay(new Date(2026, 6, updated)),
  ...more,
})

export const GANTT_TASKS: GanttTask[] = [
  task("login", "Login redirect", "bugs", "done", "normal", ["mara", "luca"], [11, 14], 100, "blue", 14),
  task("access", "Access rules", "bugs", "progress", "high", ["luca"], [15, 19], 45, "violet", 19, { dependsOn: ["login"] }),
  task("mobile", "Mobile crash", "bugs", "progress", "urgent", ["mara", "ines", "omar"], null, 0, "cyan", 19),
  task("ios", "iOS audit", "bugs", "progress", "urgent", ["ines"], [17, 20], 60, "cyan", 19, { parentId: "mobile" }),
  task("android", "Android audit", "bugs", "todo", "high", [], [21, 25], 0, "teal", 17, { parentId: "mobile", dependsOn: ["ios"] }),
  task("button", "Button truncation", "bugs", "review", "low", ["omar"], [13, 14], 70, "amber", 18),
  task("offline", "Offline sync", "bugs", "todo", "normal", ["luca", "omar"], [22, 27], 20, "emerald", 16),
  task("keys", "API key rotation", "bugs", "done", "high", ["ines"], [12, 14], 100, "rose", 15),
  task("replay", "Session replay", "bugs", "todo", "normal", [], null, 0, "blue", 18),
  task("export", "Data export", "release", "progress", "normal", ["omar", "mara"], [19, 22], 55, "blue", 19),
  task("form", "Form validation", "release", "todo", "normal", ["mara"], [23, 27], 10, "pink", 17, { dependsOn: ["export"] }),
  task("nav", "Nav focus", "release", "todo", "low", [], [25, 28], 0, "orange", 14),
  task("perf", "Perf audit", "release", "review", "urgent", ["luca"], [20, 22], 50, "rose", 18, { locked: true }),
  task("changelog", "Changelog", "release", "todo", "low", [], [32, 35], 0, "indigo", 13, { dependsOn: ["nav", "perf"] }),
  task("notes", "Release notes", "release", "todo", "low", [], null, 0, "blue", 17),
]

/* ------------------------------------------------------------------ dates */

/** A date as the local day it falls on. */
export function toDay(date: Date) {
  return format(date, "yyyy-MM-dd")
}

/** Days between two moments, with the time of day as a fraction. A day is always one day, also
 * when a clock change makes it 23 or 25 hours long. */
export function daysBetween(from: Date, to: Date) {
  return differenceInCalendarDays(to, from) + (to.getHours() * 60 + to.getMinutes() - from.getHours() * 60 - from.getMinutes()) / 1440
}

export const shiftDay = (day: string, days: number) => toDay(addDays(parseISO(day), days))

/** The number of days a task takes, both ends included. */
export const daysOf = (start: string, due: string) => differenceInCalendarDays(parseISO(due), parseISO(start)) + 1

export const shortDay = (day: string) => format(parseISO(day), "MMM d")

/** "Jul 15 - Jul 19, 2026" */
export const spanLabel = (start: string, due: string) => `${shortDay(start)} - ${format(parseISO(due), "MMM d, yyyy")}`

/* ------------------------------------------------------------------ time scales */

export type ScaleId = "day" | "week" | "month" | "quarter" | "year"

interface Span {
  from: Date
  to: Date
}

/** A column of the timeline, or a group of columns in its first header row. */
export interface Column extends Span {
  label: string
  weekend: boolean
}

interface Scale {
  id: ScaleId
  label: string
  /** The width of a day at zoom 1. */
  dayWidth: number
  /** The period around a date, which `title` names and the arrows step over. */
  period: (date: Date) => Span
  step: (date: Date, by: number) => Date
  title: (date: Date) => string
  /** The columns of a range, and the groups above them. */
  columns: (range: Span) => Column[]
  groups: (range: Span) => Column[]
}

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6

/** Cuts a range at the starts of days, weeks or months. */
function cut(range: Span, start: (date: Date) => Date, next: (date: Date) => Date, label: (date: Date) => string, shaded = false) {
  const columns: Column[] = []
  for (let at = start(range.from); at < range.to; at = next(at)) {
    const end = next(at)
    // the first and the last one can reach over the edge of the range
    columns.push({
      from: at < range.from ? range.from : at,
      to: end > range.to ? range.to : end,
      label: label(at),
      weekend: shaded && isWeekend(at),
    })
  }
  return columns
}

/** A period up to the first moment after it. */
const until = (from: Date, last: Date): Span => ({ from, to: addDays(startOfDay(last), 1) })

const weekLabel = (from: Date) => `W${getWeek(from)} ${format(from, "MMM d")} - ${format(addDays(from, 6), "d")}`

const weekTitle = (date: Date) => {
  const from = startOfWeek(date)
  const to = endOfWeek(date)
  const last = from.getMonth() === to.getMonth() ? format(to, "d, yyyy") : format(to, "MMMM d, yyyy")
  return `${format(from, "MMMM d")} - ${last}`
}

const hourColumns = (range: Span) => {
  const columns: Column[] = []
  for (let day = range.from; day < range.to; day = addDays(day, 1)) {
    for (let hour = 0; hour < 24; hour++) {
      const from = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour)
      const to = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour + 1)
      columns.push({ from, to, label: format(from, "h a"), weekend: isWeekend(day) })
    }
  }
  return columns
}

const dayColumns = (range: Span) =>
  cut(
    range,
    startOfDay,
    (date) => addDays(date, 1),
    (date) => format(date, "EEE d"),
    true,
  )

const weekGroups = (range: Span) => cut(range, startOfWeek, (date) => addWeeks(date, 1), weekLabel)

export const SCALES: Scale[] = [
  {
    id: "day",
    label: "Day",
    dayWidth: 1920,
    period: (date) => until(startOfDay(date), endOfDay(date)),
    step: addDays,
    title: (date) => format(date, "EEEE, MMMM d, yyyy"),
    columns: hourColumns,
    groups: (range) =>
      cut(
        range,
        startOfDay,
        (date) => addDays(date, 1),
        (date) => format(date, "EEEE, MMMM d, yyyy"),
      ),
  },
  {
    id: "week",
    label: "Week",
    dayWidth: 160,
    period: (date) => until(startOfWeek(date), endOfWeek(date)),
    step: addWeeks,
    title: weekTitle,
    columns: dayColumns,
    groups: weekGroups,
  },
  {
    id: "month",
    label: "Month",
    dayWidth: 64,
    period: (date) => until(startOfMonth(date), endOfMonth(date)),
    step: addMonths,
    title: (date) => format(date, "MMMM yyyy"),
    columns: dayColumns,
    groups: weekGroups,
  },
  {
    id: "quarter",
    label: "Quarter",
    dayWidth: 128 / 7,
    // whole weeks, so that no column is cut
    period: (date) => until(startOfWeek(startOfQuarter(date)), endOfWeek(endOfQuarter(date))),
    step: addQuarters,
    title: (date) => format(date, "QQQ yyyy"),
    columns: (range) =>
      cut(
        range,
        startOfWeek,
        (date) => addWeeks(date, 1),
        (date) => format(date, "MMM d"),
      ),
    // a month begins with the first week that starts in it
    groups: (range) => {
      const firstWeek = (month: Date) => {
        const week = startOfWeek(month)
        return week < month ? addWeeks(week, 1) : week
      }
      const groups: Column[] = []
      for (let at = range.from; at < range.to; ) {
        const month = startOfMonth(at)
        const end = firstWeek(addMonths(month, 1))
        groups.push({ from: at, to: end > range.to ? range.to : end, label: format(at, "MMMM"), weekend: false })
        at = end
      }
      return groups
    },
  },
  {
    id: "year",
    label: "Year",
    dayWidth: 1920 / 365,
    period: (date) => until(startOfYear(date), endOfYear(date)),
    step: addYears,
    title: (date) => format(date, "yyyy"),
    columns: (range) =>
      cut(
        range,
        startOfMonth,
        (date) => addMonths(date, 1),
        (date) => format(date, "MMM"),
      ),
    groups: (range) =>
      cut(
        range,
        startOfQuarter,
        (date) => addQuarters(date, 1),
        (date) => format(date, "QQQ yyyy"),
      ),
  },
]

export const scaleOf = (id: ScaleId) => SCALES.find((scale) => scale.id === id) ?? SCALES[2]

/** The period around a date with one more on each side, kept within `limits`. */
export function rangeAround(scale: Scale, date: Date, limits: Span): Span {
  return clampRange(
    {
      from: scale.period(scale.step(date, -1)).from,
      to: scale.period(scale.step(date, 1)).to,
    },
    scale,
    limits,
  )
}

/** Adds the period before or after a range; the same range when the limit is reached. */
export function extendRange(scale: Scale, range: Span, side: "before" | "after", limits: Span): Span {
  const longer =
    side === "before"
      ? { from: scale.period(addDays(range.from, -7 * Number(scale.id === "quarter") - 1)).from, to: range.to }
      : { from: range.from, to: scale.period(addDays(range.to, 7 * Number(scale.id === "quarter"))).to }
  const next = clampRange(longer, scale, limits)
  return next.from.getTime() === range.from.getTime() && next.to.getTime() === range.to.getTime() ? range : next
}

function clampRange(range: Span, scale: Scale, limits: Span): Span {
  const first = scale.period(limits.from).from
  const last = scale.period(addDays(limits.to, -1)).to
  return { from: range.from < first ? first : range.from, to: range.to > last ? last : range.to }
}

/* ------------------------------------------------------------------ rows */

export interface TaskSummary {
  start: string
  due: string
  /** The progress of the tasks, each weighed by its days. */
  progress: number
}

/** The span and the progress of a set of tasks; none when nothing in it has dates. */
export function summaryOf(tasks: GanttTask[]): TaskSummary | undefined {
  let start = ""
  let due = ""
  let days = 0
  let done = 0
  for (const entry of tasks) {
    if (!entry.start || !entry.due) continue
    if (!start || entry.start < start) start = entry.start
    if (!due || entry.due > due) due = entry.due
    const length = daysOf(entry.start, entry.due)
    days += length
    done += length * entry.progress
  }
  return days ? { start, due, progress: Math.round(done / days) } : undefined
}

export type GanttRow =
  | { kind: "list"; id: string; list: GanttList; summary?: TaskSummary; open: boolean }
  | { kind: "task"; id: string; task: GanttTask; depth: number; summary?: TaskSummary; open: boolean; parent: boolean }

/** The rows from top to bottom: every list, its tasks, and their subtasks. Closed rows hide what is
 * under them; `shown` leaves tasks out, and keeps a parent whose subtask is shown. */
export function buildRows(lists: GanttList[], tasks: GanttTask[], closed: Set<string>, shown: (task: GanttTask) => boolean): GanttRow[] {
  const rows: GanttRow[] = []
  for (const list of lists) {
    const own = tasks.filter((entry) => entry.listId === list.id)
    const childrenOf = (id: string) => own.filter((entry) => entry.parentId === id)
    const visible = (entry: GanttTask): boolean => shown(entry) || childrenOf(entry.id).some(visible)
    const leaves = own.filter((entry) => visible(entry) && childrenOf(entry.id).length === 0)
    rows.push({ kind: "list", id: list.id, list, summary: summaryOf(leaves), open: !closed.has(list.id) })
    if (closed.has(list.id)) continue
    const add = (entry: GanttTask, depth: number) => {
      if (!visible(entry)) return
      const children = childrenOf(entry.id)
      const open = !closed.has(entry.id)
      rows.push({ kind: "task", id: entry.id, task: entry, depth, summary: summaryOf(children.filter(visible)), open, parent: children.length > 0 })
      if (open) for (const child of children) add(child, depth + 1)
    }
    for (const entry of own) if (!entry.parentId || !own.some((other) => other.id === entry.parentId)) add(entry, 0)
  }
  return rows
}

/** Drops a row between two others; `at` counts the rows above the gap. A task takes the list and the
 * parent of its new place and brings its subtasks; a list goes between lists, with all its tasks. */
export function moveRow(lists: GanttList[], tasks: GanttTask[], rows: GanttRow[], id: string, at: number) {
  const list = lists.find((entry) => entry.id === id)
  if (list) {
    const before = rows.slice(at).find((row) => row.kind === "list")
    if (before?.id === id) return { lists, tasks }
    const rest = lists.filter((entry) => entry.id !== id)
    rest.splice(before ? rest.findIndex((entry) => entry.id === before.id) : rest.length, 0, list)
    return { lists: rest, tasks }
  }

  const family = withSubtasks(tasks, id)
  const moved = tasks.find((entry) => entry.id === id)
  const above = rows.slice(0, at).findLast((row) => !family.has(row.id))
  if (!moved || !above) return { lists, tasks }
  let listId = above.id
  let parentId: string | undefined
  if (above.kind === "task") {
    listId = above.task.listId
    parentId = above.parent && above.open ? above.id : above.task.parentId
  }
  const next = rows.slice(at).find((row) => !family.has(row.id))
  const sibling = next?.kind === "task" && next.task.listId === listId && next.task.parentId === parentId ? next.id : undefined
  const rest = tasks
    .filter((entry) => entry.id !== id)
    .map((entry) => (family.has(entry.id) ? { ...entry, listId } : entry))
  rest.splice(sibling ? rest.findIndex((entry) => entry.id === sibling) : rest.length, 0, { ...moved, listId, parentId })
  return { lists, tasks: rest }
}

/** Where `moveRow` has to drop a row so that it goes one place up or down. A row passes what is under
 * it as well, and a list passes whole lists. */
export function keyTarget(rows: GanttRow[], id: string, by: 1 | -1) {
  const level = (row: GanttRow) => (row.kind === "list" ? -1 : row.depth)
  const at = rows.findIndex((row) => row.id === id)
  const endOf = (from: number) => {
    const end = rows.findIndex((row, index) => index > from && level(row) <= level(rows[from]))
    return end < 0 ? rows.length : end
  }
  const isList = rows[at].kind === "list"
  if (by < 0) return isList ? Math.max(0, rows.slice(0, at).findLastIndex((row) => row.kind === "list")) : at - 1
  const end = endOf(at)
  return end === rows.length ? end : isList ? endOf(end) : end + 1
}

/** A task and everything under it. */
export function withSubtasks(tasks: GanttTask[], id: string): Set<string> {
  const ids = new Set([id])
  for (let size = 0; size !== ids.size; ) {
    size = ids.size
    for (const entry of tasks) if (entry.parentId && ids.has(entry.parentId)) ids.add(entry.id)
  }
  return ids
}

/* ------------------------------------------------------------------ table */

export type ColumnId = "status" | "assignee" | "due" | "priority" | "updated"

export const COLUMNS: { id: ColumnId; label: string; width: number }[] = [
  { id: "status", label: "Status", width: 96 },
  { id: "assignee", label: "Assignee", width: 72 },
  { id: "due", label: "Due date", width: 72 },
  { id: "priority", label: "Priority", width: 96 },
  { id: "updated", label: "Updated", width: 84 },
]

export const NAME_WIDTH = 216
/** The room for the grip, which goes away when the rows cannot be reordered. */
export const GRIP_WIDTH = 14
/** The button of a row, and the room under the button of the column menu. */
const END_WIDTH = 64

export const tableWidth = (columns: Set<ColumnId>) =>
  COLUMNS.reduce((sum, column) => sum + (columns.has(column.id) ? column.width : 0), NAME_WIDTH + END_WIDTH)
