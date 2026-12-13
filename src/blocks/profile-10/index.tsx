import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react"
import { AlertDialog } from "@base-ui/react/alert-dialog"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import {
  CheckIcon,
  ChevronDownIcon,
  CircleCheckIcon,
  CopyIcon,
  EllipsisIcon,
  GlobeIcon,
  LockIcon,
  PlusIcon,
  RefreshCwIcon,
  ShieldAlertIcon,
  Trash2Icon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import { EXAMPLE_KEYS, maskToken, newToken, type ApiKey, type KeyType } from "./keys"
import { EXAMPLE_TOPICS, LANGUAGES, type Language, type SampleTopic } from "./samples"

import "./api-keys.css"

const TYPES: Record<KeyType, { label: string; description: string; icon: typeof LockIcon; className: string }> = {
  secret: {
    label: "Secret",
    description: "Server calls with every scope.",
    icon: LockIcon,
    className: "bg-yellow-500/10 text-yellow-900 border-yellow-500/10 dark:bg-yellow-500/15 dark:text-yellow-500 dark:border-yellow-500/25",
  },
  publishable: {
    label: "Publishable",
    description: "Browser calls from domains you approve.",
    icon: GlobeIcon,
    className: "bg-emerald-500/10 text-emerald-900 border-emerald-500/10 dark:bg-emerald-500/15 dark:text-emerald-500 dark:border-emerald-500/25",
  },
}

/** The button of an open menu looks as it does at rest, and so does its row. */
const TRIGGER = "not-hover:aria-expanded:bg-transparent"

/** Copies its text and shows a check for a moment. */
function CopyButton({ text, label, size }: { text: string; label: string; size: "icon-xs" | "icon-sm" }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])
  const Icon = copied ? CheckIcon : CopyIcon
  return (
    <Button
      variant="ghost"
      size={size}
      aria-label={copied ? "Copied" : label}
      onClick={() => {
        // without the permission to write the clipboard there is nothing to confirm
        navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {})
      }}
    >
      <Icon className={size === "icon-sm" ? "size-3.5" : undefined} />
    </Button>
  )
}

function TypeBadge({ type }: { type: KeyType }) {
  const { label, icon: Icon, className } = TYPES[type]
  return (
    <span className={`inline-flex h-5 items-center gap-1 rounded-[6px] border px-[5px] text-xs font-medium ${className}`}>
      <Icon aria-hidden className="size-3" />
      {label}
    </span>
  )
}

function Domains({ apiKey }: { apiKey: ApiKey }) {
  const [first, ...others] = apiKey.domains
  if (!first) return <span className="text-muted-foreground">{apiKey.type === "secret" ? "Server only" : "No domains"}</span>
  return (
    <span className="flex items-center gap-1.5">
      <span className={apiKey.revoked ? "text-muted-foreground" : ""}>{first}</span>
      {others.length > 0 && (
        <Popover>
          <PopoverTrigger
            openOnHover
            delay={600}
            closeDelay={300}
            aria-label={`${others.length} more`}
            className="inline-flex h-5 items-center rounded-[6px] border dark:bg-input/30 px-[5px] text-xs font-medium tabular-nums outline-offset-1 outline-ring focus-visible:outline-2"
          >
            +{others.length}
          </PopoverTrigger>
          <PopoverContent align="start" alignOffset={4} className="w-auto gap-1">
            <PopoverTitle className="mb-1 text-xs text-muted-foreground">Allowed Domains</PopoverTitle>
            {apiKey.domains.map((domain) => (
              <span key={domain}>{domain}</span>
            ))}
          </PopoverContent>
        </Popover>
      )}
    </span>
  )
}

const initials = (name: string) => name.split(" ").map((part) => part[0]).join("").slice(0, 2)

/** The dialog that names a new key and chooses its type. */
function NewKeyDialog({ onCreate }: { onCreate: (name: string, type: KeyType) => void }) {
  const [open, setOpen] = useState(false)
  const [type, setType] = useState<KeyType>("secret")
  const [invalid, setInvalid] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const name = input.current?.value.trim()
    if (!name) {
      setInvalid(true)
      input.current?.focus()
      return
    }
    setOpen(false)
    onCreate(name, type)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) return
        setType("secret")
        setInvalid(false)
      }}
    >
      <DialogTrigger render={<Button />}>
        <PlusIcon data-icon="inline-start" />
        New Key
      </DialogTrigger>
      <DialogContent className="sm:max-w-md" initialFocus={input}>
        <form onSubmit={submit} noValidate className="contents">
          <DialogHeader>
            <DialogTitle>New Key</DialogTitle>
            <DialogDescription>Name it after the app that will use it.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-5 py-2">
            <Field data-invalid={invalid}>
              <FieldLabel htmlFor="new-key-name" className="leading-none">Name</FieldLabel>
              <Input ref={input} id="new-key-name" placeholder="Billing Worker" autoComplete="off" aria-invalid={invalid} onChange={() => setInvalid(false)} />
              {invalid && <FieldError>Give the key a name.</FieldError>}
            </Field>
            <Field className="gap-1.5">
              <FieldTitle id="new-key-type">Type</FieldTitle>
              <RadioGroup aria-labelledby="new-key-type" value={type} onValueChange={(value) => setType(value as KeyType)} className="grid gap-2">
                {(Object.keys(TYPES) as KeyType[]).map((value) => (
                  <FieldLabel key={value}>
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle className="leading-snug">{TYPES[value].label}</FieldTitle>
                        <FieldDescription>{TYPES[value].description}</FieldDescription>
                      </FieldContent>
                      <Radio.Root
                        value={value}
                        className="flex size-4 shrink-0 items-center justify-center rounded-full border border-input outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:border-primary data-checked:bg-primary dark:bg-input/30 dark:data-checked:bg-primary"
                      >
                        <Radio.Indicator className="size-2 rounded-full bg-primary-foreground" />
                      </Radio.Root>
                    </Field>
                  </FieldLabel>
                ))}
              </RadioGroup>
            </Field>
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Create Key</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/** Asks before a key is revoked, or a revoked one deleted. */
function ConfirmDialog({ apiKey, open, onClose, onConfirm }: { apiKey: ApiKey; open: boolean; onClose: () => void; onConfirm: () => void }) {
  const action = apiKey.revoked ? "Delete Key" : "Revoke Key"
  const name = <strong className="font-medium text-foreground">{apiKey.name}</strong>
  return (
    <AlertDialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-50 grid w-full max-w-xs -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95">
          <div className="grid place-items-center gap-1.5 text-center">
            <AlertDialog.Title className="text-base font-medium">{action}?</AlertDialog.Title>
            <AlertDialog.Description className="text-balance text-muted-foreground md:text-pretty">
              {apiKey.revoked ? <>{name} and its usage history leave this list.</> : <>Requests signed with {name} start failing right away.</>}
            </AlertDialog.Description>
          </div>
          <div className="-mx-4 -mb-4 grid grid-cols-2 gap-2 rounded-b-xl border-t bg-muted/50 p-4">
            <AlertDialog.Close render={<Button variant="outline" />}>Cancel</AlertDialog.Close>
            <Button
              variant="destructive"
              onClick={() => {
                onClose()
                onConfirm()
              }}
            >
              {action}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

function KeyRow({ apiKey, onRoll, onRemove }: { apiKey: ApiKey; onRoll: () => void; onRemove: () => void }) {
  const [asking, setAsking] = useState(false)
  const { revoked } = apiKey
  return (
    <TableRow className="not-hover:has-aria-expanded:bg-transparent">
      <TableCell className="whitespace-normal">
        <div className="flex flex-col gap-0.5">
          <span className={`font-medium ${revoked ? "text-muted-foreground" : ""}`}>{apiKey.name}</span>
          <span className={`text-xs ${revoked ? "text-destructive" : "text-muted-foreground"}`}>{revoked ? `Revoked ${revoked}` : apiKey.used}</span>
        </div>
      </TableCell>
      <TableCell>
        <span className="flex items-center gap-1">
          <span className={`font-mono text-xs text-muted-foreground ${revoked ? "line-through" : ""}`}>{maskToken(apiKey.token)}</span>
          {!revoked && <CopyButton text={apiKey.token} label={`Copy ${apiKey.name} key`} size="icon-xs" />}
        </span>
      </TableCell>
      <TableCell className="max-sm:hidden">
        <TypeBadge type={apiKey.type} />
      </TableCell>
      <TableCell className="max-lg:hidden">
        <Domains apiKey={apiKey} />
      </TableCell>
      <TableCell className="text-muted-foreground tabular-nums max-md:hidden">
        <span className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger render={<Avatar className="size-5" />}>
              <AvatarFallback className="text-[9px] font-medium">{initials(apiKey.createdBy)}</AvatarFallback>
            </TooltipTrigger>
            <TooltipContent className="align-top">Created by {apiKey.createdBy}</TooltipContent>
          </Tooltip>
          {apiKey.created}
        </span>
      </TableCell>
      <TableCell className="text-right">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" className={TRIGGER} aria-label={`Actions for ${apiKey.name}`} />}>
            <EllipsisIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            {!revoked && (
              <>
                <DropdownMenuItem onClick={onRoll}>
                  <RefreshCwIcon />
                  Roll Key
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuItem variant="destructive" onClick={() => setAsking(true)}>
              {revoked ? <Trash2Icon /> : <ShieldAlertIcon />}
              {revoked ? "Delete Key" : "Revoke Key"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <ConfirmDialog apiKey={apiKey} open={asking} onClose={() => setAsking(false)} onConfirm={onRemove} />
      </TableCell>
    </TableRow>
  )
}

/** Code in GitHub's colours, and plain until the highlighter is there, or when it cannot be fetched. */
function Code({ code, language }: { code: string; language: Language }) {
  const [html, setHtml] = useState<string>()
  useEffect(() => {
    let current = true
    const load = () => import("./highlight").then(({ highlight }) => highlight(code, language))
    load()
      // a request that was dropped gets a second chance
      .catch(() => new Promise((wait) => setTimeout(wait, 500)).then(load))
      .then((result) => current && setHtml(result), () => {})
    return () => {
      current = false
    }
  }, [code, language])
  return html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <pre tabIndex={0}>{code}</pre>
}

function QuickStart({ topics }: { topics: readonly SampleTopic[] }) {
  const [topic, setTopic] = useState(topics[0].label)
  const [language, setLanguage] = useState<Language>("typescript")
  const sample = (topics.find(({ label }) => label === topic) ?? topics[0]).samples[language]
  return (
    <Tabs value={topic} onValueChange={(value) => setTopic(value as string)} className="gap-3">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold tracking-tight">Quick Start</h2>
        <TabsList>
          {topics.map(({ label }) => (
            <TabsTrigger key={label} value={label}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      <TabsContent value={topic} render={<figure />} className="rounded-[10px] border bg-card">
        <figcaption className="flex h-9 items-center gap-2 border-b px-3">
          <span className="min-w-0 flex-1 truncate font-mono text-xs text-muted-foreground">{sample.file}</span>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="xs" className={TRIGGER} />}>
              {LANGUAGES[language]}
              <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-32">
              <DropdownMenuRadioGroup value={language} onValueChange={(value) => setLanguage(value as Language)}>
                {(Object.keys(LANGUAGES) as Language[]).map((value) => (
                  <DropdownMenuRadioItem key={value} value={value} closeOnClick>
                    {LANGUAGES[value]}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <CopyButton key={sample.file} text={sample.code} label={`Copy ${sample.file}`} size="icon-sm" />
        </figcaption>
        <ScrollArea key={sample.file} className="keys-code rounded-b-[9px]">
          <Code code={sample.code} language={language} />
        </ScrollArea>
      </TabsContent>
    </Tabs>
  )
}

interface ToastMessage {
  title: string
  description: string
  undo?: () => void
}

/** A message that offers an undo stays twice as long. */
const toastTime = (toast: ToastMessage) => (toast.undo ? 8000 : 4000)
const TOAST_EXIT = 400

/** A message at the top of the page. A newer one covers it, and it looks out from behind until its
 * own time is over. While the pointer or the focus is on one of them the time stands still, and they
 * lie open below each other. */
function Toast({ toast, depth, held, leaving, onLeave, onGone }: { toast: ToastMessage; depth: number; held: boolean; leaving: boolean; onLeave: () => void; onGone: () => void }) {
  const left = useRef(toastTime(toast))
  const next = useRef(leaving ? onGone : onLeave)
  useEffect(() => {
    next.current = leaving ? onGone : onLeave
  })
  useEffect(() => {
    if (held && !leaving) return
    const start = Date.now()
    const timer = window.setTimeout(() => next.current(), leaving ? TOAST_EXIT : left.current)
    return () => {
      window.clearTimeout(timer)
      left.current -= Date.now() - start
    }
  }, [held, leaving])
  const covered = depth > 0 && !held
  return (
    <div role="status" data-leaving={leaving} data-open={held} inert={covered} className="keys-toast" style={{ "--depth": depth } as CSSProperties}>
      <div className={`flex min-w-0 flex-1 items-center gap-2 transition-opacity duration-400 ${covered ? "opacity-0" : ""}`}>
        <CircleCheckIcon aria-hidden className="mr-px -ml-px size-4 shrink-0 text-(--keys-success)" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm leading-5 font-semibold">{toast.title}</div>
          <div className="truncate text-xs leading-[18px] text-(--keys-toast-muted)">{toast.description}</div>
        </div>
        {toast.undo && (
          <button
            type="button"
            onClick={() => {
              toast.undo?.()
              onLeave()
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

export interface ApiKeysProps {
  title?: string
  description?: string
  /** The keys at first; the page keeps its own list from then on. */
  keys?: readonly ApiKey[]
  /** Who a key created here is created by. */
  user?: string
  topics?: readonly SampleTopic[]
  /** Called with the new list after a key was created, rolled, revoked or deleted, and after an undo. */
  onKeysChange?: (keys: readonly ApiKey[]) => void
}

/** The API keys of a project: a table with a menu per key, a dialog for a new one, and code
 * samples to start from. */
export function ApiKeys({
  title = "API Keys",
  description = "Authenticate requests from your servers and browsers.",
  keys: initialKeys = EXAMPLE_KEYS,
  user = "Ezra Nair",
  topics = EXAMPLE_TOPICS,
  onKeysChange,
}: ApiKeysProps) {
  const [keys, setKeys] = useState(initialKeys)
  /** The newest message comes first. */
  const [toasts, setToasts] = useState<readonly (ToastMessage & { id: number; leaving?: boolean })[]>([])
  const [held, setHeld] = useState(false)
  const toastId = useRef(0)

  // an undo can come after other changes, so it starts from the list as it is then
  const latest = useRef(initialKeys)
  const change = (update: (keys: readonly ApiKey[]) => readonly ApiKey[]) => {
    latest.current = update(latest.current)
    setKeys(latest.current)
    onKeysChange?.(latest.current)
  }
  const notify = (message: ToastMessage) => {
    toastId.current += 1
    const id = toastId.current
    setToasts((current) => [{ ...message, id }, ...current].slice(0, 3))
  }

  const leave = (leaving: number) => setToasts((current) => current.map((toast) => (toast.id === leaving ? { ...toast, leaving: true } : toast)))
  const drop = (gone: number) => {
    setToasts((current) => current.filter(({ id }) => id !== gone))
    // a message that goes while it has the pointer or the focus takes the end of both with it
    setHeld(false)
  }

  const create = (name: string, type: KeyType) => {
    const key: ApiKey = { id: crypto.randomUUID(), name, type, token: newToken(type), used: "Never used", domains: [], createdBy: user, created: "Today" }
    change((current) => [key, ...current])
    notify({ title: "Key created", description: name })
  }
  const replace = (verb: string, before: ApiKey, after: Partial<ApiKey>) => {
    const put = (key: ApiKey) => change((current) => current.map((other) => (other.id === key.id ? key : other)))
    put({ ...before, ...after })
    notify({ title: `Key ${verb}`, description: before.name, undo: () => put(before) })
  }
  const roll = (key: ApiKey) => replace("rolled", key, { token: newToken(key.type, key.token), used: "Never used" })
  const revoke = (key: ApiKey) => replace("revoked", key, { revoked: "today" })
  const remove = (key: ApiKey) => {
    const index = latest.current.indexOf(key)
    change((current) => current.filter((other) => other !== key))
    notify({ title: "Key deleted", description: key.name, undo: () => change((current) => [...current.slice(0, index), key, ...current.slice(index)]) })
  }

  return (
    <TooltipProvider>
      <main className="min-h-svh bg-background p-4 text-sm text-(--keys-page-ink) sm:p-8 md:p-12">
        <div className="mx-auto flex max-w-4xl flex-col gap-8">
          <header className="flex flex-col items-center gap-4 text-center">
            <div className="flex flex-col gap-1.5">
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              <p className="text-muted-foreground">{description}</p>
            </div>
            <NewKeyDialog onCreate={create} />
          </header>

          <div className="overflow-hidden rounded-[14px] bg-card text-card-foreground ring-1 ring-foreground/10">
            <Table className="table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="w-44">Key</TableHead>
                  <TableHead className="w-32 max-sm:hidden">Type</TableHead>
                  <TableHead className="w-48 max-lg:hidden">Domains</TableHead>
                  <TableHead className="w-28 max-md:hidden">Created</TableHead>
                  <TableHead className="w-12">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {keys.map((apiKey) => (
                  <KeyRow key={apiKey.id} apiKey={apiKey} onRoll={() => roll(apiKey)} onRemove={() => (apiKey.revoked ? remove : revoke)(apiKey)} />
                ))}
              </TableBody>
            </Table>
          </div>

          <QuickStart topics={topics} />
        </div>

        <div onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          {toasts.map((toast, index) => (
            <Toast
              key={toast.id}
              toast={toast}
              // one that is on its way out no longer covers the next
              depth={toasts.slice(0, index).filter(({ leaving }) => !leaving).length}
              held={held}
              leaving={toast.leaving ?? false}
              onLeave={() => leave(toast.id)}
              onGone={() => drop(toast.id)}
            />
          ))}
        </div>
      </main>
    </TooltipProvider>
  )
}
