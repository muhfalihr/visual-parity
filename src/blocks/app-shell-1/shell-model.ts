import type { LucideIcon } from "lucide-react"
import {
  ActivityIcon,
  HouseIcon,
  LayersIcon,
  SettingsIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"

import { BookOpenIcon, ZapIcon } from "@/components/icons"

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
  /** Shows three dots at the end of the row under the pointer, which open its actions. */
  actions?: boolean
}

export interface ShellGroup {
  id: string
  label: string
  /** Lets the whole group be folded from its label. */
  collapsible?: boolean
  /** Stacks the rows with 1px between them instead of 4px. */
  tight?: boolean
  /** Leaves the group out of the icon rail. */
  railHidden?: boolean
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
  /** Colour of the tile with its initial; neutral when omitted. */
  tone?: "blue" | "red"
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
          icon: ZapIcon,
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
            { id: "namespaces", label: "Namespaces" },
            { id: "storage-volumes", label: "Storage Volumes" },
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
      railHidden: true,
      entries: [
        { id: "api-gateway", label: "API Gateway", tone: "green", tag: "Prod", actions: true },
        { id: "ml-pipeline", label: "ML Pipeline", tone: "violet", actions: true },
        { id: "database", label: "Database", tone: "blue", tag: "US-East", actions: true },
        { id: "cdn", label: "CDN", tone: "amber", actions: true },
        { id: "authentication", label: "Authentication", tone: "rose", actions: true },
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
    { id: "sandbox", name: "Sandbox", tone: "blue" },
    { id: "northwind", name: "Northwind", tone: "red" },
  ],
  user: { name: "Nina Bayu", email: "nina@acme.example" },
}

/** Rows highlighted on first load, as in the reference screenshot. */
export const DEFAULT_ACTIVE = ["overview", "deployments"]
