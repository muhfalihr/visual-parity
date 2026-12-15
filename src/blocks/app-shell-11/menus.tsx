import type { ReactElement } from "react"
import { useState } from "react"
import {
  Check,
  ChevronsUpDown,
  Copy,
  CreditCard,
  Download,
  Ellipsis,
  Eye,
  FlaskConical,
  Hexagon,
  LogOut,
  MessageSquare,
  Monitor,
  Moon,
  Palette,
  Plus,
  RefreshCw,
  Rocket,
  RotateCcw,
  Search,
  Settings,
  SquareCheck,
  Sun,
  Terminal,
  Triangle,
  User,
  UserMinus,
  X,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog"
import {
  DropdownMenu as Menu,
  DropdownMenuContent as Content,
  DropdownMenuGroup as Group,
  DropdownMenuItem as Item,
  DropdownMenuLabel as Label,
  DropdownMenuSeparator as Rule,
  DropdownMenuShortcut as Shortcut,
  DropdownMenuTrigger as Trigger,
} from "@/components/ui/dropdown-menu"
import { useTheme, type ThemeChoice } from "@/hooks/use-theme"
import { cn } from "@/lib/utils"

/** Called with the name of the command that was chosen. The block itself only draws. */
export type Action = (name: string) => void

const marks: [LucideIcon, string][] = [
  [Hexagon, "bg-[#d97757] text-white"],
  [Triangle, "bg-black text-white"],
  [Terminal, "bg-foreground text-background"],
]

/** A round stand-in for the logo of an organization. */
export function Mark({ index, className }: { index: number; className?: string }) {
  const [Icon, color] = marks[index % marks.length]
  return (
    <span className={cn("grid size-5 shrink-0 place-items-center rounded-full", color, className)}>
      <Icon className="size-[60%]!" strokeWidth={2.25} />
    </span>
  )
}

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="flex max-w-full items-center gap-3 p-2 px-4 sm:max-w-md">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <Search className="size-[15px] shrink-0 text-muted-foreground" />
        <div className="flex h-10 flex-1 items-center rounded-lg dark:bg-input/30">
          <input
            aria-label="Search"
            placeholder="Search briefs, people, and documents..."
            className="h-full min-w-0 flex-1 text-sm outline-none placeholder:text-muted-foreground max-md:text-base"
          />
          <DialogClose render={<Button size="icon-xs" variant="ghost" aria-label="Close" className={cn("-mx-1 size-7 [&_svg]:size-4!", quiet)} />}>
            <X />
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}

const projects = [
  ["Orbit Desk", "Agent workspace"],
  ["Relay Kit", "Customer handoffs"],
  ["Review Hub", "QA workspace"],
]
const globes = [
  "linear-gradient(135deg, #4f46e5, #7c3aed 40%, #a21caf 75%, #db2777)",
  "linear-gradient(135deg, #f43f5e, #f97316 40%, #eab308 71%, #84cc16)",
  "linear-gradient(135deg, #38bdf8, #3b82f6 40%, #6366f1 75%, #14b8a6)",
]
const Globe = ({ index, className }: { index: number; className: string }) => (
  <span className={cn("shrink-0 rounded-full", className)} style={{ backgroundImage: globes[index] }} />
)

const environments: [string, LucideIcon][] = [
  ["Production", Rocket],
  ["Preview", Eye],
  ["Sandbox", FlaskConical],
]
const Picked = () => <Check className="ml-auto size-4 text-foreground!" strokeWidth={1.75} />
const crumb = <Button variant="ghost" className="px-2.5 not-hover:aria-expanded:bg-transparent" />

export function Breadcrumb({ action }: { action: Action }) {
  const [project, setProject] = useState(0)
  const [environment, setEnvironment] = useState(0)
  const Icon = environments[environment][1]
  return (
    <div className="flex min-w-0 items-center">
      <Menu>
        <Trigger render={crumb}>
          <Globe index={project} className="size-4" />
          <span className="max-sm:hidden">{projects[project][0]}</span>
          <ChevronsUpDown className="size-3.5 text-muted-foreground" />
        </Trigger>
        <Content align="start" sideOffset={8} alignOffset={-16} className="w-56">
          <Group>
            <Label>Projects</Label>
            {projects.map(([name, about], i) => (
              <Item
                key={name}
                className={cn("gap-1.5", i === project && "bg-accent")}
                onClick={() => setProject(i)}
              >
                <Globe index={i} className="size-5" />
                <span className="leading-5">
                  {name}
                  <span className="block text-xs leading-4 text-muted-foreground!">{about}</span>
                </span>
                {i === project && <Picked />}
              </Item>
            ))}
          </Group>
          <Rule />
          <Item onClick={() => action("Create Project")}>
            <Plus />
            Create Project
          </Item>
        </Content>
      </Menu>
      <span className="mx-1 text-xs text-muted-foreground opacity-60 max-sm:hidden">/</span>
      <div className="max-sm:hidden">
        <Menu>
          <Trigger render={crumb}>
            <Icon />
            {environments[environment][0]}
            <ChevronsUpDown className="size-3.5 text-muted-foreground" />
          </Trigger>
          <Content align="start" sideOffset={8} className="w-48">
            <Group>
              <Label>Environments</Label>
              {environments.map(([name, EnvironmentIcon], i) => (
                <Item key={name} className={cn(i === environment && "bg-accent")} onClick={() => setEnvironment(i)}>
                  <EnvironmentIcon />
                  {name}
                  {i === environment && <Picked />}
                </Item>
              ))}
            </Group>
          </Content>
        </Menu>
      </div>
    </div>
  )
}

const details: [string, LucideIcon][] = [
  ["Refresh details", RefreshCw],
  ["Copy record link", Copy],
  ["Export details", Download],
  ["Reset sidebar", RotateCcw],
]
const bench: [string, LucideIcon][] = [
  ["Refresh view", RefreshCw],
  ["Export snapshot", Download],
  ["Copy link", Copy],
  ["Reset layout", RotateCcw],
]

/** A ghost button that stays grey while the pointer is on it or its menu is open. */
export const quiet = "text-muted-foreground hover:text-muted-foreground aria-expanded:text-muted-foreground"

/** The "…" menu of a panel. Its last item, under the line, puts the panel back as it was. */
export function PanelMenu({ panel, onReset, action }: { panel: "details" | "bench"; onReset: () => void; action: Action }) {
  const items = panel === "bench" ? bench : details
  return (
    <Menu>
      <Trigger
        render={<Button size="icon-sm" variant="ghost" aria-label={`Options of ${panel}`} className={quiet} />}
      >
        <Ellipsis />
      </Trigger>
      <Content align="end" className="w-48">
        {items.map(([name, Icon], i) => (
          <div key={name}>
            {i === items.length - 1 && <Rule />}
            <Item
              onClick={() => {
                if (i === items.length - 1) onReset()
                action(name)
              }}
            >
              <Icon />
              {name}
            </Item>
          </div>
        ))}
      </Content>
    </Menu>
  )
}

/** The sub-pages of a page, when the sidebar shows icons only. */
export function PagesMenu({
  name,
  pages,
  trigger,
  action,
}: {
  name: string
  pages: string[]
  trigger: ReactElement
  action: Action
}) {
  return (
    <Menu>
      <Trigger render={trigger} />
      <Content side="right" align="start" sideOffset={8} className="w-48">
        <Group>
          <Label>{name}</Label>
          {pages.map((page) => (
            <Item key={page} onClick={() => action(page)}>
              {page}
            </Item>
          ))}
        </Group>
      </Content>
    </Menu>
  )
}

export function OperatorMenu({ name, action }: { name: string; action: Action }) {
  const items: [string, LucideIcon][] = [
    ["View Profile", User],
    ["Send Message", MessageSquare],
    ["Assign Task", SquareCheck],
  ]
  return (
    <Menu>
      <Trigger
        aria-label={`Actions for ${name}`}
        className="absolute top-1.5 right-1 grid size-5 place-items-center rounded-md outline-none hover:bg-(--rail-hover) focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-(--rail-hover) md:opacity-0 md:group-hover/operator:opacity-100 md:focus-visible:opacity-100 md:data-popup-open:opacity-100"
      >
        <Ellipsis size={16} />
      </Trigger>
      <Content side="right" align="start" className="w-44">
        <Group>
          <Label className="font-normal">{name}</Label>
          {items.map(([item, Icon]) => (
            <Item key={item} onClick={() => action(`${item}: ${name}`)}>
              <Icon className="size-3.5! text-muted-foreground!" />
              {item}
            </Item>
          ))}
        </Group>
        <Rule />
        <Item variant="destructive" onClick={() => action(`Remove Operator: ${name}`)}>
          <UserMinus className="size-3.5 opacity-70" />
          Remove Operator
        </Item>
      </Content>
    </Menu>
  )
}

const themes: [ThemeChoice, LucideIcon][] = [
  ["light", Sun],
  ["dark", Moon],
  ["system", Monitor],
]

export function AccountMenu({
  children,
  organizations,
  organization,
  onOrganization,
  action,
}: {
  children: ReactElement
  organizations: string[]
  organization: string
  onOrganization: (name: string) => void
  action: Action
}) {
  const { choice, setTheme } = useTheme()
  return (
    <Menu>
      <Trigger render={children} />
      <Content side="right" sideOffset={8} align="end" className="w-60">
        <Group>
          <Label className="font-normal">Organizations</Label>
          {organizations.map((name, i) => (
            <Item key={name} className="gap-1.5" onClick={() => onOrganization(name)}>
              <Mark index={i} />
              {name}
              {name === organization && <Check className="ml-auto size-3.5! text-muted-foreground!" strokeWidth={1.75} />}
            </Item>
          ))}
          <Item onClick={() => action("New Organization")}>
            <span className="grid size-5 place-items-center">
              <Plus />
            </span>
            New Organization
          </Item>
        </Group>
        <Rule />
        <Group>
          <Label className="font-normal">Account</Label>
          <Item onClick={() => action("Profile")}>
            <User />
            Profile
            <Shortcut>⇧⌘P</Shortcut>
          </Item>
          <Item onClick={() => action("Billing")}>
            <CreditCard />
            Billing
          </Item>
          <Item onClick={() => action("Preferences")}>
            <Settings />
            Preferences
          </Item>
        </Group>
        <div className="flex h-9 items-center gap-1.5 px-1.5 text-sm">
          <Palette size={16} />
          Theme
          <div role="radiogroup" aria-label="Theme" className="ml-auto flex gap-1 rounded-full bg-muted/50 p-[3px] text-accent-foreground">
            {themes.map(([name, Icon]) => (
              <button
                key={name}
                type="button"
                role="radio"
                aria-checked={choice === name}
                aria-label={name}
                onClick={() => setTheme(name)}
                className="grid size-[22px] place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring aria-checked:bg-background aria-checked:shadow-[0_1px_3px_rgb(0_0_0/20%),0_1px_2px_-1px_rgb(0_0_0/20%)]"
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>
        <Rule />
        <Item onClick={() => action("Sign Out")}>
          <LogOut />
          Sign Out
          <Shortcut>⇧⌘Q</Shortcut>
        </Item>
      </Content>
    </Menu>
  )
}
