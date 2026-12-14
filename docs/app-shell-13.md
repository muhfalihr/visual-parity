# App Shell — Community Feed App (`app-shell-13`)

Replika Prioritas #2: aplikasi feed komunitas dengan sidebar navigasi bergrup (chip plan, titik feed aktif), top bar (merek, pencarian, menu Create, tombol ikon, akun), dan halaman berisi kartu feed.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur terhadap tangkapan layar publik, tema gelap, pada empat ukuran. Angka adalah selisih luma rata-rata (0 = identik).

| Wilayah | 1440×900 | 1440×1140 | 1920×1200 | 390×844 |
| --- | --- | --- | --- | --- |
| Seluruh gambar | 0.650 | 0.513 | 0.365 | 0.497 |
| Top bar | 1.996 | 1.996 | 1.498 | 3.781 |
| Sidebar | 2.956 | 2.303 | 2.182 | (drawer) |
| Halaman | 0.085 | 0.066 | 0.045 | 0.273 |

Rinciannya, wilayah tanpa teks lebih dulu:

| Wilayah | 1440×900 | 1440×1140 | 1920×1200 | 390×844 |
| --- | --- | --- | --- | --- |
| Tombol pengalih sidebar | 0.002 | 0.002 | 0.002 | 0.002 |
| Tiga tombol ikon di top bar | 0.001 | 0.001 | 0.018 | 0.001 |
| Enam kartu feed | 0.004 | 0.004 | 0.004 | 0.004 |
| Panel komunitas | 0.000 | 0.000 | 0.000 | |
| Latar halaman | 0.000 | 0.000 | 0.000 | |
| Tombol `Create` (di layar sempit hanya ikonnya) | | | | 0.002 |

Lalu wilayah yang memuat teks:

| Wilayah | 1440×900 | 1440×1140 | 1920×1200 | 390×844 |
| --- | --- | --- | --- | --- |
| Baris navigasi sidebar | 3.470 | 3.470 | 3.470 | |
| Kotak pencarian | 2.895 | 2.895 | 2.895 | |
| Tombol `Create` beserta labelnya | 3.150 | 3.150 | 3.115 | |
| Kepala halaman (judul, deskripsi, tombol) | 1.479 | 1.479 | 1.479 | 2.371 |

Di 1920×1200 tombol ikon bernilai 0,018, bukan 0,001: kotak tinta ketiga ikonnya sama dengan di replika, jadi posisinya sama dan hanya nilai pikselnya yang berbeda.

Tata letak cocok sampai piksel: sidebar 240px, top bar 54px, baris navigasi 32px dengan jarak antar-grupnya, kotak pencarian 320×32 dengan radius 10px, grid tiga kolom (333px, jarak 14px), panel komunitas setinggi 520px, warna latar, border, chip plan, kedua titik hijau (feed aktif `#00c950`, kehadiran `#00bc7d`), serta bentuk dan posisi seluruh ikon. Pada layar sempit, judul dan deskripsi berada pada piksel yang sama dengan referensinya. Dari 47 kata yang dapat dibandingkan (yang tidak menyebut merek), 45 berada dalam 1px dari posisinya di referensi; 2 ujung kata selisihnya 2px.

Tipografi yang terukur:

| Teks | Ukuran | Bobot | Lain-lain |
| --- | --- | --- | --- |
| Label navigasi, label `Create`, teks contoh pencarian | 14,5px | 400 | |
| Judul halaman | 16,5px | 475 | tinggi baris 24px |
| Deskripsi halaman | 14,6875px | 390 | |
| Label grup | 12,25px | 500 | |
| Label `Manage Feeds` | 14,5px | 450 | |
| Chip plan | 12px | 475 | kotak setinggi 20px |
| Counter | 12px | 500 | |
| Wordmark | 14,5px | 500 | |

Ukuran dan bobot dengan pecahan adalah angka yang paling pas dengan referensi, bukan nilai bulat.

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya, dengan cara yang sama seperti tema gelap. Angka lama yang berasal dari thumbnail tidak dipakai lagi.

| Seluruh gambar | Terang | Gelap |
| --- | ---: | ---: |
| 1440×1000 | 0.544 | 0.585 |
| 1024×1000 | 0.765 | 0.822 |
| 768×1000 | 1.371 | 1.530 |
| 390×1000 | 0.371 | 0.419 |

Selisih kedua tema hampir sama karena asalnya sama: huruf dan isi yang sengaja diganti.

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 39 keadaan terang di 1440×1000. Dinilai sebagai perubahan terhadap halaman diam, 32 keadaan ada di bawah batas 8 dan 7 melewatinya, dengan nilai tertinggi 12.2. Semuanya klik: baris yang diklik menjadi aktif di replika tetapi tidak di referensi, dan menu Create, menu akun, serta sidebar tertutup berbeda (lihat [Keterbatasan blok ini](#keterbatasan-blok-ini)). Enam langkah Tab pertama juga dibandingkan. Di referensi Tab pertama jatuh ke merek di kiri atas. Di replika merek itu bukan tautan, jadi urutannya terpaut satu langkah.

Yang dibetulkan setelah diukur langsung: latar halaman `#ffffff` dengan kartu `#fbfbfb` (dulu keduanya `#fcfcfc`), semua garis `#e5e5e5`, label Beta dan Pro, cincin fokus, dan sorotan: `#f3f3f3` di sidebar, `#f5f5f5` di bar atas.

Untuk mengulang, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 4,5 detik sebelum mengambil gambar.

Warna sorotan ikut dibetulkan di tema gelap: `#151515` di sidebar, `#181818` di bar atas, dan `#1c1c1c` di Manage Feeds.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari pratinjau publik `reui.io/preview/base/app-shell-13`, tema gelap, pada keempat ukuran di atas, lalu:

```bash
npm run build && npm run preview
node tools/shot.mjs "http://localhost:4173/?theme=dark&bare=1#/app-shell-13" replika-1440x900.png --size 1440x900   # begitu juga ukuran lainnya

# 1440×900
node tools/diff.mjs referensi-1440x900.png replika-1440x900.png header=0,0,1440,54 sidebar=0,54,240,846 main=240,54,1200,846 toggle=204,9,36,36 icons=1278,11,105,32 cards=327,133,1026,390 stream=327,537,1026,363
node tools/diff.mjs referensi-1440x900.png replika-1440x900.png search=550,11,320,32 create=1179,11,90,32 navrows=8,78,224,732 pagehead=328,62,1024,56 pagebg=240,54,87,846
# 1440×1140: sidebar=0,54,240,1086 main=240,54,1200,1086 stream=327,537,1026,523 pagebg=240,54,87,1086; wilayah lain sama
# 1920×1200: header=0,0,1920,54 sidebar=0,54,240,1146 main=240,54,1680,1146 search=790,11,320,32 create=1658,11,91,32 icons=1758,11,105,32 pagehead=568,62,1024,56 cards=567,133,1026,390 stream=567,537,1026,523 pagebg=240,54,327,1146
# 390×844:    header=0,0,390,54 page=0,54,390,790 toggle=8,9,36,36 create=183,11,32,32 icons=228,11,105,32 pagehead=16,62,358,98 cards=15,179,360,665
```

Setiap wilayah ditulis `x,y,lebar,tinggi` dan mengikuti kotak elemennya; wilayah yang tidak disebut untuk suatu ukuran memakai nilai ukuran di atasnya.

## Keterbatasan blok ini

- **Sisa selisih teks adalah cara rasteriser menggambar glyph, bukan ukuran, bobot, atau posisinya.** Referensi digambar dengan hinting: batang glyph lebih tebal dan garis datar lebih tipis daripada yang dihasilkan Edge di Windows tanpa hinting. Ukuran, posisi setiap kata, warna, dan jumlah tinta sama (seluruh teks dalam 0,5%; per baris 0,89–1,05); yang berbeda hanya sebaran *anti-aliasing*, 3–11 tingkat luma di dalam kotak teks. Teks gelap di atas terang (angka counter) dan ikon vektor cocok sampai 0,001–0,002.
- **Di top bar, referensi menganti-alias dalam abu-abu**, tanpa garis warna ClearType seperti di sidebar dan halaman. Itu direproduksi dengan `backdrop-filter` pada bar, yang membuat teks dan ikonnya digambar di lapisan tersendiri (ikon 0,001, tombol pengalih 0,002).
- **Menu dan sidebar tertutup belum sesuai referensi**, di kedua tema. Menu akun di referensi berisi Profile, Preferences, Inbox, pilihan tema, dan Sign Out, dengan pintasan keyboard dan avatar di kepalanya; replika hanya berisi Profile, Settings, dan Sign out. Saat sidebar ditutup, referensi menyisakan deretan ikon di tepi kiri; di replika sidebar hilang seluruhnya.
- **Skor top bar pada 390×844 (3,781) tinggi karena dua hal yang sengaja diganti**: tile merek dan foto avatar. Tombol-tombolnya sendiri bernilai 0,001–0,002.
- **Keadaan tanpa referensi**: menu `Create`, drawer di layar sempit, dan lebar antara 768 dan 1440px hanya diperiksa benar secara fungsi lewat tangkapan layar.
- **Ada isi yang sengaja diganti**: logo dan wordmark (nama fiktif "Acme", ikon RSS), foto avatar (inisial), serta teks yang menyebut merek ("About Acme", "Search Acme"). Kartu feed dibiarkan kosong seperti di referensi.

## Memakai shell sebagai komponen

```tsx
import { FeedManageButton, FeedPageHeader, FeedPlaceholders, FeedShell } from "@/blocks/app-shell-13"

<FeedShell data={data}>
  <FeedPageHeader title="Community Feeds" description="…" action={<FeedManageButton pending={3} />} />
  <FeedPlaceholders cards={data.cards} />
  {/* isi halaman yang sebenarnya */}
</FeedShell>
```

Tanpa `children`, `FeedShell` menampilkan kepala halaman dan panel kosong itu dengan isi contoh. Bentuk `data` (`FeedData`: grup navigasi dengan chip plan dan titik feed aktif, baris footer, user, kartu, counter) ada di [`feed-model.ts`](../src/blocks/app-shell-13/feed-model.ts).

Keadaan shell (baris aktif, sidebar tersembunyi, drawer) hanya dipegang React di dalam `FeedShell`: tidak ada yang ditulis ke `localStorage`.

## Yang bisa dicoba

- **Ctrl/Cmd + B**, atau klik tombol panel di kiri top bar: menyembunyikan sidebar. Klik lagi untuk membuka.
- Arahkan kursor ke baris navigasi, lalu klik untuk menandainya sebagai baris aktif; baris yang terfokus dengan papan ketik menampilkan cincin.
- `Create` membuka menu tiga item; ikon akun di kanan atas membuka menu akun; `Manage Feeds` membawa counter.
- Ketik di kotak pencarian: teks contohnya memakai nama merek fiktif.
- Lebar di bawah 768px: tombol panel membuka sidebar sebagai drawer; memilih baris menutupnya.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/app-shell-13/index.tsx) | `FeedShell`: kerangka, kepala halaman, panel kosong, drawer di layar sempit |
| [`feed-shell.css`](../src/blocks/app-shell-13/feed-shell.css) | token blok untuk kedua tema, terbatas pada `html[data-block="app-shell-13"]` |
| [`feed-header.tsx`](../src/blocks/app-shell-13/feed-header.tsx) | merek, pengalih sidebar, pencarian, menu Create, tombol ikon, menu akun |
| [`feed-sidebar.tsx`](../src/blocks/app-shell-13/feed-sidebar.tsx) | grup dan baris navigasi, chip plan, titik feed aktif, baris footer |
| [`feed-model.ts`](../src/blocks/app-shell-13/feed-model.ts) | tipe data dan contoh data |
