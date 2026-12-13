export type Decision = "approve" | "revise" | "deny"

export interface Step {
  task: string
  result: string
  detail: string
  seconds: number
  initialTick?: number
  tag?: string
  note?: string
  extra?: string
  badge?: "Check" | "Changed" | "Skipped" | "Declined" | "Failed" | "Retried"
  open?: "file" | "link" | "tool"
}

export const sample = {
  event: "charge.refunded",
  link: "stripe.com/docs/webhooks",
  test: "stripe-webhook.test.ts",
  file: "src/api/stripe-webhook.ts",
  question: "The same guard covers disputes. Fix both branches, or refunds only?",
  impact: "Takes the consumer pool to 2 machines in production",
  service: "webhook-consumer",
  issue: "LAB-482",
}

export function timeline(data: typeof sample, answer: string, decision: Decision | undefined, revision: string, cursor: number) {
  const tool = { tag: "ops", detail: data.service, open: "tool" } as const
  const steps: Step[] = [
    { task: "Thinking", result: "Traced the failing event", detail: data.event, seconds: 8 },
    { task: "Querying events", result: "41 events queued", detail: "events", seconds: 3, initialTick: 1,
      badge: "Check", note: "39 still pending, 2 already past the retry window" },
    { task: "Reading the Stripe retry docs", result: "Read 4 pages", detail: data.link, seconds: 6,
      open: "link", extra: "The branch gives up after 24 hours, Stripe retries for 3 days" },
    { task: "Running the failing case", result: "Reproduced the 500", detail: data.test, seconds: 12,
      open: "file", extra: "A refund replayed on day 2 hits the guard twice and throws" },
    { task: "Needs your answer", result: "Answered", detail: data.file, seconds: 0, open: "file", note: answer },
    { task: "Editing the refund branch", result: "+12 -3, 24 tests pass", detail: data.file, seconds: 9,
      open: "file", badge: "Changed" },
    { ...tool, task: "Needs your approval", result: "Approved by you", seconds: 0 },
    { ...tool, task: "scale_app", result: "Timed out on attempt 1", seconds: 30,
      badge: cursor > 8 ? "Retried" : "Failed", note: "No acknowledgement from the API after 30s" },
    { tag: "issues", task: "create_issue", result: "Opened " + data.issue, detail: "engineering backlog", seconds: 2, open: "tool" },
  ]
  if (decision === "deny" || decision === "revise") {
    const denied = decision === "deny"
    steps[6] = { ...steps[6], result: denied ? "Declined by you" : "Sent back with your change",
      badge: denied ? "Declined" : "Changed", note: denied ? data.impact : revision }
    steps[7] = { ...steps[7], result: denied ? "Skipped, you declined it" : "Skipped, superseded by your revision",
      seconds: 0, badge: "Skipped", note: undefined }
  } else if (decision === "approve" && cursor >= 8) {
    steps.splice(8, 0, { ...tool, task: "Retrying, attempt 2 of 3", result: "Recovered on attempt 2", seconds: 6 })
  }
  return steps
}

export function duration(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
}

export function summary(steps: Step[]) {
  return (["Declined", "Skipped", "Check", "Retried", "Changed"] as const).flatMap(badge => {
    const count = steps.filter(s => s.badge === badge).length
    return count ? [count + " " + (badge === "Check" ? "to check" : badge.toLowerCase())] : []
  }).join(", ")
}
