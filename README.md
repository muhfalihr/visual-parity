# Visual Parity

Replika visual blok antarmuka dari katalog ReUI, ditulis ulang dari nol dengan komponen gratis dan ditulis dalam React + TypeScript. Tujuannya *visual parity*, bukan menyalin kode: setiap replika dibangun hanya dari tangkapan layar dan pratinjau publik, lalu diukur piksel demi piksel terhadap tangkapan layar itu.

**Tidak berafiliasi dengan ReUI.** Proyek ini tidak berisi kode, aset, atau branding milik ReUI. Lisensi proyek ini MIT dan hanya berlaku untuk kode yang ditulis di sini.

## Status

| Prioritas | Blok | Id | Status |
| --- | --- | --- | --- |
| #1 | App Shell — Icon Rail Dashboard | `app-shell-1` | selesai, tema gelap terukur |
| #2 | App Shell — Community Feed App | `app-shell-13` | selesai, tema gelap terukur di 1440, 1920, dan layar sempit |

Master Inventory (711 baris: 687 blok Pro + 24 template Ultimate, tanpa 667 Motion Icons) ada di [`master-inventory.md`](master-inventory.md) dan [`master-inventory.csv`](master-inventory.csv).

## Teknologi

| | |
| --- | --- |
| React 19, TypeScript 7, Vite 8 | aplikasi, pemeriksaan tipe (`tsc -b`), build |
| Tailwind CSS 4 | seluruh styling; token blok sebagai CSS variable |
| shadcn/ui (CLI, preset `base-nova`) di atas Base UI | primitif gratis: menu, tooltip, popover, sheet, breadcrumb, avatar, input |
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

Rute ditulis di hash: `#/` adalah galeri, `#/app-shell-1` dan `#/app-shell-13` menampilkan satu replika. `?theme=dark` atau `?theme=light` memaksakan tema; `?bare` menyembunyikan toolbar melayang agar tangkapan layar hanya berisi replika.

### Yang bisa dicoba di `app-shell-1`

- **Ctrl/Cmd + B**, atau klik garis di tepi kanan sidebar: melipat sidebar menjadi icon rail 48px. Klik lagi untuk membuka.
- **Seret garis itu** untuk mengubah lebar (200–384px, standar 256px). Klik dua kali: kembali ke lebar standar.
- **Papan ketik pada garis itu**: `Enter`/`Space` melipat, `←`/`→` menggeser 16px.
- Di rail: arahkan kursor ke ikon untuk tooltip; klik ikon induk untuk membuka anak-anaknya di flyout.
- Klik nama workspace, tombol `…` di sebelahnya, atau kartu user untuk ketiga menu.
- Lebar di bawah 768px: sidebar menjadi drawer.

Lebar dan keadaan lipat disimpan di `localStorage` (`vp.app-shell-1.*`); pilihan tema di `vp.theme`.

### Yang bisa dicoba di `app-shell-13`

- **Ctrl/Cmd + B**, atau klik tombol panel di kiri top bar: menyembunyikan sidebar. Klik lagi untuk membuka.
- Arahkan kursor ke baris navigasi, lalu klik untuk menandainya sebagai baris aktif; baris yang terfokus dengan papan ketik menampilkan cincin.
- `Create` membuka menu tiga item; ikon akun di kanan atas membuka menu akun; `Manage Feeds` membawa counter.
- Ketik di kotak pencarian: teks contohnya memakai nama merek fiktif.
- Lebar di bawah 768px: tombol panel membuka sidebar sebagai drawer; memilih baris menutupnya.

Keadaan blok ini (baris aktif, sidebar tersembunyi, drawer) hanya dipegang React dan tidak ditulis ke `localStorage`.

### Memakai shell sebagai komponen

```tsx
import { AppShell } from "@/blocks/app-shell-1"

<AppShell data={data} headerEnd={<Button>Simpan</Button>}>
  {/* isi halaman; tanpa ini ditampilkan panel kosong bergaris putus */}
</AppShell>
```

Bentuk `data` (`ShellData`: grup navigasi, tautan footer, workspace, user) ada di [`src/blocks/app-shell-1/shell-model.ts`](src/blocks/app-shell-1/shell-model.ts). Isi halaman bisa membaca keadaan shell lewat `useShell()` dari [`shell-context.ts`](src/blocks/app-shell-1/shell-context.ts), misalnya `active` dan `activate(id)` untuk menandai baris.

```tsx
import { FeedManageButton, FeedPageHeader, FeedPlaceholders, FeedShell } from "@/blocks/app-shell-13"

<FeedShell data={data}>
  <FeedPageHeader title="Community Feeds" description="…" action={<FeedManageButton pending={3} />} />
  <FeedPlaceholders cards={data.cards} />
  {/* isi halaman yang sebenarnya */}
</FeedShell>
```

Tanpa `children`, `FeedShell` menampilkan kepala halaman dan panel kosong itu dengan isi contoh. Bentuk `data` (`FeedData`: grup navigasi dengan chip plan dan titik feed aktif, baris footer, user, kartu, counter) ada di [`src/blocks/app-shell-13/feed-model.ts`](src/blocks/app-shell-13/feed-model.ts).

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
  blocks/app-shell-13/   replika Prioritas #2
    feed-shell.css       token blok untuk kedua tema, terbatas pada html[data-block="app-shell-13"]
    index.tsx            FeedShell: kerangka, kepala halaman, panel kosong, drawer di layar sempit
    feed-header.tsx      merek, pengalih sidebar, pencarian, menu Create, tombol ikon, menu akun
    feed-sidebar.tsx     grup dan baris navigasi, chip plan, titik feed aktif, baris footer
    feed-model.ts        tipe data dan contoh data
  components/icons.tsx   ikon petir dengan garis luar Feather; bentuk `Zap` di Lucide berbeda
  components/ui/         primitif hasil `shadcn add`; sebagian belum dipakai, disiapkan untuk blok berikutnya
  gallery/               halaman indeks dan registri replika
  hooks/                 use-theme, use-mobile
  index.css              tema dasar, token radius, utilitas `no-scrollbar`
tools/                   alat QA (lihat di bawah)
```

Setiap token blok didefinisikan di bawah `html[data-block="<id>"]`, sehingga isi portal (menu, tooltip, drawer) ikut mewarisinya dan tidak bocor ke blok lain.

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

Alat di `tools/` tidak butuh dependensi npm (kecuali `icon-match.mjs`, yang memakai `lucide-react` dan `react-dom` dari proyek) dan memakai browser yang terpasang di mesin (Edge atau Chrome; ubah lewat `BROWSER_PATH`). Setiap kali berjalan dipakai profil sementara, jadi `localStorage` dan cookie tidak pernah terbawa antar percobaan.

| Perintah | Kegunaan |
| --- | --- |
| `node tools/shot.mjs <url> <out.png> [--size WxH] [--scale 1\|2] [--wait ms]` | tangkapan layar satu halaman, diambil setelah font siap |
| `node tools/diff.mjs <referensi.png> <replika.png> [label=x,y,w,h ...]` | selisih luma rata-rata: seluruh gambar dan per wilayah |
| `node tools/diff.mjs <referensi.png> <replika.png> --blocks [sisi] [batas] [jumlah]` | daftar kotak yang paling berbeda, untuk mencari apa yang belum cocok |
| `node tools/sweep.mjs <referensi.png> <url> <berkas> <regexp> "<pengganti dengan $1>" <nilai,...> <x,y,w,h[;...]>` | membangun replika dengan satu nilai yang diubah-ubah, lalu menilai tiap build |
| `node tools/textfit.mjs <referensi.png> <url> <selector> "<x,y,w,h;...>" "<ukuran>" "<bobot>" ["<tracking>"] ["<deklarasi tambahan>"] [--size WxH] [--top 25]` | mencoba semua ukuran × bobot × tracking satu teks di halaman, dan menilai tiap kombinasi |
| `node tools/icon-match.mjs <referensi.png> <x,y,w,h> [x,y,w,h ...] [--size 16] [--stroke 2] [--top 8]` | ikon Lucide mana yang paling cocok dengan ikon di suatu wilayah referensi |
| `node tools/png.mjs <mode> ...` | melihat piksel: `scanx`/`scany` (batas dan ukuran), `sample`, `hist`, `ink` (kotak tinta), `words` (awal–akhir tiap kata), `bands` (baris-baris berisi tinta), `crop` (perbesaran), `grid` (kepadatan piksel sebagai angka) |
| `node tools/pxdiff.mjs <a.png> <b.png> <x,y,w,h>` | dua wilayah berdampingan sebagai peta tinta, dengan tanda bedanya |
| `tools/cdp.mjs` | driver DevTools Protocol tanpa dependensi: klik, seret, ketik (`page.key`, juga `Tab`, `Escape`, `End`, panah), gulir roda (`page.wheel`), ubah viewport, tangkapan layar |

`cdp.mjs` membuka browser headless baru untuk tiap halaman. `VP_HEADED=1` memperlihatkan jendelanya, untuk melihat skrip bekerja. `CDP_URL=http://127.0.0.1:9222` tidak membuka browser apa pun: halaman dibuka di browser yang sudah berjalan di alamat itu, yang bisa saja menggambar huruf dengan rasteriser lain (Chromium di WSL, misalnya).

Alur yang dipakai untuk `app-shell-1`:

1. `npm run preview`, lalu `shot.mjs` pada ukuran yang sama dengan referensi.
2. `diff.mjs --blocks` untuk menemukan kotak yang masih berbeda; `png.mjs scanx`/`scany` untuk batas, ukuran, dan warna.
3. Untuk nilai yang tidak pasti (radius, ketebalan, jarak), `sweep.mjs` mencoba beberapa nilai dan memilih yang paling dekat dengan referensi.
4. Untuk sudut dan glyph, `png.mjs grid` pada gambar referensi dan replika: nilai per piksel dibandingkan angka demi angka.

Alur yang dipakai untuk `app-shell-13`:

1. `icon-match.mjs` mengenali setiap ikon di referensi dari pikselnya, sehingga tidak ada ikon yang ditebak dari bentuknya saja.
2. `png.mjs words` pada satu baris teks, di referensi dan di replika: awal dan akhir setiap kata. `png.mjs ink` dan `png.mjs bands` memberi kotak glyph dan jarak barisnya.
3. `textfit.mjs` mencoba grid ukuran × bobot × tracking pada beberapa baris sekaligus. Nilai dipilih dari `words` (setiap kata dalam 1px), lalu `ink` (≈ 1, berarti bobot yang sama); `score` dipakai terakhir, karena ia juga dipengaruhi cara glyph di-*anti-alias*.
4. `diff.mjs` per wilayah memastikan tidak ada wilayah tanpa teks yang tertinggal: ikon, kartu, dan latar bernilai 0,000–0,003.

`sweep.mjs` mengubah satu berkas hanya selama build dan mengembalikannya, lalu membangun ulang dari sumber yang utuh, sehingga `dist/` tidak tertinggal dengan nilai percobaan. `textfit.mjs` hanya mengubah gaya elemen di halaman yang terbuka, bukan berkasnya. Skrip yang memakai `cdp.mjs` harus menutup halamannya; bila skrip berhenti tanpa menutup, browser-nya ikut diakhiri.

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

## Hasil untuk `app-shell-13`

Diukur terhadap tangkapan layar publik, tema gelap, pada tiga ukuran. Angka adalah selisih luma rata-rata (0 = identik).

| Wilayah | 1440×900 | 1440×1140 | 1920×1200 | 390×844 |
| --- | --- | --- | --- | --- |
| Seluruh gambar | 0.650 | 0.513 | 0.365 | 0.497 |
| Top bar | 1.996 | 1.996 | 1.498 | 3.781 |
| Sidebar | 2.956 | 2.303 | 2.182 | (drawer) |
| Halaman | 0.085 | 0.066 | 0.045 | 0.273 |

Yang tidak memuat teks, pada 1440×900 kecuali disebut lain:

| Wilayah | Selisih |
| --- | --- |
| Latar halaman | 0.000 |
| Tiga tombol ikon di top bar | 0.001 |
| Tombol pengalih sidebar | 0.002 |
| Enam kartu feed dan panel komunitas | 0.003 |

Sisanya adalah teks: baris navigasi 3.470, kotak pencarian 2.895, tombol `Create` 3.150, kepala halaman (judul, deskripsi, tombol) 1.656.

Tata letak cocok sampai piksel: sidebar 240px, top bar 54px, baris navigasi 32px dengan jarak antar-grupnya, kotak pencarian 320×32 dengan radius 10px, grid tiga kolom (333px, jarak 14px), panel komunitas setinggi 520px, warna latar, border, chip plan, kedua titik hijau (feed aktif `#00c950`, kehadiran `#00bc7d`), serta bentuk dan posisi seluruh ikon. Pada layar sempit, judul dan deskripsi berada pada piksel yang sama dengan referensinya. Dari 47 kata yang dapat dibandingkan (yang tidak menyebut merek), 45 berada dalam 1px dari posisinya di referensi; 2 ujung kata selisihnya 2px.

Tipografi yang terukur: label navigasi, label `Create`, dan teks contoh pencarian 14,5px/400; judul halaman 16,5px/475 dengan tinggi baris 24px; deskripsi halaman 14,6875px/390; label grup 12,25px/500; label `Manage Feeds` 14,5px/450; chip plan 12px/475 dalam kotak setinggi 20px; counter 12px/500; wordmark 14,5px/500. Ukuran dan bobot dengan pecahan adalah angka yang paling pas dengan referensi, bukan nilai bulat.

### Keterbatasan

- **Sisa selisih teks adalah cara rasteriser menggambar glyph, bukan ukuran, bobot, atau posisinya.** Referensi digambar dengan hinting: batang glyph lebih tebal dan garis datar lebih tipis daripada yang dihasilkan Edge di Windows tanpa hinting. Ukuran, posisi setiap kata, warna, dan jumlah tinta sama (seluruh teks dalam 0,5%; per baris 0,89–1,05); yang berbeda hanya sebaran *anti-aliasing*, 3–11 tingkat luma di dalam kotak teks. Sudah dicoba tanpa hasil: grid ukuran × bobot × tracking, menggeser glyph sub-piksel, build Geist yang lebih lama, emulasi FreeType, Edge berjendela dengan GPU, dan Chromium Linux di WSL dengan tujuh aturan fontconfig (yang terbaik 0,672 terhadap 0,650 di Windows). Teks gelap di atas terang (angka counter) dan ikon vektor cocok sampai 0,001–0,002.
- **Di top bar, referensi menganti-alias dalam abu-abu**, tanpa garis warna ClearType seperti di sidebar dan halaman. Itu direproduksi dengan `backdrop-filter` pada bar, yang membuat teks dan ikonnya digambar di lapisan tersendiri (ikon 0,001, tombol pengalih 0,002).
- **Tema terang tidak punya tangkapan layar ukuran penuh**, hanya thumbnail publik 1080×720 yang diperkecil dan diburamkan (0,75×). Beberapa warna berhasil dibaca darinya (latar baris aktif `#f3f3f3`, warna chip Beta dan Pro, label grup, titik hijau); sisanya perkiraan, dan tidak ada angka untuk tema terang.
- **Skor top bar pada 390×844 (3,781) tinggi karena dua hal yang sengaja diganti**: tile merek dan foto avatar. Tombol-tombolnya sendiri bernilai 0,001–0,002.
- **Keadaan tanpa referensi**: sidebar tersembunyi, menu `Create` dan menu akun, kursor di atas baris, cincin fokus, drawer di layar sempit, dan lebar antara 768 dan 1440px hanya diperiksa benar secara fungsi lewat tangkapan layar.
- **Ada isi yang sengaja diganti**: logo dan wordmark (nama fiktif "Acme", ikon RSS), foto avatar (inisial), serta teks yang menyebut merek ("About Acme", "Search Acme"). Kartu feed dibiarkan kosong seperti di referensi.

## Inventaris

Inventaris dibangun dari daftar publik reui.io (nama, deskripsi, komponen penyusun) yang dibundel di skill `reui-complete`; dari deskripsi hanya diturunkan ringkasan `signals`, tidak disalin.

```bash
node tools/build-inventory.mjs <folder data skill> .
```

Data skill tidak disertakan di repositori ini.

## Catatan teknis

- `src/hooks/use-mobile.ts` ditulis ulang memakai `useSyncExternalStore`: versi hasil generate memanggil `setState` di dalam effect (peringatan lint, dan satu render tambahan).
- Utilitas `no-scrollbar` didefinisikan di `src/index.css`: primitif hasil generate memakainya, tetapi tidak membawa definisinya. Tanpa definisi itu, browser sungguhan menggambar bilah gulir di halaman dan sidebar `app-shell-13` begitu isinya melewati tinggi jendela, dan tata letak bergeser selebar bilah itu.
- `.oxlintrc.json` mematikan `react/only-export-components` untuk `src/components/ui/**`, karena primitif hasil generate mengekspor varian di sebelah komponennya.
- Base UI melepas seluruh root React bila `DropdownMenuLabel` berada di luar `DropdownMenuGroup`, jadi label selalu dibungkus grup.
- Di tema proyek ini `rounded-md` adalah 8px dan `rounded-lg` 10px (bukan bawaan Tailwind); radius diukur ditulis sebagai nilai atau token, bukan nama langkah.
- `Button` punya border transparan 1px di setiap sisi, yang ikut menentukan lebarnya; varian `ghost` menata ulang tombol saat `aria-expanded` (latar `muted`, teks `foreground`), yang harus ditimpa bila tombolnya pengalih yang tampilannya tidak boleh berubah.

## Lisensi

[MIT](LICENSE)
