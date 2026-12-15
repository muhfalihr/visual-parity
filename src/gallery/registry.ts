import { createElement, type ComponentType } from "react"

import { ApprovalRunConsole } from "@/blocks/agent-activity-1"
import { LiveRunFeed } from "@/blocks/agent-activity-2"
import { RunOutcomeReport } from "@/blocks/agent-activity-5"
import { AppConnections } from "@/blocks/settings-4"
import { WorkspacePreferences } from "@/blocks/settings-9"
import { AppShell } from "@/blocks/app-shell-1"
import { AgentsConsole } from "@/blocks/app-shell-10"
import { FeedShell } from "@/blocks/app-shell-13"
import { ApiQuota } from "@/blocks/stats-11"
import { WorkspaceSignIn } from "@/blocks/auth-19"
import { VoiceCallsDashboard } from "@/blocks/dashboard-4"
import { MarketingNavbar } from "@/blocks/navbar-12"
import { EditorActionBar } from "@/blocks/navbar-13"
import { ConnectedApps } from "@/blocks/settings-16"
import { AppPicker } from "@/blocks/dialog-6"
import { ApiKeys } from "@/blocks/profile-10"
import { BillingSettings } from "@/blocks/profile-8"
import { NotificationsSheet } from "@/blocks/sheet-7"
import { ActivityTimeline } from "@/blocks/timeline-4"
import { DriveExplorer } from "@/blocks/solution-files-1"
import { WorkflowEditor } from "@/blocks/navbar-5"
import { KeyboardShortcuts } from "@/blocks/sheet-3"
import { OperationsWorkbench } from "@/blocks/app-shell-11"
import { ProjectTimeline } from "@/blocks/gantt-1"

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

/** The page as the reference shows it: two providers and the work email form. */
function WorkspaceSignInDemo() {
  return createElement(WorkspaceSignIn)
}

/** The page as the reference shows it: a week of calls for all agents. */
function VoiceCallsDashboardDemo() {
  return createElement(VoiceCallsDashboard)
}

/** The page as the reference shows it: the navigation, projects and spending of one workspace over
 * empty page cards. */
function AgentsConsoleDemo() {
  return createElement(AgentsConsole)
}

/** Every finished replica, in the order they were built. */
export const blocks: BlockEntry[] = [
  {
    id: "app-shell-10",
    title: "App Shell — AI Agents Console",
    summary:
      "Konsol agen AI: sidebar dengan pencarian, navigasi bersub-daftar, proyek dengan cincin progres, kartu batas belanja dan menu akun; bilah atas dengan breadcrumb dan aksi halaman; halaman berisi kartu kosong bergaris putus. Sidebar bisa dilipat jadi rel ikon dan menjadi laci di layar sempit.",
    Component: AgentsConsoleDemo,
  },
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
  {
    id: "auth-19",
    title: "Auth — Invite-Only Sign-In",
    summary:
      "Halaman masuk: header dengan merek dan tautan minta undangan, kartu dengan tombol penyedia, pemisah, kolom email kerja, dan tombol kirim tautan; catatan persyaratan di bawahnya.",
    Component: WorkspaceSignInDemo,
  },
  {
    id: "dashboard-4",
    title: "Dashboard — Voice Agent Calls",
    summary:
      "Dasbor panggilan agen suara: header dengan jumlah panggilan aktif, toolbar pilih rentang/interval/agen dan menu filter, panel enam angka dengan grafik garis bergaris kisi, lalu kartu agen paling sering dipanggil dan kartu integrasi.",
    Component: VoiceCallsDashboardDemo,
  },
  {
    id: "agent-activity-2",
    title: "Live Run Feed",
    summary: "Log eksekusi agen dengan durasi tiap langkah, ringkasan dan simulasi pembatalan atau pengulangan.",
    Component: LiveRunFeed,
  },
  {
    id: "agent-activity-1",
    title: "Approval Run Console",
    summary: "Simulasi agen yang menunggu jawaban dan keputusan pengguna, dengan catatan langkah dan percobaan ulang.",
    Component: ApprovalRunConsole,
  },
  {
    id: "agent-activity-5",
    title: "Run Outcome Report",
    summary: "Laporan akhir satu run agen: hasil tiap langkah, coba ulang yang gagal, buka penghalang, simpan yang berhasil atau buang run-nya.",
    Component: RunOutcomeReport,
  },
  {
    id: "settings-4",
    title: "App Connections",
    summary: "Daftar integrasi per kategori dengan status koneksi dan menu tindakan tiap aplikasi.",
    Component: AppConnections,
  },
  {
    id: "settings-9",
    title: "General & Display",
    summary: "Preferensi ruang kerja untuk tata letak, tanggal, penyuntingan, tema dan aksesibilitas.",
    Component: WorkspacePreferences,
  },
  {
    id: "settings-16",
    title: "Connected Apps",
    summary: "Daftar aplikasi yang tersambung ke workspace: status tiap aplikasi, tombol atur atau pasang, dan tombol membuat konektor.",
    Component: ConnectedApps,
  },
  {
    id: "dialog-6",
    title: "Connect App Picker",
    summary: "Dialog untuk memilih satu aplikasi: pencarian, kisi kartu dengan satu pilihan, keadaan kosong, dan tombol tambah.",
    Component: AppPicker,
  },
  {
    id: "stats-11",
    title: "API Quota Usage",
    summary: "Kartu pemakaian API dengan biaya, sisa panggilan gratis dan tanggal pembaruan kuota.",
    Component: ApiQuota,
  },
  {
    id: "profile-10",
    title: "Developer API Keys",
    summary: "Daftar kunci API: salin, ganti, cabut, atau hapus kunci, dialog kunci baru, dan contoh kode per topik dalam lima bahasa.",
    Component: ApiKeys,
  },
  {
    id: "profile-8",
    title: "Billing Settings",
    summary: "Halaman tagihan: peringatan perpanjangan, paket dan pemakaian, kontak penagihan dengan tooltip, dan riwayat faktur.",
    Component: BillingSettings,
  },
  {
    id: "sheet-7",
    title: "Notifications Feed",
    summary: "Lembar notifikasi di sisi kanan: baris dengan aksi, berkas, acara, penilaian dan progres, tanda belum dibaca, dan tombol tandai semua.",
    Component: NotificationsSheet,
  },
  {
    id: "timeline-4",
    title: "Team Activity Feed",
    summary: "Linimasa kegiatan tim: berkas, rapat dengan daftar peserta, pesan, tenggat dan progres sprint, dengan menu tindakan di tiap baris.",
    Component: ActivityTimeline,
  },
  {
    id: "solution-files-1",
    title: "Drive Explorer",
    summary: "Penjelajah berkas dengan pohon folder, daftar, kisi, pencarian, filter, dan tindakan per berkas.",
    Component: DriveExplorer,
  },
  {
    id: "navbar-5",
    title: "Workflow Editor",
    summary: "Bilah alur kerja dengan sakelar status, riwayat, uji coba dan menu tindakan.",
    Component: WorkflowEditor,
  },
  {
    id: "sheet-3",
    title: "Keyboard Shortcuts",
    summary: "Panel pintasan keyboard dengan pencarian menurut kelompok, perintah dan tombol.",
    Component: KeyboardShortcuts,
  },
  {
    id: "app-shell-11",
    title: "Operations Workbench",
    summary: "Ruang kerja operasi dengan navigasi, kalender, panel detail dan meja kerja.",
    Component: OperationsWorkbench,
  },
  {
    id: "gantt-1",
    title: "Project Timeline",
    summary: "Daftar tugas di samping linimasa: geser dan tarik batang, ketergantungan, lima skala waktu, filter orang, dan dialog tugas.",
    Component: ProjectTimeline,
  },
]
