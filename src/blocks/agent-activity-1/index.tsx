import { useEffect, useRef, useState, type ReactNode } from "react"
import { ChevronRight, CircleAlert, CircleQuestionMark, CircleX, LoaderCircle, Pause, Play, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CircleCheckIcon } from "@/components/icons"
import { Actions, OptionsMenu, type Options } from "./actions"
import { duration, sample, summary, timeline, type Decision, type Step } from "./model"
import "./console.css"

export interface ApprovalRunConsoleProps {
  title?: string
  data?: Partial<typeof sample>
  onDecision?: (decision: Decision, answer: string, revision: string) => void
}

const tones = {
  plain: "text-foreground bg-(--console-badge) ring-border",
  soft: "text-foreground bg-(--console-badge) ring-transparent",
  green: "bg-emerald-500/10 text-emerald-900 ring-emerald-500/15 dark:bg-[#132f26] dark:ring-[#0e523b] dark:text-emerald-500",
  violet: "bg-[#8e51ff]/10 text-violet-900 ring-[#8e51ff]/15 dark:bg-[#281f3a] dark:ring-[#412b6d] dark:text-violet-500",
  red: "bg-[#e7000b]/10 text-red-800 ring-[#e7000b]/15 dark:bg-[#392222] dark:ring-[#6b3233] dark:text-red-400",
  amber: "bg-yellow-500/10 text-yellow-900 ring-yellow-500/15 dark:bg-[#372e13] dark:ring-[#654e0e] dark:text-yellow-500",
}
const surface = "border-y dark:border-[#343535] bg-neutral-50 dark:bg-[#1e1e1e]"

function Badge({ children, tone = "plain" }: { children: ReactNode, tone?: keyof typeof tones }) {
  return <span className={"inline-block shrink-0 rounded-[6px] px-1.5 text-xs/5 font-normal ring-1 ring-inset " + tones[tone]}>{children}</span>
}

function Reply({ submit, cancel }: { submit: (text: string) => void, cancel?: () => void }) {
  const [text, setText] = useState("")
  const prompt = cancel ? "What should change before it runs?" : "Type your answer"
  return (
    <form className="flex h-8 items-center gap-1 rounded-[10px] border border-input pr-[3px] has-[input:focus]:border-ring has-[input:focus]:ring-3 has-[input:focus]:ring-ring/50 dark:bg-input/30"
      onClick={event => {
        if (!(event.target as Element).closest("button")) event.currentTarget.querySelector("input")?.focus()
      }}
      onSubmit={event => {
        event.preventDefault()
        if (text.trim()) submit(text.trim())
      }}>
      <Input autoFocus aria-label={prompt} placeholder={prompt} value={text} onChange={e => setText(e.target.value)}
        className="h-full flex-1 border-0 text-foreground focus-visible:ring-0 dark:bg-transparent" />
      {cancel && <Button variant="ghost" size="xs" className="px-1.5 text-sm" onClick={cancel}>Cancel</Button>}
      <Button type="submit" size="xs" aria-disabled={!text.trim()}
        className="w-[49px] rounded-[7px] px-1.5 text-sm font-normal aria-disabled:pointer-events-none aria-disabled:opacity-50">Send</Button>
    </form>
  )
}

function Approval({ decide }: { decide: (decision: Decision, revision?: string) => void }) {
  const [editing, setEditing] = useState(false)
  const controls = useRef<HTMLDivElement>(null)
  useEffect(() => { controls.current?.focus() }, [])
  if (editing) return <Reply submit={value => decide("revise", value)} cancel={() => setEditing(false)} />
  return (
    <div ref={controls} tabIndex={-1} role="group" aria-label="Approval" className="flex gap-2 outline-none">
      <Button size="sm" onClick={() => decide("approve")}>Approve</Button>
      <Button size="sm" variant="outline" className="text-foreground" onClick={() => setEditing(true)}>Revise</Button>
      <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => decide("deny")}>Deny</Button>
    </div>
  )
}

function Row({ step, current, done, paused, progress, options, notify, prompt, children }: {
  step: Step
  current: boolean
  done: boolean
  paused: boolean
  progress: number
  options: Options
  notify: (text: string) => void
  /** The question, then the controls that answer it. Only the part above the controls reveals the actions. */
  prompt?: ReactNode
  children?: ReactNode
}) {
  const gate = !done && !step.seconds
  const running = current && !gate
  const badge = done && step.badge
  const skipped = badge === "Skipped"
  const failed = badge === "Failed"
  const labelStyle = skipped ? "line-through"
    : current ? "text-foreground font-medium"
    : done ? "text-foreground" : "max-sm:leading-[19.5px]"
  const red = failed || badge === "Declined"
  const Icon = gate ? step.tag ? Shield : CircleQuestionMark : running ? paused ? Pause : LoaderCircle
    : failed ? CircleAlert : skipped || badge === "Declined" ? CircleX : CircleCheckIcon
  const note = step.note || (options.notes && step.extra)
  return (
    <li className={current ? surface + " max-sm:has-[form]:-mb-[0.5px]" : ""}>
      <div className={"group flex gap-2 px-4 " + (current ? children ? "pt-2.5" : "py-2.5" : options.compact ? "py-1" : "py-2")}>
        {done || current || gate
          ? <Icon key={done ? "done" : "ongoing"} className={"approval-icon mt-0.5 size-4 shrink-0 " + (gate ? step.tag ? "text-[#e7000b] dark:text-red-400" : "text-emerald-500" :
            running ? paused ? "text-foreground" : "text-foreground motion-safe:animate-spin" : failed ? "text-[#e7000b] dark:text-red-400" : "")} />
          : <span className="mt-0.5 size-4 shrink-0 rounded-full border border-dashed border-muted-foreground" />}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-x-2 gap-y-1 max-sm:flex-wrap">
            {step.tag && <span className="rounded-[6px] font-mono text-xs/4 border border-(--console-tag-edge) bg-(--console-tag) px-[5px] py-px text-foreground">{step.tag}</span>}
            <span key={done ? "result" : current ? "active" : "next"} className={"approval-reveal min-w-0 truncate text-[13px] " + labelStyle + (running && !paused ? " approval-active" : "")}>
              {done ? step.result : step.task}
            </span>
            {badge && <Badge tone={red ? "red" : badge === "Check" ? "amber" : badge === "Changed" ? "violet" : "soft"}>{badge}</Badge>}
            {options.paths && <div className="flex min-w-0 items-center gap-1 max-sm:order-last max-sm:basis-full">
              <code className="truncate font-mono text-xs/4">{step.detail}</code>
              {(current || done) && <Actions step={step} notify={notify} />}
            </div>}
            <div className="ml-auto flex shrink-0 tabular-nums">
              {running ? <span className="text-[13px] font-medium text-foreground">{progress}%</span>
                : gate && step.tag ? <Badge tone="red">High impact</Badge>
                : gate && !current ? <Badge tone="green">Stops for you</Badge>
                : done && step.seconds > 0 ? duration(step.seconds) : null}
            </div>
          </div>
          {done && note && <p className="mt-0.5 max-sm:pr-6">{note}</p>}
          {current && prompt}
          {running && <div role="progressbar" aria-label={step.task} aria-valuenow={progress} className="mt-2 h-1 overflow-hidden rounded-full bg-neutral-200 dark:bg-primary/10">
            <div className="h-full bg-primary transition-transform" style={{ transform: "translateX(" + (progress - 100) + "%)" }} />
          </div>}
        </div>
      </div>
      {current && children && <div className="pt-3 pr-4 pb-2.5 pl-10">{children}</div>}
    </li>
  )
}

export function ApprovalRunConsole({ title = "Reproduce webhook failure", data, onDecision }: ApprovalRunConsoleProps) {
  const content = { ...sample, ...data }
  const [options, change] = useState<Options>({ paths: true, notes: false, compact: false, fold: false })
  const [{ cursor, tick }, setPlayback] = useState({ cursor: 2, tick: 0 })
  function advance(next: number) {
    setPlayback({ cursor: next, tick: 0 })
  }
  const [paused, pause] = useState(false)
  const [answer, setAnswer] = useState("")
  const [decision, setDecision] = useState<Decision>()
  const [revision, setRevision] = useState("")
  const [notice, notify] = useState("")
  const steps = timeline(content, answer, decision, revision, cursor)
  const completed = steps.slice(0, cursor)
  const checks = completed.filter(step => step.badge === "Check").length
  const seconds = steps[cursor]?.seconds
  const nextTick = steps[cursor + 1]?.initialTick ?? 0
  const ended = cursor === steps.length
  const waiting = seconds === 0
  const elapsed = completed.reduce((sum, step) => sum + step.seconds, 0)
  const retrying = decision === "approve" && cursor === 8
  const total = steps.length - Number(retrying)
  const remaining = total - cursor - 5
  const status = ended ? "Complete" : waiting ? "Needs you" : paused ? "Paused" : "Working"
  const log = [title, ...completed.map(step => [step.result, step.detail, step.note].filter(Boolean).join(" — ")), summary(completed)].join("\n")

  // The recorded seconds control the number of increments, not the playback time.
  useEffect(() => {
    if (!seconds || paused) return
    const timer = window.setInterval(() => {
      setPlayback(previous => {
        if (previous.cursor !== cursor) return previous
        return previous.tick + 1 < seconds
          ? { cursor, tick: previous.tick + 1 }
          : { cursor: cursor + 1, tick: nextTick }
      })
    }, 2600 / seconds)
    return () => window.clearInterval(timer)
  }, [cursor, seconds, paused, nextTick])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => notify(""), 4200)
    return () => window.clearTimeout(timer)
  }, [notice])

  function restart() {
    advance(0)
    setAnswer("")
    setDecision(undefined)
    setRevision("")
    pause(false)
  }

  function decide(value: Decision, text = "") {
    setDecision(value)
    setRevision(text)
    onDecision?.(value, answer, text)
    advance(value === "approve" ? 7 : 8)
  }

  return (
    <main className="min-h-svh bg-background px-6 py-16 text-foreground">
      <article className="mx-auto max-w-xl rounded-[14px] border border-(--console-edge) bg-(--console-footer) text-xs/5 text-muted-foreground">
        <header className="flex h-11 items-center gap-2 px-4">
          <h1 className="truncate text-sm font-semibold text-foreground">{title}</h1>
          <span role="status"><Badge tone={ended ? "green" : waiting ? "amber" : paused ? "plain" : "violet"}>{status}</Badge></span>
          <div className="ml-auto"><OptionsMenu options={options} change={change} log={log} restart={restart} /></div>
        </header>
        <ol className="-mx-px overflow-hidden rounded-[14px] border bg-card shadow-xs">
          {options.fold && cursor > 0 && <li>
            <Button variant="ghost" className={"w-full justify-start gap-2 pr-[15px] pl-[39px] text-[13px] " + (options.compact ? "h-9" : "h-11")}
              onClick={() => change({ ...options, fold: false })}>
              Finished <span className="text-xs font-normal tabular-nums">{cursor} steps</span>
              {checks > 0 && <Badge tone="amber"><span className="flex gap-1 tabular-nums">{checks}<span>to check</span></span></Badge>}
              <ChevronRight className="ml-auto" />
            </Button>
          </li>}
          {steps.slice(0, cursor + 5).map((step, i) => options.fold && i < cursor ? null : (
            <Row key={step.task} step={step} current={cursor === i} done={i < cursor} paused={paused}
              progress={seconds ? Math.round(tick * 100 / seconds) : 0} options={options} notify={notify}
              prompt={waiting && <p className="approval-reveal mt-0.5 text-sm">{cursor === 4 ? content.question : content.impact}</p>}>
              {waiting && (cursor === 4 ? <Reply submit={value => { setAnswer(value); advance(5) }} /> : <Approval decide={decide} />)}
            </Row>
          ))}
          {remaining > 0 && <li className={options.compact ? "h-7 pl-10" : "h-[34px] pt-1 pl-10"}>{remaining} more after these</li>}
          {ended && <li className={surface + " flex gap-2 px-4 pt-2.5 pb-2"}>
            <CircleCheckIcon className="mt-0.5 size-4 text-emerald-500" />
            <div><p className="text-[13px] font-medium text-foreground">Run complete</p><p className="tabular-nums">{summary(completed)}</p></div>
          </li>}
        </ol>
        <footer className="flex items-center gap-2 px-4 py-2 leading-4 tabular-nums">
          {ended ? total + " steps" : "Step " + (cursor + 1 - Number(retrying)) + " of " + total}
          <span className="size-1 rounded-full bg-muted-foreground/40" />{duration(elapsed)}
          {!ended && !waiting && <Button variant="outline" size="sm" className="ml-auto text-foreground" onClick={() => pause(!paused)}>
            {paused ? <><Play />Resume</> : <><Pause />Pause</>}
          </Button>}
        </footer>
      </article>
      {notice && <div role="status" className="approval-notice">{notice}</div>}
    </main>
  )
}
