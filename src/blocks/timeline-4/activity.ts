export type Tone = "violet" | "red" | "amber" | "strong" | "plain"

export interface ActivityFile {
  name: string
  size: string
}

export interface Activity {
  id: string
  actor: string
  /** People show their initials on the line, teams a dot. */
  team?: boolean
  verb: string
  subject: string
  description?: string
  files?: readonly ActivityFile[]
  /** Everyone who takes part: the first three are shown, the rest is behind a button. */
  participants?: readonly string[]
  event?: { date: string; hours: string }
  message?: string
  badges?: readonly { label: string; icon: "tasks" | "sprint"; tone: Tone }[]
  /** Percentage, 0 to 100. */
  progress?: number
  time: string
  tag: { label: string; value: string; tone: Tone }
  /** Stars out of five. */
  rating?: number
  /** The first item of the row's menu. */
  open: string
}

export const EXAMPLE_ACTIVITY: readonly Activity[] = [
  {
    id: "launch",
    actor: "Kira Cole",
    verb: "shared",
    subject: "Launch Timeline",
    description: "Uploaded the launch packet with milestone dates and planning files.",
    files: [
      { name: "timeline.pdf", size: "2 MB" },
      { name: "scope-notes.csv", size: "9 KB" },
    ],
    time: "2 min ago",
    tag: { label: "Files", value: "2", tone: "violet" },
    rating: 4,
    open: "Open Shared Files",
  },
  {
    id: "roadmap",
    actor: "Product Operations",
    team: true,
    verb: "scheduled",
    subject: "Roadmap Review",
    description: "Confirmed the roadmap review agenda with product, design, and engineering leads.",
    participants: ["Noor Sato", "Tomas Lang", "Marta Chen", "Yara Park", "Simon Lund"],
    event: { date: "Today", hours: "10:00 - 11:00 AM" },
    time: "23 min ago",
    tag: { label: "Room", value: "Huddle", tone: "violet" },
    open: "Open Meeting Notes",
  },
  {
    id: "campaign",
    actor: "Clara Roth",
    verb: "mentioned you in",
    subject: "Partner Campaign",
    message: "@Tara, can you update the partner guidelines?",
    time: "1 hour ago",
    tag: { label: "Thread", value: "Open", tone: "strong" },
    open: "Open Partner Campaign",
  },
  {
    id: "specs",
    actor: "Task Management",
    team: true,
    verb: "assigned you",
    subject: "Update Project Specs",
    description: "Added a task to revise project specs, acceptance criteria, and delivery notes.",
    time: "1 day ago",
    tag: { label: "Due", value: "Tomorrow", tone: "red" },
    open: "Open Update Project Specs",
  },
  {
    id: "sprint",
    actor: "Engineering Team",
    team: true,
    verb: "started sprint",
    subject: "Backend Optimization",
    description: "Opened API latency sprint work with schema cleanup and queue tuning.",
    badges: [
      { label: "3 Tasks In Progress", icon: "tasks", tone: "amber" },
      { label: "Sprint 18", icon: "sprint", tone: "plain" },
    ],
    progress: 68,
    time: "2 days ago",
    tag: { label: "Focus", value: "API", tone: "plain" },
    open: "Open Sprint Board",
  },
]
