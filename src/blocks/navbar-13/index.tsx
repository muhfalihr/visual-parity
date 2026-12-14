import * as React from "react"
import { MegaphoneIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

import "./action-bar.css"

/** Words of the bar; every one of them can be replaced. */
export interface EditorActionBarLabels {
  /** Name of the close control, read by screen readers; the control shows an icon only. */
  close: string
  /** Opens the feedback form. */
  feedback: string
  /** Hides the preview pane; named after what a click does, so it changes with the state. */
  collapse: string
  show: string
  /** Sends the document off; the action reads `sent` from then on. */
  submit: string
  sent: string
}

const LABELS: EditorActionBarLabels = {
  close: "Close",
  feedback: "Send feedback",
  collapse: "Collapse preview",
  show: "Show preview",
  submit: "Submit invoice",
  sent: "Sent for review",
}

/** Text shown in the middle of the content area while it has no content. */
export const EMPTY_CONTENT = "Content area"

/** The close control keeps its looks when pressed or expanded: only the pointer lights it up, with
 * the hover of its variant, the muted background and the dimmer ink of the page. */
const QUIET = "aria-expanded:bg-transparent"

export interface EditorActionBarProps {
  /** Name of the document being edited, after the close control. */
  title: string
  /** The page under the bar. An empty content area is shown when omitted. */
  children?: React.ReactNode
  labels?: Partial<EditorActionBarLabels>
  /** Whether the preview pane is hidden; the toggle reads "Show preview" then. Kept by the bar
   * itself when omitted. */
  previewHidden?: boolean
  onTogglePreview?: (hidden: boolean) => void
  /** Whether the document was sent; the last action reads "Sent for review" from then on. Kept by
   * the bar itself when omitted. */
  sent?: boolean
  onSubmit?: () => void
  onSendFeedback?: () => void
  onClose?: () => void
}

/**
 * Action bar of an editor: a close control, the document's title, and the actions at the right
 * end, over a content area that fills the rest of the page. Below 640px only the last action stays.
 */
export function EditorActionBar({
  title,
  children,
  labels,
  previewHidden: previewHiddenProp,
  onTogglePreview,
  sent: sentProp,
  onSubmit,
  onSendFeedback,
  onClose,
}: EditorActionBarProps) {
  const [hidden, setHidden] = React.useState(false)
  const [sentOff, setSentOff] = React.useState(false)
  const previewHidden = previewHiddenProp ?? hidden
  const sent = sentProp ?? sentOff
  const words = { ...LABELS, ...labels }

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-background text-foreground">
      <header className="flex h-12 shrink-0 items-center justify-between gap-4 border-b pr-4 pl-2">
        <div className="flex min-w-0 items-center gap-2">
          {/* The close control is a square, with a tighter corner than the wide actions */}
          <Button variant="ghost" size="icon" aria-label={words.close} onClick={onClose} className={`${QUIET} rounded-[8px] text-(--ab-label)`}>
            <XIcon />
          </Button>
          <Separator orientation="vertical" className="data-vertical:h-4 data-vertical:self-center" />
          <h1 className="ml-2 truncate text-base leading-5 font-medium">{title}</h1>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="ghost"
            onClick={onSendFeedback}
            className={`${QUIET} text-(--ab-label) max-md:hidden`}
          >
            <MegaphoneIcon data-icon="inline-start" />
            {words.feedback}
          </Button>
          {/* An outline button: its line and its surface are thin veils of the page's light. In
           * the dark theme its own line stays under the keyboard focus, with the ring around it */}
          <Button
            variant="outline"
            aria-pressed={previewHidden}
            onClick={() => {
              setHidden(!previewHidden)
              onTogglePreview?.(!previewHidden)
            }}
            className="text-(--ab-label) dark:focus-visible:border-input max-sm:hidden"
          >
            {previewHidden ? words.show : words.collapse}
          </Button>
          {/* Once sent, the action is disabled but keeps answering the pointer, as the reference does */}
          <Button
            disabled={sent}
            onClick={() => {
              setSentOff(true)
              onSubmit?.()
            }}
            className="disabled:pointer-events-auto disabled:opacity-100"
          >
            {sent ? words.sent : words.submit}
          </Button>
        </div>
      </header>

      <div className="min-h-0 flex-1 p-4">
        <div className="flex h-full items-center justify-center overflow-hidden rounded-(--ab-card-radius) bg-card text-sm text-muted-foreground ring-1 ring-foreground/10">
          {children ?? <p className="px-4 text-center">{EMPTY_CONTENT}</p>}
        </div>
      </div>
    </div>
  )
}
