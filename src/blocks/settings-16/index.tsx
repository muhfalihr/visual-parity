import { Button } from "@/components/ui/button"

import { EXAMPLE_APPS, type AppStatus, type ConnectedApp } from "./apps"

import "./connected-apps.css"

const STATUS: Record<AppStatus, { label: string; className: string }> = {
  connected: {
    label: "Connected",
    className:
      "bg-emerald-500/10 text-emerald-900 border-emerald-500/15 dark:bg-emerald-500/15 dark:text-emerald-500 dark:border-emerald-500/25",
  },
  available: { label: "Available", className: "bg-secondary text-secondary-foreground border-transparent" },
  preview: {
    label: "Preview",
    className:
      "bg-violet-500/10 text-violet-900 border-violet-500/15 dark:bg-violet-500/15 dark:text-violet-500 dark:border-violet-500/25",
  },
}

export interface ConnectedAppsProps {
  title?: string
  description?: string
  apps?: readonly ConnectedApp[]
  onBuild?: () => void
  onConfigure?: (app: ConnectedApp) => void
  onInstall?: (app: ConnectedApp) => void
}

/** The apps a workspace is connected to, or could be, each with its status and its one action. */
export function ConnectedApps({
  title = "Connected Apps",
  description = "Manage source systems for automation, scheduling, support, and AI workflows.",
  apps = EXAMPLE_APPS,
  onBuild,
  onConfigure,
  onInstall,
}: ConnectedAppsProps) {
  return (
    <main className="min-h-svh bg-background p-4 text-sm text-foreground sm:p-8 md:p-12">
      <section className="mx-auto flex max-w-4xl flex-col gap-3">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold">{title}</h2>
            <p className="text-muted-foreground">{description}</p>
          </div>
          <Button size="sm" className="text-[12.8px]" onClick={onBuild}>
            Build Connector
          </Button>
        </header>

        <div className="rounded-[14px] border border-border bg-(--apps-frame) bg-clip-padding p-[3px]">
          <ul className="divide-y divide-border rounded-[10px] border border-border bg-card shadow-xs">
            {apps.map((app) => (
              <li key={app.id} className="flex items-center gap-2.5 px-[15px] py-[11px] sm:px-[17px]">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-(--apps-tile-edge) bg-(--apps-tile) shadow-[inset_0_0_0_1px_#fff,0_1px_3px_rgb(0_0_0/0.12),0_1px_3px_-1px_rgb(0_0_0/0.05)] dark:shadow-sm">
                  <app.icon aria-hidden className={`size-5 ${app.iconClassName ?? ""}`} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-medium">{app.name}</h3>
                    <span className={`shrink-0 rounded-[6px] border px-[5px] text-xs leading-[18px] font-medium ${STATUS[app.status].className}`}>
                      {STATUS[app.status].label}
                    </span>
                  </div>
                  <p className="line-clamp-1 leading-[21px] text-muted-foreground">{app.description}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-[12.8px] hover:text-secondary-foreground"
                  aria-label={`${app.installed ? "Configure" : "Install"} ${app.name}`}
                  onClick={() => (app.installed ? onConfigure : onInstall)?.(app)}
                >
                  {app.installed ? "Configure" : "Install"}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
