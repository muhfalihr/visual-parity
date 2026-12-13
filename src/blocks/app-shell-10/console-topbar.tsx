import { ChevronRightIcon, PanelLeftIcon, PlusIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { useSidebar } from "@/components/ui/sidebar"
import { Switch } from "@/components/ui/switch"

import { useConsole } from "./console-context"
import { initialsOf } from "./console-model"
import { PageMenu } from "./console-menus"

/** The links of the breadcrumb: below lg the workspace keeps only its mark, below md the user keeps
 * only the avatar, and in between both texts give way, each cut with an ellipsis. */
const CRUMB_LINK =
  "flex h-5 min-w-0 items-center gap-1.5 text-(--cs-crumb) transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--sidebar-ring)/50"

/** Where the page sits: workspace, user, then the page itself; the page actions at the end. */
export function ConsoleTopBar() {
  const console = useConsole()
  const { toggleSidebar } = useSidebar()
  const { user } = console.data

  // The bar lies inside the two rounded top corners of the panel and follows them (its radius less
  // the hairline of its border); as a rectangle its background filled both corners square.
  return (
    <header className="vp-console-bar flex h-12 shrink-0 items-center gap-2 rounded-t-[13px] border-b md:gap-5 border-(--cs-bar-border) bg-(--cs-bar) pr-4 pl-3 pt-px md:pl-4">
      <button
        type="button"
        aria-label="Toggle Sidebar"
        onClick={toggleSidebar}
        className="flex size-7 shrink-0 items-center justify-center rounded-md text-foreground outline-none hover:bg-(--cs-rail-button) focus-visible:ring-2 focus-visible:ring-ring md:hidden"
      >
        <PanelLeftIcon className="size-4" />
      </button>

      {/* The trail may shrink to nothing: without size containment its longest word kept the whole
          panel 2 px wider than its share at 768 px. */}
      <Breadcrumb className="min-w-0 flex-1 contain-inline-size">
        <BreadcrumbList className="min-w-0 flex-nowrap">
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbLink render={<button type="button" />} className={CRUMB_LINK}>
              <span className="vp-console-workspace-mark size-4 shrink-0 rounded-full" />
              <span className="hidden min-w-0 truncate lg:block">{user.workspace}</span>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="shrink-0 text-(--cs-crumb-chevron)">
            <ChevronRightIcon />
          </BreadcrumbSeparator>
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbLink render={<button type="button" />} className={CRUMB_LINK}>
              <Avatar className="size-5 shrink-0 after:border-0">
                <AvatarFallback className="bg-(--cs-avatar-crumb) text-[8px] font-semibold text-(--cs-avatar-ink)">
                  {initialsOf(user.name)}
                </AvatarFallback>
              </Avatar>
              <span className="hidden min-w-0 truncate md:block md:tracking-[-0.007px]">{user.name}</span>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="shrink-0 text-(--cs-crumb-chevron)">
            <ChevronRightIcon />
          </BreadcrumbSeparator>
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate text-sm font-normal text-(--cs-page-title)">
              Overview
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex shrink-0 items-center gap-[5px]">
        <label className="hidden items-center gap-2 sm:flex">
          <Switch
            size="sm"
            checked={console.refresh}
            onCheckedChange={console.setRefresh}
            aria-label="Auto Refresh"
          />
          <span className="text-sm font-medium text-(--cs-bar-label)">Auto Refresh</span>
        </label>
        <PageMenu className="ml-[-1px] mr-[7px] md:mr-[6px]" />
        <Button className="h-7 gap-[3px] rounded-md px-2.5">
          <PlusIcon strokeWidth={1.167} />
          <span className="relative -top-px text-[12.8px] leading-5 font-medium">New order</span>
        </Button>
      </div>
    </header>
  )
}
