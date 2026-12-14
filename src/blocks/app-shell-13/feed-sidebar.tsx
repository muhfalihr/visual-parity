import { PLAN_LABEL } from "./feed-model"
import type { FeedData, FeedItem, FeedPlan } from "./feed-model"

const ROW =
  "flex h-8 w-full items-center gap-2 rounded-md px-2 text-[14.5px] font-normal text-sidebar-foreground outline-none transition-colors hover:bg-(--fd-active) focus-visible:ring-2 focus-visible:ring-ring data-[active]:bg-(--fd-active) data-[active]:text-(--fd-active-ink)"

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
      className="vp-feed-chip ml-auto inline-flex h-5 shrink-0 items-center rounded-sm border px-[5px] text-xs leading-none font-[475]"
    >
      {PLAN_LABEL[plan]}
    </span>
  )
}

/** A navigation row: leading slot, label and, for paid plans, a chip at the end. */
function FeedRow({
  item,
  active,
  onSelect,
}: {
  item: FeedItem
  active: boolean
  onSelect: (id: string) => void
}) {
  return (
    <button
      type="button"
      data-item={item.id}
      data-active={active || undefined}
      aria-current={active ? "page" : undefined}
      onClick={() => onSelect(item.id)}
      className={ROW}
    >
      <FeedSlot item={item} />
      {/* An explicit line height keeps the label where the reference has it (a height with
          * a fraction lets the browser round the text box a pixel up). */}
      <span className="truncate leading-5">{item.label}</span>
      {item.plan && <PlanChip plan={item.plan} />}
    </button>
  )
}

function FeedGroupView({
  group,
  active,
  onSelect,
}: {
  group: FeedData["groups"][number]
  active: string
  onSelect: (id: string) => void
}) {
  const labelId = `vp-feed-group-${group.id}`
  return (
    <section className="shrink-0 border-b border-(--fd-divider) px-2 pt-4 pb-2 last-of-type:border-b-0">
      <div id={labelId} className="px-2 text-[12.25px] leading-4 font-medium text-(--fd-label)">
        {group.label}
      </div>
      <ul aria-labelledby={labelId} className="mt-2 flex flex-col gap-px">
        {group.items.map((item) => (
          <li key={item.id}>
            <FeedRow item={item} active={item.id === active} onSelect={onSelect} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The navigation of the feed app: grouped rows with plan chips, and a row pinned at the bottom. */
export function FeedSidebarBody({
  data,
  active,
  onSelect,
}: {
  data: FeedData
  active: string
  onSelect: (id: string) => void
}) {
  return (
    <nav aria-label="Main" className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto">
      {data.groups.map((group) => (
        <FeedGroupView key={group.id} group={group} active={active} onSelect={onSelect} />
      ))}
      <div className="mt-auto shrink-0 px-2 pb-2">
        <FeedRow item={data.footer} active={data.footer.id === active} onSelect={onSelect} />
      </div>
    </nav>
  )
}
