import {
  BarChart3Icon,
  BotIcon,
  DatabaseIcon,
  MessageSquareIcon,
  PlayIcon,
  SettingsIcon,
  WrenchIcon,
  type LucideIcon,
} from "lucide-react"

/** A row of the workspace navigation. A row with `links` opens them under itself. */
export interface ConsoleNavItem {
  id: string
  label: string
  icon: LucideIcon
  links?: readonly string[]
}

/** A project of the workspace. The ring beside its name shows how much of its budget is used. */
export interface ConsoleProject {
  id: string
  label: string
  /** Colour of the ring, as a CSS colour. */
  tone: string
  /** Share of the ring that is drawn in `tone`, from 0 to 1. */
  used: number
}

export interface ConsoleUser {
  name: string
  /** Name of the workspace shown under the user's name. */
  workspace: string
}

export interface ConsoleData {
  /** Name beside the mark in the sidebar. */
  brand: string
  user: ConsoleUser
  nav: readonly ConsoleNavItem[]
  projects: readonly ConsoleProject[]
  spending: {
    title: string
    description: string
    /** Share of the limit that is used, from 0 to 1. */
    used: number
  }
  /** Other organizations of the account, after the workspace's own; `tone` is the gradient of
   * their mark: three stops. */
  organizations?: readonly { name: string; tone: readonly [string, string, string] }[]
  /** Notifications behind the bell, newest first. */
  notifications?: readonly ConsoleNotification[]
}

/** The marks that stand beside a notification which is not about one person. */
export type ConsoleNoticeIcon =
  | "check"
  | "users"
  | "smile"
  | "calendar"
  | "user-plus"
  | "link"
  | "card"
  | "star"
  | "shield-alert"
  | "thumbs-up"
  | "sparkles"
  | "message"
  | "rocket"
  | "activity"
  | "alert"

/** A colour of the console palette, by name. */
export type ConsoleTone = "violet" | "amber" | "green" | "red"

export interface ConsoleNotification {
  id: string
  /** What stands at the left: a member's initials, or a mark in a colour. */
  lead: { initials: string; tone: string } | { icon: ConsoleNoticeIcon; tone: ConsoleTone }
  /** The first line, in runs; a run is emphasized unless it is `quiet`, or in the link colour
   * when it is `link`. */
  title: readonly { text: string; quiet?: boolean; link?: boolean }[]
  /** A short pill at the end of the first line: an emoji with a count, or an amount. */
  badge?: string
  /** The explanation under the first line. */
  text?: string
  /** A quoted message of its own under the first line. */
  quote?: string
  /** A rating drawn as filled and empty stars. */
  rating?: { of: number; out: number }
  /** Two buttons: the first one is filled. */
  actions?: readonly [string, string]
  /** Members shown as a row of overlapping initials, the last one counting the rest. */
  stack?: readonly { initials: string; tone: string }[]
  more?: number
  /** A file to download: its name, its size, and whether the download has a cell of its own. */
  file?: { name: string; size: string }
  /** When an event takes place. */
  event?: { date: string; time: string }
  /** How full a meter is, from 0 to 1. */
  meter?: number
  /** The label and the coloured value that follow the time. */
  meta?: { label: string; value: string; tone: ConsoleTone }
  when: string
  /** Whether the notification has not been read yet. */
  unread?: boolean
}

/** The navigation as the reference shows it. */
export const demoConsole: ConsoleData = {
  brand: "Kova",
  user: { name: "Umi Farid", workspace: "Atlas" },
  nav: [
    {
      id: "agents",
      label: "Agents",
      icon: BotIcon,
      links: ["My Agents", "Templates", "Deployed"],
    },
    {
      id: "threads",
      label: "Threads",
      icon: MessageSquareIcon,
      links: ["Recent", "Pinned", "Archived"],
    },
    { id: "tools", label: "Tools", icon: WrenchIcon, links: ["Integrations", "Custom Tools", "API Keys"] },
    {
      id: "knowledge",
      label: "Knowledge",
      icon: DatabaseIcon,
      links: ["Files", "Web Search", "Memory"],
    },
    { id: "runs", label: "Runs", icon: PlayIcon, links: ["Active", "Scheduled", "History"] },
    { id: "analytics", label: "Analytics", icon: BarChart3Icon },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ],
  projects: [
    { id: "design-system", label: "Design System", tone: "#2b7fff", used: 0.75 },
    { id: "api-integration", label: "API Integration", tone: "#8e51ff", used: 0.5 },
    { id: "mobile-app", label: "Mobile App", tone: "#00bc7d", used: 0.925 },
    { id: "analytics-dashboard", label: "Analytics Dashboard", tone: "#ff6900", used: 0.35 },
    { id: "auth-module", label: "Auth Module", tone: "#ff2056", used: 0.65 },
  ],
  spending: {
    title: "Spending Limit",
    description: "Consumption and balance will be reset at the end of the month",
    used: 0.82,
  },
  organizations: [
    { name: "Relay", tone: ["#0ea8ea", "#06b4d3", "#10bc82"] },
    { name: "Orbit", tone: ["#fb7217", "#f49e0b", "#85cb17"] },
  ],
  notifications: [
    {
      id: "n1",
      lead: { initials: "DW", tone: "#b83280" },
      title: [
        { text: "@dewi_wijaya" },
        { text: " mentioned you in ", quiet: true },
        { text: "#PR-1024", link: true },
      ],
      quote: '"Can you review the changes?"',
      when: "2m ago",
    },
    {
      id: "n2",
      lead: { icon: "check", tone: "amber" },
      title: [{ text: "Pending approval" }],
      text: "Design System v2.0 release requires your approval before deployment.",
      actions: ["Approve", "Review"],
      meta: { label: "Priority", value: "High", tone: "amber" },
      when: "5m ago",
      unread: true,
    },
    {
      id: "n3",
      lead: { initials: "SR", tone: "#1d4ed8" },
      title: [{ text: "@siti_ramli" }, { text: " shared", quiet: true }],
      text: "Project Timeline",
      file: { name: "project-plan.pdf", size: "2mb" },
      when: "15m ago",
      unread: true,
    },
    {
      id: "n4",
      lead: { icon: "check", tone: "violet" },
      title: [{ text: "Task assigned to you" }],
      text: "Implement user authentication flow for the mobile app.",
      meta: { label: "Due", value: "Tomorrow", tone: "red" },
      when: "30m ago",
      unread: true,
    },
    {
      id: "n5",
      lead: { icon: "users", tone: "green" },
      title: [{ text: "4 people joined your workspace" }],
      text: "Rani, Yoga, Dina and Bagus just joined Kova Pro.",
      stack: [
        { initials: "RW", tone: "#b83280" },
        { initials: "YP", tone: "#475569" },
        { initials: "DN", tone: "#7c3aed" },
      ],
      more: 1,
      when: "45m ago",
      unread: true,
    },
    {
      id: "n6",
      lead: { icon: "smile", tone: "violet" },
      title: [{ text: "Reactions on your comment" }],
      badge: "👍 5",
      text: "Rani and 2 others reacted to your comment in #design-system.",
      stack: [
        { initials: "RW", tone: "#b83280" },
        { initials: "BP", tone: "#0e7490" },
      ],
      more: 1,
      when: "1h ago",
    },
    {
      id: "n7",
      lead: { initials: "WL", tone: "#7c3aed" },
      title: [{ text: "@wulan" }, { text: " New review received" }],
      text: "Wulan left a review on Design System v2.0.",
      rating: { of: 4, out: 5 },
      when: "2h ago",
    },
    {
      id: "n8",
      lead: { icon: "calendar", tone: "violet" },
      title: [{ text: "Upcoming event reminder" }],
      text: "Design system review with the product team.",
      event: { date: "Mar 3, 2026", time: "10:00 to 11:00 AM" },
      actions: ["Join", "Decline"],
      meta: { label: "Where", value: "Video call", tone: "violet" },
      when: "3h ago",
      unread: true,
    },
    {
      id: "n9",
      lead: { icon: "user-plus", tone: "violet" },
      title: [{ text: "Team Invitation" }],
      text: "Arif invited you to join Kova Pro.",
      actions: ["Accept", "Decline"],
      when: "1h ago",
    },
    {
      id: "n10",
      lead: { icon: "link", tone: "green" },
      title: [{ text: "Chat connected" }],
      text: "Your chat workspace is now synced with notifications.",
      when: "2h ago",
    },
    {
      id: "n11",
      lead: { icon: "card", tone: "violet" },
      title: [{ text: "Payment processed" }],
      badge: "$49.00",
      text: "Your monthly subscription was renewed.",
      when: "3h ago",
    },
    {
      id: "n12",
      lead: { icon: "star", tone: "green" },
      title: [{ text: "Monthly milestone reached!" }],
      text: "100 of 100 tasks completed this month. Outstanding work!",
      meter: 1,
      meta: { label: "Goal", value: "100 tasks", tone: "green" },
      when: "4h ago",
    },
    {
      id: "n13",
      lead: { icon: "shield-alert", tone: "red" },
      title: [{ text: "New sign-in detected" }],
      text: "We noticed a new login from a new device.",
      when: "Yesterday",
    },
    {
      id: "n14",
      lead: { icon: "thumbs-up", tone: "violet" },
      title: [{ text: "Feedback requested" }],
      text: "How was your experience with the new dashboard?",
      actions: ["Rate", "Later"],
      when: "Yesterday",
    },
    {
      id: "n15",
      lead: { icon: "sparkles", tone: "amber" },
      title: [{ text: "Introducing AI Copilot" }],
      text: "Generate code, fix bugs, and write tests faster with our new AI assistant.",
      when: "2 days ago",
    },
    {
      id: "n16",
      lead: { icon: "message", tone: "violet" },
      title: [{ text: "New comment on Issue #84" }],
      quote: '"I think we should prioritize this for the next sprint..."',
      when: "3 days ago",
    },
    {
      id: "n17",
      lead: { icon: "rocket", tone: "green" },
      title: [{ text: "Deployment successful" }],
      text: "Production branch deployed to the cloud.",
      meta: { label: "Env", value: "Production", tone: "green" },
      when: "4 days ago",
    },
    {
      id: "n18",
      lead: { icon: "activity", tone: "amber" },
      title: [{ text: "API usage at 80%" }],
      text: "You've used 80% of your monthly API quota.",
      meter: 0.8,
      when: "5 days ago",
    },
    {
      id: "n19",
      lead: { icon: "alert", tone: "violet" },
      title: [{ text: "Scheduled maintenance" }],
      text: "We'll be performing maintenance on Feb 28, 2026 at 2:00 AM UTC.",
      when: "1 week ago",
    },
  ],
}

/** The first letters of the words of a name, for the avatar of a person without a picture. */
export const initialsOf = (name: string) =>
  name
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
