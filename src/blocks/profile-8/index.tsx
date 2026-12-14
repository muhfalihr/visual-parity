import type { ReactNode } from "react"
import { ArrowLeftIcon, CreditCardIcon, DownloadIcon, InfoIcon, PencilIcon, ShieldAlertIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import {
  EXAMPLE_DETAILS,
  EXAMPLE_INVOICES,
  EXAMPLE_PLAN,
  EXAMPLE_USAGE,
  type BillingDetail,
  type Invoice,
  type Plan,
  type UsageStat,
} from "./billing"

import "./billing.css"

const AMBER = "bg-yellow-500/10 text-yellow-900 border-yellow-500/15 dark:bg-yellow-500/15 dark:text-yellow-500 dark:border-yellow-500/25"
const GREEN = "bg-emerald-500/10 text-emerald-900 border-emerald-500/15 dark:bg-emerald-500/15 dark:text-emerald-500 dark:border-emerald-500/25"
const BADGE = "inline-flex h-5 shrink-0 items-center rounded-[6px] border px-[5px] text-xs font-medium"
const CARD = "overflow-hidden rounded-xl bg-card text-foreground ring-1 ring-foreground/10"
const TILE = "flex shrink-0 items-center justify-center border border-(--billing-deep) bg-muted text-(--billing-tile-ink) shadow-[inset_0_0_0_1px_#fff,0_1px_3px_rgb(0_0_0/0.12),0_1px_3px_-1px_rgb(0_0_0/0.05)] dark:shadow-sm"

const STATUS: Record<Invoice["status"], { label: string; className: string }> = {
  credited: { label: "Credited", className: AMBER },
  paid: { label: "Paid", className: GREEN },
}

export interface BillingSettingsProps {
  title?: string
  description?: string
  /** The warning above the page; `null` leaves it out. */
  alert?: { title: string; description: string; action: string } | null
  plan?: Plan
  usage?: readonly UsageStat[]
  usageNote?: string
  details?: readonly BillingDetail[]
  invoices?: readonly Invoice[]
  onBack?: () => void
  onAlertAction?: () => void
  onManagePlan?: () => void
  onViewUsage?: () => void
  onEditDetails?: () => void
  onOpenInvoice?: (invoice: Invoice) => void
  onDownload?: (invoices: readonly Invoice[]) => void
}

function Section({ title, description, action, children }: { title: string; description: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <header className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="leading-[21px] text-muted-foreground">{description}</p>
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}

function CardFoot({ note, children }: { note: string; children: ReactNode }) {
  return (
    <footer className="flex flex-col items-start gap-2 border-t border-border bg-muted/50 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p className="text-muted-foreground">{note}</p>
      {children}
    </footer>
  )
}

function DetailRow({ detail }: { detail: BillingDetail }) {
  return (
    <div className="flex flex-col gap-4 border-t border-border px-5 pt-[17px] pb-[18px] first:border-0 first:pt-4 last:pb-4 @md:flex-row @md:gap-10">
      <dt className="flex min-w-0 flex-col gap-0.5 @md:flex-1">
        <span className="flex flex-wrap items-center gap-2 leading-snug font-medium">
          {detail.label}
          {detail.badge && <span className={`${BADGE} ${AMBER}`}>{detail.badge}</span>}
          {detail.help && (
            // A provider of its own: the next tooltip then waits too, instead of opening at once.
            <TooltipProvider delay={600}>
              <Tooltip>
                <TooltipTrigger
                  render={<Button variant="ghost" size="icon-xs" className="text-muted-foreground" aria-label={`About ${detail.label.toLowerCase()}`} />}
                >
                  <InfoIcon />
                </TooltipTrigger>
                <TooltipContent className="max-w-60 leading-relaxed text-(--billing-deep)">{detail.help}</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </span>
        <span className="text-muted-foreground">{detail.description}</span>
      </dt>
      <dd className={`truncate @md:w-[calc(40%-13px)] @md:text-right ${detail.empty ? "text-muted-foreground" : "font-medium"}`}>{detail.value}</dd>
    </div>
  )
}

/** The billing page of a workspace: a warning, the plan and its usage, the invoice contact, and past invoices. */
export function BillingSettings({
  title = "Billing",
  description = "Review the current plan, billing contact, and recent invoices.",
  alert = {
    title: "Renewal is blocked.",
    description: "No company card is saved. Add one before May 3, 2026 so renewal, seat changes, and receipt delivery can continue normally.",
    action: "Add company card",
  },
  plan = EXAMPLE_PLAN,
  usage = EXAMPLE_USAGE,
  usageNote = "Usage counters reset on May 3, 2026 with the next billing cycle.",
  details = EXAMPLE_DETAILS,
  invoices = EXAMPLE_INVOICES,
  onBack,
  onAlertAction,
  onManagePlan,
  onViewUsage,
  onEditDetails,
  onOpenInvoice,
  onDownload,
}: BillingSettingsProps) {
  return (
    <main className="min-h-svh bg-background p-4 text-sm text-(--billing-ink) sm:p-8 md:p-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        <header className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-0.5">
            <h1 className="text-xl font-semibold">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
          <Button variant="outline" onClick={onBack}>
            <ArrowLeftIcon />
            Back to profile
          </Button>
        </header>

        {alert && (
          <div className="flex gap-1.5 rounded-lg border border-destructive/30 bg-destructive/4 px-3 py-2.5">
            <ShieldAlertIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
            <div className="flex flex-1 flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="flex flex-col gap-0.5">
                <p className="font-medium tracking-tight">{alert.title}</p>
                <p className="text-muted-foreground">{alert.description}</p>
              </div>
              <Button onClick={onAlertAction}>{alert.action}</Button>
            </div>
          </div>
        )}

        <Section title="Plan" description="Current subscription and core usage.">
          <div className="flex flex-col gap-4">
            <div className={CARD}>
              <div className="flex flex-col gap-6 px-5 py-5 sm:px-6 md:flex-row">
                <div className="flex flex-1 gap-4">
                  <span className={`${TILE} size-10.5 rounded-[10px]`}>
                    <CreditCardIcon aria-hidden className="size-5 [&>path]:hidden" />
                  </span>
                  <div className="flex flex-col">
                    <h3 className="flex items-center gap-2 text-base leading-snug font-medium">
                      {plan.name}
                      {plan.badge && (
                        <span className={`inline-flex h-[18px] items-center rounded-[6px] border px-1 text-[10px] leading-none font-medium ${AMBER}`}>{plan.badge}</span>
                      )}
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      <span className="font-medium text-foreground">{plan.price}</span> {plan.unit}
                    </p>
                    <p className="mt-2 leading-6 text-muted-foreground">{plan.description}</p>
                  </div>
                </div>
                <dl className="flex flex-col gap-4 md:w-48">
                  {plan.facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col gap-0.5">
                      <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{fact.label}</dt>
                      <dd className="font-medium">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <CardFoot note={plan.note}>
                <Button variant="outline" size="sm" onClick={onManagePlan}>
                  Manage plan
                </Button>
              </CardFoot>
            </div>

            <div className={CARD}>
              <dl className="grid divide-border sm:grid-cols-3 sm:divide-x">
                {usage.map((stat) => (
                  <div key={stat.label} className="flex flex-col justify-between gap-4 p-5 sm:px-6">
                    <dt className="flex items-center gap-3">
                      <span className={`${TILE} size-9 rounded-[10px]`}>
                        <stat.icon aria-hidden className="size-4" />
                      </span>
                      <span className="flex flex-col">
                        <span className="font-medium">{stat.label}</span>
                        <span className="text-muted-foreground">{stat.hint}</span>
                      </span>
                    </dt>
                    <dd className="text-lg font-semibold tracking-tight tabular-nums">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <CardFoot note={usageNote}>
                <Button variant="outline" size="sm" onClick={onViewUsage}>
                  View usage
                </Button>
              </CardFoot>
            </div>
          </div>
        </Section>

        <Section
          title="Billing Details"
          description="Invoice contact and payment readiness."
          action={
            <Button variant="outline" size="sm" onClick={onEditDetails}>
              <PencilIcon />
              Edit details
            </Button>
          }
        >
          <dl className={`@container ${CARD}`}>
            {details.map((detail) => (
              <DetailRow key={detail.label} detail={detail} />
            ))}
          </dl>
        </Section>

        <Section
          title="Invoice History"
          description="Recent invoices."
          action={
            <Button variant="outline" size="sm" onClick={() => onDownload?.(invoices)}>
              <DownloadIcon data-icon="inline-start" />
              Download all
            </Button>
          }
        >
          <div className={CARD}>
            <Table className="min-w-2xl table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[22%]">Invoice</TableHead>
                  <TableHead className="w-[22%]">Period</TableHead>
                  <TableHead className="w-[18%]">Date</TableHead>
                  <TableHead className="w-[14%]">Total</TableHead>
                  <TableHead className="w-[16%] text-right">Status</TableHead>
                  <TableHead className="w-[8%]">
                    <span className="sr-only">Download</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">
                      <button
                        type="button"
                        className="underline-offset-4 outline-offset-1 hover:text-primary hover:underline"
                        onClick={() => onOpenInvoice?.(invoice)}
                      >
                        {invoice.id}
                      </button>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{invoice.period}</TableCell>
                    <TableCell className="text-muted-foreground">{invoice.date}</TableCell>
                    <TableCell className="font-semibold tracking-tight tabular-nums">{invoice.total}</TableCell>
                    <TableCell className="text-right">
                      <span className={`${BADGE} ${STATUS[invoice.status].className}`}>{STATUS[invoice.status].label}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon-sm" aria-label={`Download ${invoice.id}`} onClick={() => onDownload?.([invoice])}>
                        <DownloadIcon />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Section>
      </div>
    </main>
  )
}
