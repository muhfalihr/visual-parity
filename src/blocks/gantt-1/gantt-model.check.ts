// The sums of the timeline that no picture shows. Run it with: node src/blocks/gantt-1/gantt-model.check.ts
import { buildRows, daysBetween, extendRange, GANTT_LISTS, GANTT_TASKS, keyTarget, moveRow, rangeAround, SCALES, scaleOf, summaryOf, toDay } from "./gantt-model.ts"

function same(what: string, got: unknown, want: unknown) {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`)
}

const rows = buildRows(GANTT_LISTS, GANTT_TASKS, new Set(), () => true)
const [first, second] = GANTT_LISTS
const namesIn = (tasks: typeof GANTT_TASKS) => buildRows(GANTT_LISTS, tasks, new Set(), () => true).map((row) => row.id)

// the figures that the reference shows
same("progress of the lists and the parent", rows.flatMap((row) => row.summary?.progress ?? []), [49, 27, 21])
same("tasks without dates have no summary", summaryOf([{ ...GANTT_TASKS[0], start: undefined }]), undefined)

// the days of a range are laid out without gaps, also over the change to and from summer time
const limits = { from: new Date(2020, 0, 1), to: new Date(2033, 0, 1) }
for (const scale of SCALES) {
  const range = rangeAround(scale, new Date(2026, 6, 19), limits)
  for (const spans of [scale.columns(range), scale.groups(range)]) {
    same(`${scale.id}: starts with the range`, toDay(spans[0].from), toDay(range.from))
    spans.slice(1).forEach((span, index) => same(`${scale.id}: column ${index + 1} follows`, +span.from, +spans[index].to))
    same(`${scale.id}: ends with the range`, +spans.at(-1)!.to, +range.to)
  }
  const longer = extendRange(scale, range, "after", limits)
  if (!(longer.to > range.to) || longer.from !== range.from) throw new Error(`${scale.id}: the range did not grow at its end`)
}
same("the range stops at the limits", extendRange(scaleOf("year"), limits, "before", limits).from.getFullYear(), 2020)
same("a day is one day long", daysBetween(new Date(2026, 2, 28), new Date(2026, 2, 30)), 2)

// moving rows, with the pointer and with the arrow keys
const byKey = (id: string, by: 1 | -1) => moveRow(GANTT_LISTS, GANTT_TASKS, rows, id, keyTarget(rows, id, by))
const ids = rows.map((row) => row.id)
const parent = rows.find((row) => row.kind === "task" && row.parent)!
same("a list moves over the next one", byKey(first.id, 1).lists.map((list) => list.id), [second.id, first.id])
same("and back", byKey(second.id, -1).lists.map((list) => list.id), [second.id, first.id])
same("the last list stays", byKey(second.id, 1).lists, GANTT_LISTS)
same("two keys undo each other", namesIn(byKey(ids[1], 1).tasks).slice(0, 3), [ids[0], ids[2], ids[1]])
const moved = byKey(parent.id, 1)
same("a parent keeps its subtasks", moved.tasks.filter((task) => task.parentId === parent.id).length, GANTT_TASKS.filter((task) => task.parentId === parent.id).length)
same("and goes past the row after them", namesIn(moved.tasks).indexOf(parent.id), ids.indexOf(parent.id) + 1)
same("a task dropped in another list joins it", moveRow(GANTT_LISTS, GANTT_TASKS, rows, ids[1], ids.length).tasks.at(-1)?.listId, second.id)

console.log("gantt-model: all checks passed")
