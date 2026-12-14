import { Fragment, useEffect, useState, type CSSProperties } from "react"
import { Check, LoaderCircle, Pause, Play, RotateCw, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RowActions, RunMenu, type Detail } from "./actions"
import { duration, example, logLines, type RunStep } from "./model"
import "./feed.css"

export interface LiveRunFeedProps {
  title?: string
  author?: string
  started?: string
  steps?: readonly RunStep[]
  summary?: string
  initialCompleted?: number
}

const badge = "shrink-0 rounded-[6px] border px-[5px] text-xs/[18px] font-normal"
const colors = {
  Working: "bg-[#8e51ff]/10 text-violet-900 border-[#8e51ff]/15 dark:bg-[#281f3a] dark:border-[#412b6d] dark:text-violet-500",
  Done: "bg-emerald-500/10 text-emerald-900 border-emerald-500/15 dark:bg-[#132f26] dark:border-[#0e523b] dark:text-emerald-500",
  Paused: "bg-(--feed-badge) border-border text-foreground",
  Stopped: "bg-[#e7000b]/10 text-red-800 border-[#e7000b]/15 dark:bg-[#392222] dark:border-[#6b3233] dark:text-red-400",
}
const label = "shrink-0 text-[13px] leading-5 normal-nums"
const button = "gap-1.5 text-foreground"

/** How long a notice stays before it leaves. */
const NOTICE_MS = 4000
interface Notice { message: string, at: number }

function Dot() {
  return <span aria-hidden className="size-1 shrink-0 rounded-full bg-muted-foreground/40" />
}

function LogRow({ step, detailed, complete, current, paused, stopped, notify }: {
  step: RunStep
  detailed: boolean
  complete: boolean
  current: boolean
  paused: boolean
  stopped: boolean
  notify: (message: string) => void
}) {
  const Icon = current && paused ? Pause : step.icon
  const cancelled = !complete && stopped
  return (
    <li className={`group flex h-[34px] items-center gap-2 overflow-hidden px-3 ${current ? "border-y bg-(--feed-current)" : ""}`}>
      <Icon className={`size-4 shrink-0 ${cancelled ? "opacity-50" : complete || current ? "" : "opacity-40"}`} />
      {step.tag && <span className="rounded-[6px] font-mono text-xs/4 border border-(--feed-tag-edge) bg-(--feed-tag) px-[5px] py-px text-foreground">{step.tag}</span>}
      <span className={`${label} max-w-[60%] truncate ${complete || current ? "text-foreground" : ""} ${current && !paused ? "run-active" : ""} ${cancelled ? "line-through" : ""}`}>
        {complete ? step.label : step.pending ?? step.label}
      </span>
      {cancelled && <span className={`${badge} border-border bg-(--feed-badge)`}>Cancelled</span>}
      <code className={`min-w-0 truncate font-mono text-xs/4 ${cancelled ? "line-through" : ""}`}>{step.detail}</code>
      {complete && <>
        <RowActions step={step} notify={notify} />
        {detailed && <span className="ml-auto w-12 shrink-0 text-right">{duration(step.durationMs)}</span>}
      </>}
      {current && !paused && <LoaderCircle className="ml-auto size-3.5 shrink-0 motion-safe:animate-spin" />}
    </li>
  )
}

export function LiveRunFeed({
  title = "Fix Refund Webhook",
  author = "Marina Weiss",
  started = "14:02",
  steps = example,
  summary,
  initialCompleted = steps === example ? 2 : 0,
}: LiveRunFeedProps) {
  const start = Math.min(steps.length, Math.max(0, Math.floor(initialCompleted)))
  const [cursor, setCursor] = useState(start)
  const [mode, setMode] = useState<"Working" | "Paused" | "Stopped">("Working")
  const [detail, setDetail] = useState<Detail>("Detailed")
  const [notice, setNotice] = useState<Notice & { last?: Notice }>()
  const count = Math.min(cursor, steps.length)
  const status = count === steps.length ? "Done" : mode
  const paused = status === "Paused"
  const stopped = status === "Stopped"
  const ended = stopped || status === "Done"
  const completed = steps.slice(0, count)
  const elapsed = completed.reduce((sum, step) => sum + step.durationMs, 0)
  const files = new Set(completed.flatMap(step => step.file ? [step.file] : [])).size
  const tools = completed.filter(step => step.tool).length
  const lines = logLines(steps, count, started, stopped)
  const notify = (message: string) => setNotice({ message, at: performance.now(), last: notice })

  // Playback advances at a fixed cadence, independent of the recorded durations.
  useEffect(() => {
    if (status !== "Working") return
    const timer = window.setTimeout(() => setCursor(value => value + 1), 1400)
    return () => window.clearTimeout(timer)
  }, [status, cursor])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(undefined), NOTICE_MS + 200)
    return () => window.clearTimeout(timer)
  }, [notice])

  const divider = (
    <li className="flex h-[38px] items-center gap-3 px-3 before:flex-1 before:border-t before:border-border after:flex-1 after:border-t after:border-border">
      Paused here
    </li>
  )
  const ResultIcon = stopped ? X : Check
  const result = (
    <li className="flex h-[34px] items-center gap-1.5 overflow-hidden px-3 whitespace-nowrap">
      <ResultIcon className="mr-0.5 size-4 shrink-0" />
      <span className={`${label} mr-0.5 text-foreground`}>{stopped ? "Run stopped" : "Run complete"}</span>
      {count} steps<Dot />{duration(elapsed)}
      {stopped && <><Dot />{steps.length - count} cancelled</>}
    </li>
  )

  return (
    <main className="min-h-svh bg-background px-6 py-16 text-foreground">
      {/* the filter changes no colour: it gives the card its grey text edges, as in the reference */}
      <article className="mx-auto max-w-xl overflow-hidden brightness-100 rounded-[14px] bg-card text-xs/5 tabular-nums text-muted-foreground ring-1 ring-(--feed-edge)">
        <header className="flex h-[71px] items-center gap-2.5 border-b px-3">
          <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-muted font-medium ring-1 ring-border ring-inset">
            {author.split(/\s+/).slice(0, 2).map(part => part[0]).join("")}
          </span>
          <div className="min-w-0 flex-1">
            <div className="relative top-px flex items-center gap-2 font-medium">
              <h1 className="truncate text-sm normal-nums text-foreground">{title}</h1>
              <span role="status" className={`${badge} ${colors[status]}`}>{status}</span>
            </div>
            <p className="relative top-px flex items-center gap-1.5 whitespace-nowrap"><span className="truncate">{author}</span><Dot />Started {started}</p>
          </div>
          <RunMenu detail={detail} change={setDetail} log={lines.join("\n")} notify={notify} />
        </header>
        {detail === "Raw" ? (
          <ol className="py-3">
            {lines.map((line, i) => (
              <Fragment key={i}>
                {paused && i === count && divider}
                <li className={`truncate px-3 py-[3px] font-mono text-xs/[19.5px] whitespace-pre ${i === count ? "text-foreground" : ""}`}>
                  {/* the line through a skipped step starts at its first word */}
                  {i > count ? <>{line.match(/^ */)}<s>{line.trimStart()}</s></> : line}
                </li>
              </Fragment>
            ))}
          </ol>
        ) : (
          <ol className="py-3">
            {steps.map((step, i) => (
              <Fragment key={i}>
                {i === count && (paused ? divider : stopped && result)}
                <LogRow step={step} detailed={detail === "Detailed"} complete={i < count} current={!ended && i === count}
                  paused={paused} stopped={stopped} notify={notify} />
              </Fragment>
            ))}
            {status === "Done" && result}
          </ol>
        )}
        <footer className="flex h-[53px] items-center gap-1.5 border-t dark:border-[#353535] bg-(--feed-footer) px-3">
          <span className="mr-auto flex min-w-0 flex-wrap items-center gap-x-1.5 leading-4">
            {summary ?? <>{files} file{files === 1 ? "" : "s"} touched<Dot />{tools} tool{tools === 1 ? "" : "s"} called</>}
          </span>
          {/* one element for Rerun, Pause and Resume, so the focus stays on it when the run changes */}
          <Button variant="outline" size="sm" className={`${button} transition-[color,background-color,border-color,box-shadow,translate]`} onClick={() => {
            if (!ended) return setMode(paused ? "Working" : "Paused")
            setCursor(start)
            setMode("Working")
            notify("Run restarted")
          }}>
            {ended ? <><RotateCw />Rerun</> : paused ? <><Play />Resume</> : <><Pause />Pause</>}
          </Button>
          {!ended && (
            <Button variant="outline" size="sm" className={button} onClick={(event) => {
              (event.currentTarget.previousElementSibling as HTMLElement).focus()
              setMode("Stopped")
              notify("Run stopped")
            }}>
              <X />Stop
            </Button>
          )}
        </footer>
      </article>
      {notice && (
        <Fragment key={notice.at}>
          {notice.last && (
            <p aria-hidden className="run-notice run-notice-back" style={{ "--left": `${NOTICE_MS - notice.at + notice.last.at}ms` } as CSSProperties}>
              <span>{notice.last.message}</span>
            </p>
          )}
          <p role="status" className="run-notice">{notice.message}</p>
        </Fragment>
      )}
    </main>
  )
}
