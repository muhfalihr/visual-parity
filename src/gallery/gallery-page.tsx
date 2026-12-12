import { ArrowLeftIcon, MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { blocks } from "./registry"

/** Index page: the list of finished replicas. Not a replica itself. */
export function GalleryPage({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark"
  onToggleTheme: () => void
}) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <main className="mx-auto max-w-3xl px-6 py-14">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Visual Parity</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Galeri replika</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Replika visual blok antarmuka, dibangun ulang dari tangkapan layar publik dengan
              komponen open source. Setiap replika bisa dilihat dalam tema terang dan gelap.
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label={theme === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
            onClick={onToggleTheme}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </Button>
        </header>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {blocks.map((block) => (
            <li key={block.id}>
              <a
                href={`#/${block.id}`}
                className="group flex h-full flex-col gap-3 rounded-xl p-4 ring-1 ring-foreground/10 transition-colors hover:bg-muted"
              >
                <span className="text-xs text-muted-foreground">{block.id}</span>
                <span className="font-medium">{block.title}</span>
                <span className="text-sm leading-6 text-muted-foreground">{block.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

/** Small floating toolbar shown next to a replica: back to the gallery and the theme switch. */
export function BlockToolbar({ theme, onToggleTheme }: { theme: "light" | "dark"; onToggleTheme: () => void }) {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-1 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10">
      <Button variant="ghost" size="sm" render={<a href="#/" />}>
        <ArrowLeftIcon data-icon="inline-start" />
        Galeri
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={theme === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
        onClick={onToggleTheme}
      >
        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
      </Button>
    </div>
  )
}
