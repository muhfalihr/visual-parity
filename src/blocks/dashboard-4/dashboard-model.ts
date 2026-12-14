/**
 * What the voice-calls dashboard shows: six figures with a chart, the busiest agents and the
 * integrations of the workspace. The numbers are the demo data of the reference. The week's
 * figures were read from the reference's chart (the tooltip over every day gives the figure of
 * its point); those of its other views were read along the line of their charts and balanced
 * against the totals the reference writes in its tabs. `callView` cuts the data as the toolbar's
 * selects and the filter menu do.
 */
import {
  BriefcaseBusinessIcon,
  ClockIcon,
  CoffeeIcon,
  HashIcon,
  MonitorPlayIcon,
  MoonIcon,
  NetworkIcon,
  SparklesIcon,
  SunIcon,
  VideoIcon,
  type LucideIcon,
} from "lucide-react"

import { CalendarDaysIcon } from "@/components/icons"

/** A point of the chart: a day, or an hour of a day. */
export interface ChartPoint {
  /** Written in the tooltip, e.g. "21 Aug" or "21 Aug, 12:00". */
  label: string
  /** The figure of the active measure at that point. */
  value: number
  /** What is written under the chart when it is not the label: an hourly chart names its days
   * and leaves the hours between them unlabelled. */
  tick?: string
}

/** One of the six figures above the chart; selecting it draws its series. */
export interface KpiTab {
  label: string
  /** The figure shown in the tab, already written out, e.g. "482,032". */
  value: string
  /** The unit drawn in grey after the figure, e.g. "credits". */
  unit?: string
  /** How a point of the series is written in the tooltip and the legend. */
  format: (value: number) => string
  series: ChartPoint[]
}

/** The seven tones of the agents, as CSS colour variables named in dashboard.css. */
export type Tone = "blue" | "purple" | "amber" | "green" | "red" | "cyan" | "indigo"

/** A team of the workspace: the Agents select narrows the page to one of them. */
export type AgentScope = "support" | "sales"

/** An agent and the calls it took: the dot, the tinted part of the bar and the figure carry `tone`. */
export interface AgentRow {
  name: string
  calls: number
  tone: Tone
}

/** An agent of the sample data: `calls` are those of the week, and the figures `callView` cuts the
 * other views from stand beside them. */
export interface AgentVolume extends AgentRow {
  /** The calls of the week that fall in the working hours. */
  business: number
  /** The calls of the fourteen days that end on the week: the reference's figures, which are not
   * the week's calls times one share. */
  fortnight: number
  /** The calls of the 28 days that end on the week, the reference's figures as well. */
  month: number
  scope: AgentScope
}

export type IntegrationStatus = "live" | "syncing" | "expired" | "off"

/** A connection of the workspace. */
export interface Integration {
  name: string
  description: string
  status: IntegrationStatus
  /** The icon shown before the name; a plain Lucide icon, not the logo of the service. */
  icon: LucideIcon
  /** `true` when the icon sits inside a small bordered square, as the reference draws its own
   * gateway icon. */
  framed?: boolean
}

/** An option of one of the toolbar's selects. */
export interface SelectOption {
  value: string
  label: string
  /** `false` for an option the reference shows but does not allow. */
  enabled?: boolean
  icon?: LucideIcon
}

/** A group of the filter menu: a title and its options, of which one holds at a time. */
export interface FilterGroup {
  label: string
  options: { value: string; label: string; icon: LucideIcon }[]
}

/** What the toolbar's selects and the filter menu currently hold. */
export interface CallFilters {
  range: string
  interval: string
  agents: string
  /** The filters that are switched on, at most one of each group, e.g. ["business", "weekdays"]. */
  active: string[]
}

/** The options of the "Measure" select of the agents card. */
export type AgentMeasure = "calls" | "share"

const integer = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 })
const whole = (value: number) => integer.format(Math.round(value))
const total = (values: number[]) => values.reduce((sum, value) => sum + value, 0)

/** Seconds as minutes and seconds, the way a call's duration is written. */
const duration = (value: number) => {
  const seconds = Math.round(value)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
}

/** The days of the week the chart shows, and the calls of each. */
const DAYS = ["18 Aug", "19 Aug", "20 Aug", "21 Aug", "22 Aug", "23 Aug", "24 Aug"]
const DAILY = [81036, 79308, 77120, 71698, 51817, 43457, 77596]

/** The 28 days that end on the week: their names and their calls (the last seven are the week).
 * The first fourteen were read along the line of the reference's chart of 28 days and the next
 * seven along its chart of 14 days, each group spread so that its days add up to the figure the
 * reference writes for that range (1,863,847 and 949,558). */
const MONTH_LABELS = [
  "28 Jul", "29 Jul", "30 Jul", "31 Jul", "1 Aug", "2 Aug", "3 Aug",
  "4 Aug", "5 Aug", "6 Aug", "7 Aug", "8 Aug", "9 Aug", "10 Aug",
  "11 Aug", "12 Aug", "13 Aug", "14 Aug", "15 Aug", "16 Aug", "17 Aug",
  ...DAYS,
]
const MONTH_CALLS = [
  75461, 74815, 71865, 68050, 45097, 42438, 74061,
  76341, 75670, 72659, 68993, 48730, 44356, 75753,
  79784, 73178, 73646, 69725, 49375, 45065, 76753,
  ...DAILY,
]

/** The calls of each hour of the week, read along the line of the reference's hourly chart; the
 * hours of a day add up to the day's calls. */
const HOURLY = [
  427, 287, 235, 235, 330, 620, 1244, 2565, 4632, 6275, 6885, 6817, 6276, 6520, 6859, 6732, 6077, 5046, 3876, 3000, 2408, 1794, 1177, 719,
  435, 285, 227, 226, 315, 600, 1204, 2476, 4498, 6127, 6735, 6682, 6147, 6365, 6701, 6590, 5957, 4956, 3814, 2951, 2365, 1769, 1169, 714,
  426, 278, 220, 218, 303, 573, 1148, 2365, 4322, 5924, 6539, 6504, 5980, 6188, 6520, 6424, 5820, 4855, 3735, 2888, 2316, 1731, 1143, 700,
  405, 264, 209, 204, 278, 527, 1053, 2174, 3989, 5497, 6088, 6064, 5527, 5741, 6040, 5927, 5426, 4531, 3494, 2728, 2164, 1627, 1077, 664,
  301, 189, 148, 146, 193, 372, 747, 1540, 2846, 3948, 4383, 4383, 4031, 4141, 4380, 4325, 3934, 3290, 2539, 1963, 1570, 1183, 784, 481,
  251, 155, 126, 126, 164, 306, 616, 1271, 2361, 3300, 3676, 3681, 3387, 3472, 3671, 3636, 3311, 2776, 2145, 1648, 1324, 995, 664, 395,
  414, 301, 221, 217, 294, 542, 1085, 2229, 4169, 5855, 6551, 6576, 6047, 6188, 6552, 6498, 5933, 4985, 3856, 2969, 2378, 1798, 1197, 741,
]

/** A part of the week's calls, as the Agents select and the filter menu cut it, with what an
 * average call of that part lasts and what all of them cost. Every pair below adds up to the
 * whole week, as the tabs of the reference do. */
interface Slice {
  /** The calls of each day of the week; a part that leaves days out holds only those. */
  calls: number[]
  /** Seconds of an average call. */
  duration: number
  /** Credits of all the calls. */
  cost: number
  /** Language-model time of all the calls, in dollars. */
  llm: number
}

/** The two teams. */
const SUPPORT: Slice = { calls: [50435, 49866, 47929, 45028, 32205, 26956, 48012], duration: 207, cost: 146674, llm: 32515 }
const SALES: Slice = { calls: DAILY.map((value, day) => value - SUPPORT.calls[day]), duration: 122, cost: 61058, llm: 13827 }

/** The working hours (nine to five) and the rest of the day. An average call of the working hours
 * lasts 174.8 seconds: a figure the reference rounds up in its week (2:55) and down over its
 * fourteen days (2:54). */
const BUSINESS: Slice = { calls: [62117, 60781, 59102, 54948, 39617, 33315, 59595], duration: 174.8, cost: 158846, llm: 35440 }
const AFTER: Slice = { calls: DAILY.map((value, day) => value - BUSINESS.calls[day]), duration: 177, cost: 48886, llm: 10901 }

/** In the data of the reference the weekend falls on a Friday and a Saturday. */
const isWeekend = (day: number) => day % 7 === 4 || day % 7 === 5
const either = (weekends: boolean): Slice => {
  const calls = DAILY.filter((_, day) => isWeekend(day) === weekends)
  return weekends ? { calls, duration: 173, cost: 40705, llm: 9082 } : { calls, duration: 176, cost: 167027, llm: 37259 }
}
const WEEKDAYS = either(false)
const WEEKENDS = either(true)

/** The week and the longer ranges: the calls of their days, what an average call of each lasts
 * and what all of them cost. The fourteen days are the reference's own figures. */
const WEEK: Slice = { calls: DAILY, duration: 175.34, cost: 207732, llm: 46342 }
const FORTNIGHT: Slice = { calls: MONTH_CALLS.slice(14), duration: 175, cost: 408679, llm: 91173 }
const MONTH: Slice = { calls: MONTH_CALLS, duration: 175, cost: 802890, llm: 179118 }

/** The calls of the working hours in the seven days before the week, read along the line of the
 * reference's chart of fourteen days under "Business Hours" and spread so that they add up with
 * the week's to the 727,869 it writes for that view. */
const FORTNIGHT_BUSINESS = [61155, 56095, 56457, 53468, 37841, 34544, 58834]

/** How an average call of the week looks on each day: the figure of the day over its calls,
 * divided by the week's average, so that the days average out to one. */
const dayShape = (series: number[]) => {
  const mean = total(series) / total(DAILY)
  return series.map((value, day) => value / (DAILY[day] * mean))
}

/** Pairs every day of the week with a figure of a series. */
const week = (values: number[]): ChartPoint[] => values.map((value, day) => ({ label: DAYS[day], value }))

/** The six figures of the default view: a week of days, every agent, no filter. The series are
 * the reference's, point by point; the calls of the days add up to the 482,032 of the first tab,
 * the costs to its 207,732 credits and the LLM costs to its $46,342. The two averages
 * were read along the line of their charts, level with the smallest and the largest figure the
 * reference writes above them. */
export const VOICE_CALLS_KPIS: KpiTab[] = [
  { label: "Calls", value: "482,032", format: whole, series: week(DAILY) },
  { label: "Avg. duration", value: "2:55", format: duration, series: week([176.1, 179, 179.8, 169.1, 172.9, 174.5, 174.5]) },
  { label: "Total cost", value: "207,732", unit: "credits", format: whole, series: week([35057, 34851, 34036, 29787, 22005, 18658, 33338]) },
  {
    label: "Avg. cost per call",
    value: "0.43",
    unit: "credits",
    format: (value) => value.toFixed(2),
    series: week([0.43345, 0.44064, 0.44283, 0.41545, 0.42597, 0.43004, 0.42959]),
  },
  { label: "Total LLM cost", value: "$46,342", format: (value) => `$${whole(value)}`, series: week([7821, 7774, 7591, 6645, 4910, 4163, 7438]) },
  {
    label: "Avg. LLM cost",
    value: "$0.096",
    format: (value) => `$${value.toFixed(3)}`,
    series: week([0.09648, 0.09798, 0.09844, 0.09268, 0.09493, 0.09576, 0.09566]),
  },
]

/** The calls of the agents add up to the calls of the week (482,032), of the fourteen days
 * (949,558) and of the 28 days (1,863,847). */
export const VOICE_CALLS_AGENTS: AgentVolume[] = [
  { name: "Docs Support Agent", calls: 190241, business: 144232, fortnight: 372201, month: 732188, tone: "blue", scope: "support" },
  { name: "Website Agent", calls: 114921, business: 89671, fortnight: 228196, month: 446822, tone: "purple", scope: "sales" },
  { name: "Billing Triage Agent", calls: 53908, business: 40874, fortnight: 105433, month: 206555, tone: "amber", scope: "support" },
  { name: "Acme Co.", calls: 34656, business: 27039, fortnight: 69157, month: 135866, tone: "green", scope: "sales" },
  { name: "Store Assistant", calls: 32024, business: 24987, fortnight: 62937, month: 123702, tone: "red", scope: "sales" },
  { name: "Onboarding Coach v2.4 Advanced", calls: 29591, business: 22435, fortnight: 59021, month: 115452, tone: "cyan", scope: "support" },
  { name: "Returns Concierge Agent", calls: 26691, business: 20237, fortnight: 52613, month: 103262, tone: "indigo", scope: "support" },
]

/** The share of the working hours in the calls of a team. */
const TEAM_BUSINESS: Record<AgentScope, number> = { support: 0.758134, sales: 0.780122 }
const team: Record<AgentScope, Slice> = { support: SUPPORT, sales: SALES }

/** The connections of the workspace, in the order of the reference. The icons stand in for the
 * logos of the services: OpenAI, Slack, Google Meet and Zoom are drawn with a plain Lucide icon
 * of the same size; Voice Gateway keeps a network icon in the small bordered square. */
export const VOICE_CALLS_INTEGRATIONS: Integration[] = [
  { name: "OpenAI", description: "Transcripts and response traces", status: "live", icon: SparklesIcon },
  { name: "Slack", description: "Escalation alerts and handoffs", status: "live", icon: HashIcon },
  { name: "Voice Gateway", description: "SIP routing and failover", status: "live", icon: NetworkIcon, framed: true },
  { name: "Google Meet", description: "Meetings and call context", status: "syncing", icon: VideoIcon },
  { name: "Zoom", description: "Voice sessions and recordings", status: "expired", icon: MonitorPlayIcon },
]

export const VOICE_CALLS_HEADER = { label: "Active Calls", activeCalls: 294 }

export const RANGE_OPTIONS: SelectOption[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "14d", label: "Last 14 days" },
  { value: "28d", label: "Last 28 days" },
]

export const INTERVAL_OPTIONS: SelectOption[] = [
  { value: "hourly", label: "Hourly" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly", enabled: false },
]

export const AGENT_OPTIONS: SelectOption[] = [
  { value: "all", label: "All agents" },
  { value: "support", label: "Support" },
  { value: "sales", label: "Sales" },
]

export const FILTER_GROUPS: FilterGroup[] = [
  {
    label: "Hours",
    options: [
      { value: "all-hours", label: "All Hours", icon: ClockIcon },
      { value: "business", label: "Business Hours", icon: SunIcon },
      { value: "after", label: "After Hours", icon: MoonIcon },
    ],
  },
  {
    label: "Days",
    options: [
      { value: "all-days", label: "All Days", icon: CalendarDaysIcon },
      { value: "weekdays", label: "Weekdays", icon: BriefcaseBusinessIcon },
      { value: "weekends", label: "Weekends", icon: CoffeeIcon },
    ],
  },
]

/** The default view: a week of days, every agent, no filter switched on. */
export const DEFAULT_FILTERS: CallFilters = {
  range: "7d",
  interval: "daily",
  agents: "all",
  active: [],
}

/** How a connection is described and what can be done with it. */
export const INTEGRATION_STATUS: Record<IntegrationStatus, { badge: string; action: string }> = {
  live: { badge: "Live", action: "Disconnect" },
  syncing: { badge: "Syncing", action: "Disconnect" },
  expired: { badge: "Expired", action: "Reconnect" },
  off: { badge: "Off", action: "Connect" },
}

/** What the page shows for one position of the toolbar's selects and of the filter menu. */
export interface CallView {
  /** The six tabs as they stand in the view: their figures and their series. */
  kpis: KpiTab[]
  /** The calls of the view. */
  calls: number
  /** The agents of the scope, with their calls in the view. */
  agents: AgentVolume[]
}

/** A day of a range. */
interface RangeDay {
  /** Where the day falls in the week. */
  day: number
  label: string
  calls: number
  /** The calls of the day's working hours, where the reference shows them. */
  business?: number
}

/** The days a range holds. The longer ranges take the week's shares for their days. */
const rangeDays = (range: string): RangeDay[] => {
  if (range === "14d")
    return MONTH_CALLS.slice(14).map((calls, index) => ({
      day: (index + 14) % 7,
      label: MONTH_LABELS[index + 14],
      calls,
      business: index < 7 ? FORTNIGHT_BUSINESS[index] : BUSINESS.calls[(index + 14) % 7],
    }))
  if (range === "28d") return MONTH_CALLS.map((calls, index) => ({ day: index % 7, label: MONTH_LABELS[index], calls }))
  return DAILY.map((calls, day) => ({ day, label: DAYS[day], calls }))
}

/** The three measures a point of the other figures is built from. */
type Figure = "duration" | "cost" | "llm"

const filterSlice: Record<string, Slice> = { business: BUSINESS, after: AFTER, weekdays: WEEKDAYS, weekends: WEEKENDS }

/** Cuts the data as the toolbar's selects and the filter menu ask: the series of the calls, the
 * figures of the tabs and the calls of the agents. A view the reference does not show is put
 * together from the shares of the views it does: a team's share of a day, the share of the
 * working hours, the kind of day. */
export function callView(kpis: KpiTab[], agents: AgentVolume[], filters: CallFilters): CallView {
  const scope = filters.agents as AgentScope | "all"
  const hours = filters.active.find((value) => value in { business: 1, after: 1 })
  const days = filters.active.find((value) => value in { weekdays: 1, weekends: 1 })

  // the calls of the view, a point a day or an hour: the hours of a day follow the reference's
  // hourly chart for that day of the week
  const hourly = filters.interval === "hourly"
  const firstHour = hours === "business" ? 9 : 0
  const lastHour = hours === "business" ? 18 : 24
  const series: ChartPoint[] = []
  const dayOf: number[] = []
  for (const entry of rangeDays(filters.range)) {
    if (days && isWeekend(entry.day) !== (days === "weekends")) continue
    // the share of the day that falls in the working hours: of the whole week, or of the team
    const business = scope === "all" ? BUSINESS.calls[entry.day] / DAILY[entry.day] : TEAM_BUSINESS[scope]
    const share = (scope === "all" ? 1 : team[scope].calls[entry.day] / DAILY[entry.day]) * (hours ? business : 1)
    // of the whole workspace in its working hours, a day the reference shows is taken as it is
    const calls =
      scope === "all" && hours === "business" && entry.business !== undefined ? entry.business : entry.calls * (hours === "after" ? 1 - share : share)
    const profile = HOURLY.slice(entry.day * 24, entry.day * 24 + 24)
    const points = hourly
      ? profile.slice(firstHour, lastHour).map((value, hour) => ({
          label: `${entry.label}, ${String(hour + firstHour).padStart(2, "0")}:00`,
          tick: hour + firstHour === 0 ? entry.label : undefined,
          value: Math.round((calls * value) / total(profile)),
        }))
      : [{ label: entry.label, value: Math.round(calls) }]
    for (const point of points) {
      series.push(point)
      dayOf.push(entry.day)
    }
  }
  const calls = total(series.map((point) => point.value))

  // what an average call lasts and costs: the range's own average, turned by the share of the
  // week's calls each part of the view holds against its share of that figure
  const base = filters.range === "7d" ? WEEK : filters.range === "14d" ? FORTNIGHT : MONTH
  const parts = [scope === "all" ? null : team[scope], hours ? filterSlice[hours] : null, days ? filterSlice[days] : null]
  const slices = parts.filter((slice): slice is Slice => slice !== null)
  const turn = (slice: Slice, figure: Figure) =>
    figure === "duration" ? slice.duration / WEEK.duration : (slice[figure] * total(WEEK.calls)) / (total(slice.calls) * WEEK[figure])
  // how the parts of the view turn a figure together
  const turnBy = (figure: Figure): number => slices.reduce((value, slice) => value * turn(slice, figure), 1)
  const perCall = (figure: Figure): number => (figure === "duration" ? base.duration : base[figure] / total(base.calls)) * turnBy(figure)
  const average = { duration: perCall("duration"), cost: perCall("cost"), llm: perCall("llm") }
  const sums = { duration: calls * average.duration, cost: calls * average.cost, llm: calls * average.llm }

  // the series of the other figures keep the shape of the week's days around the view's average:
  // what a day's calls cost, or what its average call lasts
  const measured = (figure: Figure, tab: number): ChartPoint[] => {
    const shape = dayShape(kpis[tab].series.map((point) => point.value))
    const mean = series.reduce((sum, point, index) => sum + shape[dayOf[index]] * point.value, 0) / calls
    const round = figure === "duration" ? (value: number) => Math.round(value * 10) / 10 : Math.round
    return series.map((point, index) => ({
      label: point.label,
      tick: point.tick,
      value: round(
        figure === "duration"
          ? kpis[tab].series[dayOf[index]].value * turnBy(figure)
          : (point.value * shape[dayOf[index]] * perCall(figure)) / mean,
      ),
    }))
  }
  // an average per call: the figure of a point over the calls of it
  const ratio = (numerator: ChartPoint[]): ChartPoint[] =>
    numerator.map((point, index) => ({ label: point.label, tick: point.tick, value: Number((point.value / series[index].value).toFixed(4)) }))
  // the default view shows the reference's own series; every other is built from the calls
  const wholeWeek = filters.range === "7d" && filters.interval === "daily" && scope === "all" && !hours && !days
  const figures: Record<Figure, ChartPoint[]> = wholeWeek
    ? { duration: kpis[1].series, cost: kpis[2].series, llm: kpis[4].series }
    : { duration: measured("duration", 1), cost: measured("cost", 2), llm: measured("llm", 4) }
  const withSeries = (tab: number, value: number, points: ChartPoint[]): KpiTab => ({ ...kpis[tab], value: kpis[tab].format(value), series: points })
  const tabs = wholeWeek
    ? kpis
    : [
        withSeries(0, calls, series),
        withSeries(1, average.duration, figures.duration),
        withSeries(2, sums.cost, figures.cost),
        withSeries(3, average.cost, ratio(figures.cost)),
        withSeries(4, sums.llm, figures.llm),
        withSeries(5, average.llm, ratio(figures.llm)),
      ]

  // the calls of the agents of the scope: the working hours and the kind of day cut them by the
  // share they have in the agent's team; the longer ranges have
  // figures of their own
  const shown = agents
    .filter((agent) => scope === "all" || agent.scope === scope)
    .map((agent) => {
      const business = agent.business / agent.calls
      const byHours = hours === "business" ? business : hours === "after" ? 1 - business : 1
      const weekend = team[agent.scope].calls.filter((_, day) => isWeekend(day) === (days === "weekends"))
      const byDays = days ? total(weekend) / total(team[agent.scope].calls) : 1
      const rangeShare = filters.range === "7d" ? 1 : filters.range === "14d" ? agent.fortnight / agent.calls : agent.month / agent.calls
      return { ...agent, calls: Math.round(agent.calls * byHours * byDays * rangeShare) }
    })
    .sort((a, b) => b.calls - a.calls)
  return { kpis: tabs, calls, agents: shown }
}

/** The share of an agent's calls in the calls of all the agents, in whole percent. */
export function shareOf(agent: AgentRow, agents: AgentRow[]) {
  const all = agents.reduce((sum, entry) => sum + entry.calls, 0)
  return all ? Math.round((agent.calls / all) * 100) : 0
}
