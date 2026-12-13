import {
  BlocksIcon,
  CalendarDaysIcon,
  CreditCardIcon,
  DatabaseIcon,
  MessagesSquareIcon,
  SendIcon,
  SparklesIcon,
  type LucideIcon,
} from "lucide-react"

export type AppStatus = "connected" | "available" | "preview"

export interface ConnectedApp {
  id: string
  name: string
  description: string
  status: AppStatus
  /** An installed app is configured, any other one is installed. */
  installed: boolean
  icon: LucideIcon
  /** Tailwind classes for the colour of the icon. */
  iconClassName?: string
}

/** The apps of the reference. Its brand logos are replaced by Lucide icons of the same size. */
export const EXAMPLE_APPS: readonly ConnectedApp[] = [
  {
    id: "supabase",
    name: "Supabase",
    description: "Sync workspace records, owners, and lifecycle events from your product database.",
    status: "connected",
    installed: true,
    icon: DatabaseIcon,
    iconClassName: "text-emerald-500",
  },
  {
    id: "slack",
    name: "Slack",
    description: "Route approvals, launch notes, and incident updates into selected team channels.",
    status: "connected",
    installed: true,
    icon: MessagesSquareIcon,
    iconClassName: "text-sky-500",
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Mirror subscription, invoice, and renewal signals into account reviews.",
    status: "connected",
    installed: true,
    icon: CreditCardIcon,
    iconClassName: "text-indigo-500",
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    description: "Create planning reviews from milestones, customer dates, and release windows.",
    status: "available",
    installed: false,
    icon: CalendarDaysIcon,
    iconClassName: "text-blue-500",
  },
  {
    id: "resend",
    name: "Resend",
    description: "Send branded transactional updates when workflows change status or ownership.",
    status: "available",
    installed: false,
    icon: SendIcon,
  },
  {
    id: "cursor",
    name: "Cursor",
    description: "Attach implementation context and AI coding notes to active product tasks.",
    status: "preview",
    installed: true,
    icon: BlocksIcon,
  },
  {
    id: "claude",
    name: "Claude",
    description: "Draft summaries, support notes, and rollout briefs from approved workspace data.",
    status: "preview",
    installed: false,
    icon: SparklesIcon,
    iconClassName: "text-orange-500",
  },
]
