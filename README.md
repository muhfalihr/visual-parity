# Visual Parity

Replika visual blok antarmuka dari katalog ReUI, ditulis ulang dari nol dengan komponen gratis dan ditulis dalam React + TypeScript. Tujuannya *visual parity*, bukan menyalin kode: setiap replika dibangun hanya dari tangkapan layar dan pratinjau publik, lalu diukur piksel demi piksel terhadap tangkapan layar itu.

**Tidak berafiliasi dengan ReUI.** Proyek ini tidak berisi kode, aset, atau branding milik ReUI. Lisensi proyek ini MIT dan hanya berlaku untuk kode yang ditulis di sini.

## Status

| Prioritas | Blok | Id | Status |
| --- | --- | --- | --- |
| #1 | App Shell — Icon Rail Dashboard | `app-shell-1` | selesai, tema gelap terukur |

Master Inventory (711 baris: 687 blok Pro + 24 template Ultimate, tanpa 667 Motion Icons) ada di [`master-inventory.md`](master-inventory.md) dan [`master-inventory.csv`](master-inventory.csv).

## Teknologi

| | |
| --- | --- |
| React 19, TypeScript 7, Vite 8 | aplikasi, pemeriksaan tipe (`tsc -b`), build |
| Tailwind CSS 4 | seluruh styling; token blok sebagai CSS variable |
| shadcn/ui (CLI, preset `base-nova`) di atas Base UI | primitif gratis: menu, tooltip, popover, sheet, breadcrumb, avatar |
| lucide-react | ikon |
| Geist (`@fontsource-variable/geist`) | huruf yang sama dengan referensi, disajikan dari paket npm |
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

Rute ditulis di hash: `#/` adalah galeri, `#/app-shell-1` menampilkan satu replika. `?theme=dark` atau `?theme=light` memaksakan tema; `?bare` menyembunyikan toolbar melayang agar tangkapan layar hanya berisi replika.

### Yang bisa dicoba di `app-shell-1`

- **Ctrl/Cmd + B**, atau klik garis di tepi kanan sidebar: melipat sidebar menjadi icon rail 48px. Klik lagi untuk membuka.
- **Seret garis itu** untuk mengubah lebar (200–384px, standar 256px). Klik dua kali: kembali ke lebar standar.
- **Papan ketik pada garis itu**: `Enter`/`Space` melipat, `←`/`→` menggeser 16px.
- Di rail: arahkan kursor ke ikon untuk tooltip; klik ikon induk untuk membuka anak-anaknya di flyout.
- Klik nama workspace, tombol `…` di sebelahnya, atau kartu user untuk ketiga menu.
- Lebar di bawah 768px: sidebar menjadi drawer.

Lebar dan keadaan lipat disimpan di `localStorage` (`vp.app-shell-1.*`); pilihan tema di `vp.theme`.

### Memakai shell sebagai komponen

```tsx
import { AppShell } from "@/blocks/app-shell-1"

<AppShell data={data} headerEnd={<Button>Simpan</Button>}>
  {/* isi halaman; tanpa ini ditampilkan panel kosong bergaris putus */}
</AppShell>
```

Bentuk `data` (`ShellData`: grup navigasi, tautan footer, workspace, user) ada di [`src/blocks/app-shell-1/shell-model.ts`](src/blocks/app-shell-1/shell-model.ts). Isi halaman bisa membaca keadaan shell lewat `useShell()` dari [`shell-context.ts`](src/blocks/app-shell-1/shell-context.ts), misalnya `active` dan `activate(id)` untuk menandai baris.

## Struktur

```
src/
  blocks/app-shell-1/   replika Prioritas #1
    app-shell.css        token blok (warna, radius), terbatas pada html[data-block="app-shell-1"]
    index.tsx            AppShell: kerangka, header breadcrumb, panel kosong
    shell-provider.tsx   keadaan shell (rail, lebar, baris aktif, workspace)
    shell-sidebar.tsx    wordmark, pengalih workspace, kartu user
    shell-nav.tsx        grup dan baris navigasi, flyout di rail
    shell-resize-handle.tsx
    shell-model.ts       tipe data dan contoh data
    shell-icons.tsx      ikon petir dengan garis luar Feather; bentuk `Zap` di Lucide berbeda
  components/ui/         primitif hasil `shadcn add`; sebagian belum dipakai, disiapkan untuk blok berikutnya
  gallery/               halaman indeks dan registri replika
  hooks/                 use-theme, use-mobile
tools/                   alat QA (lihat di bawah)
```

Setiap token blok didefinisikan di bawah `html[data-block="<id>"]`, sehingga isi portal (menu, tooltip) ikut mewarisinya dan tidak bocor ke blok lain.

### Menambah replika

1. Buat `src/blocks/<id>/` sesuai id-nya di Master Inventory, dengan token di CSS terbatas pada `html[data-block="<id>"]`.
2. Daftarkan di [`src/gallery/registry.ts`](src/gallery/registry.ts); id-nya menjadi rute `#/<id>`.
3. Ukuri terhadap tangkapan layar publik dengan alat QA di bawah, dan tulis hasilnya di README ini.

## Batas pengerjaan (clean-room)

- Hanya tangkapan layar dan pratinjau publik yang dibaca. HTML, JSX, dan daftar kelas versi berbayar tidak dibaca, tidak dibongkar dari bundle pratinjau, dan tidak direkonstruksi.
- Logo, Motion Icons, ilustrasi, dan nama contoh milik ReUI tidak direplika: wordmark memakai nama fiktif, avatar memakai inisial, ikon memakai Lucide.
- Nama kelas dibuat sendiri dan deskriptif; tidak ada nama kelas milik ReUI.
- Hanya pustaka gratis: React, Tailwind, Base UI, shadcn/ui, Lucide, Geist (semuanya berlisensi terbuka).
- Label navigasi mengikuti kata umum yang terlihat pada tangkapan layar publik; itu isi contoh, bukan kode.

Materi riset (tangkapan layar referensi, gambar pemasaran, unduhan font) disimpan di `_research/`, yang diabaikan git dan tidak pernah di-commit; inventaris yang di-commit tidak memuat deskripsi asli katalog.

## QA visual

Alat di `tools/` tidak butuh dependensi npm dan memakai browser yang terpasang di mesin (Edge atau Chrome; ubah lewat `BROWSER_PATH`). Setiap kali berjalan dipakai profil sementara, jadi `localStorage` dan cookie tidak pernah terbawa antar percobaan.

| Perintah | Kegunaan |
| --- | --- |
| `node tools/shot.mjs <url> <out.png> [--size WxH] [--scale 1\|2] [--wait ms]` | tangkapan layar satu halaman, diambil setelah font siap |
| `node tools/diff.mjs <referensi.png> <replika.png> [label=x,y,w,h ...]` | selisih luma rata-rata: seluruh gambar dan per wilayah |
| `node tools/diff.mjs <referensi.png> <replika.png> --blocks [sisi] [batas] [jumlah]` | daftar kotak yang paling berbeda, untuk mencari apa yang belum cocok |
| `node tools/sweep.mjs <referensi.png> <url> <berkas> <regexp> "<pengganti dengan $1>" <nilai,...> <x,y,w,h[;...]>` | membangun replika dengan satu nilai yang diubah-ubah, lalu menilai tiap build |
| `node tools/png.mjs <mode> ...` | melihat piksel: `scanx`/`scany` (batas dan ukuran), `sample`, `hist`, `ink`, `crop` (perbesaran), `grid` (kepadatan piksel sebagai angka) |
| `node tools/pxdiff.mjs <a.png> <b.png> <x,y,w,h>` | dua wilayah berdampingan sebagai peta tinta, dengan tanda bedanya |
| `tools/cdp.mjs` | driver DevTools Protocol tanpa dependensi: klik, seret, ketik, ubah viewport, tangkapan layar |

Alur yang dipakai untuk `app-shell-1`:

1. `npm run preview`, lalu `shot.mjs` pada ukuran yang sama dengan referensi.
2. `diff.mjs --blocks` untuk menemukan kotak yang masih berbeda; `png.mjs scanx`/`scany` untuk batas, ukuran, dan warna.
3. Untuk nilai yang tidak pasti (radius, ketebalan, jarak), `sweep.mjs` mencoba beberapa nilai dan memilih yang paling dekat dengan referensi.
4. Untuk sudut dan glyph, `png.mjs grid` pada gambar referensi dan replika: nilai per piksel dibandingkan angka demi angka.

`sweep.mjs` mengubah satu berkas hanya selama build dan mengembalikannya, lalu membangun ulang dari sumber yang utuh, sehingga `dist/` tidak tertinggal dengan nilai percobaan. Skrip yang memakai `cdp.mjs` harus menutup halamannya; bila skrip berhenti tanpa menutup, browser-nya ikut diakhiri.

## Hasil untuk `app-shell-1`

Diukur pada 1440×900, tema gelap, terhadap tangkapan layar publik. Angka adalah selisih luma rata-rata (0 = identik).

| Wilayah | Selisih |
| --- | --- |
| Panel besar di area utama (tanpa teks) | 0.001 |
| Tiga kartu di atasnya (tanpa teks) | 0.004 |
| Area utama seluruhnya | 0.021 |
| Seluruh gambar | 0.430 |
| Sidebar | 2.32 |

Tata letak (kotak dan jarak baris, kartu, panel, chip), radius (chip 6px; baris navigasi, tile, avatar dan kartu user 8px; panel 10px), warna, border, bayangan kartu user, garis handle, dan bentuk ikon cocok sampai piksel atau kurang dari satu piksel; posisi vertikal setiap teks dalam 0,15px.

Tipografi yang terukur: baris navigasi 14px dengan bobot ±430 dan tracking +0,15px; baris aktif bobot 500; label grup 13px, bobot ±565, tracking −0,045em; tag 10px/500 di chip setinggi 18px; counter 11px tabular; tautan footer 12px dengan ikon 14px; wordmark 15px/500; nama user 14px/600. Bobot 430, 450 dan 565 adalah angka yang paling pas dengan referensi, bukan nilai bulat.

### Keterbatasan

- **Sisa selisih sidebar adalah rasterisasi huruf.** Referensi tampak dirender dengan posisi glyph sub-piksel; pada Windows dengan zoom 100% Chrome membulatkan posisi glyph ke piksel bulat. Ukuran, bobot (tinta total dalam ±3%), dan posisi teks sama, tetapi tepi glyph berbeda sub-piksel, dan label di depan chip tag terukur 1px lebih lebar di referensi sehingga chipnya bergeser 1px. Ini tidak bisa diubah lewat CSS.
- **Tema terang dan keadaan terlipat tidak punya referensi.** Tangkapan layar publik hanya memperlihatkan tema gelap dalam keadaan terbuka. Nilai tema terang adalah perkiraan; rail, flyout, menu, dan drawer hanya diperiksa benar secara fungsi.
- **Ada isi yang sengaja diganti**: wordmark, avatar (inisial, bukan foto), nama user, dan workspace.

## Inventaris

Inventaris dibangun dari daftar publik reui.io (nama, deskripsi, komponen penyusun) yang dibundel di skill `reui-complete`; dari deskripsi hanya diturunkan ringkasan `signals`, tidak disalin.

```bash
node tools/build-inventory.mjs <folder data skill> .
```

Data skill tidak disertakan di repositori ini.

## Catatan teknis

- `src/hooks/use-mobile.ts` ditulis ulang memakai `useSyncExternalStore`: versi hasil generate memanggil `setState` di dalam effect (peringatan lint, dan satu render tambahan).
- `.oxlintrc.json` mematikan `react/only-export-components` untuk `src/components/ui/**`, karena primitif hasil generate mengekspor varian di sebelah komponennya.
- Base UI melepas seluruh root React bila `DropdownMenuLabel` berada di luar `DropdownMenuGroup`, jadi label selalu dibungkus grup.
- Di tema proyek ini `rounded-md` adalah 8px dan `rounded-lg` 10px (bukan bawaan Tailwind); radius diukur ditulis sebagai nilai atau token, bukan nama langkah.

## Lisensi

[MIT](LICENSE)
