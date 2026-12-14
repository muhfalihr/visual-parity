import { FlagIcon } from "lucide-react"

import type { GanttMember, TaskPriority, TaskStatus } from "@/blocks/gantt-1/gantt-model"

const STATUS_FILL: Record<TaskStatus, string> = {
  todo: "border-2 border-muted-foreground/40",
  progress: "bg-blue-500",
  review: "bg-amber-500",
  done: "bg-emerald-500",
}

const PRIORITY_INK: Record<TaskPriority, string> = {
  urgent: "text-destructive",
  high: "text-amber-500",
  normal: "text-blue-500",
  low: "text-muted-foreground",
}

export function StatusDot({ status, className = "" }: { status: TaskStatus; className?: string }) {
  return <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${STATUS_FILL[status]} ${className}`} />
}

export function PriorityFlag({ priority, className = "size-3.5" }: { priority: TaskPriority; className?: string }) {
  return <FlagIcon aria-hidden="true" className={`shrink-0 ${PRIORITY_INK[priority]} ${className}`} />
}

/** The initials of a person, in a circle of the person's own colour. */
export function MemberAvatar({ member, className = "size-5 text-[8px]" }: { member: GanttMember; className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ background: member.tint }}
      className={`flex shrink-0 items-center justify-center rounded-full leading-none font-semibold text-white ${className}`}
    >
      {member.initials}
    </span>
  )
}

/** Stands where a person would be. */
export function NoMember({ className = "size-5" }: { className?: string }) {
  return <span aria-hidden="true" className={`shrink-0 rounded-full border border-dashed border-muted-foreground/40 ${className}`} />
}

/** A ring that fills with the progress, 0 to 100. */
export function ProgressRing({ value }: { value: number }) {
  const length = 2 * Math.PI * 6
  return (
    <svg viewBox="0 0 14 14" className="size-3.5 -rotate-90 text-primary" fill="none" strokeWidth={2} aria-hidden="true">
      <circle cx="7" cy="7" r="6" stroke="currentColor" className="text-border" />
      <circle cx="7" cy="7" r="6" stroke="currentColor" strokeDasharray={`${(value / 100) * length} ${length}`} />
    </svg>
  )
}
