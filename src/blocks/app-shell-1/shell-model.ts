import type { LucideIcon } from "lucide-react"
import {
  ActivityIcon,
  BookOpenIcon,
  HouseIcon,
  LayersIcon,
  SettingsIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"

import { BoltIcon } from "@/components/icons"

/** Colour of the status dot shown in place of an icon. */
export type ShellTone = "green" | "violet" | "blue" | "amber" | "rose"

export interface ShellChild {
  id: string
  label: string
}

export interface ShellEntry {
  id: string
  label: string
  /** 16px leading icon. Omit `tone` when an icon is given. */
  icon?: LucideIcon
  /** Coloured status dot drawn in the icon slot instead of an icon. */
  tone?: ShellTone
  /** Small outlined chip right after the label, e.g. a region or environment. */
  tag?: string
  /** Counter chip at the end of the row. */
  badge?: string
  children?: ShellChild[]
  /** Whether the children are expanded initially. */
  open?: boolean
}

export interface ShellGroup {
  id: string
  label: string
  /** Lets the whole group be folded from its label. */
  collapsible?: boolean
  /** Stacks the rows without the usual gap between them. */
  tight?: boolean
  entries: ShellEntry[]
}

export interface ShellLink {
  id: string
  label: string
  icon: LucideIcon
}

export interface ShellWorkspace {
  id: string
  name: string
}

export interface ShellUser {
  name: string
  email: string
}

export interface ShellData {
  groups: ShellGroup[]
  links: ShellLink[]
  workspaces: ShellWorkspace[]
  user: ShellUser
}

/** Demo content. Names are generic sample data; nothing here is taken from the reference product. */
export const demoData: ShellData = {
  groups: [
    {
      id: "platform",
      label: "Platform",
      entries: [
        { id: "overview", label: "Overview", icon: HouseIcon },
        {
          id: "pipelines",
          label: "Pipelines",
          icon: BoltIcon,
          open: true,
          children: [
            { id: "build-runs", label: "Build Runs" },
            { id: "deployments", label: "Deployments" },
            { id: "release-gates", label: "Release Gates" },
          ],
        },
        {
          id: "infrastructure",
          label: "Infrastructure",
          icon: LayersIcon,
          children: [
            { id: "clusters", label: "Clusters" },
            { id: "environments", label: "Environments" },
            { id: "networking", label: "Networking" },
          ],
        },
        { id: "observability", label: "Observability", icon: ActivityIcon, badge: "14" },
        { id: "security", label: "Security", icon: ShieldCheckIcon },
      ],
    },
    {
      id: "resources",
      label: "Resources",
      collapsible: true,
      tight: true,
      entries: [
        { id: "api-gateway", label: "API Gateway", tone: "green", tag: "Prod" },
        { id: "ml-pipeline", label: "ML Pipeline", tone: "violet" },
        { id: "database", label: "Database", tone: "blue", tag: "US-East" },
        { id: "cdn", label: "CDN", tone: "amber" },
        { id: "authentication", label: "Authentication", tone: "rose" },
      ],
    },
  ],
  links: [
    { id: "settings", label: "Settings", icon: SettingsIcon },
    { id: "invite-team", label: "Invite Team", icon: UsersIcon },
    { id: "documentation", label: "Documentation", icon: BookOpenIcon },
  ],
  workspaces: [
    { id: "acme", name: "Acme" },
    { id: "sandbox", name: "Sandbox" },
    { id: "northwind", name: "Northwind" },
  ],
  user: { name: "Nina Bayu", email: "nina@acme.example" },
}

/** Rows highlighted on first load, as in the reference screenshot. */
export const DEFAULT_ACTIVE = ["overview", "deployments"]

/** Layout preferences this block keeps in localStorage. Navigation state is not persisted. */
const KEY = {
  rail: "vp.app-shell-1.rail",
  width: "vp.app-shell-1.width",
} as const

export { KEY }
