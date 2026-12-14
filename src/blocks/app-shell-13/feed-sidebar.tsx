import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import { PLAN_LABEL } from "./feed-model"
import type { FeedData, FeedItem, FeedPlan } from "./feed-model"

/** The slot of the leading icon: the icon itself, or the dot of a live feed. */
function FeedSlot({ item }: { item: FeedItem }) {
  const Icon = item.icon
  return (
    <span className="flex size-4 shrink-0 items-center justify-center" aria-hidden="true">
      {item.live ? (
        <span className="size-1.5 rounded-full bg-(--fd-live)" />
      ) : (
        Icon && <Icon className="size-4" />
      )}
    </span>
  )
}

function PlanChip({ plan }: { plan: FeedPlan }) {
  return (
    <span
      data-plan={plan}
      className="vp-feed-chip pointer-events-none absolute top-1.5 right-2 inline-flex h-5 items-center rounded-sm border px-[5px] text-xs leading-none font-medium"
    >
      {PLAN_LABEL[plan]}
    </span>
  )
}

/** A navigation row: leading slot, label and, for paid plans, a chip at the end. In the rail only
 * the slot is left, in a square, and the label moves to a tooltip. */
function FeedRow({
  item,
  active,
  rail,
  onSelect,
}: {
  item: FeedItem
  active: boolean
  rail: boolean
  onSelect: (id: string) => void
}) {
  return (
    <div className="relative">
      <Tooltip disabled={!rail}>
        <TooltipTrigger
          data-item={item.id}
          data-active={active || undefined}
          aria-current={active ? "page" : undefined}
          onClick={() => onSelect(item.id)}
          className={`flex h-8 items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm text-sidebar-foreground outline-none transition-[width] hover:bg-(--fd-active) hover:text-(--fd-active-ink) focus-visible:ring-2 focus-visible:ring-sidebar-ring data-[active]:bg-(--fd-active) data-[active]:font-medium data-[active]:text-(--fd-active-ink) ${rail ? "w-8" : "w-full"}`}
        >
          <FeedSlot item={item} />
          <span className="truncate">{item.label}</span>
        </TooltipTrigger>
        <TooltipContent side="right">{item.label}</TooltipContent>
      </Tooltip>
      {item.plan && !rail && <PlanChip plan={item.plan} />}
    </div>
  )
}

function FeedGroupView({
  group,
  active,
  rail,
  onSelect,
}: {
  group: FeedData["groups"][number]
  active: string
  rail: boolean
  onSelect: (id: string) => void
}) {
  const labelId = `vp-feed-group-${group.id}`
  return (
    <section
      className={`shrink-0 border-b border-(--fd-divider) py-2 last-of-type:border-b-0 ${rail ? "px-3" : "px-2"}`}
    >
      {/* Collapsing pulls the label up under the rule above it while it fades. */}
      <div
        id={labelId}
        className={`flex h-8 items-center px-2 text-xs font-medium text-sidebar-foreground/70 transition-[margin,opacity] duration-200 ease-linear ${rail ? "pointer-events-none -mt-8 opacity-0" : ""}`}
      >
        {group.label}
      </div>
      <ul aria-labelledby={labelId} className="flex flex-col gap-px">
        {group.items.map((item) => (
          <li key={item.id}>
            <FeedRow item={item} active={item.id === active} rail={rail} onSelect={onSelect} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The navigation of the feed app: grouped rows with plan chips, and a row pinned
 * at the bottom, under which the groups scroll away. */
export function FeedSidebarBody({
  data,
  active,
  rail = false,
  onSelect,
}: {
  data: FeedData
  active: string
  /** Only the icons: the collapsed sidebar. */
  rail?: boolean
  onSelect: (id: string) => void
}) {
  return (
    <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col">
      {/* every tooltip waits its own 600ms, also when the pointer comes from another row */}
      <TooltipProvider delay={600} timeout={0}>
        <div className="no-scrollbar min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
          {data.groups.map((group) => (
            <FeedGroupView key={group.id} group={group} active={active} rail={rail} onSelect={onSelect} />
          ))}
        </div>
        <div className={`shrink-0 py-2 ${rail ? "px-3" : "px-2"}`}>
          <FeedRow
            item={data.footer}
            active={data.footer.id === active}
            rail={rail}
            onSelect={onSelect}
          />
        </div>
      </TooltipProvider>
    </nav>
  )
}
