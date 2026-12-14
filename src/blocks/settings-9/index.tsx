import { useId, useState } from "react"
import { ChevronDownIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

import "./preferences.css"

const tones = {
  green: "border-emerald-500/15 bg-emerald-500/10 text-emerald-900 dark:border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-500",
  violet: "border-violet-500/15 bg-violet-500/10 text-violet-900 dark:border-violet-500/25 dark:bg-violet-500/15 dark:text-violet-500",
  yellow: "border-yellow-500/15 bg-yellow-500/10 text-yellow-900 dark:border-yellow-500/25 dark:bg-yellow-500/15 dark:text-yellow-500",
  outline: "",
}

type Preference = {
  id: string
  label: string
  description: string
  badge?: { text: string; tone: keyof typeof tones }
} & (
  | { options: readonly string[]; initial: string }
  | { options?: never; initial: boolean }
)

export interface WorkspacePreferencesProps {
  title?: string
  description?: string
  sections?: readonly { title: string; fields: readonly Preference[] }[]
  onChange?: (id: string, value: string | boolean) => void
}

const defaults: NonNullable<WorkspacePreferencesProps["sections"]> = [
  {
    title: "General",
    fields: [
      {
        id: "view", label: "Default view", description: "Choose which layout opens on launch.",
        options: ["Board", "List", "Timeline", "Calendar"], initial: "Board",
      },
      {
        id: "date", label: "Date format", description: "Set how dates appear across the app.",
        options: ["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"], initial: "MM/DD/YYYY",
      },
      {
        id: "week", label: "First day of week", description: "Used for calendars and date pickers.",
        options: ["Monday", "Sunday", "Saturday", "Friday", "Thursday", "Wednesday", "Tuesday"], initial: "Monday",
      },
      {
        id: "autosave", label: "Auto-save drafts", description: "Automatically save unsaved changes.",
        badge: { text: "Recommended", tone: "green" }, initial: true,
      },
      {
        id: "richText", label: "Rich text editing", description: "Enable formatting toolbar in text fields.",
        badge: { text: "Editor", tone: "outline" }, initial: true,
      },
    ],
  },
  {
    title: "Display",
    fields: [
      {
        id: "theme", label: "Color theme", description: "Choose your preferred color scheme.",
        badge: { text: "Shared", tone: "violet" }, options: ["System", "Light", "Dark"], initial: "System",
      },
      {
        id: "sidebar", label: "Sidebar position", description: "Set the navigation sidebar placement.",
        options: ["Left", "Right"], initial: "Left",
      },
      {
        id: "reduceMotion", label: "Reduce animations", description: "Minimize motion for accessibility.",
        badge: { text: "Accessibility", tone: "yellow" }, initial: false,
      },
      {
        id: "tooltips", label: "Show tooltips", description: "Display helpful hints on hover.",
        initial: true,
      },
    ],
  },
]

function PreferenceRow({ field, onChange }: { field: Preference; onChange: WorkspacePreferencesProps["onChange"] }) {
  const id = useId()
  const { badge } = field
  const control = { "aria-labelledby": id, "aria-describedby": id + "-help" }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 px-[17px] py-[11px]">
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <span id={id} className="font-medium leading-snug">{field.label}</span>
          {badge && (
            <Badge variant="outline" className={`h-[18px] rounded-sm px-1 text-[10px] leading-[14px] ${tones[badge.tone]}`}>
              {badge.text}
            </Badge>
          )}
        </div>
        <p id={control["aria-describedby"]} className="line-clamp-2 leading-normal text-muted-foreground">{field.description}</p>
      </div>
      {field.options ? (
        <Select defaultValue={field.initial} onValueChange={value => value !== null && onChange?.(field.id, value)}>
          <SelectTrigger {...control} className="w-40 shrink-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="ring-popover-foreground/10">
            <SelectGroup>
              {field.options.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}
            </SelectGroup>
          </SelectContent>
        </Select>
      ) : (
        <Switch {...control} className="dark:[--foreground:#fafafa]" defaultChecked={field.initial} onCheckedChange={checked => onChange?.(field.id, checked)} />
      )}
    </div>
  )
}

function PreferencesSection({ title, fields, onChange }: {
  title: string
  fields: readonly Preference[]
  onChange: WorkspacePreferencesProps["onChange"]
}) {
  const [open, setOpen] = useState(true)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="rounded-[14px] border border-(--prefs-edge) bg-(--prefs-header) bg-clip-padding dark:bg-clip-border">
      <CollapsibleTrigger className="flex h-9 w-full items-center justify-between rounded-[3px] pr-6 pl-4 font-semibold focus-visible:relative focus-visible:ring-2 focus-visible:ring-(--prefs-focus) focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring/50">
        {title}
        <ChevronDownIcon className={`size-4 text-muted-foreground transition-transform ${open ? "" : "-rotate-90"}`} />
      </CollapsibleTrigger>
      <CollapsibleContent className="relative -mx-px -mb-px divide-y rounded-[14px] border bg-card bg-clip-padding shadow-xs dark:bg-clip-border">
        {fields.map(field => <PreferenceRow key={field.id} field={field} onChange={onChange} />)}
      </CollapsibleContent>
    </Collapsible>
  )
}

export function WorkspacePreferences({
  title = "Workspace Preferences",
  description = "Adjust defaults that apply across your entire workspace.",
  sections = defaults,
  onChange,
}: WorkspacePreferencesProps) {
  return (
    <main className="min-h-svh bg-background p-4 text-sm text-foreground sm:p-8 md:p-12">
      <div className="mx-auto flex max-w-2xl flex-col gap-5">
        <header className="flex flex-col gap-0.5">
          <h1 className="text-xl font-semibold">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </header>
        {sections.map(section => <PreferencesSection key={section.title} {...section} onChange={onChange} />)}
      </div>
    </main>
  )
}
