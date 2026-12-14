# App Shell — Icon Rail Dashboard (`app-shell-1`)

Replika Prioritas #1: dashboard dengan sidebar yang bisa dilipat menjadi deretan ikon, pengalih workspace, navigasi bersarang, baris Resources dengan menu tindakan, menu akun, dan header breadcrumb.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur langsung terhadap pratinjau publik, pada hasil build, di kedua tema. Angka adalah selisih luma rata-rata (0 = identik).

| Seluruh gambar | Gelap | Terang |
| --- | ---: | ---: |
| 1920×1200 | 0.055 | 0.076 |
| 1440×1000 | 0.087 | 0.120 |
| 1024×1000 | 0.121 | 0.169 |
| 768×1000 | 0.161 | 0.225 |
| 767×1000 | 0.003 | 0.002 |
| 640×1000 | 0.003 | 0.002 |
| 639×1000 | 0.003 | 0.003 |
| 390×844 | 0.004 | 0.004 |

Mulai lebar 768 sidebar terlihat, dan hampir semua sisanya berasal dari yang sengaja diganti di sana: logo, nama, dan foto.

| Wilayah, 1440×1000 | Gelap | Terang |
| --- | ---: | ---: |
| Area utama di bawah header | 0.002 | 0.001 |
| Breadcrumb | 0.028 | 0.000 |
| Gagang lipat | 0.007 | 0.000 |
| Baris navigasi, yang terendah dan tertinggi | 0.011–0.112 | 0.011–0.121 |
| Label grup | 0.016 | 0.010 |
| Penghitung 14 | 0.343 | 0.120 |
| Tag Prod dan US-East | 0.138 | 0.042 |
| Tautan di kaki sidebar | 0.026–0.100 | 0.016–0.088 |
| Logo dan nama workspace, diganti | 11.222 | 11.247 |
| Foto akun, diganti | 25.371 | 73.962 |

Tata letak yang terukur: sidebar 256 px, terlipat 48 px; baris navigasi 32 px dengan jarak 4 px (Resources 1 px); baris bersarang dan tautan kaki 28 px; kartu di atas berbanding 16:9; laci di bawah 768 selebar 288 px.

### Keadaan

| Keadaan | Wilayah | Gelap | Terang |
| --- | --- | ---: | ---: |
| Daftar workspace | New Workspace dan keterangannya | 0.072 | 0.004 |
| Daftar workspace, pointer di New Workspace | butir itu | 1.492 | 0.907 |
| Menu akun | semua butir di bawah nama | 0.043 | 0.045 |
| Sidebar terlipat | deretan ikon | 0.024 | 0.025 |
| Sidebar terlipat | halaman di kanannya | 0.002 | 0.001 |
| Tooltip di deretan ikon | tooltip dan ikonnya | 0.111 | 0.236 |
| Menu anak dari deretan ikon | seluruh menu | 0.035 | 0.020 |
| Pointer di gagang | panah dan tooltip Collapse | 0.468 | 0.784 |
| Infrastructure dibuka | navigasi | 0.037 | 0.024 |
| Resources ditutup | navigasi | 0.022 | 0.016 |
| Pipelines ditutup | navigasi | 0.028 | 0.019 |
| Pointer di baris Resources | baris dengan titik tiga | 0.209 | 0.116 |
| Menu Actions | seluruh menu | 0.041 | 0.059 |
| Laci, 390×844 | navigasi | 0.094 | 0.008 |
| Laci, 390×844 | halaman kabur di belakangnya | 0.005 | 0.005 |
| Menu Actions di laci | seluruh menu | 0.053 | 0.050 |

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 42 keadaan per tema di 1440×1000, dinilai sebagai perubahan terhadap halaman diam per kotak 24 px. Di kedua tema 33 ada di bawah batas 8. Sembilan yang melewatinya (9.6–13.6 gelap, 11.0–14.6 terang) semuanya klik pada baris navigasi: di replika baris yang diklik menjadi baris aktif, di referensi sorotan tetap di Overview dan Deployments.

### Waktu transisi

| Gerak | Referensi | Replika |
| --- | --- | --- |
| Sidebar melipat atau membuka, 256 ↔ 48 px | 200 ms, lurus | sama |
| Grup navigasi membuka dan menutup | isinya langsung muncul, panahnya berputar 100–150 ms | sama |
| Menu membuka dan menutup | 5–6 frame | 5–6 frame |
| Tooltip di deretan ikon | 600 ms setelah pointer masuk, juga saat berpindah ikon | sama |
| Tooltip gagang | langsung, memudar | langsung, memudar sambil bergeser beberapa piksel |
| Laci membuka dan menutup | tepinya sama di tiap frame | sama |

### Keyboard

- `Tab`: baris workspace, baris navigasi, lalu di tiap baris Resources barisnya dan titik tiganya, tautan kaki, akun, gagang, dan breadcrumb. Kotak fokusnya sama di 24 langkah pertama.
- Di deretan ikon, panah bawah pada ikon induk membuka menu anaknya.
- Menu akun: `Tab` berhenti di tiap pilihan tema, dan memilihnya tidak menutup menu.
- `Escape` menutup menu dan mengembalikan fokus ke tombolnya.
- `Ctrl`/`Cmd` + `B` melipat dan membuka sidebar.

Dari 66 tangkapan per tema, yang melewati batas 8 hanya enam tangkapan sesudah sebuah baris diklik (sorotan pindah, lihat di atas) dan langkah pada gagang (lihat [Keterbatasan blok ini](#keterbatasan-blok-ini)).

### Tipografi

Semua teks memakai Inter. Versi pertama blok ini memakai Geist dengan bobot pecahan (430, 450, 565); dengan Inter ukuran dan bobotnya kembali ke skala biasa.

| Teks | Ukuran | Bobot |
| --- | --- | --- |
| Baris navigasi, baris bersarang, isi menu, breadcrumb | 14 px | 400 |
| Baris aktif di tingkat atas | 14 px | 500 |
| Nama workspace dan nama akun | 14 px | 600 |
| Label grup | 12 px | 500, tinta 70% |
| Tautan kaki, surel, pintasan, tooltip | 12 px | 400 |
| Tooltip gagang | 11 px | 500 |
| Tag dan penghitung | 10 px | 500 |

Isi sidebar digambar di lapisannya sendiri (`will-change: transform`), seperti di referensi; tanpa itu tepi hurufnya berwarna dan skornya naik ke 4–5.

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya. Angkanya ada di tabel-tabel di atas. Pilihan tema di menu akun mengganti tema seluruh galeri.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari `reui.io/preview/base/app-shell-1` pada ukuran di tabel pertama. Untuk tema, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 3,5 detik. Replika dibuka dengan `?theme=system` dan skema warna yang sama.

```bash
node tools/diff.mjs referensi-1440x1000.png replika-1440x1000.png utama=256,48,1184,952 breadcrumb=256,0,400,48 gagang=257,480,20,40 label=8,60,239,32 overview=8,92,239,32 deployments=32,194,192,28 penghitung=212,300,32,24 prod=130,412,40,32 logo=16,12,170,28 foto=10,954,34,30
# workspace:     baru=8,178,239,52           menu akun:  butir=254,750,242,240
# terlipat:      rel=0,44,48,900 halaman=48,0,1392,1000
# tooltip:       kotak=0,90,112,36           menu anak:  kotak=0,90,250,116
# gagang:        kotak=257,484,90,32         menu Actions: kotak=220,414,190,160
# buka/tutup:    navigasi=0,60,256,620       baris Database: kotak=0,478,256,32
# 390×844:       laci navigasi=0,60,288,700 belakang=289,0,100,844   menu Actions: kotak=90,470,198,170
```

Titik yang diklik pada 1440×1000: workspace (100,26), akun (120,969), gagang (265,500; terlipat 57,500), Pipelines (120,144), Infrastructure (120,276), Resources (120,396), titik tiga API Gateway (231,428) setelah pointer masuk ke barisnya. Saat terlipat: ikon Pipelines (24,108). Pada 390×844: laci (26,24), titik tiga Database (265,494). Beri jeda 700 ms setelah klik, 450 ms setelah pointer pindah, dan 900 ms untuk tooltip.

## Keterbatasan blok ini

- **Gagang lipat menampilkan fokus keyboard.** Di referensi fokus di sana tidak terlihat sama sekali. Di replika ada cincin dan tooltip, supaya pengguna papan ketik tahu posisinya.
- **Panah gagang digambar dari dua batang**, beda bentuknya di bawah satu piksel. Di laci, tulisan tooltip gagang terletak 1 px lebih rendah daripada di referensi.
- **Saat pointer ada di New Workspace, tepi hurufnya di referensi berwarna**, di replika abu-abu. Letak, ukuran, dan warnanya sama.
- **Baris navigasi tidak berpindah halaman.** Klik hanya memindahkan sorotan dan breadcrumb, dan di laci juga menutup lacinya; di referensi tidak terjadi apa-apa.
- **Keadaan tanpa referensi**: butir-butir di menu tidak mengubah apa pun di referensi. Di replika semuanya hanya memanggil `onAction`, kecuali memilih workspace dan anak menu, yang mengubah sorotannya.
- **Lebar sidebar tidak bisa diseret**, karena di referensi juga tidak bisa. Versi pertama replika ini punya fitur itu dan menyimpannya di `localStorage`; keduanya sudah dihapus.
- **Ada isi yang sengaja diganti**: logo (ikon Lucide), foto (inisial), nama dan surel akun, serta nama workspace.

## Memakai shell sebagai komponen

```tsx
import { AppShell } from "@/blocks/app-shell-1"

<AppShell data={data} headerEnd={<Button>Simpan</Button>} onAction={(id) => jalankan(id)}>
  {/* isi halaman; tanpa ini ditampilkan panel kosong bergaris putus */}
</AppShell>
```

| Props | Arti |
| --- | --- |
| `children` | isi halaman |
| `headerEnd` | kontrol tambahan di ujung kanan header |
| `data` | navigasi, tautan kaki, workspace, dan akun |
| `onAction` | dipanggil dengan id perintah yang dipilih: `new-workspace`, `settings`, `invite-team`, `documentation`, `profile`, `billing`, `preferences`, `help`, `api-reference`, `sign-out`, dan untuk baris Resources `details:<id>`, `copy-link:<id>`, `pin:<id>`, `remove:<id>` |

Bentuk `data` (`ShellData`) ada di [`shell-model.ts`](../src/blocks/app-shell-1/shell-model.ts). Isi halaman bisa membaca keadaan shell lewat `useShell()` dari [`shell-context.ts`](../src/blocks/app-shell-1/shell-context.ts), misalnya `active` dan `activate(id)` untuk menandai baris. Tidak ada yang ditulis ke `localStorage`, kecuali pilihan tema, yang memakai [`use-theme.ts`](../src/hooks/use-theme.ts) seperti tombol tema galeri.

## Yang bisa dicoba

- **Ctrl/Cmd + B**, atau klik gagang di tepi kanan sidebar: sidebar terlipat menjadi deretan ikon. Arahkan kursor ke gagang itu: ia berubah menjadi panah.
- Saat terlipat: arahkan kursor ke sebuah ikon untuk melihat namanya; klik Pipelines atau Infrastructure untuk menu anaknya.
- Arahkan kursor ke sebuah baris di Resources, lalu klik titik tiganya.
- Klik baris workspace di atas, atau kartu akun di bawah, lalu ganti temanya.
- Lebar di bawah 768px: sidebar menjadi laci.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/app-shell-1/index.tsx) | `AppShell`: kerangka, header breadcrumb, panel kosong |
| [`app-shell.css`](../src/blocks/app-shell-1/app-shell.css) | token blok (warna, radius), terbatas pada `html[data-block="app-shell-1"]` |
| [`shell-provider.tsx`](../src/blocks/app-shell-1/shell-provider.tsx) | keadaan shell (terlipat, laci, baris aktif, grup terbuka, workspace) |
| [`shell-context.ts`](../src/blocks/app-shell-1/shell-context.ts) | `useShell()` dan tipenya |
| [`shell-sidebar.tsx`](../src/blocks/app-shell-1/shell-sidebar.tsx) | pengalih workspace, menu akun dengan pilihan tema |
| [`shell-nav.tsx`](../src/blocks/app-shell-1/shell-nav.tsx) | grup dan baris navigasi, menu Actions, menu anak dan tooltip saat terlipat |
| [`shell-handle.tsx`](../src/blocks/app-shell-1/shell-handle.tsx) | gagang di tepi sidebar yang melipat dan membukanya |
| [`shell-model.ts`](../src/blocks/app-shell-1/shell-model.ts) | tipe data dan contoh data |
