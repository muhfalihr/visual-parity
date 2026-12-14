import * as React from "react"
import { ArrowRightIcon, CodeXmlIcon, GlobeIcon, MailIcon, type LucideIcon } from "lucide-react"

import { BoltIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

import "./sign-in.css"

/** A way to sign in other than the work email. The mark is shown before the label. */
export interface SignInProvider {
  id: string
  /** The whole label of the button, for example `Continue with Google`. */
  label: string
  icon: LucideIcon
}

/** Where a control of the page leads. */
export interface SignInTarget {
  /** `provider` for one of the provider buttons, `email` for the form, and the name of a link. */
  kind: "provider" | "email" | "invite" | "terms" | "privacy"
  provider?: string
  email?: string
}

export interface WorkspaceSignInProps {
  /** Name beside the mark in the header, and inside the note under the card. */
  brand?: string
  title?: string
  description?: string
  /** The provider buttons, in the order they are stacked. */
  providers?: SignInProvider[]
  emailLabel?: string
  emailPlaceholder?: string
  submitLabel?: string
  /** The word between the two halves of the divider. */
  dividerLabel?: string
  /** The question before the link at the right of the header; hidden below 640px. */
  invitePrompt?: string
  inviteAction?: string
  termsLabel?: string
  privacyLabel?: string
  /** Where the two links in the note lead; a click on them is reported through `onSignIn`. */
  termsHref?: string
  privacyHref?: string
  /** Called when a provider button, the form or a link is used. */
  onSignIn?: (target: SignInTarget) => void
}

const BRAND = "Acme"

/* The marks of the two providers are brand logos in the reference, which are not replicated:
 * a neutral icon stands in for each, in the same 16px box. */
const PROVIDERS: SignInProvider[] = [
  { id: "google", label: "Continue with Google", icon: GlobeIcon },
  { id: "github", label: "Continue with GitHub", icon: CodeXmlIcon },
]

/** The text of a link that does something on this page. It is a button, so that it is reached by the
 * keyboard; the transparent border is there at rest, so that the ring of the keyboard focus, which
 * paints it in the ring colour, does not move the text. */
function TextLink({ className, onClick, children }: {
  className?: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      className={`rounded-lg border border-transparent p-0 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 ${className ?? ""}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/** A link inside a sentence, as the two in the note under the card; its words stay together when the
 * sentence wraps. The outline of the keyboard focus takes the place of the underline. */
function NoteLink({ href, onClick, children }: {
  href: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      className="rounded-xs whitespace-nowrap text-foreground underline underline-offset-4 hover:text-primary focus-visible:no-underline focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring/50"
      onClick={(event) => { event.preventDefault(); onClick(); }}
    >
      {children}
    </a>
  );
}

/**
 * Sign-in page of an invite-only workspace: a header with the mark and a link to request an
 * invite, and over the middle of the page a card with the provider buttons, a divider, the work
 * email field and the button that sends the sign-in link, with a note on the terms under it.
 * Below 640px the card takes the page's side padding and a narrower padding of its own.
 */
export function WorkspaceSignIn({
  brand = BRAND,
  title = "Welcome back",
  description = "Use your approved workspace email to receive a secure sign-in link.",
  providers = PROVIDERS,
  emailLabel = "Work email",
  emailPlaceholder = "name@company.com",
  submitLabel = "Continue with email",
  dividerLabel = "or",
  invitePrompt = "Need workspace access?",
  inviteAction = "Request invite",
  termsLabel = "Terms",
  privacyLabel = "Privacy Policy",
  termsHref = "#terms",
  privacyHref = "#privacy",
  onSignIn,
}: WorkspaceSignInProps) {
  const [email, setEmail] = React.useState("")

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="flex shrink-0 items-center justify-between p-5 sm:px-8 sm:py-6 lg:px-10">
        <div className="flex items-center gap-2">
          {/* The mark replaces the reference's logo, which is not replicated */}
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-primary text-primary-foreground">
            <BoltIcon className="size-4" />
          </span>
          <span className="text-[15px] leading-5 font-medium">{brand}</span>
        </div>
        <p className="text-sm">
          <span className="hidden text-muted-foreground sm:inline">{invitePrompt}</span>
          <TextLink
            className="ml-0 text-sm font-medium text-primary underline-offset-4 hover:underline sm:ml-2"
            onClick={() => onSignIn?.({ kind: "invite" })}
          >
            {inviteAction}
          </TextLink>
        </p>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-5">
        <Card className="w-full max-w-[416px] gap-0 px-7 pt-8 pb-7 sm:px-9 sm:pt-9 sm:pb-8">
          <h1 className="mt-px text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>

          <div className="mt-10 flex flex-col gap-3 sm:mt-11">
            {providers.map((provider) => (
              <Button key={provider.id} variant="outline" className="w-full" onClick={() => onSignIn?.({ kind: "provider", provider: provider.id })}>
                <provider.icon />
                {provider.label}
              </Button>
            ))}
          </div>

          <div className="relative mt-[31px] h-px">
            <Separator />
            {/* The word sits on the line's middle, half a pixel lower: that is where the reference
             * puts its base line */}
            <span className="absolute top-[calc(50%+0.5px)] right-auto left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-xs whitespace-nowrap text-muted-foreground">
              {dividerLabel}
            </span>
          </div>

          <form onSubmit={(event) => { event.preventDefault(); onSignIn?.({ kind: "email", email }) }}>
            <Label htmlFor="sign-in-email" className="mt-8">
              {emailLabel}
            </Label>
            <InputGroup className="mt-2">
              <InputGroupAddon>
                <MailIcon />
              </InputGroupAddon>
              <InputGroupInput
                id="sign-in-email"
                type="email"
                required
                placeholder={emailPlaceholder}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </InputGroup>
            <Button type="submit" className="mt-5 w-full">
              {submitLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </form>
        </Card>

        {/* The margins let the sentence, 2px too wide with this brand, stay on one line at 390px */}
        <p className="-mx-1 text-center text-xs leading-5 text-muted-foreground">
          By continuing, you agree to {brand}&apos;s{" "}
          <NoteLink href={termsHref} onClick={() => onSignIn?.({ kind: "terms" })}>
            {termsLabel}
          </NoteLink>{" "}
          and{" "}
          <NoteLink href={privacyHref} onClick={() => onSignIn?.({ kind: "privacy" })}>
            {privacyLabel}
          </NoteLink>
          .
        </p>
      </main>
    </div>
  )
}
