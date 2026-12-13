/**
 * The report of a finished run: what each item came to, what a retry makes of it, and the figures
 * the footer writes. The totals of the reference are not stored: 4m 43s, 5m 49s and 6m 7s are the
 * sums of the items' seconds before and after their retries.
 */

export type Outcome = "done" | "failed" | "skipped"

export interface RunItem {
  id: string
  title: string
  outcome: Outcome
  /** The line under the title. */
  detail: string
  /** `true` when the detail is a command, set in the monospace face. */
  command?: boolean
  seconds: number
  /** A finished item that nothing has verified. */
  unsupported?: boolean
  /** The item that has to succeed first; a retry of that one runs this one again too. */
  after?: string
  /** Something a retry cannot fix. Until it is cleared, the item is left out of every retry. */
  blocker?: { hint: string; action: string; cleared: string }
  /** What the item comes to when it runs again; without it the item cannot be retried. */
  retry?: { detail: string; command?: boolean; seconds: number }
}

/** What has happened to the items since the report came in. */
export interface RunState {
  running: readonly string[]
  recovered: readonly string[]
  cleared: readonly string[]
  /** The run was closed with what had succeeded. */
  kept: boolean
  discarded: boolean
}

export const INITIAL_STATE: RunState = { running: [], recovered: [], cleared: [], kept: false, discarded: false }

/** An item as the report shows it. */
export interface ItemView {
  item: RunItem
  outcome: Outcome | "retrying"
  detail: string
  command: boolean
  seconds: number
  /** The blocker that still has to be cleared. */
  blocker?: RunItem["blocker"]
  closed: boolean
}

export function viewItem(item: RunItem, state: RunState): ItemView {
  const base = { item, seconds: item.seconds, command: false, closed: false }
  if (state.running.includes(item.id)) return { ...base, outcome: "retrying", detail: "Running again" }
  if (item.retry && state.recovered.includes(item.id)) {
    return { ...base, outcome: "done", detail: item.retry.detail, command: !!item.retry.command, seconds: item.retry.seconds }
  }
  const closed = state.kept && item.outcome !== "done"
  const cleared = !!item.blocker && state.cleared.includes(item.id)
  return {
    ...base,
    outcome: item.outcome,
    detail: cleared && item.blocker && !closed ? item.blocker.cleared : item.detail,
    command: !!item.command,
    blocker: cleared || closed ? undefined : item.blocker,
    closed,
  }
}

/** Whether a retry can do anything for the item itself. */
export const canRetry = (view: ItemView) => view.outcome === "failed" && !view.blocker && !view.closed && !!view.item.retry

/** The items that run when the given ones are retried: those and whatever was skipped behind them. */
export function retryQueue(views: readonly ItemView[], ids: readonly string[]) {
  const queue = new Set(ids)
  for (const { item, outcome } of views) {
    if (outcome === "skipped" && item.retry && item.after && queue.has(item.after)) queue.add(item.id)
  }
  return [...queue]
}

export function formatDuration(seconds: number) {
  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`
}

export const totalSeconds = (views: readonly ItemView[]) => views.reduce((sum, view) => sum + view.seconds, 0)

const LABEL = { done: "Done", failed: "Failed", skipped: "Skipped", retrying: "Retrying" } as const
export const outcomeLabel = (outcome: ItemView["outcome"]) => LABEL[outcome]

/** One item as plain text, for the clipboard. */
export const rowText = (view: ItemView) =>
  `${view.item.title} [${outcomeLabel(view.outcome)}] ${formatDuration(view.seconds)}\n  ${view.detail}`

export const reportText = (title: string, views: readonly ItemView[]) =>
  [title, ...views.map(rowText), `Ran ${formatDuration(totalSeconds(views))}`].join("\n")

/** The run of the reference. The number of the filed issue is fictional. */
export const EXAMPLE_ITEMS: readonly RunItem[] = [
  {
    id: "reproduce",
    title: "Reproduce the 500 on charge.refunded",
    outcome: "done",
    detail: "pnpm test src/api/__tests__/stripe-webhook.test.ts",
    command: true,
    seconds: 148,
  },
  {
    id: "patch",
    title: "Patch the refund branch in stripe-webhook.ts",
    outcome: "done",
    detail: "Nothing checked this",
    seconds: 92,
    unsupported: true,
  },
  {
    id: "drain",
    title: "Drain the 41 queued events",
    outcome: "failed",
    detail: "Stripe returned 429 on the replay endpoint. The limit resets in 60s",
    seconds: 31,
    retry: { detail: "41 of 41 events replayed", seconds: 88 },
  },
  {
    id: "restart",
    title: "Restart the events worker",
    outcome: "skipped",
    detail: "Waiting on the queue drain above",
    seconds: 0,
    after: "drain",
    retry: { detail: "pm2 restart events-worker", command: true, seconds: 9 },
  },
  {
    id: "file",
    title: "File the regression in Linear",
    outcome: "failed",
    detail: "The Linear server holds no issues:create scope",
    seconds: 12,
    blocker: {
      hint: "A workspace admin has to grant the scope. A retry alone will fail again.",
      action: "Grant issues:create",
      cleared: "The blocker is cleared. Retry to run this item again.",
    },
    retry: { detail: "Filed LAB-482 in Linear", seconds: 30 },
  },
]
