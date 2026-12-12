import * as React from "react"
import {
  ArrowRightIcon,
  Building2Icon,
  CircleDollarSignIcon,
  FileTextIcon,
  GlobeIcon,
  InfoIcon,
  LayoutGridIcon,
  MailIcon,
  MegaphoneIcon,
  RadioIcon,
  SparklesIcon,
  UserIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react"

import { BoltIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Separator } from "@/components/ui/separator"

import "./marketing-navbar.css"

/** One entry of a mega menu: an icon, a title and the line under it. */
export interface MarketingMenuLink {
  title: string
  description: string
  /** Shown before the title; the entry has no icon when omitted. */
  icon?: LucideIcon
  /** Where the entry leads; without it the entry only reports `onNavigate`. */
  href?: string
}

/** A menu that opens a panel under its trigger. `columns` are laid out side by side; the
 * keyboard passes their entries row by row, as the reference does. */
export interface MarketingMenu {
  label: string
  columns: MarketingMenuLink[][]
}

/** A link of the bar that opens nothing. */
export interface MarketingLink {
  label: string
  href?: string
}

export interface MarketingNavbarProps {
  /** Name beside the mark; hidden below 640px. */
  brand?: string
  /** The menus, each with its trigger in the bar. */
  menus?: MarketingMenu[]
  /** Plain links after the menus. Below 640px they are out of sight, under the button. */
  links?: MarketingLink[]
  /** Label of the button at the right end; it shows an arrow while the pointer is over it. */
  action?: string
  /** The page under the bar. Placeholder cards are shown when omitted. */
  children?: React.ReactNode
  /** Called when a link, a menu entry or the button is activated. */
  onNavigate?: (target: { label: string; href?: string }) => void
}

const BRAND = "Acme"

const MENUS: MarketingMenu[] = [
  {
    label: "Product",
    columns: [
      [
        { title: "Individuals", description: "Keep your finances organized.", icon: UserIcon },
        { title: "Freelancers", description: "For independent workers.", icon: CircleDollarSignIcon },
        { title: "Small businesses", description: "We take care of your taxes.", icon: SparklesIcon },
        { title: "Enterprise", description: "Run your finances at scale.", icon: Building2Icon },
      ],
      [
        { title: "LLCs", description: "Benefit from tax write-offs.", icon: Building2Icon },
        { title: "Investors", description: "Make and grow your money.", icon: LayoutGridIcon },
        { title: "Crypto", description: "For tech enthusiasts.", icon: CircleDollarSignIcon },
        { title: "Investments", description: "Launch your ideas worldwide.", icon: RadioIcon },
      ],
    ],
  },
  {
    label: "Company",
    columns: [
      [
        { title: "About", description: "Our mission and story.", icon: InfoIcon },
        { title: "Blog", description: "News and product updates.", icon: FileTextIcon },
        { title: "Partners", description: "Programs and integrations.", icon: GlobeIcon },
      ],
      [
        { title: "Careers", description: "Join the team.", icon: UsersIcon },
        { title: "Press", description: "Media kit and coverage.", icon: MegaphoneIcon },
        { title: "Contact", description: "We are here to help.", icon: MailIcon },
      ],
    ],
  },
]

const LINKS: MarketingLink[] = [{ label: "Pricing" }]
const ACTION = "Get Started"

/* The labels of the bar share one size and weight, measured on the reference; it falls a little
 * above the usual step. A trigger keeps the padding, the corner and the chevron of the primitive.
 * The primitive's keyboard focus also draws an outline, which the reference does not have: its
 * focus is the ring alone over the muted background. */
const LABEL = "text-[14.4px] leading-5 font-medium text-(--mm-ink)"
const DIMS = "hover:text-foreground focus:text-foreground"
const TRIGGER = `${LABEL} ${DIMS} data-popup-open:text-(--mm-ink) focus-visible:outline-none`

/* A plain link follows the menus without a gap: as tall as a trigger, with 8px of padding on each
 * side of its text. Below 640px the reference does not hide such a link: it stays where the layout
 * puts it, under the button at the right end, out of sight but still reached by the Tab key (its
 * focus ring then shows around the button), and a hair narrower: 7.5px of padding on each side of
 * its text instead of 8px. */
const LINK = `${LABEL} ${DIMS} h-9 rounded-[10px] px-2 max-sm:px-[7.5px] focus-visible:outline-none`

/* An entry of a panel: its icon and its text start 12px from its top, the title's baseline 24px
 * from it and the description's 40px. The entry is a hair taller than its padding would make it
 * (the reference's rows come out 56.44px), so its height is stated; it grows when a description
 * wraps. The title sits in a line as tall as itself. An entry fills its column even when it is a
 * button (a button with `display: flex` only wraps its content), and its text is flush left. */
const ENTRY =
  "min-h-[56.4375px] w-full items-start gap-2 rounded-[8px] pt-3 pr-3 pl-3 text-left text-popover-foreground focus-visible:outline-none"
const ENTRY_TITLE = "block text-[14.25px] leading-none font-medium"
const ENTRY_DESCRIPTION = "block text-[12.4px] leading-[21.5px] text-muted-foreground"

/* Over the button the label steps 8px to the left, making room for the arrow. */
const ACTION_LABEL = "transition-transform duration-[250ms] group-hover/button:-translate-x-2"

/* The arrow of the button: 16px, at rest 32px to the right of where it comes to rest (10px from
 * the inside of the button's right edge, centred on the button's middle line), which the button's
 * overflow keeps out of sight. It starts a moment after the pointer arrives and settles quickly;
 * on the way out it takes a fifth of a second. */
const ARROW =
  "absolute top-[calc(50%-8px)] right-[10px] size-4 translate-x-8 opacity-0 transition-[opacity,translate] duration-200 group-hover/button:translate-x-0 group-hover/button:opacity-100 group-hover/button:delay-[65ms] group-hover/button:duration-[350ms] group-hover/button:ease-[cubic-bezier(0.16,1,0.3,1)]"

/** The element an entry or a link is made of: an anchor when there is a destination, a button otherwise. */
function linkElement(href: string | undefined, onActivate: () => void) {
  return href ? undefined : (
    <button type="button" onClick={onActivate} />
  )
}

/** The entries of one menu's panel. They are listed row by row, the order the reference's
 * keyboard passes them in, and each is placed in its column and row; every column is as wide as
 * the reference's entries, so the panel keeps its width whatever the entries say and a narrow
 * screen cuts the last column instead of squeezing the text. A menu opened from the keyboard
 * puts the focus on its first entry, which `enterRef` says. */
function MenuPanel({
  menu,
  activate,
  enterRef,
}: {
  menu: MarketingMenu
  activate: (label: string, href?: string) => () => void
  enterRef: React.MutableRefObject<boolean>
}) {
  // typed as the anchor the primitive renders by default; with a button the same focus() is called
  const first = React.useRef<HTMLAnchorElement>(null)
  // The focus is given on the next frame: the primitive resets its list of entries after its own
  // effects, which run later than this one, and the first arrow key would otherwise not find the
  // focused entry.
  React.useEffect(() => {
    if (!enterRef.current) return
    enterRef.current = false
    requestAnimationFrame(() => first.current?.focus())
  })
  const cells = menu.columns
    .flatMap((column, columnIndex) => column.map((link, rowIndex) => ({ link, columnIndex, rowIndex })))
    .sort((a, b) => a.rowIndex - b.rowIndex || a.columnIndex - b.columnIndex)
  return (
    <ul className="grid auto-cols-[248px] items-start gap-1">
      {cells.map(({ link, columnIndex, rowIndex }) => {
        const Icon = link.icon
        return (
          <li key={`${rowIndex}:${columnIndex}`} style={{ gridArea: `${rowIndex + 1} / ${columnIndex + 1}` }}>
            <NavigationMenuLink
              ref={rowIndex + columnIndex === 0 ? first : undefined}
              className={ENTRY}
              href={link.href}
              render={linkElement(link.href, activate(link.title, link.href))}
            >
              {Icon && <Icon className="size-4 shrink-0" />}
              <span className="block min-w-0">
                <span className={ENTRY_TITLE}>{link.title}</span>
                <span className={ENTRY_DESCRIPTION}>{link.description}</span>
              </span>
            </NavigationMenuLink>
          </li>
        )
      })}
    </ul>
  )
}

/**
 * Marketing navbar: a brand, menus that each open a panel of entries in columns, plain links, and
 * a button at the right end that shows an arrow while the pointer is over it, over a page of
 * placeholder cards. Below 768px the vertical rule goes and the cards stack, below 640px the brand
 * name goes; the plain links then lie under the button.
 */
export function MarketingNavbar({
  brand = BRAND,
  menus = MENUS,
  links = LINKS,
  action = ACTION,
  children,
  onNavigate,
}: MarketingNavbarProps) {
  const report = (label: string, href?: string) => () => onNavigate?.({ label, href })
  // set when a menu is opened from the keyboard: the focus then goes to its first entry
  const enterPanelRef = React.useRef(false)

  return (
    <div className="flex min-h-svh flex-col bg-(--mm-page) text-foreground">
      {/* The bottom border is drawn inside the bar's height, so its content stays centred on the
       * bar's middle line */}
      <header className="sticky top-0 z-50 flex h-12 shrink-0 items-center justify-between gap-4 bg-background pr-4 pl-4 shadow-[inset_0_-1px_0_0_var(--mm-line)]">
        <div className="flex min-w-0 items-center">
          {/* The mark and the name replace the reference's brand, which is not replicated; the name
           * is set in the type of the reference's wordmark */}
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BoltIcon className="size-4" />
          </span>
          <span className="ml-2 text-[14.4px] leading-none font-bold max-sm:hidden">{brand}</span>
          <Separator orientation="vertical" className="mx-3 data-vertical:h-4 data-vertical:self-center bg-(--mm-rule) max-md:hidden" />
          {/* from 768px the rule's own margin spaces the menus; below that the rule is gone and the
           * menus follow the brand name directly. The pointer rests a moment longer on a trigger
           * before its panel opens than the primitive waits by default (the reference's frames show
           * the panel's first ink 167ms after the trigger lights up, the default gives 133ms) */}
          <NavigationMenu className="ml-3 justify-start md:ml-0" delay={70}>
            <NavigationMenuList>
              {menus.map((menu) => (
                <NavigationMenuItem key={menu.label}>
                  {/* the keyboard opens a menu with `Space` (a click without pointer coordinates)
                   * or `ArrowDown`, and the focus then goes to the first entry, as in the
                   * reference; a pointer leaves it on the trigger */}
                  <NavigationMenuTrigger
                    className={TRIGGER}
                    onClick={(event) => {
                      enterPanelRef.current = event.detail === 0
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown") enterPanelRef.current = true
                    }}
                  >
                    {menu.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <MenuPanel menu={menu} activate={report} enterRef={enterPanelRef} />
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
              {links.map((link) => (
                <NavigationMenuItem key={link.label}>
                  <NavigationMenuLink
                    className={LINK}
                    href={link.href}
                    render={linkElement(link.href, report(link.label, link.href))}
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        {/* While the pointer is over the button an arrow slides in from its right edge, fading:
         * the label steps 8px aside over a quarter of a second, the arrow starts a moment later
         * and settles quickly; when the pointer leaves, the arrow goes back at once (a fifth of a
         * second) while the label returns. The fill changes in a tenth of a second, faster than
         * the primitive's default. These timings were read from the reference's frames. The
         * keyboard focus shows no arrow. The button is positioned, which the arrow needs and
         * which also keeps the button above the menus, under which the last link lies on a narrow
         * screen; its overflow hides the arrow until it has slid in. */}
        <Button className="relative overflow-hidden px-6 duration-100" onClick={report(action)}>
          <span className={ACTION_LABEL}>{action}</span>
          <ArrowRightIcon aria-hidden="true" className={ARROW} />
        </Button>
      </header>

      {/* three cards in a row and a wide one under them, each outlined with dashes */}
      {children ?? (
        <main className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
          <div className="aspect-video rounded-lg border border-dashed border-(--mm-dash) bg-card" />
          <div className="aspect-video rounded-lg border border-dashed border-(--mm-dash) bg-card" />
          <div className="aspect-video rounded-lg border border-dashed border-(--mm-dash) bg-card" />
          <div className="h-50 rounded-lg border border-dashed border-(--mm-dash) bg-card md:col-span-3" />
        </main>
      )}
    </div>
  )
}
