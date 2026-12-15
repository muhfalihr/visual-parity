# Visual Parity

Replika visual blok antarmuka dari katalog ReUI, ditulis ulang dari nol dengan komponen gratis dan ditulis dalam React + TypeScript. Tujuannya *visual parity*, bukan menyalin kode: setiap replika dibangun hanya dari tangkapan layar dan pratinjau publik, lalu diukur piksel demi piksel terhadap tangkapan layar itu.

**Tidak berafiliasi dengan ReUI.** Proyek ini tidak berisi kode, aset, atau branding milik ReUI. Lisensi proyek ini MIT dan hanya berlaku untuk kode yang ditulis di sini.

## Status

| Prioritas | Blok | Id | Status | Dokumen |
| --- | --- | --- | --- | --- |
| #1 | App Shell — Icon Rail Dashboard | `app-shell-1` | selesai, kedua tema terukur, termasuk menu dan sidebar terlipat | [app-shell-1.md](docs/app-shell-1.md) |
| #2 | App Shell — Community Feed App | `app-shell-13` | selesai, kedua tema terukur, termasuk menu dan sidebar tertutup | [app-shell-13.md](docs/app-shell-13.md) |
| #3 | Navbar — Editor Action Bar | `navbar-13` | selesai, kedua tema terukur: 0.000 di semua ukuran | [navbar-13.md](docs/navbar-13.md) |
| #4 | Navbar — Marketing Mega Menu | `navbar-12` | selesai, tema gelap, keadaan pointer/fokus/keyboard dan animasi terukur | [navbar-12.md](docs/navbar-12.md) |
| #5 | Auth — Invite-Only Sign-In | `auth-19` | selesai, kedua tema terukur: 0.000 di luar isi yang diganti | [auth-19.md](docs/auth-19.md) |
| #5 (antrean lama) | Dashboard — Voice Agent Calls | `dashboard-4` | selesai, tema gelap dan terang, 59 keadaan dan 54 langkah keyboard per tema serta waktu animasi terukur | [dashboard-4.md](docs/dashboard-4.md) |
| #6 | AI Agents Console | `app-shell-10` | tema gelap dan terang, sidebar lipat, laci seluler, pencarian, notifikasi, keyboard dan animasi terukur | [app-shell-10.md](docs/app-shell-10.md) |
| #7 | Live Run Feed | `agent-activity-2` | selesai, kedua tema terukur: 26 keadaan pointer, 19 langkah keyboard, dan gerak notifikasi | [agent-activity-2.md](docs/agent-activity-2.md) |
| #8 | Approval Run Console | `agent-activity-1` | selesai, kedua tema terukur: 32 keadaan pointer, 16 langkah keyboard, dan gerak notifikasi | [agent-activity-1.md](docs/agent-activity-1.md) |
| #9 | Run Outcome Report | `agent-activity-5` | selesai, tema gelap dan terang, 54 keadaan pointer, 35 langkah keyboard dan waktu animasi terukur | [agent-activity-5.md](docs/agent-activity-5.md) |
| #10 | App Connections | `settings-4` | tema gelap dan terang, menu menurut status, keyboard dan waktu transisi terukur | [settings-4.md](docs/settings-4.md) |
| #11 | Connected Apps | `settings-16` | selesai, tema gelap dan terang, 20 keadaan pointer, 17 langkah keyboard dan waktu transisi terukur | [settings-16.md](docs/settings-16.md) |
| #12 | Connect App Picker | `dialog-6` | selesai, tema gelap dan terang, 40 keadaan pointer dan pencarian, 33 langkah keyboard dan waktu transisi terukur | [dialog-6.md](docs/dialog-6.md) |
| #13 | Developer API Keys | `profile-10` | selesai, tema gelap dan terang, 41 keadaan dan hasil aksi, 44 langkah keyboard, 15 contoh kode dan waktu transisi terukur | [profile-10.md](docs/profile-10.md) |
| #14 | Billing Settings | `profile-8` | selesai, tema gelap dan terang, 37 keadaan pointer, 30 langkah keyboard, 13 titik patah dan waktu transisi terukur | [profile-8.md](docs/profile-8.md) |
| #15 | API Quota Usage | `stats-11` | tema gelap dan terang, pemakaian, biaya, sisa kuota dan interaksi tombol | [stats-11.md](docs/stats-11.md) |
| #16 | General & Display | `settings-9` | tema gelap dan terang, panel lipat, pilihan, sakelar dan navigasi keyboard | [settings-9.md](docs/settings-9.md) |
| #17 | Notifications Feed | `sheet-7` | selesai, tema gelap dan terang, 12 ukuran, 56 keadaan pointer, 32 langkah keyboard dan waktu transisi terukur | [sheet-7.md](docs/sheet-7.md) |
| #18 | Team Activity Feed | `timeline-4` | selesai, kedua tema diukur langsung: 19 ukuran, 91 keadaan pointer, 31 langkah keyboard; waktu transisi terukur di tema gelap | [timeline-4.md](docs/timeline-4.md) |
| #19 | Drive Explorer | `solution-files-1` | Pohon folder, daftar, kisi, menu berkas dan panel berbagi. Kedua tema diuji langsung. | [solution-files-1.md](docs/solution-files-1.md) |
| #20 | Workflow Editor | `navbar-5` | Bilah alur kerja, sakelar status, Test Run dan menu tindakan. Kedua tema diuji langsung. | [navbar-5.md](docs/navbar-5.md) |
| #21 | Keyboard Shortcuts | `sheet-3` | Panel pintasan dengan pencarian perintah, kelompok dan tombol. Kedua tema diuji langsung. | [sheet-3.md](docs/sheet-3.md) |
| #22 | Operations Workbench | `app-shell-11` | selesai, kedua tema diukur langsung: 10 lebar dan 337 keadaan; 90 langkah `Tab` dan waktu transisi terukur di tema gelap | [app-shell-11.md](docs/app-shell-11.md) |
| #23 | Project Timeline | `gantt-1` | selesai, kedua tema diukur langsung: 6 ukuran dan 79 keadaan; 61 langkah `Tab` dan waktu transisi terukur di tema gelap | [gantt-1.md](docs/gantt-1.md) |

README ini memuat hal yang berlaku untuk seluruh proyek. Hasil pengukuran, tipografi, cara memakai, dan keterbatasan tiap replika ditulis di [`docs/`](docs/), satu berkas per replika.

Master Inventory (711 baris: 687 blok Pro + 24 template Ultimate, tanpa 667 Motion Icons) ada di [`master-inventory.md`](master-inventory.md) dan [`master-inventory.csv`](master-inventory.csv).

## Antrean

Sejak #5 blok dipilih dari yang akan dipakai di proyek dashboard yang dibangun ulang dari nol, bukan menurut urutan rating inventaris. Semuanya blok Pro di katalog, jadi setiap replika dibangun dari pratinjau publiknya saja dan dikerjakan satu blok per *go-ahead*. `dashboard-4` adalah #5 antrean yang lama; ia tidak ada dalam rencana proyek itu, tetapi sudah dikerjakan dan diselesaikan sebagai replika keenam (lihat tabel Status).

| # | Blok | Id dan pratinjau | Dipakai untuk |
| --- | --- | --- | --- |
| #5 | Invite-Only Sign-In | [`auth-19`](https://reui.io/preview/base/auth-19) | halaman masuk (selesai) |
| #6 | AI Agents Console | [`app-shell-10`](https://reui.io/preview/base/app-shell-10) | kerangka halaman; `app-shell-1` yang sudah selesai adalah alternatifnya |
| #7 | Live Run Feed | [`agent-activity-2`](https://reui.io/preview/base/agent-activity-2) | Progress / Cancel |
| #8 | Approval Run Console | [`agent-activity-1`](https://reui.io/preview/base/agent-activity-1) | Decisions |
| #9 | Run Outcome Report | [`agent-activity-5`](https://reui.io/preview/base/agent-activity-5) | Results / Retry |
| #10 | App Connections | [`settings-4`](https://reui.io/preview/base/settings-4) | |
| #11 | Connected Apps | [`settings-16`](https://reui.io/preview/base/settings-16) | |
| #12 | Connect App Picker | [`dialog-6`](https://reui.io/preview/base/dialog-6) | Source |
| #13 | Developer API Keys | [`profile-10`](https://reui.io/preview/base/profile-10) | |
| #14 | Billing Settings | [`profile-8`](https://reui.io/preview/base/profile-8) | |
| #15 | API Quota Usage | [`stats-11`](https://reui.io/preview/base/stats-11) | |
| #16 | General & Display | [`settings-9`](https://reui.io/preview/base/settings-9) | Tokens, Billing, settings |
| #17 | Notifications Feed | [`sheet-7`](https://reui.io/preview/base/sheet-7) | |
| #18 | Team Activity Feed | [`timeline-4`](https://reui.io/preview/base/timeline-4) | |
| #19 | Drive Explorer | [`solution-files-1`](https://reui.io/preview/base/solution-files-1) | Inbox, Activity, pustaka |
| #20 | Workflow Editor | [`navbar-5`](https://reui.io/preview/base/navbar-5) | |
| #21 | Keyboard Shortcuts | [`sheet-3`](https://reui.io/preview/base/sheet-3) | |
| #22 | Operations Workbench | [`app-shell-11`](https://reui.io/preview/base/app-shell-11) | (selesai) |
| #23 | Project Timeline | [`gantt-1`](https://reui.io/preview/base/gantt-1) | Studio (selesai) |

Kolom terakhir hanya diisi untuk halaman yang pemetaannya sudah putus. Cadangan bila suatu halaman butuh variasi: [`auth-16`](https://reui.io/preview/base/auth-16), [`app-shell-23`](https://reui.io/preview/base/app-shell-23), [`app-shell-36`](https://reui.io/preview/base/app-shell-36), [`solution-agents-3`](https://reui.io/preview/base/solution-agents-3), [`flow-3`](https://reui.io/preview/base/flow-3), [`chart-34`](https://reui.io/preview/base/chart-34), [`chart-46`](https://reui.io/preview/base/chart-46), [`dialog-14`](https://reui.io/preview/base/dialog-14), [`form-8`](https://reui.io/preview/base/form-8), [`settings-14`](https://reui.io/preview/base/settings-14), [`solution-billing-4`](https://reui.io/preview/base/solution-billing-4), [`solution-ai-ops-8`](https://reui.io/preview/base/solution-ai-ops-8), [`onboarding-6`](https://reui.io/preview/base/onboarding-6).

## Teknologi

| | |
| --- | --- |
| React 19, TypeScript 7, Vite 8 | aplikasi, pemeriksaan tipe (`tsc -b`), build |
| Tailwind CSS 4 | seluruh styling; token blok sebagai CSS variable |
| shadcn/ui (CLI, preset `base-nova`) di atas Base UI | primitif gratis: button, kartu, input, grup input, label, separator, menu, menu konteks, navigation menu, tooltip, popover, kalender, combobox, dialog konfirmasi, sheet, breadcrumb, avatar, dialog, select, tab, pembungkus grafik |
| lucide-react | ikon |
| Recharts | grafik garis dengan isi arsir di `dashboard-4` |
| date-fns, react-day-picker | hitungan tanggal dan kalender di `gantt-1` |
| Shiki | pewarna contoh kode di `profile-10`, dengan mesin regex JavaScript; tata bahasa diambil per bahasa |
| Geist dan Geist Mono (`@fontsource-variable/geist`, `@fontsource-variable/geist-mono`) | Geist adalah huruf token umum di `src/index.css`; tidak ada blok yang memakainya lagi. Geist Mono sudah tidak dipakai |
| Inter (`@fontsource-variable/inter`) | huruf semua blok replika, sama dengan referensinya |
| oxlint | lint |

## Menjalankan

Butuh Node.js 22 atau lebih baru (alat QA memakai `WebSocket` bawaan) dan, untuk alat QA saja, Edge atau Chrome terpasang.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # pemeriksaan tipe, lalu build ke dist/
npm run preview    # menyajikan dist/ di http://localhost:4173
npm run lint       # oxlint
```

Rute ditulis di hash: `#/` adalah galeri, `#/<id>` menampilkan satu replika (`#/app-shell-1`, `#/app-shell-13`, `#/app-shell-10`, `#/navbar-13`, `#/navbar-12`, `#/auth-19`, `#/dashboard-4`, `#/agent-activity-2`, `#/agent-activity-1`, `#/agent-activity-5`, `#/settings-4`, `#/settings-16`, `#/dialog-6`, `#/profile-10`, `#/profile-8`, `#/stats-11`, `#/settings-9`, `#/sheet-7`, `#/timeline-4`, `#/solution-files-1`, `#/navbar-5`, `#/sheet-3`, `#/app-shell-11`, `#/gantt-1`). `?theme=dark` atau `?theme=light` memaksakan tema; `?bare` menyembunyikan toolbar melayang agar tangkapan layar hanya berisi replika.

Setiap replika adalah komponen React yang diekspor dari `src/blocks/<id>/` dan menerima data sendiri. Contoh pemakaiannya dan apa yang bisa dicoba ada di dokumen blok masing-masing.

### Memasang blok di dashboard sendiri

> [!WARNING]
> Warna, huruf, dan sebagian gaya tiap blok hanya aktif bila elemen `<html>` membawa penanda blok itu, misalnya `<html data-block="profile-8">`. Di galeri, `src/App.tsx` yang memasangnya. Di aplikasi lain penanda itu belum ada, jadi tampilan blok berubah walaupun komponennya tetap jalan.

- **Tanpa penanda**, blok memakai token umum di `src/index.css` (huruf Geist dan warna bawaan shadcn/ui), bukan warna dan huruf hasil pengukuran. Aturan khusus blok juga hilang: di `profile-10`, misalnya, pesan dengan tombol Undo kehilangan posisi dan animasinya.
- **Satu halaman hanya bisa memuat satu penanda.** Dua blok di halaman yang sama, misalnya kerangka halaman dan halaman tagihan, tidak bisa sama-sama memakai gayanya dengan cara ini.
- **Untuk satu blok per halaman**, cukup pasang `data-block="<id>"` pada `<html>`, dan kelas `dark` untuk tema gelap. Jangan memasangnya pada pembungkus blok: aturannya ditulis untuk `html`, dan menu, tooltip, serta dialog digambar di luar pembungkus itu.
- **Untuk beberapa blok di satu dashboard**, satukan dulu token semua blok yang dipakai menjadi satu tema (`:root` dan `.dark` di `src/index.css`), lalu lepas awalan `html[data-block="<id>"]` dari aturan khusus tiap blok. Penyatuan ini belum dikerjakan di repositori ini.

Syarat ini berlaku untuk semua blok, juga bila dokumen bloknya tidak menyebutnya.

> [!NOTE]
> **`agent-activity-1` masih memutar langkah contoh, jadi belum bisa menampilkan langkah agen sungguhan.** Daftar langkah, durasi, dan hasilnya tertanam di dalam komponen, lalu maju sendiri dengan pengatur waktu.
>
> - Dari luar hanya judul dan beberapa teks contoh yang bisa diganti, misalnya nama layanan atau nomor tiket.
> - Hanya keputusan Approve, Revise, dan Deny yang dikirim ke kode pemakai, lewat `onDecision`. Pause, Resume, dan Restart belum memberi tahu kode pemakai.
> - Menyambungkannya ke agen sungguhan berarti mengubah isi komponennya, supaya daftar langkah dan statusnya bisa diisi dari luar. Itu belum dikerjakan.

> [!NOTE]
> **`dashboard-4` memakai data contoh sampai Anda memasang callback-nya.** Tanpa callback, pilihan rentang waktu dan filter menghitung angka dengan rumus contoh, jadi data asli bisa tampil dengan angka yang keliru.
>
> - Pasang `onFiltersChange` untuk tahu saat rentang, interval, tim, atau filter berubah. Sejak itu blok menampilkan `kpis` dan `agents` apa adanya dan tidak menghitung apa pun sendiri.
> - Pasang `onIntegrationStatusChange` untuk tahu saat koneksi diputus, disambungkan, atau dikembalikan lewat `Undo`. Sejak itu statusnya dibaca dari `integrations`.
> - Tombol `+ Add`, `View more`, dan `Manage` belum memberi tahu kode pemakai; ketiganya hanya menampilkan pesan.
> - Contohnya ada di [docs/dashboard-4.md](docs/dashboard-4.md#memakai-data-sendiri).

> [!NOTE]
> **Bagian atas `app-shell-11` bertumpuk di lebar tablet, sama seperti acuannya.** Di 768 px sidebar kiri dan kalender kanan sama-sama terbuka, jadi ruang di tengah tinggal sekitar 240 px.
>
> - Nama proyek dan nama organisasi tertimpa tombol. Dua dari lima tombol pengatur panel terpotong dan tidak terlihat.
> - Ini sengaja disamakan dengan acuan. Di 700 px ke bawah dan di 1024 px ke atas hal itu tidak terjadi.
> - Menutup kalender dengan tombol di kanan atas memberi ruang tengah 279 px lebih lebar.
> - Bila dashboard Anda akan dibuka di tablet, buat kalendernya tertutup sejak awal di lebar itu: ubah nilai awal `calendar` pada `shown` di [`index.tsx`](src/blocks/app-shell-11/index.tsx). Tampilannya lalu tidak sama lagi dengan acuan.

## Struktur

```
src/
  blocks/app-shell-1/     replika Prioritas #1   (docs/app-shell-1.md)
  blocks/app-shell-13/    replika Prioritas #2   (docs/app-shell-13.md)
  blocks/navbar-13/       replika Prioritas #3   (docs/navbar-13.md)
  blocks/navbar-12/       replika Prioritas #4   (docs/navbar-12.md)
  blocks/auth-19/        replika Prioritas #5   (docs/auth-19.md)
  blocks/dashboard-4/    replika #5 antrean lama   (docs/dashboard-4.md)
  blocks/app-shell-10/    replika Prioritas #6   (docs/app-shell-10.md)
  blocks/agent-activity-2/   replika Prioritas #7   (docs/agent-activity-2.md)
  blocks/agent-activity-1/   replika Prioritas #8   (docs/agent-activity-1.md)
  blocks/agent-activity-5/   replika Prioritas #9   (docs/agent-activity-5.md)
  blocks/settings-4/     replika Prioritas #10   (docs/settings-4.md)
  blocks/settings-16/    replika Prioritas #11   (docs/settings-16.md)
  blocks/dialog-6/       replika Prioritas #12   (docs/dialog-6.md)
  blocks/profile-10/     replika Prioritas #13   (docs/profile-10.md)
  blocks/profile-8/      replika Prioritas #14   (docs/profile-8.md)
  blocks/stats-11/       replika Prioritas #15   (docs/stats-11.md)
  blocks/settings-9/     replika Prioritas #16   (docs/settings-9.md)
  blocks/sheet-7/        replika Prioritas #17   (docs/sheet-7.md)
  blocks/timeline-4/     replika Prioritas #18   (docs/timeline-4.md)
  blocks/solution-files-1/ replika Prioritas #19   (docs/solution-files-1.md)
  blocks/navbar-5/ replika Prioritas #20   (docs/navbar-5.md)
  blocks/sheet-3/ replika Prioritas #21   (docs/sheet-3.md)
  blocks/app-shell-11/ replika Prioritas #22   (docs/app-shell-11.md)
  blocks/gantt-1/ replika Prioritas #23   (docs/gantt-1.md)
    *.css                 token blok untuk kedua tema, terbatas pada html[data-block="<id>"]
    index.tsx             komponen replika
    *.ts, *.tsx           tipe data, contoh data, bagian-bagian shell
  components/icons.tsx    ikon petir dengan garis luar Feather; bentuk `Zap` di Lucide berbeda
  components/ui/          primitif hasil `shadcn add`; sebagian belum dipakai, disimpan untuk blok berikutnya
  gallery/                halaman indeks dan registri replika
  hooks/                  use-theme, use-mobile
  index.css               tema dasar, token radius, utilitas `no-scrollbar`
docs/                     satu berkas per replika: hasil pengukuran, tipografi, pemakaian, keterbatasan
tools/                    alat QA (lihat QA visual)
```

Setiap token blok didefinisikan di bawah `html[data-block="<id>"]`, sehingga isi portal (menu, tooltip, drawer) ikut mewarisinya dan tidak bocor ke blok lain.

### Menambah replika

1. Buat `src/blocks/<id>/` sesuai id-nya di Master Inventory, dengan token di CSS terbatas pada `html[data-block="<id>"]`.
2. Daftarkan di [`src/gallery/registry.ts`](src/gallery/registry.ts); id-nya menjadi rute `#/<id>`.
3. Ukuri terhadap tangkapan layar publik dengan alat QA di bawah.
4. Tulis `docs/<id>.md` (hasil, tipografi, pemakaian, keterbatasan, dan wilayah yang dipakai untuk mengulang angkanya), lalu tautkan dari tabel Status.

## Batas pengerjaan (clean-room)

- Hanya tangkapan layar dan pratinjau publik yang dibaca. HTML, JSX, dan daftar kelas versi berbayar tidak dibaca, tidak dibongkar dari bundle pratinjau, dan tidak direkonstruksi.
- Logo, Motion Icons, ilustrasi, dan nama contoh milik ReUI tidak direplika: wordmark memakai nama fiktif, avatar memakai inisial, ikon memakai Lucide.
- Nama kelas dibuat sendiri dan deskriptif; tidak ada nama kelas milik ReUI.
- Hanya pustaka gratis: React, Tailwind, Base UI, shadcn/ui, Lucide, Recharts, Shiki, date-fns, react-day-picker, Geist, Inter (semuanya berlisensi terbuka).
- Label navigasi mengikuti kata umum yang terlihat pada tangkapan layar publik; itu isi contoh, bukan kode.

Materi riset (tangkapan layar referensi, gambar pemasaran, unduhan font) disimpan di `_research/`, yang diabaikan git dan tidak pernah di-commit; inventaris yang di-commit tidak memuat deskripsi asli katalog.

## Keterbatasan

- **Semua blok kini memakai Inter.** Blok lama semula memakai Geist dengan ukuran pecahan, dan selisih teksnya berhenti di 2–4. Dengan jenis huruf, ukuran, bobot, dan posisi yang tepat, kotak teks bernilai 0.000–0.01. `dashboard-4` adalah yang terakhir diganti; sesudah itu seluruh halamannya turun dari 1.311 ke 0.101 pada 1440×1140, tema gelap.
- **Referensi hanya ada untuk keadaan yang bisa dicapai dengan pointer dan keyboard.** Pratinjau publik dibaca sebagai piksel saja: tangkapan layar pada beberapa ukuran, lalu dengan pointer di atas tiap kontrol, sesudah ditekan, dengan fokus keyboard, dan dengan tombol yang ditekan di dalamnya, dengan mengirim event mouse dan tombol dan tidak membaca apa pun dari halamannya. Pratinjau ikut skema warna sistem, jadi tema terang diukur dengan cara yang sama setelah browser diminta melaporkan skema terang. Keadaan yang tidak bisa dicapai begitu diperiksa benar secara fungsi dan tidak diberi angka.
- **Angka teks berlaku untuk mesin pengukurnya.** Rasteriser tiap sistem berbeda: halaman yang sama bernilai 0,650 di Windows dan 0,672 di Chromium Linux. Tata letak dan wilayah tanpa teks tidak terpengaruh.
- **Referensi tidak disertakan.** Tangkapan layar referensi tidak di-commit, jadi angka di `docs/` baru bisa diulang setelah tangkapan layar itu diambil sendiri dari pratinjau publik; caranya ditulis di dokumen tiap blok.
- **Sebagian isi sengaja diganti** (merek, logo, logo penyedia login, foto): daftarnya ada di keterbatasan tiap blok.

## QA visual

Alat di `tools/` tidak butuh dependensi npm (kecuali `icon-match.mjs`, yang memakai `lucide-react` dan `react-dom` dari proyek) dan memakai browser yang terpasang di mesin (Edge atau Chrome; ubah lewat `BROWSER_PATH`). Setiap kali berjalan dipakai profil sementara, jadi `localStorage` dan cookie tidak pernah terbawa antar percobaan.

| Perintah | Kegunaan |
| --- | --- |
| `node tools/shot.mjs <url> <out.png> [--size WxH] [--scale 1\|2] [--wait ms]` | tangkapan layar satu halaman, diambil setelah font siap |
| `node tools/diff.mjs <referensi.png> <replika.png> [label=x,y,w,h@dx,dy ...]` | selisih luma rata-rata: seluruh gambar dan per wilayah; `@dx,dy` membandingkan wilayah dengan wilayah yang sama di replika yang digeser, untuk kontrol yang ikut bergeser karena sesuatu di depannya sengaja diganti |
| `node tools/diff.mjs <referensi.png> <replika.png> --blocks [sisi] [batas] [jumlah]` | daftar kotak yang paling berbeda, untuk mencari apa yang belum cocok |
| `node tools/sweep.mjs <referensi.png> <url> <berkas> <regexp> "<pengganti dengan $1>" <nilai,...> <x,y,w,h[;...]>` | membangun replika dengan satu nilai yang diubah-ubah, lalu menilai tiap build |
| `node tools/textfit.mjs <referensi.png> <url> <selector> "<x,y,w,h;...>" "<ukuran>" "<bobot>" ["<tracking>"] ["<deklarasi tambahan>"] [--size WxH] [--top 25]` | mencoba semua ukuran × bobot × tracking satu teks di halaman, dan menilai tiap kombinasi |
| `node tools/icon-match.mjs <referensi.png> <x,y,w,h> [x,y,w,h ...] [--size 16] [--stroke 2] [--top 8]` | ikon Lucide mana yang paling cocok dengan ikon di referensi; wilayahnya adalah kotak ikon itu sendiri (16×16) |
| `node tools/read-image.mjs <sumber> <out.png>` | menyimpan ulang gambar webp atau avif (thumbnail publik) sebagai PNG ukuran aslinya, agar bisa dibaca alat piksel |
| `node tools/shrink.mjs <in.png> <out.png> <lebar>x<tinggi>` | memperkecil tangkapan layar dengan filter bikubik, seperti thumbnail publik dibuat dari tangkapan skala 2 |
| `node tools/png.mjs <mode> ...` | melihat piksel: `scanx`/`scany` (batas dan ukuran), `sample`, `hist`, `ink` (kotak tinta), `words` (awal–akhir tiap kata), `bands` (baris-baris berisi tinta), `crop` (perbesaran), `grid` (kepadatan piksel sebagai angka) |
| `node tools/pxdiff.mjs <a.png> <b.png> <x,y,w,h>` | dua wilayah berdampingan sebagai peta tinta, dengan tanda bedanya |
| `tools/cdp.mjs` | driver DevTools Protocol tanpa dependensi: klik, seret, ketik (`page.key`, juga `Tab`, `Escape`, `End`, panah), gulir roda (`page.wheel`), ubah viewport, tangkapan layar |

`cdp.mjs` membuka browser headless baru untuk tiap halaman. `VP_HEADED=1` memperlihatkan jendelanya, untuk melihat skrip bekerja. `CDP_URL=http://127.0.0.1:9222` tidak membuka browser apa pun: halaman dibuka di browser yang sudah berjalan di alamat itu, yang bisa saja menggambar huruf dengan rasteriser lain (Chromium di WSL, misalnya).

Alur untuk satu replika:

1. `npm run preview`, lalu `shot.mjs` pada setiap ukuran yang referensinya tersedia. Keadaan dengan pointer, sesudah ditekan, dan dengan fokus keyboard ditangkap dengan `cdp.mjs` dari pratinjau publik dan dari replika, dengan event yang sama.
2. `diff.mjs` memberi skor seluruh gambar dan per wilayah; `diff.mjs --blocks` mencari kotak yang paling berbeda.
3. `png.mjs scanx`/`scany` untuk batas, ukuran, dan warna; `ink`, `words`, dan `bands` untuk kotak glyph, ujung kata, dan jarak baris.
4. `icon-match.mjs` mengenali ikon di referensi dari pikselnya, sehingga tidak ada ikon yang ditebak dari bentuknya saja.
5. Nilai yang tidak pasti (radius, ketebalan, jarak) disetel dengan `sweep.mjs`, atau dengan mengubahnya pada elemen di halaman yang terbuka lalu menilai sudutnya terhadap referensi. Tipografi disetel dengan `textfit.mjs`: pilih dari `words` (setiap kata dalam 1px), lalu `ink` (≈ 1, berarti bobot yang sama); `score` dipakai terakhir, karena ia juga dipengaruhi cara glyph di-*anti-alias*.
6. `png.mjs grid` membandingkan sudut dan glyph di kedua gambar, angka demi angka.
7. Tema terang: langkah yang sama terhadap pratinjau yang sama, setelah `page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] })` dari `cdp.mjs`. Thumbnail publik tidak dipakai untuk warna: gambarnya diperkecil dan dikompresi, dan kadang menampilkan versi blok yang lebih lama.
8. Hasilnya ditulis ke `docs/<id>.md` bersama wilayah yang dipakai, supaya angkanya bisa diulang.

`sweep.mjs` mengubah satu berkas hanya selama build dan mengembalikannya, lalu membangun ulang dari sumber yang utuh, sehingga `dist/` tidak tertinggal dengan nilai percobaan. `textfit.mjs` hanya mengubah gaya elemen di halaman yang terbuka, bukan berkasnya. Skrip yang memakai `cdp.mjs` harus menutup halamannya; bila skrip berhenti tanpa menutup, browser-nya ikut diakhiri.

Keadaan (pointer, ditekan, fokus keyboard, menu terbuka) dinilai dua kali: kotak kontrolnya tanpa teksnya, lalu sebagai *perubahan* terhadap tangkapan diamnya, sebab kotak tanpa teks bisa menyembunyikan isi yang baru muncul (panah tombol di `navbar-12` baru kelihatan begitu cara kedua dipakai). Di cara kedua perubahan tiap piksel dipotong pada 24 tingkat luma, supaya derau rasteriser pada teks tidak ikut dihitung (dipakai pertama di `auth-19`). Waktu animasi dibaca dari *frame* yang dilukis peramban (`Page.screencastFrame`, 60 per detik): satu event dikirim, lalu piksel tiap *frame* dibaca. Perilaku keyboard dibaca dengan mengirim tombol dan mencatat piksel mana yang berubah setelahnya. Satu tangkapan kadang keluar sebelum peramban selesai melukis satu pita halaman, jadi bandingkan halamannya dengan tangkapan diam dan tangkap ulang bila berbeda.

## Inventaris

Inventaris dibangun dari daftar publik reui.io (nama, deskripsi, komponen penyusun) yang dibundel di skill `reui-complete`; dari deskripsi hanya diturunkan ringkasan `signals`, tidak disalin.

```bash
node tools/build-inventory.mjs <folder data skill> .
```

Data skill tidak disertakan di repositori ini.

## Catatan teknis

- `src/hooks/use-mobile.ts` ditulis ulang memakai `useSyncExternalStore`: versi hasil generate memanggil `setState` di dalam effect (peringatan lint, dan satu render tambahan).
- Utilitas `no-scrollbar` didefinisikan di `src/index.css`: primitif hasil generate memakainya, tetapi tidak membawa definisinya. Tanpa definisi itu, browser sungguhan menggambar bilah gulir di halaman dan sidebar begitu isinya melewati tinggi jendela, dan tata letak bergeser selebar bilah itu.
- `.oxlintrc.json` mematikan `react/only-export-components` untuk `src/components/ui/**`, karena primitif hasil generate mengekspor varian di sebelah komponennya.
- Base UI melepas seluruh root React bila `DropdownMenuLabel` berada di luar `DropdownMenuGroup`, jadi label selalu dibungkus grup.
- Di tema proyek ini `rounded-md` adalah 8px dan `rounded-lg` 10px (bukan bawaan Tailwind); radius diukur ditulis sebagai nilai atau token, bukan nama langkah.
- `Button` punya border transparan 1px di setiap sisi, yang ikut menentukan lebarnya; varian `ghost` menata ulang tombol saat `aria-expanded` (latar `muted`, teks `foreground`), yang harus ditimpa bila tombolnya pengalih yang tampilannya tidak boleh berubah.
- `Button` memotong latarnya ke *padding box* (`bg-clip-padding`), jadi latar tombol yang terlihat berada 1px di dalam tepinya, dan radius sudutnya 1px lebih kecil daripada radius tombolnya. Varian `outline` menambahkan lapisan tembus pandang (`--input` 15% untuk garisnya, 30% dari itu untuk latarnya); dengan cat tembus pandang sudutnya di-*anti-alias* berbeda dari cat pekat warna yang sama. Di `navbar-13` sudut tombol `outline` bernilai 0.40–0.51 dengan cat pekat dan 0.02–0.06 dengan lapisan tembus pandang.
- Radius diukur pada tiap kontrol, bukan sekali per blok: di `navbar-13` tombol ikon beradius 8px, tombol bertuliskan 10px, dan kartu 14px. Radius yang salah tidak terlihat pada tombol yang latarnya transparan, dan baru muncul saat disentuh atau terfokus.
- `NavigationMenu` (Base UI 1.9) menambahkan garis *outline* pada fokus keyboard di samping ringnya; timpa dengan `focus-visible:outline-none` bila referensi hanya menunjukkan ring. Barnya adalah satu daftar komposit: panah kiri-kanan memindahkan fokus antar pemicu, `ArrowDown` membuka menunya, dan entri panel dinavigasi primitif dengan panah serta `Tab` menurut urutan DOM-nya. Bila referensi melewati entri per baris, daftarkan entrinya dalam urutan itu dan taruh masing-masing di selnya (di `navbar-12`). Menu yang dibuka dari keyboard langsung memfokuskan entri pertamanya di referensi: di replika itu dilakukan dengan *flag* dari `onClick` pemicu (`event.detail === 0`) atau `ArrowDown`, lalu `focus()` pada entri pertama di *effect* panel, pada *frame* berikutnya; lebih awal dari itu primitif belum selesai mengatur ulang daftar entrinya dan panah pertama tidak menemukan entri yang difokuskan. `delay` di akar menu (bawaan 50ms) menentukan jeda sebelum panel dibuka oleh pointer.
- `Button` dengan anak yang diposisikan mutlak (panah di `navbar-12`) butuh `relative`, dan `overflow-hidden` menyembunyikan anak itu sampai masuk. Tombol yang diposisikan juga berada di atas menu yang tumpang tindih dengannya di layar sempit.
- `NavigationMenuLink` yang menjadi `<button>` (lewat `render`) hanya membungkus isinya: beri `w-full` dan `text-left` agar mengisi kolomnya seperti jangkar.
- [`src/gallery/registry.ts`](src/gallery/registry.ts) adalah berkas `.ts`: pembungkus demo yang memberi prop ke sebuah replika ditulis dengan `createElement`, bukan JSX.
- Kotak dan teks dibuat pembuat tata letak ke piksel bulat, tetapi ring `box-shadow` dilukis pada posisi pecahan: kartu `auth-19` (416×435) yang dipusatkan jatuh di x.5 dan y.5. Yang dibuat sama adalah ukuran kotaknya; ringnya tidak digeser ke baris bulat.
- Tinggi baris menentukan di mana garis dasar label yang dipusatkan jatuh. Label `Button` dengan tinggi baris 1.5 yang diwarisi duduk 1px lebih tinggi daripada referensi; `leading-5` menyamakannya. tailwind-merge membuang `leading-*` saat `text-[ukuran]` ditambahkan, jadi tulis `leading-*` sesudahnya.
- `data-icon="inline-start"` membuat padding `Button` asimetris (grup labelnya 1px ke kiri). Tanpa atribut itu ikon dan label di tengah, seperti tombol penyedia di `auth-19`.
- `InputGroupInput` berukuran `text-base md:text-sm`: mengubah ukuran teksnya harus menimpa keduanya (`text-[16.75px] md:text-[14.66px]` di `auth-19`, yang di bawah 768px memang lebih besar).
- Bentuk penulisan token warna berpengaruh di atas bidang tembus pandang. `--input: rgb(255 255 255 / 15%)` melukis garis kolom `InputGroup` satu tingkat lebih gelap daripada `oklch(1 0 0 / 15%)` (`#414141` terhadap `#424242`), karena lapisan latarnya dicampur dengan cara berbeda; di `auth-19` token tembus pandang ditulis dalam oklch.
- *Outline* di Tailwind 4: `outline-none` juga mematikan `focus-visible:outline-2` yang ditulis belakangan (pakai `focus-visible:outline-solid`), dan `outline-2` membawa `outline-offset: 2px` (tambahkan `focus-visible:outline-offset-0`). Ring `box-shadow` dilukis di bawah garis bawah teks, jadi tautan yang fokus keyboardnya menggantikan garis bawah (catatan kaki `auth-19`) memakai *outline*.
- Kotak jangkar `inline` mengikuti metrik font Windows (17px pada huruf 12.625px), bukan ukuran hurufnya. Kotak 15px seperti di referensi didapat dengan `inline-block leading-[15px]`.
- Ukuran huruf referensi tetap pada semua lebar jendela. Coba Inter dulu pada ukuran yang biasa (14px, 13px, 12px, 12.8px); ukuran ganjil yang paling pas, seperti 14.25px, biasanya tanda jenis hurufnya salah.
- Di Recharts, label sumbu yang diganti dengan komponen sendiri harus merender `className` yang diberikan padanya: sumbu membaca huruf label pertamanya untuk mengukur label yang lain, dan tanpa kelas itu label diukur pada 16px sehingga banyak yang dibuang. `tickFormatter` menerima nilai dan indeksnya di daftar label yang tersisa, bukan di data, jadi di `dashboard-4` label per jam diterjemahkan lewat peta dari nilai ke teksnya; `payload.coordinate` adalah posisi titiknya sebelum sumbu menggeser label agar tetap di dalam grafik.
- `SelectContent` hasil generate tidak punya padding: `p-1` ada di `SelectGroup`. Tanpa grup, padding harus diberikan ke `SelectContent` sendiri, kalau tidak opsi pertama menempel di garisnya.
- `DialogFooter` menarik dirinya dengan margin negatif sampai tepi `DialogContent`, dan jarak antara header dan footer adalah `gap` si konten: `gap-0` menempelkan footer ke header dan menghilangkan ruang di bawah deskripsi.
- Keadaan `dashboard-4` dinilai per blok 24px terhadap selisih tangkapan diam, dengan perubahan tiap piksel dipotong pada 24 tingkat luma: tangkapan keadaan referensinya berasal dari *frame* rekaman, yang menggeser warna satu-dua tingkat dan membuat area berwarna (logo) berbeda antar *frame*, sehingga skor satu kotak besar menyembunyikan satu kontrol yang digambar berbeda.
- `Tabs` (Base UI) menaruh hanya tab yang terpilih di urutan `Tab`; tab lain dicapai dengan tombol panah. Bila referensi membuat setiap tab perhentian `Tab` sendiri (di `dashboard-4`), beri `tabIndex={0}` pada tiap pemicunya; `Tab` lalu hanya memindahkan ringnya, tanpa mengaktifkan tab. Warna tab terpilih harus ditulis dengan varian temanya juga (`dark:data-active:bg-…`), sebab aturan primitif `dark:data-active:bg-input/30` mengalahkan aturan yang tanpa varian.
- `animate-out` (tw-animate-css) tidak menahan *frame* terakhirnya (`animation-fill-mode: none`), dan Base UI melepas popup yang sedang menutup setelah animasi kotaknya selesai. Latar belakang yang animasinya lebih singkat daripada kotaknya karena itu kembali pekat di antara kedua waktu itu; di `dashboard-4` keduanya diberi durasi yang sama dan `animation-fill-mode: forwards`.
- Tooltip Recharts berbalik ke kiri titiknya 2px lebih lambat daripada referensinya. Di `dashboard-4` belokannya dilakukan sendiri setelah kotak tooltip terukur (`useLayoutEffect`, `offsetWidth`), dengan `allowEscapeViewBox={{ x: true }}`. Lebar tooltipnya hanya diukur saat isinya berganti, jadi tidak bisa diuji dengan menyuntik gaya. Recharts juga menyalakan tooltip dari `mouseenter` saja: bila sesuatu muncul di bawah pointer yang diam (dialog yang menutup di atas grafik), peramban hanya mengirim peristiwa batas, dan peristiwa itu ditahan bila tidak datang bersama gerakan pointer.
- Waktu animasi dibaca dari posisi per *frame*, bukan dari kesan lamanya. Lintasan tooltip yang dibaca "≈200ms" ternyata, setelah posisi tiap *frame* dicocokkan ke kurva CSS, adalah `transform 400ms ease` (bawaan Recharts), cocok sampai < 1px untuk gerakan pointer maupun fokus keyboard: kurva itu cepat di tengah, sehingga yang terlihat bergerak hanya separuh waktunya.
- Animasi juga harus dibaca dari apa yang berubah di seluruh halaman dari satu *frame* ke berikutnya, bukan dari satu titik atau satu kolom. Grafik `dashboard-4` lama dinilai "tidak beranimasi" dari baris garisnya saja; garisnya memang berdiri diam, tetapi arsiran di bawahnya disapu dari kiri ke kanan selama 1500ms (kurva `ease`, dari titik pertama sampai titik terakhir) dan berubah bentuk dari bentuk lamanya bila bilah alat mengganti deretnya. Keduanya perilaku bawaan Recharts: `Area` dengan animasinya menggambar dirinya saat *mount* dan mengubah bentuk saat datanya berganti, `Line` dibuat tanpa animasi, dan `Area`-nya diberi `key` nama angkanya, sehingga memilih angka lain me-*mount*-nya ulang dan sapuan itu terulang. Tangkapan halaman yang sedang beranimasi butuh jeda: `tools/shot.mjs` menunggu 400ms secara bawaan, terlalu pendek untuk sapuan 1,5 detik (`--wait 3500`).
- Saat grafik Recharts mendapat fokus dari keyboard, tooltip-nya ditaruh di tengah kotaknya sendiri, yang mencakup label sumbu. Referensi menaruhnya 201px di bawah tepi atas bidang grafik dan menjaga baris itu saat tombol panah memindahkan hari; di `dashboard-4` tooltip dinaikkan 18px selama fokus keyboard (`:focus-visible`) berada di dalam grafik dan pointer tidak di atasnya. Perhentian `Tab` grafik adalah `<svg>` permukaannya, bukan pembungkusnya.
- Peristiwa dari isi portal (menu, dialog) naik lewat pohon React, bukan pohon DOM. Kanvas `gantt-1` yang menangkap pointer di `onPointerDown` ikut menelan klik pada menunya sendiri; jaga dengan `event.currentTarget.contains(event.target)`.
- Animasi CSS yang namanya tetap tidak mulai ulang, juga bila arahnya dibalik (`reverse`). Keluar dan masuk butuh `@keyframes` dengan nama berbeda.
- Wadah `overflow-hidden` tetap bisa tergulir saat fokus keyboard masuk ke isi yang sedikit lebih besar darinya; di `app-shell-11` seluruh panel ikut naik 1px. `overflow-clip` memotong tanpa bisa digulir.

## Lisensi

[MIT](LICENSE)
