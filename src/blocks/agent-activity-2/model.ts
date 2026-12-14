import { Code, Database, FileText, Pencil, Sparkles, type LucideIcon } from "lucide-react"
import { LinkIcon } from "@/components/icons"

export interface RunStep {
  icon: LucideIcon
  label: string
  pending?: string
  detail: string
  durationMs: number
  tag?: string
  copy?: string
  open?: string
  file?: string
  tool?: boolean
  raw?: string
  result?: string
}

const path = "src/api/stripe-webhook.ts"
const worker = "src/queue/events-worker.ts"

export const example: RunStep[] = [
  { icon: Sparkles, label: "Thought for 8s", detail: "the 500 on charge.refunded", durationMs: 8000,
    copy: "topic", raw: "think   plan=8 steps  budget=8s" },
  { icon: FileText, label: "Read 412 lines", detail: path, durationMs: 5000,
    copy: "path", open: "file", file: path, raw: "read    " + path, result: "412 lines" },
  { icon: Code, label: "6 files, 2 of them handlers", pending: 'Running grep "charge.refunded"',
    detail: 'grep -rn "charge.refunded" src', durationMs: 2000, tool: true, copy: "command",
    raw: 'grep    "charge.refunded"', result: "6 files  2 handlers" },
  { icon: Database, label: "41 rows in 320ms", pending: "Querying events",
    detail: "events where type = 'charge.refunded'", durationMs: 320, copy: "query", open: "in console",
    tool: true, raw: "query   events type=charge.refunded", result: "41 rows  320ms" },
  { icon: Pencil, label: "+12 -3 in the webhook", pending: "Editing stripe-webhook.ts",
    detail: path, durationMs: 9000, file: path, copy: "path", open: "file", raw: "edit    " + path, result: "+12 -3" },
  { icon: Code, label: "Exit 0 in 12.4s", pending: "Running pnpm test",
    detail: "pnpm test src/api/__tests__/stripe-webhook.test.ts", durationMs: 12400, tool: true,
    copy: "command", raw: "exec    pnpm test stripe-webhook.test.ts", result: "exit=0  12.4s" },
  { icon: Pencil, label: "+8 -1 in the worker", pending: "Editing events-worker.ts",
    detail: worker, durationMs: 6000, file: worker, copy: "path", open: "file", raw: "edit    " + worker, result: "+8 -1" },
  { icon: LinkIcon, label: "Created LAB-482", pending: "create_issue", detail: "engineering backlog",
    tag: "issues", durationMs: 2000, tool: true, copy: "name", open: "in tracker",
    raw: "mcp     issues.create_issue", result: "LAB-482" },
]

export function duration(ms: number) {
  return ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}s`
}

export function logLines(steps: readonly RunStep[], count: number, started: string, stopped: boolean) {
  const [hours, minutes, seconds = 4] = /^\d\d?:\d\d(:\d\d)?$/.test(started)
    ? started.split(":").map(Number) : [0, 0, 0]
  let elapsed = 0
  const time = () => new Date(((hours * 60 + minutes) * 60 + seconds) * 1000 + elapsed).toISOString().slice(11, 19)
  const lines = steps.slice(0, count + 1).map((step, i) => {
    const line = time() + "  " + (step.raw ?? step.detail)
    if (i === count) return line
    elapsed += step.durationMs
    return step.result ? line + "  " + step.result : line
  })
  if (stopped || count === steps.length) {
    lines[count] = `${time()}  ${stopped ? "stop" : "done"}    ${count} steps  ${duration(elapsed)}`
  }
  if (stopped) {
    lines[count] += `  ${steps.length - count} cancelled`
    for (const step of steps.slice(count)) {
      lines.push("          skip    " + (step.raw?.slice(8) ?? step.detail) + "  cancelled")
    }
  }
  return lines
}
