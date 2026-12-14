import {
  Aperture, BookOpen, CalendarDays, CreditCard, EllipsisVertical, Gamepad2,
  Hash, MousePointer2, Plus, RefreshCw, Settings2, Trash2, Unplug, Video,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import "./connections.css"

export type Connection = {
  name: string
  description: string
  icon: LucideIcon
  color?: string
  needsReview?: boolean
}

export type ConnectionGroup = {
  title: string
  description: string
  apps: readonly Connection[]
}

const actions = {
  setup: ["Review setup", Settings2],
  reconnect: ["Reconnect", RefreshCw],
  manage: ["Manage connection", Settings2],
  sync: ["Sync now", RefreshCw],
  disconnect: ["Disconnect", Unplug],
  remove: ["Remove connection", Trash2],
} as const

export type ConnectionAction = keyof typeof actions

export type AppConnectionsProps = {
  title?: string
  description?: string
  groups?: readonly ConnectionGroup[]
  onNewConnection?: () => void
  onAction?: (action: ConnectionAction, app: Connection) => void
}

const defaultGroups: ConnectionGroup[] = [
  {
    title: "Communication",
    description: "Channels and meetings for alerts and team updates.",
    apps: [
      { name: "Slack", icon: Hash, color: "#2eb7aa", needsReview: true,
        description: "Route alerts and approvals to channels." },
      { name: "Zoom", icon: Video, color: "#448aff",
        description: "Sync recordings and meeting summaries." },
      { name: "Discord", icon: Gamepad2, color: "#6373ff",
        description: "Mirror updates and support escalations." },
    ],
  },
  {
    title: "Collaboration",
    description: "Async video, dev context, and learning content.",
    apps: [
      { name: "Loom", icon: Aperture, color: "#726aff",
        description: "Attach walkthroughs to tickets and notes." },
      { name: "Cursor", icon: MousePointer2,
        description: "Link engineering context to active work.", needsReview: true },
      { name: "SkillPath", icon: BookOpen, color: "#20baff",
        description: "Push guides and enable team learning." },
    ],
  },
  {
    title: "Scheduling",
    description: "Calendar, video calls, and billing integrations.",
    apps: [
      { name: "Google Calendar", icon: CalendarDays, color: "#5397ff",
        description: "Create reminders from project changes." },
      { name: "Google Meet", icon: Video, color: "#16ae76",
        description: "Auto-generate meeting links for events." },
      { name: "Stripe", icon: CreditCard, color: "#6855ff", needsReview: true,
        description: "Sync payments and subscription events." },
    ],
  },
]

function ConnectionMenu({ app, onAction }: {
  app: Connection
  onAction: AppConnectionsProps["onAction"]
}) {
  function item(action: ConnectionAction) {
    const [label, Icon] = actions[action]
    const destructive = action === "remove" || action === "disconnect"
    return (
      <DropdownMenuItem
        variant={destructive ? "destructive" : "default"}
        onClick={() => onAction?.(action, app)}
      >
        <Icon aria-hidden />{label}
      </DropdownMenuItem>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={
        <Button size="icon-xs" variant="outline" aria-label={`Actions for ${app.name}`}>
          <EllipsisVertical aria-hidden />
        </Button>
      } />
      <DropdownMenuContent align="end" className="w-44">
        {item(app.needsReview ? "setup" : "manage")}
        {item(app.needsReview ? "reconnect" : "sync")}
        <DropdownMenuSeparator />
        {!app.needsReview && item("disconnect")}
        {item("remove")}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function AppConnections({
  title = "App Connections",
  description = "Manage third-party services for workflow automation.",
  groups = defaultGroups,
  onNewConnection,
  onAction,
}: AppConnectionsProps) {
  return (
    <main className="min-h-svh p-4 text-sm text-foreground sm:p-8 md:p-12">
      <div className="mx-auto max-w-3xl rounded-[14px] border border-(--connections-edge) bg-(--connections-shell) p-[3px]">
        <header className="mb-1 flex items-center justify-between gap-3 px-4 py-2">
          <div>
            <h1 className="font-semibold">{title}</h1>
            <p className="relative top-px text-muted-foreground">{description}</p>
          </div>
          <Button className="group relative top-px w-[161px] gap-0" onClick={onNewConnection}>
            <span className="transition-transform duration-300 group-hover:-translate-x-2">
              New Connection
            </span>
            <Plus aria-hidden className="absolute right-2.5 opacity-0 group-hover:opacity-100 group-hover:transition-opacity group-hover:duration-300" />
          </Button>
        </header>
        <div className="space-y-[3px]">
          {groups.map(group => (
            <section key={group.title} className="rounded-[10px] border bg-card p-4 shadow-xs">
              <h2 className="font-semibold">{group.title}</h2>
              <p className="mb-2 text-muted-foreground">{group.description}</p>
              <ul>
                {group.apps.map(app => (
                  <li key={app.name} className="flex items-center gap-2 rounded-[10px] border-dashed py-3 not-last:border-b dark:border-white/15">
                    <span className="mr-0.5 grid size-10 shrink-0 place-items-center rounded-[10px] border border-white bg-[#f9f9f9] shadow-[inset_0_0_0_1px_#fff,0_1px_3px_rgb(0_0_0/0.12),0_1px_3px_-1px_rgb(0_0_0/0.05)] dark:shadow-sm dark:border-[#0a0a0a] dark:bg-[#202020]">
                      <app.icon aria-hidden className="size-4" color={app.color} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-medium leading-[19.25px]">{app.name}</h3>
                      <p className="mt-1 line-clamp-2 leading-[21px] text-muted-foreground">{app.description}</p>
                    </div>
                    <span className="inline-flex h-5 shrink-0 items-center gap-1 rounded-[6px] border bg-background px-[5px] text-xs font-medium dark:border-[#373737] dark:bg-input/30">
                      <span className={`size-1.5 rounded-full ${app.needsReview ? "bg-yellow-500" : "bg-emerald-500"}`} />
                      {app.needsReview ? "Needs review" : "Connected"}
                    </span>
                    <ConnectionMenu app={app} onAction={onAction} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
