import {
  ActivityIcon,
  CircleAlertIcon,
  MessageSquareIcon,
  RocketIcon,
  ShieldAlertIcon,
  SparklesIcon,
  StarIcon,
  ThumbsUpIcon,
  UserPlusIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react"

import { CalendarIcon, CircleCheckIcon, CreditCardIcon, LinkIcon, SmileIcon } from "./icons"

export type Tone = "amber" | "violet" | "green" | "red"

export interface Notification {
  id: string
  title: string
  description: string
  time: string
  unread?: boolean
  /** Leads the row; a row with an `actor` shows their initials instead. */
  icon?: { icon: LucideIcon; tone: Tone }
  /** Who did it: a link in front of the title. */
  actor?: { handle: string; name: string }
  /** What it is about: a link behind the title. */
  subject?: string
  /** A short figure at the right of the title. */
  figure?: string
  /** The first few people, and how many more there are. */
  people?: { names: readonly string[]; more: number }
  /** Stars out of five. */
  rating?: number
  event?: { date: string; hours: string }
  file?: { name: string; size: string }
  progress?: { value: number; tone: Tone }
  /** The first one is the main action. */
  actions?: readonly string[]
  tag?: { label: string; value: string; tone: Tone }
}

export const EXAMPLE_NOTIFICATIONS: readonly Notification[] = [
  {
    id: "mention",
    actor: { handle: "adam_keller", name: "Adam Keller" },
    title: "mentioned you in",
    subject: "#PR-1024",
    description: '"Can you review the changes?"',
    time: "2m ago",
  },
  {
    id: "approval",
    unread: true,
    icon: { icon: CircleCheckIcon, tone: "amber" },
    title: "Pending approval",
    description: "Design System v2.0 release requires your approval before deployment.",
    actions: ["Approve", "Review"],
    time: "5m ago",
    tag: { label: "Priority", value: "High", tone: "amber" },
  },
  {
    id: "file",
    unread: true,
    actor: { handle: "max_frey", name: "Max Frey" },
    title: "shared",
    description: "Project Timeline",
    file: { name: "project-plan.pdf", size: "2mb" },
    time: "15m ago",
  },
  {
    id: "task",
    unread: true,
    icon: { icon: CircleCheckIcon, tone: "violet" },
    title: "Task assigned to you",
    description: "Implement user authentication flow for the mobile app.",
    time: "30m ago",
    tag: { label: "Due", value: "Tomorrow", tone: "red" },
  },
  {
    id: "joined",
    icon: { icon: UsersIcon, tone: "green" },
    title: "4 people joined your workspace",
    description: "Adam, Mika, Simon and Tomas just joined Tidal HQ.",
    people: { names: ["Adam Keller", "Mika Lund", "Simon Voss"], more: 1 },
    time: "45m ago",
  },
  {
    id: "reactions",
    icon: { icon: SmileIcon, tone: "violet" },
    title: "Reactions on your comment",
    figure: "+5",
    description: "Adam and 2 others reacted to your comment in #design-system.",
    people: { names: ["Adam Keller", "Max Frey"], more: 1 },
    time: "1h ago",
  },
  {
    id: "review",
    actor: { handle: "simon", name: "Simon Voss" },
    title: "New review received",
    description: "Simon left a review on Design System v2.0.",
    rating: 4,
    time: "2h ago",
  },
  {
    id: "event",
    icon: { icon: CalendarIcon, tone: "violet" },
    title: "Upcoming event reminder",
    description: "Design system review with the product team.",
    event: { date: "Mar 3, 2026", hours: "10:00 - 11:00 AM" },
    actions: ["Join", "Decline"],
    time: "3h ago",
    tag: { label: "Where", value: "Google Meet", tone: "violet" },
  },
  {
    id: "invitation",
    icon: { icon: UserPlusIcon, tone: "violet" },
    title: "Team Invitation",
    description: "Iona invited you to join Tidal HQ.",
    actions: ["Accept", "Decline"],
    time: "1h ago",
  },
  {
    id: "connected",
    icon: { icon: LinkIcon, tone: "green" },
    title: "Slack connected",
    description: "Your Slack workspace is now synced with notifications.",
    time: "2h ago",
  },
  {
    id: "payment",
    icon: { icon: CreditCardIcon, tone: "violet" },
    title: "Payment processed",
    figure: "$49.00",
    description: "Your monthly subscription was renewed.",
    time: "3h ago",
  },
  {
    id: "milestone",
    icon: { icon: StarIcon, tone: "green" },
    title: "Monthly milestone reached!",
    description: "100 of 100 tasks completed this month. Outstanding work!",
    progress: { value: 100, tone: "green" },
    time: "4h ago",
    tag: { label: "Goal", value: "100 tasks", tone: "green" },
  },
  {
    id: "sign-in",
    icon: { icon: ShieldAlertIcon, tone: "red" },
    title: "New sign-in detected",
    description: "We noticed a new login from Mac OS, Chrome.",
    time: "Yesterday",
  },
  {
    id: "feedback",
    icon: { icon: ThumbsUpIcon, tone: "violet" },
    title: "Feedback requested",
    description: "How was your experience with the new dashboard?",
    actions: ["Rate", "Later"],
    time: "Yesterday",
  },
  {
    id: "copilot",
    icon: { icon: SparklesIcon, tone: "amber" },
    title: "Introducing AI Copilot",
    description: "Generate code, fix bugs, and write tests faster with our new AI assistant.",
    time: "2 days ago",
  },
  {
    id: "comment",
    icon: { icon: MessageSquareIcon, tone: "violet" },
    title: "New comment on Issue #84",
    description: '"I think we should prioritize this for the next sprint..."',
    time: "3 days ago",
  },
  {
    id: "deployment",
    icon: { icon: RocketIcon, tone: "green" },
    title: "Deployment successful",
    description: "Production branch deployed to Vercel.",
    time: "4 days ago",
    tag: { label: "Env", value: "Production", tone: "green" },
  },
  {
    id: "quota",
    icon: { icon: ActivityIcon, tone: "amber" },
    title: "API usage at 80%",
    description: "You've used 80% of your monthly API quota.",
    progress: { value: 80, tone: "amber" },
    time: "5 days ago",
  },
  {
    id: "maintenance",
    icon: { icon: CircleAlertIcon, tone: "violet" },
    title: "Scheduled maintenance",
    description: "We'll be performing maintenance on Feb 28, 2026 at 2:00 AM UTC.",
    time: "1 week ago",
  },
]
