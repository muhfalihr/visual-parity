import { useCallback, useEffect, useRef, useState } from "react"
import {
  ActivityIcon,
  CheckIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  ClipboardListIcon,
  CopyIcon,
  EllipsisVerticalIcon,
  LoaderCircleIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import {
  EXAMPLE_ITEMS,
  INITIAL_STATE,
  canRetry,
  formatDuration,
  outcomeLabel,
  reportText,
  retryQueue,
  rowText,
  totalSeconds,
  viewItem,
  type ItemView,
  type RunItem,
  type RunState,
} from "./model"

import "./report.css"

/** When the items of the report arrive, in milliseconds after the one before. */
const ARRIVALS = [1240, 760, 900, 480, 840]
const RETRY_TIME = 1600
const TOAST_TIME = 4000
/** The message starts its 400 ms way out and is taken away halfway, as in the reference. */
const TOAST_EXIT = 200

const TONES = {
  green: "bg-emerald-500/10 text-emerald-900 ring-emerald-500/10 dark:bg-emerald-500/15 dark:text-emerald-500 dark:ring-emerald-500/25",
  red: "bg-destructive/10 text-red-900 ring-destructive/10 dark:bg-destructive/15 dark:text-destructive dark:ring-destructive/25",
  amber: "bg-yellow-500/10 text-yellow-900 ring-yellow-500/10 dark:bg-yellow-500/15 dark:text-yellow-500 dark:ring-yellow-500/25",
  violet: "bg-violet-500/10 text-violet-900 ring-violet-500/10 dark:bg-violet-500/15 dark:text-violet-500 dark:ring-violet-500/25",
  neutral: "bg-(--rr-neutral) text-(--rr-strong) ring-border",
}
type Tone = keyof typeof TONES

const OUTCOME_TONE: Record<ItemView["outcome"], Tone> = { done: "green", failed: "red", skipped: "amber", retrying: "violet" }

const OUTCOME_ICON = {
  done: <CheckIcon className="text-emerald-500" />,
  failed: <XIcon className="text-destructive" />,
  skipped: <span className="block size-4 rounded-full border border-dashed border-muted-foreground/40" />,
  retrying: <LoaderCircleIcon className="text-muted-foreground motion-safe:animate-spin" />,
}

const smallButton = "h-7 px-2.5 text-[12.8px] leading-5"
const outlineButton = `${smallButton} text-(--rr-strong)`

function StatusBadge({ tone, className = "", children }: { tone: Tone; className?: string; children: string }) {
  return (
    <span className={`inline-flex h-5 shrink-0 items-center rounded-[6px] px-1.5 text-xs whitespace-nowrap ring-1 ring-inset ${TONES[tone]} ${className}`}>
      {children}
    </span>
  )
}

function Bar({ className }: { className: string }) {
  return <span aria-hidden className={`block shrink-0 rounded-[6px] motion-safe:animate-pulse ${className}`} />
}

/** An action of a row. It waits for the pointer or the keyboard from 768 pixels on; below that,
 * where there may be no pointer, it is always there. */
function RowAction({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={label}
            onClick={onClick}
            className="md:opacity-0 md:group-focus-within/row:opacity-100 md:group-hover/row:opacity-100"
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent className="dark:text-[#0a0a0a]">{label}</TooltipContent>
    </Tooltip>
  )
}

function ReportRow({
  view,
  busy,
  entering,
  onCopy,
  onRetry,
  onClear,
}: {
  view: ItemView
  busy: boolean
  entering: boolean
  onCopy: () => void
  onRetry: () => void
  onClear: () => void
}) {
  const { item, outcome, blocker } = view
  return (
    <li className={`group/row flex items-start gap-2.5 ${entering ? "rr-enter" : ""}`}>
      <span className="mt-1 size-4 shrink-0 [&>svg]:size-4">{OUTCOME_ICON[outcome]}</span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2">
          <h3 className="py-0.5 text-[13px] leading-5">{item.title}</h3>
          <div className="flex h-6 items-center gap-2">
            <StatusBadge tone={OUTCOME_TONE[outcome]}>{outcomeLabel(outcome)}</StatusBadge>
            {item.unsupported && <StatusBadge tone="neutral">Unsupported</StatusBadge>}
            {view.closed && <StatusBadge tone="neutral">Closed</StatusBadge>}
            <span className="flex gap-0.5">
              {canRetry(view) && !busy && (
                <RowAction label="Retry this item" onClick={onRetry}>
                  <RefreshCwIcon />
                </RowAction>
              )}
              <RowAction label="Copy this row" onClick={onCopy}>
                <CopyIcon />
              </RowAction>
            </span>
          </div>
        </div>
        {blocker ? (
          <>
            <p className="text-sm leading-[21px] text-muted-foreground">{blocker.hint}</p>
            <Button variant="outline" size="sm" disabled={busy} onClick={onClear} className={`mt-1.5 ${outlineButton}`}>
              {blocker.action}
            </Button>
          </>
        ) : (
          <p className={`text-xs leading-[18px] text-muted-foreground ${view.command ? "rr-command break-all" : ""}`}>{view.detail}</p>
        )}
      </div>
      <span className="mt-0.5 min-w-12 shrink-0 text-right text-xs leading-5 text-muted-foreground tabular-nums">{formatDuration(view.seconds)}</span>
    </li>
  )
}

/** The place of the item that is still being read. */
function PendingRow() {
  return (
    <li className="flex h-11 items-start gap-2.5">
      <LoaderCircleIcon className="mt-1 size-4 shrink-0 text-muted-foreground motion-safe:animate-spin" />
      <div className="flex-1">
        <p className="shimmer shimmer-duration-2400 w-fit py-0.5 text-[13px] leading-5 text-muted-foreground">Reading the next item</p>
        <Bar className="mt-1 h-3 w-[222px] max-w-full bg-(--rr-skeleton-inset)" />
      </div>
      <Bar className="mt-0.5 h-3 w-8 bg-(--rr-skeleton-inset)" />
    </li>
  )
}

interface ToastMessage {
  title: string
  description: string
  tone?: "success" | "error"
  undo?: () => void
}

/** A message at the top of the page. A newer one covers it, and it looks out from behind until its
 * own four seconds are over. */
function Toast({ toast, depth, onGone }: { toast: ToastMessage; depth: number; onGone: () => void }) {
  const [leaving, setLeaving] = useState(false)
  const gone = useRef(onGone)
  useEffect(() => {
    gone.current = onGone
  })
  useEffect(() => {
    const timer = window.setTimeout(() => (leaving ? gone.current() : setLeaving(true)), leaving ? TOAST_EXIT : TOAST_TIME)
    return () => window.clearTimeout(timer)
  }, [leaving])
  return (
    <div role="status" data-leaving={leaving} inert={depth > 0} className="rr-toast" style={{ "--depth": depth } as React.CSSProperties}>
      <div className={`flex min-w-0 flex-1 items-center gap-2 transition-opacity duration-400 ${depth > 0 ? "opacity-0" : ""}`}>
        {toast.tone === "success" && <CircleCheckIcon className="-mx-px size-[18px] shrink-0 text-(--rr-success)" />}
        {toast.tone === "error" && <CircleAlertIcon className="-mx-px size-[18px] shrink-0 text-destructive" />}
        <div className="min-w-0 flex-1">
          <div className="text-sm leading-5 font-semibold">{toast.title}</div>
          <div className="text-xs leading-[18px] text-(--rr-toast-muted)">{toast.description}</div>
        </div>
        {toast.undo && (
          <button
            type="button"
            onClick={() => {
              toast.undo?.()
              setLeaving(true)
            }}
            className="h-6 shrink-0 rounded-[4px] bg-foreground px-2 text-xs font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Undo
          </button>
        )}
      </div>
    </div>
  )
}

export interface RunOutcomeReportProps {
  title?: string
  /** Copied by the menu and named by its "Full activity" message. */
  runId?: string
  items?: readonly RunItem[]
  /** `false` shows the complete report at once instead of reading it in item by item. */
  stream?: boolean
  /** Called by "Full activity"; without it the report only says so. */
  onOpenActivity?: (runId: string) => void
}

/** The report of a finished run: what each item came to, with a retry for what failed, a way to
 * clear what a retry cannot fix, and the choice to keep what succeeded or to discard the run. */
export function RunOutcomeReport({
  title = "Reproduce webhook failure",
  runId = "run_7c31be",
  items = EXAMPLE_ITEMS,
  stream = true,
  onOpenActivity,
}: RunOutcomeReportProps) {
  const [arrived, setArrived] = useState(stream ? 0 : items.length)
  const [state, setState] = useState<RunState>(INITIAL_STATE)
  /** The newest message comes first. */
  const [toasts, setToasts] = useState<readonly (ToastMessage & { key: number })[]>([])
  const toastKey = useRef(0)

  const reading = arrived < items.length
  useEffect(() => {
    if (!reading) return
    const timer = window.setTimeout(() => setArrived((count) => count + 1), ARRIVALS[arrived % ARRIVALS.length])
    return () => window.clearTimeout(timer)
  }, [reading, arrived])

  const showToast = useCallback((message: ToastMessage) => {
    toastKey.current += 1
    const key = toastKey.current
    setToasts((current) => [{ ...message, key }, ...current].slice(0, 3))
  }, [])

  const views = items.map((item) => viewItem(item, state))
  const busy = state.running.length > 0
  const succeeded = views.filter((view) => view.outcome === "done").length
  const retryable = views.filter(canRetry).map((view) => view.item.id)
  const complete = succeeded === items.length
  const actionable = !complete && !state.kept

  // a retry settles everything it ran at once
  useEffect(() => {
    if (!state.running.length) return
    const timer = window.setTimeout(() => {
      const next: RunState = { ...state, running: [], recovered: [...state.recovered, ...state.running] }
      const failed = items.filter((item) => viewItem(item, next).outcome === "failed").length
      setState(next)
      showToast({
        title: "Retry finished",
        description: failed ? `${state.running.length} recovered, ${failed} still failed.` : "Everything that failed has now settled.",
        tone: failed ? "error" : "success",
      })
    }, RETRY_TIME)
    return () => window.clearTimeout(timer)
  }, [state, items, showToast])

  const retry = (ids: readonly string[]) => setState((current) => ({ ...current, running: retryQueue(views, ids) }))

  const clear = (item: RunItem) => {
    setState((current) => ({ ...current, cleared: [...current.cleared, item.id] }))
    showToast({ title: "Blocker cleared", description: `${item.title} is ready to retry.`, tone: "success" })
  }

  const keep = () => {
    setState((current) => ({ ...current, kept: true }))
    showToast({
      title: "Kept what succeeded",
      description: `${succeeded} finished items kept, ${items.length - succeeded} closed.`,
      tone: "success",
      undo: () => setState((current) => ({ ...current, kept: false })),
    })
  }

  const copy = async (what: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast({ title: `Copied the ${what}`, description: "It is on your clipboard.", tone: "success" })
    } catch {
      showToast({ title: `Could not copy the ${what}`, description: "The browser refused the clipboard.", tone: "error" })
    }
  }

  const setDiscarded = (discarded: boolean) => setState((current) => ({ ...current, running: [], discarded }))

  const ran = `ran ${formatDuration(totalSeconds(views))}`
  const summary = state.discarded
    ? `Discarded after ${succeeded} succeeded`
    : busy
      ? `Retrying ${state.running.length} of ${items.length}`
      : `${items.length} settled, ${succeeded} succeeded`

  return (
    <main className="min-h-svh bg-background px-6 py-16 text-foreground">
      <article className="mx-auto max-w-2xl rounded-[14px] border border-border bg-(--rr-shell) bg-clip-padding" aria-busy={reading}>
        <header className="flex h-9 items-center gap-1 pr-2.5 pl-4">
          {reading && arrived === 0 ? (
            <Bar className="mr-auto h-4 w-52 bg-(--rr-skeleton)" />
          ) : (
            <h2 className="mr-auto truncate pr-2 text-sm leading-5 font-semibold text-(--rr-strong)">{title}</h2>
          )}
          {reading ? (
            <>
              <span role="status" className="shimmer shimmer-duration-2400 shrink-0 text-xs leading-5 text-muted-foreground">
                Reading the report
              </span>
              <Bar className="mx-px size-[26px] bg-(--rr-skeleton)" />
            </>
          ) : (
            <>
              <StatusBadge
                tone={state.discarded ? "neutral" : complete ? "green" : "amber"}
                className={stream && state === INITIAL_STATE ? "rr-enter" : ""}
              >
                {state.discarded ? "Discarded" : complete ? "Completed" : "Completed with issues"}
              </StatusBadge>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Run options"
                      // the reference marks the pointer on it, not that its menu is open
                      className="text-muted-foreground not-hover:aria-expanded:bg-transparent not-hover:aria-expanded:text-muted-foreground"
                    />
                  }
                >
                  <EllipsisVerticalIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>This run</DropdownMenuLabel>
                    <DropdownMenuItem
                      onClick={() => {
                        onOpenActivity?.(runId)
                        showToast({ title: "Opening the full activity", description: `Full activity for ${runId}.` })
                      }}
                    >
                      <ActivityIcon />
                      Full activity
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => copy("run id", runId)}>
                      <CopyIcon />
                      Copy run id
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => copy("report", reportText(title, views))}>
                      <ClipboardListIcon />
                      Copy the report
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  {state.discarded ? (
                    <DropdownMenuItem onClick={() => setDiscarded(false)}>
                      <RotateCcwIcon />
                      Restore run
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem variant="destructive" onClick={() => setDiscarded(true)}>
                      <Trash2Icon />
                      Discard
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </header>

        {!state.discarded && (
          <ol className="-mx-px flex flex-col gap-3 rounded-[14px] border border-border bg-card px-[15px] pt-[11px] pb-[13px]">
            {views.slice(0, arrived).map((view) => (
              <ReportRow
                key={view.item.id}
                view={view}
                busy={busy}
                entering={stream}
                onCopy={() => copy("row", rowText(view))}
                onRetry={() => retry([view.item.id])}
                onClear={() => clear(view.item)}
              />
            ))}
            {reading && <PendingRow />}
          </ol>
        )}

        <footer className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2 text-xs leading-4 text-muted-foreground">
          {reading ? (
            <>
              <span className="mr-auto flex h-7 items-center gap-px px-px">
                <Bar className="h-[26px] w-[94px] bg-(--rr-skeleton)" />
                <Bar className="h-[26px] w-[159px] bg-(--rr-skeleton)" />
              </span>
              <Bar className="mr-px h-3 w-44 bg-(--rr-skeleton)" />
            </>
          ) : (
            <>
              {state.discarded ? (
                <Button variant="outline" size="sm" className={`mr-auto ${outlineButton}`} onClick={() => setDiscarded(false)}>
                  Restore run
                </Button>
              ) : (
                actionable && (
                  <div role="group" aria-label="What to do with the run" className="mr-auto flex">
                    {(retryable.length > 0 || busy) && (
                      <RetryButton count={retryable.length} busy={busy} onClick={() => retry(retryable)} />
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={busy}
                      onClick={keep}
                      className={`${outlineButton} ${retryable.length > 0 || busy ? "rounded-l-none rounded-r-lg border-l-0" : ""} focus-visible:z-10`}
                    >
                      Keep what succeeded
                    </Button>
                  </div>
                )
              )}
              <p className={`flex items-center gap-1.5 tabular-nums ${actionable || state.discarded ? "ml-auto" : ""}`}>
                {summary}
                <span aria-hidden className="size-1 rounded-full bg-muted-foreground/40" />
                {ran}
              </p>
            </>
          )}
        </footer>
      </article>

      {toasts.map((toast, depth) => (
        <Toast key={toast.key} toast={toast} depth={depth} onGone={() => setToasts((current) => current.filter((other) => other.key !== toast.key))} />
      ))}
    </main>
  )
}

/** While a retry runs the button keeps the count it was pressed with. */
function RetryButton({ count, busy, onClick }: { count: number; busy: boolean; onClick: () => void }) {
  const [shown, setShown] = useState(count)
  if (!busy && shown !== count) setShown(count)
  return (
    <Button size="sm" disabled={busy} onClick={onClick} className={`rounded-l-lg rounded-r-none focus-visible:z-10 ${smallButton}`}>
      Retry {shown} failed
    </Button>
  )
}
