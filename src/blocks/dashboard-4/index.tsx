import * as React from "react"
import {
  ActivityIcon,
  ArrowRightIcon,
  ArrowUpDownIcon,
  CalendarIcon,
  CircleCheckIcon,
  CircleQuestionMarkIcon,
  FunnelIcon,
  HeadsetIcon,
  LayersIcon,
  PlusIcon,
  SettingsIcon,
  SquareArrowOutUpRightIcon,
  type LucideIcon,
} from "lucide-react"

import { CallsChart } from "@/blocks/dashboard-4/calls-chart"
import {
  AGENT_OPTIONS,
  DEFAULT_FILTERS,
  FILTER_GROUPS,
  INTEGRATION_STATUS,
  INTERVAL_OPTIONS,
  RANGE_OPTIONS,
  VOICE_CALLS_AGENTS,
  VOICE_CALLS_HEADER,
  VOICE_CALLS_INTEGRATIONS,
  VOICE_CALLS_KPIS,
  callView,
  shareOf,
  type AgentMeasure,
  type AgentVolume,
  type CallFilters,
  type Integration,
  type IntegrationStatus,
  type KpiTab,
} from "@/blocks/dashboard-4/dashboard-model"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import "./dashboard.css"

/** The chart's options of the Configure menu. */
interface ChartOptions {
  /** The row of the smallest and the largest figure above the chart. */
  minMax: boolean
  /** The hatched fill under the line. */
  area: boolean
  /** A curved line; without it the days are joined by straight lines. */
  smooth: boolean
}

/** A message that drops in at the top of the page for a few seconds. */
interface Toast {
  title: string
  description: string
  /** `success` draws a green check, `info` a purple ring. */
  tone: "success" | "info"
  /** A button beside the message that undoes what was just done. */
  action?: { label: string; run: () => void }
}

/** How long a message stays, as in the reference, and how long its leaving takes. */
const TOAST_DURATION = 4000
const TOAST_EXIT = 200

/** The sizes of the reference's text, which do not sit on the usual scale: every line was
 * fitted against the reference on the width of its ink. */
const text = {
  /** A trigger of the toolbar, the title of a card, the name of a connection. */
  body: "text-[14.25px]",
  /** "View more" and the line under the title of the connections. */
  wide: "text-[14.5px]",
  /** A line under a title, the description of a connection, the label of the count. */
  small: "text-[12.55px]",
  /** The label of a figure above the chart. */
  tabLabel: "text-[12.15px]",
  /** The label of the quiet buttons: Manage, Disconnect, Connect. */
  quiet: "text-[13.6px]",
  /** The figure of a tab. */
  tabValue: "text-[14.5px]",
}

/** A control of the toolbar: it changes nothing under the pointer and darkens a step while it
 * is held or while its menu is open. */
const trigger = "h-8 font-medium transition-none"
const triggerPaint =
  "border-input bg-(--d4-trigger) hover:bg-(--d4-trigger-hover) aria-expanded:bg-(--d4-trigger-hover) active:bg-(--d4-trigger-press) focus-visible:border-ring"

/** The box and the paint of a quiet button, as Disconnect, Connect and Manage are drawn:
 * outlined, a shade above the card, and a step darker while held. */
const quiet = `h-7 rounded-[8px] px-2.5 pb-[2.25px] font-normal transition-none ${triggerPaint} focus-visible:border-input`

/** The label of a toolbar control, which sits a pixel below the centre of its icon in the
 * reference; the offset moves the text without moving the layout around it. */
const label = "relative top-px"

/** The popup of a select: four pixels of its own colour around its options. The primitive leaves
 * that to a group; without one the first option would touch its outline. */
const popup = "p-1"
/** An option of a select: its text is set half a pixel larger than the primitive's size, on the
 * same line of twenty pixels. */
const optionPaint = "text-[14.5px] leading-5"
/** An item of the menus of the toolbar, set in the size of a select's option. */
const menuItem = "text-[14.5px] leading-5"
/** A button of the dialog: the two share its width equally whatever their labels weigh, and
 * are set a quarter of a pixel smaller than the usual size */
const dialogLabel = "h-8 min-w-0 flex-1 text-[14.25px] leading-5 transition-none"

/** The look of a tab of the figures above the chart. In a row the cells are parted by vertical
 * rules and the last one leaves the outline of the panel to itself; the rule of the stacked
 * cells, and the rule of the selected cell, are drawn by dashboard.css. The primitive paints the
 * selected cell once more for the dark theme (`dark:data-active:bg-input/30`), a rule that
 * outlasts the one without the theme variant, so the colour is named for both themes. */
const tabPaint =
  "flex h-18 flex-col items-start justify-start gap-0 rounded-none px-4 py-0 transition-none after:transition-none " +
  "hover:bg-(--d4-tab-hover) data-active:bg-(--d4-key) hover:data-active:bg-(--d4-tab-hover) " +
  "dark:data-active:bg-(--d4-key) dark:data-active:border-transparent dark:data-active:border-r-border " +
  "group-data-horizontal/tabs:after:inset-x-4 group-data-horizontal/tabs:after:-bottom-px " +
  "group-data-[variant=default]/tabs-list:data-active:shadow-none data-active:after:opacity-100 focus-visible:outline-none"

/** The row of the tabs: stacked in one column, in three columns from 640 pixels and in six from
 * 1024, without a box of its own. */
const tabListPaint =
  "grid h-auto w-full grid-cols-1 rounded-none bg-transparent px-px pt-px pb-0 group-data-horizontal/tabs:h-auto sm:grid-cols-3 lg:grid-cols-6"

/** The square a framed connection icon sits in. */
const framedIcon = "size-8 rounded-md border border-(--d4-framed-line) bg-(--d4-framed)"

/** The three options of the Configure menu, with the icon the reference draws. */
const CHART_OPTIONS: { key: keyof ChartOptions; label: string; icon: LucideIcon }[] = [
  { key: "minMax", label: "Min and Max", icon: ArrowUpDownIcon },
  { key: "area", label: "Area Fill", icon: LayersIcon },
  { key: "smooth", label: "Smooth Line", icon: ActivityIcon },
]

/** The options of the Measure select of the agents card. */
const MEASURE_OPTIONS = [
  { value: "calls", label: "Calls" },
  { value: "share", label: "Share" },
]

/** The paint of a connection's badge. */
const STATUS_CLASS: Record<IntegrationStatus, string> = {
  live: "border-(--d4-live-line) bg-(--d4-live) text-(--d4-live-ink)",
  syncing: "border-(--d4-syncing-line) bg-(--d4-syncing) text-(--d4-syncing-ink)",
  expired: "border-(--d4-expired-line) bg-(--d4-expired) text-(--d4-expired-ink)",
  off: "border-(--d4-off-line) bg-(--d4-off) text-(--d4-off-ink)",
}

/** The options that stand for "no filter": switching another one on switches these off. */
const isDefaultFilter = (value: string) => value.startsWith("all-")

export interface VoiceCallsDashboardProps {
  /** The figures above the chart; the first is selected. */
  kpis?: KpiTab[]
  agents?: AgentVolume[]
  integrations?: Integration[]
  header?: { label: string; activeCalls: number }
}

/** A dashboard of voice-agent calls: a header, a toolbar of selects and buttons, a panel of six
 * figures with the chart of the selected one, and two cards under it. Every control works as in
 * the reference: the selects and the filter menu change the figures, the chart and the agents,
 * the figures switch the chart, Disconnect asks for confirmation, and Add, View more, Manage and
 * the connections report with a message. */
export function VoiceCallsDashboard({
  kpis = VOICE_CALLS_KPIS,
  agents = VOICE_CALLS_AGENTS,
  integrations = VOICE_CALLS_INTEGRATIONS,
  header = VOICE_CALLS_HEADER,
}: VoiceCallsDashboardProps) {
  const [selected, setSelected] = React.useState(0)
  const [filters, setFilters] = React.useState<CallFilters>(DEFAULT_FILTERS)
  const [chartOptions, setChartOptions] = React.useState<ChartOptions>({ minMax: true, area: true, smooth: true })
  const [measure, setMeasure] = React.useState<AgentMeasure>("calls")
  const [statuses, setStatuses] = React.useState<IntegrationStatus[]>(() => integrations.map((entry) => entry.status))
  const [toast, setToast] = React.useState<(Toast & { leaving: boolean; key: number }) | null>(null)
  const [pending, setPending] = React.useState<Integration | null>(null)
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const nextToastKey = React.useRef(0)
  /** The button that opened the dialog, which gets the focus back when it closes. */
  const dialogTriggerRef = React.useRef<HTMLButtonElement | null>(null)
  // what the selects and the filter menu ask for, cut out of the data
  const view = React.useMemo(() => callView(kpis, agents, filters), [kpis, agents, filters])

  const dismissToast = React.useCallback(() => {
    setToast((current) => (current ? { ...current, leaving: true } : current))
    toastTimer.current = setTimeout(() => setToast(null), TOAST_EXIT)
  }, [])

  /** Shows a message in place of the one before it. */
  const showToast = React.useCallback(
    (message: Toast) => {
      nextToastKey.current += 1
      if (toastTimer.current) clearTimeout(toastTimer.current)
      setToast({ ...message, key: nextToastKey.current, leaving: false })
      toastTimer.current = setTimeout(dismissToast, TOAST_DURATION)
    },
    [dismissToast],
  )

  React.useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    },
    [],
  )

  const setStatus = (name: string, status: IntegrationStatus) => {
    setStatuses((current) => integrations.map((entry, index) => (entry.name === name ? status : current[index])))
  }

  const kpi = view.kpis[selected] ?? view.kpis[0]
  const filterCount = filters.active.length
  const connected = statuses.filter((status) => status === "live" || status === "syncing").length
  const busiest = Math.max(...view.agents.map((entry) => entry.calls))

  /** Connects or reconnects a connection and offers to take it back. */
  const connect = (integration: Integration, previous: IntegrationStatus) => {
    setStatus(integration.name, "live")
    showToast({
      title: previous === "off" ? "Integration connected" : "Integration reconnected",
      description: integration.name,
      tone: "success",
      action: { label: "Undo", run: () => setStatus(integration.name, previous) },
    })
  }

  const confirmDisconnect = () => {
    if (!pending) return
    const previous = statuses[integrations.indexOf(pending)]
    setStatus(pending.name, "off")
    showToast({
      title: "Integration disconnected",
      description: pending.name,
      tone: "success",
      action: { label: "Undo", run: () => setStatus(pending.name, previous) },
    })
    setPending(null)
  }

  const openDisconnect = (integration: Integration, actionRef: React.RefObject<HTMLButtonElement | null>) => {
    dialogTriggerRef.current = actionRef.current
    setPending(integration)
  }

  // the page keeps a hand's width of margin around the content from 1024 pixels, and less below
  return (
    <div className="mx-auto w-full max-w-[1200px] px-3 pt-3 pb-3 sm:p-4 lg:px-6 lg:py-6">
      <header className="mb-3 flex items-end gap-2.5">
        <h1 className="relative top-[-0.25px] text-2xl leading-8 font-semibold">Overview</h1>
        <div className={`mb-[1.75px] flex items-center gap-1.5 leading-5 text-muted-foreground ${text.small}`}>
          <HeadsetIcon className="size-3.5 text-(--d4-blue)" />
          {header.label}
          <span className="text-foreground">{header.activeCalls}</span>
        </div>
      </header>

      {/* under 640 pixels the buttons drop to a line of their own under the selects; from there on
       * the selects give way and wrap, the buttons stack in a column at the right edge, and from
       * 1024 everything keeps its width on one line */}
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
        <div className="flex flex-wrap gap-2.5">
          <Select
            items={RANGE_OPTIONS}
            value={filters.range}
            onValueChange={(value) => setFilters((current) => ({ ...current, range: value ?? current.range }))}
          >
            <SelectTrigger className={`w-40 gap-1.5 ${trigger} ${text.body}`} aria-label="Range">
              <CalendarIcon className="size-4" />
              <SelectValue className={label} />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} className={popup}>
              {RANGE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value} className={optionPaint}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={INTERVAL_OPTIONS}
            value={filters.interval}
            onValueChange={(value) => setFilters((current) => ({ ...current, interval: value ?? current.interval }))}
          >
            <SelectTrigger className={`w-40 ${trigger} ${text.body}`} aria-label="Interval">
              <SelectValue className={label} />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} className={popup}>
              {INTERVAL_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value} disabled={option.enabled === false} className={optionPaint}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={AGENT_OPTIONS}
            value={filters.agents}
            onValueChange={(value) => setFilters((current) => ({ ...current, agents: value ?? current.agents }))}
          >
            <SelectTrigger className={`w-40 ${trigger} ${text.body}`} aria-label="Agents">
              <SelectValue className={label} />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} className={popup}>
              {AGENT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value} className={optionPaint}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  className={`gap-1.5 px-2.5 ${trigger} ${triggerPaint} ${text.body} ${
                    // with a filter switched on the control keeps the shade it has while its menu is open,
                    // and its label ends two pixels nearer the outline
                    filterCount > 0 ? "bg-(--d4-filter-on) hover:bg-(--d4-filter-hover) aria-expanded:bg-(--d4-filter-on) pr-2" : ""
                  }`}
                >
                  {filterCount > 0 ? <FunnelIcon className="size-4" /> : <PlusIcon className="size-4" />}
                  <span className={label}>
                    {filterCount > 0 ? `${filterCount} Filter${filterCount > 1 ? "s" : ""}` : "Add Filter"}
                  </span>
                </Button>
              }
            />
            <DropdownMenuContent align="start" sideOffset={4} className="w-auto min-w-0">
              {FILTER_GROUPS.map((group, index) => {
                // the option a group stands on: the one that is switched on, or else its "all"
                // option, which carries the tick whenever nothing else of the group does
                const chosen = group.options.find((option) => filters.active.includes(option.value))
                const standing = chosen?.value ?? group.options.find((option) => isDefaultFilter(option.value))?.value
                return (
                  <React.Fragment key={group.label}>
                    {index > 0 && <DropdownMenuSeparator />}
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
                      {group.options.map((option) => (
                        <DropdownMenuCheckboxItem
                          key={option.value}
                          className={menuItem}
                          checked={standing === option.value}
                          onCheckedChange={() =>
                            setFilters((current) =>
                              current.active.includes(option.value)
                                ? { ...current, active: current.active.filter((value) => value !== option.value) }
                                : {
                                    ...current,
                                    active: isDefaultFilter(option.value)
                                      ? current.active.filter((value) => !isDefaultFilter(value)).concat(option.value)
                                      : [...current.active.filter((value) => !isDefaultFilter(value)), option.value],
                                  },
                            )
                          }
                        >
                          <option.icon />
                          {option.label}
                        </DropdownMenuCheckboxItem>
                      ))}
                    </DropdownMenuGroup>
                  </React.Fragment>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-wrap justify-end gap-2.5 sm:shrink-0 sm:flex-col sm:items-end sm:gap-y-2.5 lg:flex-row lg:items-center lg:gap-y-3">
          <Button
            // two pixels more room after the label than before the icon, as in the reference
            className={`gap-1.5 pr-3 pl-2.5 ${trigger}`}
            onClick={() =>
              showToast({
                title: "Report created",
                // what the toolbar holds: the measure, the range, the interval and the agents
                description: [
                  "Calls",
                  RANGE_OPTIONS.find((option) => option.value === filters.range)?.label,
                  INTERVAL_OPTIONS.find((option) => option.value === filters.interval)?.label,
                  AGENT_OPTIONS.find((option) => option.value === filters.agents)?.label,
                ].join(", "),
                tone: "success",
              })
            }
          >
            <PlusIcon className="size-4" />
            Add
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" className={`gap-[7.5px] pr-2.5 pl-[9px] ${trigger} ${triggerPaint} ${text.body}`}>
                  <SettingsIcon className="size-4" />
                  <span className={label}>Configure</span>
                </Button>
              }
            />
            <DropdownMenuContent align="end" sideOffset={4} className="w-auto min-w-0">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Chart</DropdownMenuLabel>
                {CHART_OPTIONS.map((option) => (
                  <DropdownMenuCheckboxItem
                    key={option.key}
                    className={menuItem}
                    checked={chartOptions[option.key]}
                    onCheckedChange={() => setChartOptions((current) => ({ ...current, [option.key]: !current[option.key] }))}
                  >
                    <option.icon />
                    {option.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Tabs
        value={selected}
        onValueChange={(value) => setSelected(Number(value))}
        className="gap-0 overflow-hidden rounded-[13px] border border-border bg-(--d4-panel) bg-clip-padding p-0.5 pb-px"
      >
        <TabsList className={tabListPaint}>
          {/* every figure is a stop of its own for the Tab key, as in the reference, where Tab only
           * moves the ring from one to the next: the primitive would leave the selected figure the
           * only stop and move to the others with the arrow keys */}
          {view.kpis.map((entry, index) => (
            <TabsTrigger
              key={entry.label}
              value={index}
              tabIndex={0}
              className={`${tabPaint} ${index === view.kpis.length - 1 ? "border-r-0" : "sm:border-r-border"} ${
                index === 2 && view.kpis.length > 3 ? "sm:border-r-0 lg:border-r" : ""
              }`}
            >
              <span className={`pt-[11.5px] leading-[23.5px] ${text.tabLabel}`}>{entry.label}</span>
              <span className={`text-foreground leading-5 font-semibold tabular-nums ${text.tabValue}`}>
                {entry.value}
                {entry.unit && <span className={`font-normal text-muted-foreground ${text.tabLabel}`}> {entry.unit}</span>}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* the inset colour shows one pixel on each side of the outline and two below it, as in the reference */}
        <div className="rounded-[11px] bg-(--d4-gap) px-px pb-0.5">
          <div className="relative rounded-[10px] border border-border bg-(--d4-inset-fill) p-4 shadow-(--d4-inset-shadow)">
            {chartOptions.minMax && <ChartLegend kpi={kpi} />}
            <CallsChart points={kpi.series} name={kpi.label} format={kpi.format} smooth={chartOptions.smooth} area={chartOptions.area} />
            <Button
              variant="outline"
              className={`absolute right-4 bottom-3 gap-[5px] rounded-[10px] pr-[11px] pl-2.5 ${trigger} ${triggerPaint} ${text.wide}`}
              onClick={() => showToast({ title: "Call log", description: `${view.kpis[0].value} calls match this view.`, tone: "info" })}
            >
              View more
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </div>
      </Tabs>

      <div className="mt-3 grid gap-x-1 gap-y-1 lg:grid-cols-2">
        {/* beside the integrations the card keeps the height of a list of seven agents, so that a
         * shorter list leaves the card's background free under it, as in the reference */}
        <Card className="lg:min-h-[395px]">
          <CardHeader>
            <div>
              <div className="flex h-[18px] items-start gap-[7px]">
                <h2 className={`pt-px leading-[17px] font-medium ${text.body}`}>Most Called Agents</h2>
                <CircleQuestionMarkIcon className="mt-0.5 size-3.5 text-muted-foreground" />
              </div>
              <p className={`-mt-px leading-5 text-muted-foreground ${text.small}`}>Call volume by agent</p>
            </div>
            <Select items={MEASURE_OPTIONS} value={measure} onValueChange={(value) => setMeasure((value ?? "calls") as AgentMeasure)}>
              <SelectTrigger className="-mt-px w-28 gap-1.5 text-[13.8px] font-medium transition-none" aria-label="Measure">
                <SelectValue />
              </SelectTrigger>
              {/* this one opens under the right end of its trigger, as in the reference */}
              <SelectContent alignItemWithTrigger={false} align="end" className={popup}>
                <SelectItem value="calls" className={optionPaint}>
                  Calls
                </SelectItem>
                <SelectItem value="share" className={optionPaint}>
                  Share
                </SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <div className="mx-0.5 rounded-[11px] bg-(--d4-gap) px-px pb-0.5">
            {/* under the agents the list ends sixteen pixels below the last bar; beside the
             * integrations it reaches further down, as in the reference */}
            <ul className="rounded-[10px] border border-border bg-(--d4-inset-fill) shadow-(--d4-inset-shadow) pt-[10px] pr-[15px] pb-2.5 pl-4 lg:pb-4">
              {view.agents.map((agent) => (
                <li key={agent.name} className="flex h-11 items-center gap-3.5">
                  <div className="relative h-8 flex-1 overflow-hidden rounded-full bg-(--d4-track)">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{ width: `${(agent.calls / busiest) * 100}%`, backgroundColor: `var(--d4-${agent.tone}-tint)` }}
                    />
                    <div className="relative flex h-full items-center gap-2 pl-3">
                      <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: `var(--d4-${agent.tone})` }} />
                      <span className={`truncate text-foreground ${text.small}`}>{agent.name}</span>
                    </div>
                  </div>
                  {/* the colour is set inline: the class of a tone's figure is not one Tailwind sees */}
                  <span className="d4-figure w-14 shrink-0 text-right leading-5" style={{ color: `var(--d4-${agent.tone}-ink)` }}>
                    {measure === "calls" ? agent.calls.toLocaleString("en-US") : `${shareOf(agent, view.agents)}%`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h2 className={`pt-px leading-[17px] font-medium ${text.body}`}>Integrations</h2>
              <p className={`-mt-px leading-6 text-muted-foreground ${text.wide}`}>Connections for voice ops</p>
            </div>
            <Button
              variant="outline"
              className={`${quiet} mt-[5px] gap-1 ${text.quiet}`}
              onClick={() => showToast({ title: "Integrations", description: `${connected} of ${integrations.length} connected.`, tone: "info" })}
            >
              Manage
              <SquareArrowOutUpRightIcon className="mt-px size-3.5 text-muted-foreground" />
            </Button>
          </CardHeader>
          <div className="mx-0.5 rounded-[11px] bg-(--d4-gap) px-px pb-0.5 lg:min-h-0 lg:flex-1">
            {/* beside the agents the panel takes the height of the card, and the last connection is
             * cut off by its outline, as in the reference; under the agents it is as tall as its rows */}
            <ul className="overflow-hidden rounded-[10px] border border-border bg-(--d4-inset-fill) shadow-(--d4-inset-shadow) lg:h-0 lg:min-h-full">
              {integrations.map((integration, index) => (
                <IntegrationRow
                  key={integration.name}
                  integration={integration}
                  status={statuses[index]}
                  last={index === integrations.length - 1}
                  onDisconnect={(actionRef) => openDisconnect(integration, actionRef)}
                  onConnect={() => connect(integration, statuses[index])}
                />
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <Dialog
        open={pending !== null}
        onOpenChange={(open, details) => {
          // the reference keeps the dialog open when the page behind it is clicked
          if (open) return
          if (details.reason !== "outside-press") setPending(null)
        }}
      >
        {/* it opens and closes over 200 ms; while it closes, the page behind it gets no pointer,
         * as in the reference */}
        <DialogContent showCloseButton={false} finalFocus={dialogTriggerRef} className="duration-200 ease-out sm:max-w-[320px]">
          <DialogHeader className="gap-1.5">
            <DialogTitle className="text-center leading-6 font-medium">Disconnect Integration?</DialogTitle>
            <DialogDescription className="text-center text-[14.5px] leading-5 text-muted-foreground">
              <span className="text-foreground">{pending?.name}</span> stops sending data to this workspace until you connect it again.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-3 border-t-(--d4-dialog-rule) p-4">
            <DialogClose render={<Button variant="outline" className={dialogLabel} />}>Cancel</DialogClose>
            <DialogClose
              render={
                <Button variant="destructive" className={dialogLabel} data-testid="confirm-disconnect">
                  Disconnect Integration
                </Button>
              }
              onClick={confirmDisconnect}
            >
              Disconnect Integration
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {toast && (
        <ToastView
          key={toast.key}
          toast={toast}
          onAction={() => {
            toast.action?.run()
            dismissToast()
          }}
        />
      )}
    </div>
  )
}

/** The smallest and the largest figure of the series, at the right above the chart. */
function ChartLegend({ kpi }: { kpi: KpiTab }) {
  let lowest = Infinity
  let highest = -Infinity
  for (const point of kpi.series) {
    lowest = Math.min(lowest, point.value)
    highest = Math.max(highest, point.value)
  }
  return (
    <div className="flex h-9 items-start justify-end gap-2 pt-1 leading-6 text-[12.4px] text-muted-foreground">
      <span>
        Min <span className="text-[13.4px] text-foreground">{kpi.format(lowest)}</span>
      </span>
      <span className="mt-[10px] size-1 rounded-[2px] bg-muted-foreground/40" />
      <span>
        Max <span className="text-[13.4px] text-foreground">{kpi.format(highest)}</span>
      </span>
    </div>
  )
}

/** A card of the lower half: a header with a title, a line under it and a control at the right,
 * then a panel whose background reaches two pixels below its outline. */
function Card({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      className={`flex flex-col overflow-hidden rounded-[13px] border border-border bg-(--d4-panel) bg-clip-padding pb-px ${className ?? ""}`}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={`flex items-start justify-between pt-3 pb-[6px] pr-[19px] pl-[19px] ${className ?? ""}`} {...props} />
}

function IntegrationRow({
  integration,
  status,
  last,
  onDisconnect,
  onConnect,
}: {
  integration: Integration
  status: IntegrationStatus
  last: boolean
  onDisconnect: (actionRef: React.RefObject<HTMLButtonElement | null>) => void
  onConnect: () => void
}) {
  const Icon = integration.icon
  const state = INTEGRATION_STATUS[status]
  const actionRef = React.useRef<HTMLButtonElement | null>(null)
  // a row is a quarter pixel over 66, so its rule falls on 844, 911, 977 and 1043 from the top
  // of the page, as in the reference; the rule itself is drawn by dashboard.css (.d4-connection),
  // over the pixel the row leaves below its content
  return (
    <li className={`d4-connection flex h-[66.25px] items-center gap-3 px-[13px] pb-px ${last ? "d4-connection-last" : ""}`}>
      <span className={`relative -top-0.5 flex w-8 shrink-0 items-center justify-center ${integration.framed ? framedIcon : ""}`}>
        <Icon
          className={integration.framed ? "size-4 text-muted-foreground" : "size-5 text-(--d4-logo)"}
          strokeWidth={integration.framed ? 2 : 1.75}
        />
      </span>
      <div className="min-w-0 flex-1 pt-[2px]">
        <div className={`truncate leading-[19.9px] font-medium ${text.body}`}>{integration.name}</div>
        <div className={`truncate leading-[18.9px] text-muted-foreground ${text.small}`}>{integration.description}</div>
      </div>
      <Badge
        variant="outline"
        className={`h-5 rounded-md px-[5px] pt-[2.5px] text-[12.5px] leading-none font-medium transition-none ${STATUS_CLASS[status]}`}
      >
        {state.badge}
      </Badge>
      {/* each button as wide as its own label, as in the reference: Disconnect 91px, Manage 89px,
       * Reconnect 87px */}
      <Button
        ref={actionRef}
        variant="outline"
        className={`-ml-1 ${quiet} ${text.quiet}`}
        onClick={() => (status === "off" || status === "expired" ? onConnect() : onDisconnect(actionRef))}
        data-testid={`integration-action-${integration.name}`}
      >
        {state.action}
      </Button>
    </li>
  )
}

/** The message at the top of the page: it drops in, stays, and leaves upwards. */
function ToastView({ toast, onAction }: { toast: Toast & { leaving: boolean }; onAction: () => void }) {
  const Icon = toast.tone === "success" ? CircleCheckIcon : CircleQuestionMarkIcon
  return (
    <div className={`d4-toast ${toast.leaving ? "d4-toast-leaving" : ""}`} role="status">
      <Icon className={`size-4 shrink-0 ${toast.tone === "success" ? "text-(--d4-ok)" : "text-(--d4-info)"}`} />
      <div className="relative top-px min-w-0 flex-1">
        <div className="text-[13.25px] leading-5 font-semibold">{toast.title}</div>
        <div className="text-[11.5px] leading-5 text-foreground/90">{toast.description}</div>
      </div>
      {toast.action && (
        // the reference's button keeps its colour under the pointer and while it is held
        <Button
          size="sm"
          className="h-[26px] rounded-md bg-(--foreground) px-[9px] text-[11.5px] leading-none text-background transition-none hover:bg-(--foreground)"
          onClick={onAction}
        >
          {toast.action.label}
        </Button>
      )}
    </div>
  )
}
