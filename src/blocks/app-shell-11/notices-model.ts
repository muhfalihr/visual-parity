import type { ReactNode } from "react"
import {
  Activity,
  Calendar,
  CircleAlert,
  CircleCheck,
  CreditCard,
  LinkInterlocked,
  MessageSquare,
  Rocket,
  ShieldAlert,
  Smile,
  Sparkles,
  Star,
  ThumbsUp,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react"

export type Tone = "amber" | "violet" | "green" | "red"

export interface Notice {
  title: string
  text: string
  time: string
  /** Initials for a person, or an icon with its tone. */
  from: string | [LucideIcon, Tone]
  unread?: boolean
  badge?: ReactNode
  file?: [name: string, size: string]
  event?: [day: string, hours: string]
  people?: string[]
  more?: number
  stars?: number
  progress?: number
  /** The first action is the filled one. */
  actions?: string[]
  tag?: [label: string, value: string, tone: Tone]
}

export const sampleNotices: Notice[] = [
  { from: "AP", title: "@ava_parker tagged you in #OPS-218", text: '"Could you check the last row?"', time: "2m ago" },
  {
    from: [CircleCheck, "amber"],
    title: "Sign-off needed",
    text: "The onboarding pack is waiting for your sign-off before the next call.",
    time: "5m ago",
    unread: true,
    actions: ["Approve", "Review"],
    tag: ["Priority", "High", "amber"],
  },
  {
    from: "JK",
    title: "@juleskim sent a file",
    text: "Contract overview",
    time: "15m ago",
    unread: true,
    file: ["harbor-contract.pdf", "2mb"],
  },
  {
    from: [CircleCheck, "violet"],
    title: "New task on your list",
    text: "Write a short recap of the tablet pilot for the weekly meeting.",
    time: "30m ago",
    unread: true,
    tag: ["Due", "Tomorrow", "red"],
  },
  {
    from: [Users, "green"],
    title: "4 people joined Orbit Desk",
    text: "Mira, Evan, Noel and Ivy can now open the shared team space.",
    time: "45m ago",
    unread: true,
    people: ["MC", "EB", "NS"],
    more: 1,
  },
  {
    from: [Smile, "violet"],
    title: "Your comment got reactions",
    text: "Mira and 2 others liked the comment you left last week in #planning.",
    time: "1h ago",
    badge: "👍 5",
    people: ["MC", "EB"],
    more: 1,
  },
  {
    from: "IL",
    title: "@ivy rated your guide",
    text: "Ivy gave the setup guide four stars out of five.",
    time: "2h ago",
    stars: 4,
  },
  {
    from: [Calendar, "violet"],
    title: "Meeting starts soon",
    text: "Walkthrough with the support team.",
    time: "3h ago",
    unread: true,
    event: ["Mar 5, 2026", "2:00 to 3:30 PM"],
    actions: ["Join", "Decline"],
    tag: ["Where", "Video room", "violet"],
  },
  {
    from: [UserPlus, "violet"],
    title: "Invitation to a project",
    text: "Evan asked you to work on Relay Kit.",
    time: "1h ago",
    actions: ["Accept", "Decline"],
  },
  {
    from: [LinkInterlocked, "green"],
    title: "Chat is linked",
    text: "Updates from Orbit Desk now also arrive in your team chat.",
    time: "2h ago",
  },
  {
    from: [CreditCard, "violet"],
    title: "Credits topped up",
    text: "The credits for this month are on your account.",
    time: "3h ago",
    badge: "$36.00",
  },
  {
    from: [Star, "green"],
    title: "Target of the month met",
    text: "Your team closed all 100 of the calls it had planned for this month.",
    time: "4h ago",
    progress: 100,
    tag: ["Goal", "100 calls", "green"],
  },
  {
    from: [ShieldAlert, "red"],
    title: "Login from a new device",
    text: "Somebody signed in from another browser.",
    time: "Yesterday",
  },
  {
    from: [ThumbsUp, "violet"],
    title: "How did it go?",
    text: "Tell us what you think of the new way to pass on a customer.",
    time: "Yesterday",
    actions: ["Rate", "Later"],
  },
  {
    from: [Sparkles, "amber"],
    title: "A writing assistant for you",
    text: "Tally can now draft a summary or the next steps of a brief for you.",
    time: "2 days ago",
  },
  {
    from: [MessageSquare, "violet"],
    title: "Reply on Brief #61",
    text: '"Let us move this one up, it holds back the work of two teams..."',
    time: "3 days ago",
  },
  {
    from: [Rocket, "green"],
    title: "The release is live",
    text: "The customer update went out to everyone on the launch list.",
    time: "4 days ago",
    tag: ["Env", "Production", "green"],
  },
  {
    from: [Activity, "amber"],
    title: "80% of credits used",
    text: "Four fifths of the AI credits of this cycle are already spent.",
    time: "5 days ago",
    progress: 80,
  },
  {
    from: [CircleAlert, "violet"],
    title: "Planned downtime",
    text: "The service will be offline for an hour on Feb 28, 2026 at 2:00 AM UTC.",
    time: "1 week ago",
  },
]
