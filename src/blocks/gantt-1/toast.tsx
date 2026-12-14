import { createLucideIcon, InfoIcon } from "lucide-react"

/** Lucide's circle-check with the smaller check it had before. */
const CircleCheckIcon = createLucideIcon("circle-check-small", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "circle" }],
  ["path", { d: "m9 12 2 2 4-4", key: "check" }],
])

export interface ToastMessage {
  title: string
  description: string
  tone: "success" | "info"
  /** Takes the change back; the toast then has buttons. */
  undo?: () => void
}

/** The message at the top of the page. */
export function Toast({ message, leaving, onDismiss }: { message: ToastMessage; leaving: boolean; onDismiss: () => void }) {
  const Icon = message.tone === "success" ? CircleCheckIcon : InfoIcon
  return (
    <div className={`g1-toast ${leaving ? "g1-toast-leaving" : ""}`} role="status">
      <div className="flex min-h-[39px] items-center gap-2">
        <Icon className={`-mr-px -ml-px size-4.5 shrink-0 ${message.tone === "success" ? "text-(--g1-ok)" : "text-muted-foreground"}`} />
        <div className="min-w-0">
          <div className="text-sm/5 font-semibold">{message.title}</div>
          <div className="text-xs/[18px] text-(--g1-toast-muted)">{message.description}</div>
        </div>
      </div>
      {message.undo && (
        <div className="mt-3.5 flex justify-end gap-2 text-xs font-medium *:h-6 *:rounded-[4px] *:px-2 *:outline-none *:focus-visible:ring-3 *:focus-visible:ring-ring/50">
          <button type="button" onClick={onDismiss} className="bg-(--g1-toast-cancel)">
            Dismiss
          </button>
          <button
            type="button"
            className="bg-foreground text-background"
            onClick={() => {
              message.undo?.()
              onDismiss()
            }}
          >
            Undo
          </button>
        </div>
      )}
    </div>
  )
}
