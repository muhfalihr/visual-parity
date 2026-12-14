import * as React from "react"
import { format, parseISO } from "date-fns"
import { CalendarIcon } from "lucide-react"

import {
  colorOf,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
  TASK_COLORS,
  toDay,
  type GanttList,
  type GanttMember,
  type GanttTask,
  type TaskDraft,
  type TaskPriority,
  type TaskStatus,
} from "@/blocks/gantt-1/gantt-model"
import { MemberAvatar, PriorityFlag, StatusDot } from "@/blocks/gantt-1/parts"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

/** A label stands one pixel lower than its line would put it, without moving the field under it. */
const LABEL = "mt-px -mb-px leading-5"

/** The form of a task. Its fields start from `initial`, so each opening mounts it anew. */
export function TaskForm({
  task,
  initial,
  lists,
  members,
  candidates,
  onSave,
  onDelete,
  onClose,
}: {
  /** The task that is edited; none for a new one. */
  task?: GanttTask
  initial: TaskDraft
  lists: GanttList[]
  members: GanttMember[]
  /** The tasks this one can wait for. */
  candidates: GanttTask[]
  onSave: (draft: TaskDraft) => void
  onDelete?: () => void
  onClose: () => void
}) {
  const [draft, setDraft] = React.useState(initial)
  const id = React.useId()
  const locked = task?.locked
  const set = (change: Partial<TaskDraft>) => setDraft((current) => ({ ...current, ...change }))

  return (
    <form
      className="contents"
      onSubmit={(event) => {
        event.preventDefault()
        onSave({ ...draft, name: draft.name.trim() || "Untitled" })
      }}
    >
      <DialogHeader>
        <DialogTitle>{task ? "Edit Task" : "New Task"}</DialogTitle>
        <DialogDescription>{task ? "Update the task details below." : "Fill in the details for the new task."}</DialogDescription>
      </DialogHeader>
      <div className="mt-1 -mb-1 flex flex-col gap-4">
        <Field className="gap-1">
          <FieldLabel className={LABEL} htmlFor={`${id}-title`}>Title</FieldLabel>
          <Input
            id={`${id}-title`}
            autoFocus
            autoComplete="off"
            placeholder="Task title"
            disabled={locked}
            value={draft.name}
            onChange={(event) => set({ name: event.target.value })}
          />
        </Field>
        {!task && (
          <Choice label="List" value={draft.listId} options={lists.map((list) => ({ value: list.id, label: list.name }))} onChange={(listId) => set({ listId })} />
        )}
        <Choice
          label="Status"
          value={draft.status}
          options={STATUS_OPTIONS}
          disabled={locked}
          icon={(status: TaskStatus) => <StatusDot status={status} />}
          onChange={(status) => set({ status })}
        />
        <Choice
          label="Priority"
          value={draft.priority}
          options={PRIORITY_OPTIONS}
          disabled={locked}
          icon={(priority: TaskPriority) => <PriorityFlag priority={priority} />}
          onChange={(priority) => set({ priority })}
        />
        <Chips
          label="Assignee"
          placeholder="Add assignees..."
          empty="No people found."
          side="bottom"
          itemSpace="6px"
          items={members}
          disabled={locked}
          value={members.filter((member) => draft.assignees.includes(member.id))}
          onChange={(people) => set({ assignees: people.map((member) => member.id) })}
          chip={(member) => (
            <>
              <MemberAvatar member={member} className="size-4 text-[7px]" />
              {member.name}
            </>
          )}
          item={(member) => (
            <>
              <MemberAvatar member={member} className="size-6 text-[9px]" />
              <span className="flex flex-col">
                <span className="leading-snug font-medium">{member.name}</span>
                <span className="text-xs text-muted-foreground">{member.role}</span>
              </span>
            </>
          )}
        />
        <Chips
          label="Depends on"
          placeholder="Add predecessors..."
          empty="No tasks found."
          side="top"
          itemSpace="5px"
          items={candidates}
          disabled={locked}
          value={candidates.filter((other) => draft.dependsOn.includes(other.id))}
          onChange={(tasks) => set({ dependsOn: tasks.map((other) => other.id) })}
          chip={(other) => (
            <>
              <span className="size-2 rounded-full" style={{ background: colorOf(other.color) }} />
              {other.name}
            </>
          )}
          item={(other) => (
            <>
              <span className="ml-[5px] size-2 rounded-full" style={{ background: colorOf(other.color) }} />
              <span className="font-medium">{other.name}</span>
            </>
          )}
        />
        <div className="grid grid-cols-2 gap-3">
          {/* the due day never comes before the start */}
          <DayField
            label="Start"
            value={draft.start}
            disabled={locked}
            onChange={(start) => set({ start, due: !draft.due || draft.due < start ? start : draft.due })}
          />
          <DayField label="Due" value={draft.due} disabled={locked} onChange={(due) => set({ due, start: !draft.start || draft.start > due ? due : draft.start })} />
        </div>
        <div className="flex h-7 items-center justify-between">
          <span id={`${id}-color`} className="text-sm leading-none font-medium">
            Color
          </span>
          <div role="radiogroup" aria-labelledby={`${id}-color`} className="flex gap-1.5">
            {TASK_COLORS.map((color) => (
              <input
                key={color}
                type="radio"
                name={`${id}-color`}
                aria-label={color}
                disabled={locked}
                checked={draft.color === color}
                onChange={() => set({ color })}
                style={{ background: colorOf(color) }}
                className="g1-swatch size-5 cursor-pointer appearance-none rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-default"
              />
            ))}
          </div>
        </div>
      </div>
      <DialogFooter>
        {task && onDelete && (
          <Button type="button" variant="outline" disabled={locked} onClick={onDelete} className="text-destructive hover:text-destructive sm:mr-auto">
            Delete Task
          </Button>
        )}
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" disabled={locked}>
          Save
        </Button>
      </DialogFooter>
    </form>
  )
}

function Choice<Value extends string>({
  label,
  value,
  options,
  icon,
  disabled,
  onChange,
}: {
  label: string
  value: Value
  options: { value: Value; label: string }[]
  icon?: (value: Value) => React.ReactNode
  disabled?: boolean
  onChange: (value: Value) => void
}) {
  const id = React.useId()
  return (
    <Field className="gap-1">
      <FieldLabel className={LABEL} htmlFor={id}>{label}</FieldLabel>
      <Select value={value} items={options} disabled={disabled} onValueChange={(next) => next && onChange(next as Value)}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue>
            {(current: Value) => (
              <span className="flex items-center gap-2">
                {icon?.(current)}
                {options.find((option) => option.value === current)?.label}
              </span>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {icon?.(option.value)}
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}

/** A field that holds several things as chips, and finds more of them as one types. */
function Chips<Item extends { id: string; name: string }>({
  label,
  placeholder,
  empty,
  side,
  itemSpace,
  items,
  value,
  disabled,
  chip,
  item,
  onChange,
}: {
  label: string
  placeholder: string
  empty: string
  /** Where the list opens when there is room. */
  side: "top" | "bottom"
  /** The room above and under the content of an item. */
  itemSpace: string
  items: Item[]
  value: Item[]
  disabled?: boolean
  chip: (item: Item) => React.ReactNode
  item: (item: Item) => React.ReactNode
  onChange: (value: Item[]) => void
}) {
  const anchor = useComboboxAnchor()
  const id = React.useId()
  return (
    <Field className="gap-1">
      <FieldLabel className={LABEL} htmlFor={id}>{label}</FieldLabel>
      <Combobox
        multiple
        items={items}
        value={value}
        disabled={disabled}
        onValueChange={onChange}
        itemToStringLabel={(entry: Item) => entry.name}
        isItemEqualToValue={(entry: Item, other: Item) => entry.id === other.id}
      >
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(entries: Item[]) => (
              <>
                {entries.map((entry) => (
                  <ComboboxChip key={entry.id} aria-label={entry.name} className="gap-1.5">
                    {chip(entry)}
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput id={id} placeholder={placeholder} disabled={disabled} />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor} side={side} style={{ "--item-space": itemSpace } as React.CSSProperties}>
          <ComboboxEmpty>{empty}</ComboboxEmpty>
          <ComboboxList>
            {(entry: Item) => (
              <ComboboxItem key={entry.id} value={entry} className="py-(--item-space) leading-snug">
                {item(entry)}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}

function DayField({ label, value, disabled, onChange }: { label: string; value?: string; disabled?: boolean; onChange: (day: string) => void }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  const date = value ? parseISO(value) : undefined
  return (
    <Field className="gap-1">
      <FieldLabel className={LABEL} htmlFor={id}>{label}</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger id={id} disabled={disabled} render={<Button type="button" variant="outline" />} className="justify-start">
          <CalendarIcon className="text-muted-foreground" />
          {date ? format(date, "MMM d, yyyy") : <span className="text-muted-foreground">Pick a date</span>}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-0">
          <Calendar
            mode="single"
            required
            selected={date}
            defaultMonth={date}
            onSelect={(day) => {
              onChange(toDay(day))
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </Field>
  )
}

/** The form that names a list, new or old. */
export function ListForm({ name, onSave, onClose }: { name?: string; onSave: (name: string) => void; onClose: () => void }) {
  const [value, setValue] = React.useState(name ?? "")
  const id = React.useId()
  return (
    <form
      className="contents"
      onSubmit={(event) => {
        event.preventDefault()
        onSave(value.trim() || "Untitled")
      }}
    >
      <DialogHeader>
        <DialogTitle>{name === undefined ? "New List" : "Rename List"}</DialogTitle>
        <DialogDescription>{name === undefined ? "Create a new task list." : "Update the list name."}</DialogDescription>
      </DialogHeader>
      <Field className="mt-1 gap-1">
        <FieldLabel className={LABEL} htmlFor={id}>Name</FieldLabel>
        <Input id={id} autoFocus autoComplete="off" placeholder="List name" value={value} onChange={(event) => setValue(event.target.value)} />
      </Field>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">{name === undefined ? "Create" : "Save"}</Button>
      </DialogFooter>
    </form>
  )
}
