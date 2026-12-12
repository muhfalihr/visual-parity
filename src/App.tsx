import * as React from "react"

import { BlockToolbar, GalleryPage } from "@/gallery/gallery-page"
import { blocks } from "@/gallery/registry"
import { useTheme } from "@/hooks/use-theme"

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

export default function App() {
  // Routes live in the hash: `#/` is the gallery, `#/<block id>` shows one replica.
  const hash = React.useSyncExternalStore(subscribe, () => window.location.hash, () => "")
  const { theme, toggle } = useTheme()
  const block = blocks.find((entry) => entry.id === hash.replace(/^#\/?/, ""))

  React.useEffect(() => {
    const root = document.documentElement
    if (block) root.dataset.block = block.id
    else delete root.dataset.block
    document.title = block ? `${block.title} · Visual Parity` : "Visual Parity"
  }, [block])

  if (!block) return <GalleryPage theme={theme} onToggleTheme={toggle} />

  // `?bare` hides the toolbar, for screenshots that should contain only the replica.
  const bare = new URLSearchParams(window.location.search).has("bare")
  const Block = block.Component

  return (
    <>
      <Block />
      {!bare && <BlockToolbar theme={theme} onToggleTheme={toggle} />}
    </>
  )
}
