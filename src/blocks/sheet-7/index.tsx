import { useState, type MouseEvent } from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { BellIcon, CheckCheckIcon, DownloadIcon, PaperclipIcon, StarIcon, XIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { CalendarIcon } from "./icons"
import { EXAMPLE_NOTIFICATIONS, type Notification, type Tone } from "./notifications"

import "./notifications.css"

const TEXT: Record<Tone, string> = {
  amber: "text-yellow-500",
  violet: "text-violet-500",
  green: "text-emerald-500",
  red: "text-destructive",
}

const BAR: Record<Tone, string> = {
  amber: "[&_[data-slot=progress-indicator]]:bg-yellow-500",
  violet: "[&_[data-slot=progress-indicator]]:bg-violet-500",
  green: "[&_[data-slot=progress-indicator]]:bg-emerald-500",
  red: "[&_[data-slot=progress-indicator]]:bg-destructive",
}

const LINK = "font-medium text-muted-foreground underline-offset-2 outline-offset-1 hover:text-primary hover:underline"
const EDGE = "border-border/60"

export interface NotificationsSheetProps {
  title?: string
  /** The button that opens the sheet. */
  trigger?: string
  notifications?: readonly Notification[]
  defaultOpen?: boolean
  /** A row, or a link inside one, was pressed. */
  onOpen?: (notification: Notification) => void
  /** One of the buttons of a row was pressed; a file calls with "Open" or "Download". */
  onAction?: (notification: Notification, action: string) => void
  onReadAll?: () => void
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

function Face({ name, className = "" }: { name: string; className?: string }) {
  return (
    <Avatar className={`size-5 after:hidden ${className}`} aria-label={name}>
      <AvatarFallback className="text-[9px] font-medium">{initials(name)}</AvatarFallback>
    </Avatar>
  )
}

interface RowProps {
  notification: Notification
  unread: boolean
  onOpen: () => void
  onAction: (action: string) => void
}

function Row({ notification, unread, onOpen, onAction }: RowProps) {
  const { icon, actor, subject, figure, people, rating, event, file, progress, actions, tag } = notification
  // A row with controls of its own cannot be one big button.
  const plain = !actor && !actions && !file

  function follow(event: MouseEvent) {
    event.preventDefault()
    onOpen()
  }

  const body = (
    <>
      <span className="relative flex size-5 shrink-0 items-center justify-center">
        {unread && (
          <span className="absolute top-[7px] -left-3 size-1.5 rounded-full bg-primary">
            <span className="sr-only">Unread</span>
          </span>
        )}
        {actor ? <Face name={actor.name} /> : icon && <icon.icon aria-hidden className={`size-4 ${TEXT[icon.tone]}`} />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center justify-between gap-2">
          <span className={actor ? "" : "font-medium"}>
            {actor && (
              <>
                <a href="#" className={LINK} onClick={follow}>
                  @{actor.handle}
                </a>{" "}
              </>
            )}
            {notification.title}
            {subject && (
              <>
                {" "}
                <a href="#" className={LINK} onClick={follow}>
                  {subject}
                </a>
              </>
            )}
          </span>
          {figure && (
            <span className="inline-flex h-[18px] items-center rounded-[6px] border px-1 text-[10px] leading-none font-medium dark:bg-input/30">{figure}</span>
          )}
        </span>
        <span className="mt-1 text-muted-foreground">{notification.description}</span>

        {people && (
          <span className="mt-2.5 flex -space-x-1">
            {people.names.map((name) => (
              <Face key={name} name={name} className="ring-2 ring-(--feed-deep)" />
            ))}
            <span className="relative flex size-5 items-center justify-center rounded-full bg-muted text-[10px] text-muted-foreground ring-2 ring-(--feed-deep)">+{people.more}</span>
          </span>
        )}
        {rating !== undefined && (
          <span className="mt-1.5 flex" role="img" aria-label={`${rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon key={star} className={`size-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`} />
            ))}
          </span>
        )}
        {progress && (
          <Progress value={progress.value} aria-label={notification.title} className={`feed-progress mt-2.5 ${BAR[progress.tone]}`} />
        )}
        {event && (
          <span className={`mt-2 flex h-[30px] w-fit items-center gap-1.5 rounded-[6px] border bg-muted/50 px-2 ${EDGE}`}>
            <CalendarIcon aria-hidden className="size-3 text-muted-foreground opacity-60" />
            <span className="font-medium">{event.date}</span>
            <span className="text-muted-foreground opacity-70">{event.hours}</span>
          </span>
        )}
        {actions && (
          <span className="mt-2 mb-1 flex gap-1">
            {actions.map((action, i) => (
              <Button key={action} size="xs" variant={i ? "outline" : "default"} onClick={() => onAction(action)}>
                {action}
              </Button>
            ))}
          </span>
        )}
        {file && (
          <span className="mt-2 mb-1 flex">
            <Button size="xs" variant="outline" className="rounded-l-[10px] rounded-r-none" aria-label={`Open ${file.name}`} onClick={() => onAction("Open")}>
              <PaperclipIcon data-icon="inline-start" />
              {file.name} <span className="opacity-60">({file.size})</span>
            </Button>
            <Button size="icon-xs" variant="outline" className="rounded-l-none rounded-r-[10px] border-l-0" aria-label={`Download ${file.name}`} onClick={() => onAction("Download")}>
              <DownloadIcon />
            </Button>
          </span>
        )}

        <span className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
          {notification.time}
          {tag && (
            <span className={`flex h-6 overflow-hidden rounded-[6px] border font-medium ${EDGE}`}>
              <span className={`flex items-center border-r bg-muted/60 px-1.5 ${EDGE}`}>{tag.label}</span>
              <span className={`flex items-center px-1.5 ${TEXT[tag.tone]}`}>{tag.value}</span>
            </span>
          )}
        </span>
      </span>
    </>
  )

  return (
    <li className={`border-b first:*:pt-2 last:border-b-0 ${EDGE}`}>
      {plain ? (
        <button
          type="button"
          className="flex w-full gap-1.5 border border-transparent px-5 py-3 text-left font-medium outline-none focus-visible:relative focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          onClick={onOpen}
        >
          {body}
        </button>
      ) : (
        <div className="flex gap-2 px-5 py-3">{body}</div>
      )}
    </li>
  )
}

/** A feed of notifications in a sheet at the right, behind one button. */
export function NotificationsSheet({
  title = "Notifications",
  trigger = "Open notifications",
  notifications = EXAMPLE_NOTIFICATIONS,
  defaultOpen = true,
  onOpen,
  onAction,
  onReadAll,
}: NotificationsSheetProps) {
  const [read, setRead] = useState<ReadonlySet<string>>(new Set())
  const isUnread = (notification: Notification) => Boolean(notification.unread) && !read.has(notification.id)
  const unread = notifications.filter(isUnread).length

  return (
    <main className="flex min-h-svh items-center justify-center bg-background text-sm text-(--feed-ink)">
      <Sheet defaultOpen={defaultOpen}>
        <SheetTrigger render={<Button variant="outline" />}>
          <BellIcon data-icon="inline-start" />
          {trigger}
        </SheetTrigger>
        <SheetContent
          initialFocus={false}
          showCloseButton={false}
          className="gap-0 overflow-hidden rounded-[14px] data-[side=right]:inset-y-4 data-[side=right]:right-4 data-[side=right]:h-auto data-[side=right]:w-[min(416px,calc(100%-2rem))] data-[side=right]:sm:max-w-none"
        >
          <header className="flex items-start justify-between px-5 pt-4 pb-5">
            <SheetTitle className="flex items-center gap-2">
              {title}
              {unread > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[0.6rem] leading-none text-primary-foreground" aria-label={`${unread} unread`}>
                  {unread}
                </span>
              )}
            </SheetTitle>
            <div className="flex gap-1">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Mark all as read"
                      disabled={unread === 0}
                      onClick={() => {
                        setRead(new Set(notifications.map((notification) => notification.id)))
                        onReadAll?.()
                      }}
                    />
                  }
                >
                  <CheckCheckIcon />
                </TooltipTrigger>
                <TooltipContent className="text-(--feed-deep)">Mark all as read</TooltipContent>
              </Tooltip>
              <SheetClose render={<Button variant="ghost" size="icon-sm" aria-label="Close" />}>
                <XIcon />
              </SheetClose>
            </div>
          </header>
          <ScrollArea className="min-h-0 flex-1">
            {/* Measures the scrollbar again when the list changes height, also when the font arrives. */}
            <ScrollAreaPrimitive.Content style={{ minWidth: 0 }} render={<ul role="list" />}>
              {notifications.map((notification) => (
                <Row
                  key={notification.id}
                  notification={notification}
                  unread={isUnread(notification)}
                  onOpen={() => onOpen?.(notification)}
                  onAction={(action) => onAction?.(notification, action)}
                />
              ))}
            </ScrollAreaPrimitive.Content>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </main>
  )
}
