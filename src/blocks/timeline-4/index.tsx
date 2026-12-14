import {
  ArchiveIcon,
  DownloadIcon,
  EllipsisVerticalIcon,
  ExternalLinkIcon,
  ListChecksIcon,
  MessageSquareIcon,
  PaperclipIcon,
  RocketIcon,
  StarIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"

import { CalendarIcon, CalendarPlusIcon, LinkIcon } from "./icons"
import { EXAMPLE_ACTIVITY, type Activity, type Tone } from "./activity"

import "./timeline.css"

const TAG: Record<Tone, string> = {
  violet: "border-[#8e51ff]/15 bg-[#8e51ff]/10 text-violet-900 dark:border-[#8e51ff]/25 dark:bg-[#8e51ff]/15 dark:text-[#8e51ff]",
  red: "border-destructive/15 bg-destructive/10 text-red-800 dark:border-destructive/25 dark:bg-destructive/15 dark:text-destructive",
  amber: "border-yellow-500/15 bg-yellow-500/10 text-yellow-900 dark:border-yellow-500/25 dark:bg-yellow-500/15 dark:text-yellow-500",
  strong: "border-primary/10 bg-primary/10 text-primary dark:border-primary/25 dark:bg-primary/15",
  plain: "border-border text-muted-foreground",
}

const BADGE = "inline-flex h-5 items-center rounded-[6px] border px-[5px] text-xs font-medium [&_svg]:size-3"
const SHOWN = 3

export interface ActivityTimelineProps {
  activity?: readonly Activity[]
  /** A menu item, a file, its download button or the message of a row was pressed. */
  onAction?: (activity: Activity, action: string) => void
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
}

function Face({ name, className = "" }: { name: string; className?: string }) {
  return (
    <Avatar className={`size-6 after:hidden ${className}`} aria-label={name}>
      <AvatarFallback className="text-[10px] font-medium">{initials(name)}</AvatarFallback>
    </Avatar>
  )
}

function Participants({ names }: { names: readonly string[] }) {
  const more = names.length - SHOWN
  return (
    <div className="mt-2 flex -space-x-1">
      {names.slice(0, SHOWN).map((name) => (
        <Face key={name} name={name} className="size-5 ring-2 ring-(--line-deep) [&_*]:text-[9px]" />
      ))}
      {more > 0 && (
        <Popover>
          <PopoverTrigger
            aria-label={`Show all ${names.length} participants`}
            className="relative flex size-5 items-center justify-center rounded-full bg-muted text-[9px] leading-none text-muted-foreground tabular-nums shadow-[0_0_0_2px_var(--line-deep)] transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            +{more}
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto gap-1.5 p-2.5 brightness-100">
            <PopoverTitle className="mb-0.5 text-xs text-muted-foreground">Participants</PopoverTitle>
            {names.map((name) => (
              <div key={name} className="flex items-center gap-2">
                <Face name={name} />
                {name}
              </div>
            ))}
          </PopoverContent>
        </Popover>
      )}
    </div>
  )
}

function Row({ activity, onAction }: { activity: Activity; onAction: (action: string) => void }) {
  const { actor, subject, description, files, participants, event, message, badges, progress, tag, rating } = activity

  return (
    <li className="group flex gap-4">
      <div className="flex flex-col items-center gap-1.5 pt-0.5">
        {activity.team ? (
          <span className="flex size-6 items-center justify-center rounded-full border border-primary/20 bg-(--line-deep)">
            <span className="size-2 rounded-full bg-muted" />
          </span>
        ) : (
          <Face name={actor} />
        )}
        <span className="mb-1 w-0.5 flex-1 bg-border group-last:hidden" />
      </div>
      <div className="min-w-0 flex-1 pr-1 pb-6 group-last:pb-2">
        <div className="flex items-start justify-between gap-2.5">
          <h3 className="pt-1 font-medium text-(--line-ink)">
            {actor} <span className="font-normal text-muted-foreground">{activity.verb}</span> {subject}
          </h3>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" className="-mr-2" aria-label={`Actions for ${subject}`} />}>
              <EllipsisVerticalIcon className="text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={6} className="w-48">
              <DropdownMenuItem onClick={() => onAction(activity.open)}>
                <ExternalLinkIcon />
                {activity.open}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onAction("Copy Activity Link")}>
                <LinkIcon />
                Copy Activity Link
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onAction("Add Follow-Up")}>
                <CalendarPlusIcon />
                Add Follow-Up
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onAction("Archive Update")}>
                <ArchiveIcon />
                Archive Update
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {description && <p className="mt-0.5 pr-1 text-muted-foreground">{description}</p>}
        {files && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {files.map((file) => (
              <div key={file.name} className="flex">
                <Button size="sm" variant="outline" className="gap-2 focus-visible:relative focus-visible:z-10 rounded-l-[10px] rounded-r-none text-muted-foreground" onClick={() => onAction(`Open ${file.name}`)}>
                  <PaperclipIcon className="text-muted-foreground" />
                  {file.name}
                  <span className="text-muted-foreground">({file.size})</span>
                </Button>
                <Button size="sm" variant="outline" className="rounded-l-none rounded-r-[10px] border-l-0 px-2 text-muted-foreground" aria-label={`Download ${file.name}`} onClick={() => onAction(`Download ${file.name}`)}>
                  <DownloadIcon />
                </Button>
              </div>
            ))}
          </div>
        )}
        {participants && <Participants names={participants} />}
        {event && (
          <div className="mt-2 flex h-[26px] w-fit items-center gap-1.5 rounded-[6px] border border-border/50 bg-muted/50 px-2 text-[11px]">
            <CalendarIcon aria-hidden className="size-3 text-muted-foreground opacity-60" />
            <span className="font-medium">{event.date}</span>
            <span className="text-muted-foreground opacity-70">{event.hours}</span>
          </div>
        )}
        {message && (
          <Button variant="outline" className="mt-0.5 h-auto max-w-full gap-2 rounded-[8px] px-2.5 py-1.5 text-left whitespace-normal text-muted-foreground" onClick={() => onAction("View")}>
            <MessageSquareIcon className="size-3.5 text-muted-foreground" />
            {message}
            <span className="text-[0.8rem] text-primary">View</span>
          </Button>
        )}
        {badges && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {badges.map((badge) => (
              <span key={badge.label} className={`${BADGE} gap-1 ${TAG[badge.tone]}`}>
                {badge.icon === "tasks" ? <ListChecksIcon aria-hidden /> : <RocketIcon aria-hidden />}
                {badge.label}
              </span>
            ))}
          </div>
        )}
        {progress !== undefined && (
          <Progress value={progress} aria-label={subject} className="line-progress mt-2 max-w-48 [&_[data-slot=progress-indicator]]:bg-emerald-500" />
        )}
        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          {activity.time}
          <span className={`${BADGE} gap-1.5 ${TAG[tag.tone]}`}>
            <span className="font-normal opacity-70">{tag.label}</span>
            {tag.value}
          </span>
        </div>
        {rating !== undefined && (
          <div className="mt-2 flex" role="img" aria-label={`${rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className="relative size-4">
                <StarIcon className="size-4 text-muted-foreground/30" />
                {star <= rating && <StarIcon className="absolute inset-0 size-4 fill-yellow-400 text-yellow-400" />}
              </span>
            ))}
          </div>
        )}
      </div>
    </li>
  )
}

/** What a team did, newest first, on one line with the details and a menu for every entry. */
export function ActivityTimeline({ activity = EXAMPLE_ACTIVITY, onAction }: ActivityTimelineProps) {
  return (
    // The filter changes no colour: it puts the page on a layer of its own, where the browser smooths
    // letters in grey as the reference does. The participants' panel carries it for the same reason.
    <main className="min-h-svh brightness-100 bg-background px-5 py-5 text-sm text-foreground sm:py-7 md:py-11">
      <ol className="mx-auto max-w-[520px]">
        {activity.map((entry) => (
          <Row key={entry.id} activity={entry} onAction={(action) => onAction?.(entry, action)} />
        ))}
      </ol>
    </main>
  )
}
