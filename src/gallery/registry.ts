import { createElement, type ComponentType } from "react"

import { AppShell } from "@/blocks/app-shell-1"
import { FeedShell } from "@/blocks/app-shell-13"
import { MarketingNavbar } from "@/blocks/navbar-12"
import { EditorActionBar } from "@/blocks/navbar-13"

export interface BlockEntry {
  /** Id of the reference block in the master inventory; also the route (`#/<id>`). */
  id: string
  title: string
  summary: string
  Component: ComponentType
}

/** The bar as the reference shows it: the draft of an invoice. */
function EditorActionBarDemo() {
  return createElement(EditorActionBar, { title: "Invoice draft" })
}

/** The bar as the reference shows it: two menus, a link and a button, over placeholder cards. */
function MarketingNavbarDemo() {
  return createElement(MarketingNavbar)
}

/** Every finished replica, in the order they were built. */
export const blocks: BlockEntry[] = [
  {
    id: "app-shell-1",
    title: "App Shell — Icon Rail Dashboard",
    summary:
      "Sidebar yang bisa dilipat jadi icon rail dan digeser lebarnya, workspace switcher, navigasi bersarang, user menu, dan header breadcrumb.",
    Component: AppShell,
  },
  {
    id: "app-shell-13",
    title: "App Shell — Community Feed App",
    summary:
      "Sidebar navigasi dengan grup, chip plan, dan titik feed aktif; top bar dengan merek, pencarian, tombol buat, dan akun; halaman berisi kartu feed.",
    Component: FeedShell,
  },
  {
    id: "navbar-13",
    title: "Navbar — Editor Action Bar",
    summary:
      "Bilah aksi editor: tombol tutup, pemisah, judul dokumen, umpan balik, lipat pratinjau, dan kirim; di atasnya area isi dengan bingkai.",
    Component: EditorActionBarDemo,
  },
  {
    id: "navbar-12",
    title: "Navbar — Marketing Mega Menu",
    summary:
      "Bilah pemasaran: merek, dua menu yang membuka panel dua kolom berisi ikon, judul dan keterangan, tautan harga, dan tombol ajakan; di bawahnya kartu isian.",
    Component: MarketingNavbarDemo,
  },
]
