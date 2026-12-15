import type { ReactElement, ReactNode } from "react"
import { Calendar, CheckCheck, Download, Paperclip, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import type { Action } from "./menus"
import type { Notice, Tone } from "./notices-model"

const ink: Record<Tone, string> = {
  amber: "text-(--tone-amber)",
  violet: "text-(--tone-violet)",
  green: "text-(--tone-green)",
  red: "text-(--tone-red)",
}

const Face = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span
    className={cn(
      "grid size-5 place-items-center rounded-full bg-(--face) text-[9px] font-medium text-muted-foreground ring-2 ring-background",
      className,
    )}
  >
    {children}
  </span>
)

function Entry({ notice, unread, action }: { notice: Notice; unread: boolean; action: Action }) {
  const { from, title, text, time, badge, file, event, people, more, stars, progress, actions, tag } = notice
  // An entry with buttons is set one pixel closer to the edge, and its text one pixel further.
  const wide = !!(actions || file)
  const [Icon, tone] = typeof from === "string" ? [] : from
  return (
    <article className={cn("relative flex border-b border-border/60 text-xs last:border-b-0", wide ? "gap-2 px-2" : "gap-1.5 px-[9px] font-medium")}>
      <span className={cn("grid size-6 shrink-0 place-items-center", wide ? "mt-2" : "mt-[9px]", tone && ink[tone])}>
        {Icon ? (
          <Icon size={16} />
        ) : (
          <span className="grid size-6 place-items-center rounded-full bg-muted text-[10px] font-medium">
            {from as string}
          </span>
        )}
      </span>
      <div className={cn("min-w-0 flex-1 py-[9px]", file ? "pt-2 pb-2" : actions && "pt-2 pb-2")}>
        <div className="flex items-start leading-[16.5px] font-medium">
          <span className="mr-auto">{title}</span>
          {badge && (
            <span className="grid h-[18px] place-items-center rounded-[6px] border border-(--count-line) bg-(--count-fill) px-1 text-[10px] leading-none">
              {badge}
            </span>
          )}
        </div>
        <p className="mt-1 leading-4 text-muted-foreground">{text}</p>
        {file && (
          <div className="mt-[7.5px] flex">
            <Button size="xs" variant="outline" className="rounded-r-none" onClick={() => action(file[0])}>
              <Paperclip />
              {file[0]}
              <span className="text-muted-foreground">({file[1]})</span>
            </Button>
            <Button
              size="icon-xs"
              variant="outline"
              className="rounded-l-none border-l-0"
              aria-label={`Download ${file[0]}`}
              onClick={() => action(`Download ${file[0]}`)}
            >
              <Download />
            </Button>
          </div>
        )}
        {event && (
          <div className="mt-2 flex h-[26px] w-fit items-center gap-1.5 rounded-md border border-border/80 bg-muted/50 px-2 pb-px text-[11px] text-muted-foreground/70">
            <Calendar size={12} className="mt-px opacity-80" />
            <b className="font-medium text-foreground">{event[0]}</b>
            {event[1]}
          </div>
        )}
        {people && (
          <div className="mt-1.5 flex -space-x-1">
            {people.map((initials) => (
              <Face key={initials}>{initials}</Face>
            ))}
            {more && <Face>+{more}</Face>}
          </div>
        )}
        {stars !== undefined && (
          <div className="mt-1 flex" aria-label={`${stars} of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={16}
                className={star <= stars ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/40"}
              />
            ))}
          </div>
        )}
        {progress !== undefined && (
          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-(--hatch-fill) bg-[repeating-linear-gradient(-45deg,var(--hatch)_0_1px,transparent_1px_4px)]">
            <div
              className={cn("h-full", tone === "amber" ? "bg-yellow-500" : "bg-emerald-500")}
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
        {actions && (
          <div className="mt-2 flex gap-1">
            {actions.map((name, i) => (
              <Button key={name} size="xs" variant={i ? "outline" : "default"} onClick={() => action(`${name}: ${title}`)}>
                {name}
              </Button>
            ))}
          </div>
        )}
        <div className={cn("flex items-center gap-2 text-muted-foreground", file ? "mt-[10.5px]" : actions ? "mt-[9.75px]" : "mt-1.5")}>
          <time className="text-[11px] leading-[15.75px]">{time}</time>
          {tag && (
            <span className="flex h-[18px] items-stretch rounded-[6px] border border-border/60 text-[10px] leading-[17px] font-medium">
              <span className="rounded-l-[5px] border-r border-border/60 bg-muted/60 px-1.5">{tag[0]}</span>
              <span className={cn("px-1.5", ink[tag[2]])}>{tag[1]}</span>
            </span>
          )}
        </div>
      </div>
      {unread && (
        <span className="absolute top-3 right-3 size-1.5 rounded-full bg-primary ring-1 ring-background" aria-label="Unread" />
      )}
    </article>
  )
}

export function Notices({
  notices,
  unread,
  onRead,
  action,
  children,
}: {
  notices: Notice[]
  unread: boolean
  onRead: () => void
  action: Action
  children: ReactElement
}) {
  const count = unread ? notices.filter((notice) => notice.unread).length : 0
  return (
    <Popover>
      <PopoverTrigger render={children} />
      <PopoverContent side="right" align="start" sideOffset={8} className="w-80 gap-0 overflow-hidden p-0">
        <header className="flex h-[49px] shrink-0 items-center gap-2 border-b border-border/40 px-4 font-semibold">
          Notifications
          {count > 0 && (
            <span className="grid size-4 place-items-center rounded-full bg-primary text-[10px] leading-none text-primary-foreground">
              {count}
            </span>
          )}
          <Button
            size="icon-xs"
            variant="ghost"
            className="ml-auto text-muted-foreground"
            aria-label="Mark all as read"
            onClick={onRead}
          >
            <CheckCheck className="size-3.5" />
          </Button>
        </header>
        <ScrollArea className="h-80">
          {notices.map((notice) => (
            <Entry key={notice.title} notice={notice} unread={unread && !!notice.unread} action={action} />
          ))}
        </ScrollArea>
        <button
          type="button"
          className="h-[37px] shrink-0 border-t border-border/60 text-xs font-medium outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          onClick={() => action("View all notifications")}
        >
          View all notifications
        </button>
      </PopoverContent>
    </Popover>
  )
}
