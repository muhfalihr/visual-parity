import { useEffect, useState } from "react"
import {
  Check, Code, Database, Ellipsis, FileText, Link, LoaderCircle,
  Pencil, RotateCw, Sparkles, Square, X, type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import "./feed.css"

type RunStep = {
  icon: LucideIcon
  label: string
  detail: string
  durationMs: number
  tag?: string
}

const example: RunStep[] = [
  { icon: Sparkles, label: "Thought for 8s", detail: "the 500 on charge.refunded", durationMs: 8000 },
  { icon: FileText, label: "Read 412 lines", detail: "src/api/refund-hook.ts", durationMs: 5000 },
  { icon: Code, label: "6 files, 2 of them handlers", detail: 'grep -rn "charge.refunded" src', durationMs: 2000 },
  { icon: Database, label: "41 rows in 320ms", detail: "events where type = 'charge.refunded'", durationMs: 320 },
  { icon: Pencil, label: "+12 -3 in the webhook", detail: "src/api/refund-hook.ts", durationMs: 9000 },
  { icon: Code, label: "Exit 0 in 12.4s", detail: "pnpm test src/api/__tests__/refund-hook.test.ts", durationMs: 12400 },
  { icon: Pencil, label: "+8 -1 in the worker", detail: "src/queue/events-worker.ts", durationMs: 6000 },
  { icon: Link, label: "Created DEV-482", detail: "engineering backlog", tag: "issues", durationMs: 2000 },
]

export interface LiveRunFeedProps {
  title?: string
  author?: string
  started?: string
  steps?: readonly RunStep[]
  summary?: string
}

function duration(ms: number) {
  return ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}s`
}

export function LiveRunFeed({
  title = "Fix Refund Webhook",
  author = "Leona Wells",
  started = "14:02",
  steps = example,
  summary = "2 files touched · 4 tools called",
}: LiveRunFeedProps) {
  // A null cursor shows the completed log. Replay never executes the displayed commands.
  const [cursor, setCursor] = useState<number | null>(null)
  const [cancelled, setCancelled] = useState(false)
  const active = cursor !== null && cursor < steps.length && !cancelled
  const completed = steps.slice(0, cursor ?? steps.length)
  const elapsed = completed.reduce((sum, step) => sum + step.durationMs, 0)
  const status = active ? "Running" : cancelled ? "Cancelled" : "Done"
  const StatusIcon = active ? LoaderCircle : cancelled ? X : Check

  useEffect(() => {
    if (!active || cursor === null) return
    const timer = window.setTimeout(() => setCursor(cursor + 1), steps[cursor].durationMs)
    return () => window.clearTimeout(timer)
  }, [active, cursor, steps])

  function toggleRun() {
    setCancelled(active)
    if (!active) setCursor(0)
  }

  return (
    <main className="min-h-svh bg-background px-3 py-16 text-foreground">
      <article className="mx-auto max-w-xl overflow-hidden rounded-[14px] bg-card text-[12px] text-muted-foreground shadow-sm ring-1 ring-border">
        <header className="flex h-[71px] items-center gap-2.5 border-b px-3">
          <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-muted font-medium">
            {author.split(/\s+/).slice(0, 2).map(part => part[0]).join("")}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 font-medium">
              <h1 className="truncate text-[14.5px] leading-5 text-foreground">{title}</h1>
              <span className={`rounded-md bg-current/10 px-1.5 leading-5 ring-1 ring-current/15 ring-inset ${active || cancelled ? "" : "text-(--feed-success)"}`}>
                {status}
              </span>
            </div>
            <p className="truncate leading-5">{author} · Started {started}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Run options" className="text-foreground" />}>
              <Ellipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={toggleRun}>{active ? "Cancel" : "Rerun"}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <ol className="px-3 pt-3">
          {completed.map(({ icon: Icon, label, detail, durationMs, tag }, index) => (
            <li key={index} className="flex h-[34px] items-center gap-2">
              <Icon className="size-4 shrink-0" />
              {tag && <span className="run-detail rounded-md bg-(--feed-tag) px-1.5 leading-5 text-foreground ring-1 ring-foreground/20 ring-inset">{tag}</span>}
              <span className="max-w-[60%] truncate text-[13.25px] text-foreground">{label}</span>
              <code className="run-detail min-w-0 flex-1 truncate" title={detail}>{detail}</code>
              <span className="w-[78px] shrink-0 text-right max-sm:w-12">{duration(durationMs)}</span>
            </li>
          ))}
        </ol>
        <div role="status" className="mx-3 mb-3 flex h-[34px] items-center gap-2">
          <StatusIcon className={`size-4 ${active ? "motion-safe:animate-spin" : ""}`} />
          <span className="text-[13.25px] text-foreground">{active ? "Running" : cancelled ? "Run cancelled" : "Run complete"}</span>
          <span className="min-w-0 truncate">
            {active && steps[cursor] ? steps[cursor].label : (completed.length + (completed.length === 1 ? " step" : " steps") + " · " + duration(elapsed))}
          </span>
        </div>
        <footer className="flex h-[53px] items-center justify-between gap-2 border-t bg-(--feed-footer) px-3">
          <span className="truncate">{summary}</span>
          <Button variant="outline" size="sm" className="h-7 gap-1.5 text-[13px] text-foreground" onClick={toggleRun}>
            {active ? <Square className="size-3.5" /> : <RotateCw className="size-3.5" />}
            {active ? "Cancel" : "Rerun"}
          </Button>
        </footer>
      </article>
    </main>
  )
}
