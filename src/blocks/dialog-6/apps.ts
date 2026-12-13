import {
  ApertureIcon,
  BlocksIcon,
  CalendarDaysIcon,
  CameraIcon,
  ClapperboardIcon,
  CreditCardIcon,
  Gamepad2Icon,
  MessagesSquareIcon,
  PresentationIcon,
  SparklesIcon,
  VideoIcon,
  WalletIcon,
  type LucideIcon,
} from "lucide-react"

export interface PickerApp {
  id: string
  name: string
  description: string
  icon: LucideIcon
  iconClassName?: string
}

export const EXAMPLE_APPS: readonly PickerApp[] = [
  { id: "claude", name: "Claude", description: "Track model usage", icon: SparklesIcon, iconClassName: "text-orange-400" },
  { id: "openai", name: "OpenAI", description: "Research and model runs", icon: ApertureIcon },
  { id: "cursor", name: "Cursor", description: "Sync coding activity", icon: BlocksIcon },
  { id: "google-calendar", name: "Google Calendar", description: "Mirror planning holds", icon: CalendarDaysIcon, iconClassName: "text-blue-500" },
  { id: "slack", name: "Slack", description: "Monitor team activity", icon: MessagesSquareIcon, iconClassName: "text-emerald-500" },
  { id: "stripe", name: "Stripe", description: "Track revenue signals", icon: CreditCardIcon, iconClassName: "text-indigo-500" },
  { id: "zoom", name: "Zoom", description: "Log meeting sessions", icon: VideoIcon, iconClassName: "text-blue-500" },
  { id: "loom", name: "Loom", description: "Store async walkthroughs", icon: ClapperboardIcon, iconClassName: "text-indigo-400" },
  { id: "instagram", name: "Instagram", description: "Track campaign engagement", icon: CameraIcon, iconClassName: "text-pink-500" },
  { id: "discord", name: "Discord", description: "Watch community activity", icon: Gamepad2Icon, iconClassName: "text-indigo-400" },
  { id: "google-meet", name: "Google Meet", description: "Capture call activity", icon: PresentationIcon, iconClassName: "text-amber-500" },
  { id: "paypal", name: "PayPal", description: "Monitor payout events", icon: WalletIcon, iconClassName: "text-sky-500" },
]
