import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import "./quota.css"

export interface ApiQuotaProps {
  title?: string
  actionLabel?: string
  used?: number
  quota?: number
  cost?: string
  renewalDate?: string
  onViewUsage?: () => void
}

export function ApiQuota({
  title = "API Call Quota",
  actionLabel = "View API usage",
  used = 2000,
  quota = 5000,
  cost = "$4.00",
  renewalDate = "September 1, 2025",
  onViewUsage,
}: ApiQuotaProps) {
  const remaining = Math.max(0, quota - used)
  const percent = quota > 0 ? Math.min(100, Math.max(0, (used / quota) * 100)) : 0

  return (
    <main className="flex min-h-svh justify-center bg-background p-10 md:p-20">
      <div className="w-full self-start rounded-[14px] border border-(--quota-frame) bg-(--quota-shell) p-[3px] sm:max-w-md">
        <Card className="gap-6 rounded-[10px] border p-4 shadow-xs ring-0">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold text-(--quota-ink)">{title}</h2>
            <Button
              variant="outline"
              className="rounded-lg text-[0.8rem] font-medium text-(--quota-ink)"
              onClick={onViewUsage}
            >
              {actionLabel}
            </Button>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-foreground">
                Used calls: <strong className="font-semibold text-card-foreground">{used}</strong>
              </span>
              <span className="text-base font-semibold">{cost}</span>
            </div>
            <Progress aria-label={title} value={percent} className="**:data-[slot=progress-track]:h-2" />
            <div className="flex items-center justify-between">
              <span className="font-semibold text-emerald-600">{remaining} free calls left</span>
              <span className="text-xs text-muted-foreground">of {quota} monthly quota</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed border-input p-2">
            <span className="text-muted-foreground">Quota renews on</span>
            <span className="font-medium">{renewalDate}</span>
          </div>
        </Card>
      </div>
    </main>
  )
}
