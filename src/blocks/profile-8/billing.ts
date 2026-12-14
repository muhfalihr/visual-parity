import { CircleDollarSignIcon, FileTextIcon, UsersIcon, type LucideIcon } from "lucide-react"

export interface Plan {
  name: string
  badge?: string
  price: string
  unit: string
  description: string
  facts: readonly { label: string; value: string }[]
  note: string
}

export interface UsageStat {
  label: string
  hint: string
  value: string
  icon: LucideIcon
}

export interface BillingDetail {
  label: string
  description: string
  value: string
  /** Shown in a tooltip beside the label. */
  help?: string
  badge?: string
  /** Nothing is filled in yet: `value` says so, and is drawn in grey. */
  empty?: boolean
}

export interface Invoice {
  id: string
  period: string
  date: string
  total: string
  status: "paid" | "credited"
}

export const EXAMPLE_PLAN: Plan = {
  name: "Growth",
  badge: "Trial",
  price: "$24.00",
  unit: "per editor / month",
  description: "Growth keeps audit history, automations, and workspace permissions on one monthly plan.",
  facts: [
    { label: "Renewal date", value: "May 3, 2026" },
    { label: "Renewal status", value: "Card required" },
    { label: "Billing owner", value: "Maya Meyer" },
  ],
  note: "Renewal stays paused until a company card is added.",
}

export const EXAMPLE_USAGE: readonly UsageStat[] = [
  { label: "Seats", hint: "Active editors", value: "3 of 5", icon: UsersIcon },
  { label: "Tracked records", hint: "Used this month", value: "218,430", icon: FileTextIcon },
  { label: "Automation credits", hint: "Used this month", value: "1,280", icon: CircleDollarSignIcon },
]

export const EXAMPLE_DETAILS: readonly BillingDetail[] = [
  {
    label: "Billing contact",
    description: "Receives invoices and renewal notices.",
    value: "billing@solarportstudio.co",
    help: "Use a shared finance inbox so billing messages do not depend on one person.",
  },
  { label: "Legal entity", description: "Shown on invoices and receipts.", value: "Solarport Studio GmbH" },
  {
    label: "Region",
    description: "Used for tax and invoice formatting.",
    value: "Berlin, Germany",
    help: "Region drives tax treatment, receipt language, and billing portal defaults.",
  },
  {
    label: "Payment method",
    description: "Required before the trial renews.",
    value: "No company card added",
    help: "A company card is required before renewal, seat changes, or usage upgrades can process.",
    badge: "Action required",
    empty: true,
  },
]

export const EXAMPLE_INVOICES: readonly Invoice[] = [
  { id: "INV-4208", period: "Apr 2026", date: "Apr 2, 2026", total: "$0.00", status: "credited" },
  { id: "INV-4079", period: "Mar 2026", date: "Mar 2, 2026", total: "$96.00", status: "paid" },
  { id: "INV-3912", period: "Feb 2026", date: "Feb 2, 2026", total: "$72.00", status: "paid" },
  { id: "INV-3784", period: "Jan 2026", date: "Jan 2, 2026", total: "$72.00", status: "paid" },
  { id: "INV-3642", period: "Dec 2025", date: "Dec 2, 2025", total: "$72.00", status: "paid" },
  { id: "INV-3501", period: "Nov 2025", date: "Nov 2, 2025", total: "$48.00", status: "paid" },
]
