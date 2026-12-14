import type { LucideIcon } from "lucide-react"
import {
  ActivityIcon,
  BriefcaseBusinessIcon,
  CodeIcon,
  DownloadIcon,
  FileTextIcon,
  InfoIcon,
  MegaphoneIcon,
  PackageIcon,
  PaletteIcon,
  PlusIcon,
  SettingsIcon,
  TrendingUpIcon,
  UserCog2Icon,
  UsersIcon,
} from "lucide-react"

import { ZapIcon } from "@/components/icons"

/** Plan chip drawn at the end of a row. */
export type FeedPlan = "beta" | "pro"

export interface FeedItem {
  id: string
  label: string
  /** 16px leading icon. Omit it when the row is live and shows a dot instead. */
  icon?: LucideIcon
  /** Draws a green dot in the icon slot instead of the icon: a feed that is live. */
  live?: boolean
  plan?: FeedPlan
}

export interface FeedGroup {
  id: string
  label: string
  items: FeedItem[]
}

export interface FeedCard {
  id: string
  /** Name read by assistive technology; the cards themselves are empty, as in the reference. */
  label: string
}

export interface FeedUser {
  name: string
  email: string
}

export interface FeedData {
  groups: FeedGroup[]
  /** Row pinned to the bottom of the sidebar. */
  footer: FeedItem
  user: FeedUser
  cards: FeedCard[]
  /** Counter on the "Manage Feeds" button. */
  pending: number
  /** Number at the end of "Saved Posts" in that button's menu. */
  saved?: number
}

export const PLAN_LABEL: Record<FeedPlan, string> = { beta: "Beta", pro: "Pro" }

/** Demo content. Names are generic sample data; nothing here is taken from the reference product. */
export const demoFeed: FeedData = {
  groups: [
    {
      id: "general",
      label: "General",
      items: [
        { id: "dashboards", label: "Dashboards", icon: ZapIcon },
        { id: "public-profiles", label: "Public Profiles", icon: UsersIcon },
        { id: "account-settings", label: "Account Settings", icon: UserCog2Icon },
        { id: "network", label: "Network", icon: SettingsIcon, plan: "beta" },
        { id: "authentication", label: "Authentication", icon: TrendingUpIcon },
      ],
    },
    {
      id: "custom-feed",
      label: "Custom Feed",
      items: [
        { id: "create-custom-feed", label: "Create a custom feed", icon: PlusIcon },
        { id: "new-order", label: "New order received", live: true },
        { id: "new-customer", label: "New customer registered", live: true },
      ],
    },
    {
      id: "communities",
      label: "Communities",
      items: [
        { id: "create-community", label: "Create a community", icon: PlusIcon },
        { id: "designers-hub", label: "Designers Hub", icon: PaletteIcon },
        { id: "react-guild", label: "React Guild", icon: CodeIcon },
        { id: "node-runtime", label: "Node Runtime", icon: PackageIcon },
      ],
    },
    {
      id: "resources",
      label: "Resources",
      items: [
        { id: "about", label: "About Acme", icon: DownloadIcon },
        { id: "advertise", label: "Advertise", icon: FileTextIcon, plan: "pro" },
        { id: "help", label: "Help", icon: ActivityIcon },
        { id: "blog", label: "Blog", icon: FileTextIcon },
        { id: "careers", label: "Careers", icon: BriefcaseBusinessIcon },
        { id: "press", label: "Press", icon: MegaphoneIcon },
      ],
    },
  ],
  footer: { id: "community-pulse", label: "Community pulse", icon: InfoIcon },
  user: { name: "Nina Bayu", email: "nina@acme.example" },
  cards: [
    { id: "design", label: "Design" },
    { id: "engineering", label: "Engineering" },
    { id: "product", label: "Product" },
    { id: "data", label: "Data" },
    { id: "marketing", label: "Marketing" },
    { id: "support", label: "Support" },
  ],
  pending: 3,
  saved: 12,
}

/** Row highlighted on first load, as in the reference screenshot. */
export const DEFAULT_ACTIVE = "public-profiles"
