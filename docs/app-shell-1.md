# App Shell — Icon Rail Dashboard (`app-shell-1`)

Replika Prioritas #1: dashboard dengan sidebar yang bisa dilipat menjadi icon rail dan lebarnya bisa digeser, pengalih workspace, navigasi bersarang, kartu user, dan header breadcrumb.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur pada 1440×900, tema gelap, terhadap tangkapan layar publik. Angka adalah selisih luma rata-rata (0 = identik).

| Wilayah | Selisih |
| --- | --- |
| Panel besar di area utama (tanpa teks) | 0.002 |
| Tiga kartu di atasnya (tanpa teks) | 0.004 |
| Area utama seluruhnya | 0.021 |
| Sidebar | 2.320 |
| Seluruh gambar | 0.430 |

Tata letak (kotak dan jarak baris, kartu, panel, chip), radius (chip 6px; baris navigasi, tile, avatar dan kartu user 8px; panel 10px), warna, border, bayangan kartu user, garis handle, dan bentuk ikon cocok sampai piksel atau kurang dari satu piksel; posisi vertikal setiap teks dalam 0,15px.

Tipografi yang terukur:

| Teks | Ukuran | Bobot | Lain-lain |
| --- | --- | --- | --- |
| Baris navigasi | 14px | ±430 | tracking +0,15px |
| Baris navigasi aktif | 14px | 500 | |
| Label grup | 13px | ±565 | tracking −0,045em |
| Tag di chip | 10px | 500 | chip setinggi 18px |
| Counter | 11px | | angka tabular |
| Tautan footer | 12px | | ikon 14px |
| Wordmark | 15px | 500 | |
| Nama user | 14px | 600 | |

Bobot 430, 450 dan 565 adalah angka yang paling pas dengan referensi, bukan nilai bulat.

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya, dengan cara yang sama seperti tema gelap. Angka lama yang berasal dari thumbnail tidak dipakai lagi.

| Seluruh gambar | Terang | Gelap |
| --- | ---: | ---: |
| 1440×1000 | 0.448 | 0.387 |
| 1024×1000 | 0.726 | 0.748 |
| 768×1000 | 0.925 | 0.929 |
| 390×1000 | 0.722 | 1.118 |

Selisih kedua tema hampir sama karena asalnya sama: huruf dan isi yang sengaja diganti.

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 33 keadaan terang di 1440×1000. Dinilai sebagai perubahan terhadap halaman diam, 22 keadaan ada di bawah batas 8 dan 11 melewatinya, dengan nilai tertinggi 19.0. Tujuh di antaranya klik pada baris: di replika baris yang diklik menjadi baris aktif, di referensi sorotan tetap di Overview. Empat lainnya di baris nama workspace, yang susunannya memang berbeda (lihat [Keterbatasan blok ini](#keterbatasan-blok-ini)). Enam langkah Tab pertama juga dibandingkan, dan warna cincin fokusnya sama.

Yang dibetulkan setelah diukur langsung: sidebar `#fcfcfc`, panel `#fdfdfd`, garis `#e5e5e5`, lencana angka 14, label Prod dan US-East tanpa isi, bayangan kartu pengguna, cincin fokus, dan latar sorotan `#f0f0f0`.

Untuk mengulang, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 4,5 detik sebelum mengambil gambar.

Warna sorotan ikut dibetulkan di tema gelap: `#1f1f1f` di baris sidebar, dan kartu pengguna tidak lagi berubah saat disentuh.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari pratinjau publik `reui.io/preview/base/app-shell-1` pada 1440×900, tema gelap, lalu:

```bash
npm run build && npm run preview
node tools/shot.mjs "http://localhost:4173/?theme=dark&bare=1#/app-shell-1" replika.png --size 1440x900
node tools/diff.mjs referensi.png replika.png sidebar=0,0,256,900 main=256,0,1184,900 cards=272,48,1152,210 panel=272,274,1152,610
```

## Keterbatasan blok ini

- **Sisa selisih sidebar adalah rasterisasi huruf.** Referensi tampak dirender dengan posisi glyph sub-piksel; pada Windows dengan zoom 100% Chrome membulatkan posisi glyph ke piksel bulat. Ukuran, bobot (tinta total dalam ±3%), dan posisi teks sama, tetapi tepi glyph berbeda sub-piksel, dan label di depan chip tag terukur 1px lebih lebar di referensi sehingga chipnya bergeser 1px. Ini tidak bisa diubah lewat CSS.
- **Menu di atas sidebar belum sesuai referensi.** Di referensi seluruh baris nama workspace adalah satu tombol yang membuka daftar workspace, dan titik tiganya bagian dari tombol itu. Di replika titik tiga adalah tombol terpisah dengan menu lain (Rename workspace, Workspace settings, Invite members, Collapse sidebar). Daftar workspace di referensi ditutup dengan `New Workspace` dan keterangannya, di replika dengan `Create workspace` saja. Berlaku di kedua tema.
- **Keadaan terlipat belum diukur.** Rail, flyout, menu, dan drawer hanya diperiksa benar secara fungsi.
- **Ada isi yang sengaja diganti**: wordmark, avatar (inisial, bukan foto), nama user, dan workspace.

## Memakai shell sebagai komponen

```tsx
import { AppShell } from "@/blocks/app-shell-1"

<AppShell data={data} headerEnd={<Button>Simpan</Button>}>
  {/* isi halaman; tanpa ini ditampilkan panel kosong bergaris putus */}
</AppShell>
```

Bentuk `data` (`ShellData`: grup navigasi, tautan footer, workspace, user) ada di [`shell-model.ts`](../src/blocks/app-shell-1/shell-model.ts). Isi halaman bisa membaca keadaan shell lewat `useShell()` dari [`shell-context.ts`](../src/blocks/app-shell-1/shell-context.ts), misalnya `active` dan `activate(id)` untuk menandai baris.

## Yang bisa dicoba

- **Ctrl/Cmd + B**, atau klik garis di tepi kanan sidebar: melipat sidebar menjadi icon rail 48px. Klik lagi untuk membuka.
- **Seret garis itu** untuk mengubah lebar (200–384px, standar 256px). Klik dua kali: kembali ke lebar standar.
- **Papan ketik pada garis itu**: `Enter`/`Space` melipat, `←`/`→` menggeser 16px.
- Di rail: arahkan kursor ke ikon untuk tooltip; klik ikon induk untuk membuka anak-anaknya di flyout.
- Klik nama workspace, tombol `…` di sebelahnya, atau kartu user untuk ketiga menu.
- Lebar di bawah 768px: sidebar menjadi drawer.

Lebar dan keadaan lipat disimpan di `localStorage` (`vp.app-shell-1.*`).

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/app-shell-1/index.tsx) | `AppShell`: kerangka, header breadcrumb, panel kosong |
| [`app-shell.css`](../src/blocks/app-shell-1/app-shell.css) | token blok (warna, radius), terbatas pada `html[data-block="app-shell-1"]` |
| [`shell-provider.tsx`](../src/blocks/app-shell-1/shell-provider.tsx) | keadaan shell (rail, lebar, baris aktif, workspace) |
| [`shell-context.ts`](../src/blocks/app-shell-1/shell-context.ts) | `useShell()` dan `useRail()`, batas lebar sidebar |
| [`shell-sidebar.tsx`](../src/blocks/app-shell-1/shell-sidebar.tsx) | wordmark, pengalih workspace, kartu user |
| [`shell-nav.tsx`](../src/blocks/app-shell-1/shell-nav.tsx) | grup dan baris navigasi, flyout dan tooltip di rail |
| [`shell-resize-handle.tsx`](../src/blocks/app-shell-1/shell-resize-handle.tsx) | garis di tepi kanan sidebar: seret, klik, papan ketik |
| [`shell-model.ts`](../src/blocks/app-shell-1/shell-model.ts) | tipe data dan contoh data |
