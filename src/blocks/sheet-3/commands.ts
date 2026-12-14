export interface ShortcutGroup {
  title: string
  shortcuts: { label: string; keys: string[] }[]
}

export const defaultGroups: ShortcutGroup[] = [
  {
    title: "Workspace",
    shortcuts: [
      { label: "Open command menu", keys: ["Cmd", "K"] },
      { label: "Quick capture", keys: ["C"] },
      { label: "Switch workspace", keys: ["O", "then", "W"] },
      { label: "Toggle sidebar", keys: ["S"] },
      { label: "Open profile menu", keys: ["Shift", "P"] },
    ],
  },
  {
    title: "Navigation",
    shortcuts: [
      { label: "Go to dashboard", keys: ["G", "then", "D"] },
      { label: "Go to projects", keys: ["G", "then", "P"] },
      { label: "Go to calendar", keys: ["G", "then", "C"] },
      { label: "Open selected project", keys: ["Enter"] },
      { label: "Open in new window", keys: ["Ctrl", "Enter"] },
    ],
  },
  {
    title: "Triage",
    shortcuts: [
      { label: "Assign owner", keys: ["A"] },
      { label: "Set priority", keys: ["P"] },
      { label: "Set due date", keys: ["D"] },
      { label: "Add label", keys: ["L"] },
      { label: "Mark as blocked", keys: ["B"] },
    ],
  },
  {
    title: "Board",
    shortcuts: [
      { label: "Move item", keys: ["M"] },
      { label: "Move card up", keys: ["Alt", "Up"] },
      { label: "Move card down", keys: ["Alt", "Down"] },
      { label: "Toggle details panel", keys: ["I"] },
      { label: "Archive item", keys: ["Shift", "A"] },
    ],
  },
  {
    title: "Messages",
    shortcuts: [
      { label: "Send update", keys: ["Cmd", "Enter"] },
      { label: "Reply to thread", keys: ["R"] },
      { label: "Clear read notifications", keys: ["Shift", "Backspace"] },
      { label: "Open shortcuts", keys: ["?"] },
    ],
  },
]
