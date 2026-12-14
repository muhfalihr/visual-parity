# App Shell — Community Feed App (`app-shell-13`)

Replika Prioritas #2: aplikasi feed komunitas. Sidebar navigasinya bergrup (chip plan, titik feed aktif) dan bisa ditutup menjadi deretan ikon. Bar atasnya memuat merek, pencarian, tombol ikon, dan menu akun; halamannya memuat menu `Manage Feeds` dan kartu feed.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur langsung terhadap pratinjau publik, pada hasil build, di kedua tema. Angka adalah selisih luma rata-rata (0 = identik).

| Seluruh gambar | Gelap | Terang |
| --- | ---: | ---: |
| 1920×1200 | 0.079 | 0.065 |
| 1440×1000 | 0.127 | 0.104 |
| 1024×1000 | 0.178 | 0.146 |
| 1023×800 | 0.151 | 0.121 |
| 768×1000 | 0.161 | 0.129 |
| 767×800 | 0.135 | 0.109 |
| 640×800 | 0.163 | 0.131 |
| 639×800 | 0.157 | 0.125 |
| 390×844 | 0.244 | 0.195 |

Hampir semua sisanya berasal dari yang sengaja diganti: logo, nama merek, dan foto.

| Wilayah, 1440×1000 | Gelap | Terang |
| --- | ---: | ---: |
| Tombol pengalih sidebar | 0.002 | 0.002 |
| Tiga tombol ikon di bar atas | 0.001 | 0.001 |
| Judul, deskripsi, dan `Manage Feeds` | 0.001 | 0.003 |
| Kartu feed dan panel komunitas | 0.002 | 0.001 |
| Sidebar (memuat "About Acme") | 0.172 | 0.137 |
| Tombol `Create` | 1.112 | 1.118 |
| Kotak pencarian (memuat "Search Acme") | 2.129 | 1.842 |
| Merek, diganti | 16.287 | 15.511 |
| Foto akun, diganti | 33.980 | 24.044 |

Pada 390×844 halaman di bawah bar atas bernilai 0.003 gelap dan 0.002 terang.

Tata letak yang terukur: sidebar 240 px, tertutup 56 px; bar atas 54 px; baris navigasi 32 px dengan jarak 1 px; kotak pencarian 320×32, tampil mulai lebar 1024; tulisan `Create` tampil mulai lebar 640; laci di bawah 768 selebar 288 px. "Community pulse" menempel di dasar sidebar; grupnya menggulung di atasnya.

### Keadaan

| Keadaan | Wilayah | Gelap | Terang |
| --- | --- | ---: | ---: |
| Menu akun | isi di bawah nama | 0.010 | 0.009 |
| Menu akun, pointer di Profile | isi di bawah nama | 0.009 | 0.009 |
| Menu akun, pointer di Sign Out | isi di bawah nama | 0.009 | 0.009 |
| Menu `Manage Feeds` | seluruh menu | 0.007 | 0.008 |
| Submenu Filter Posts | menu dan submenu | 0.006 | 0.008 |
| Submenu View Options | menu dan submenu | 0.006 | 0.007 |
| Sidebar tertutup | deretan ikon | 0.004 | 0.000 |
| Sidebar tertutup | halaman di kanannya | 0.001 | 0.001 |
| Tooltip di deretan ikon | tooltip dan ikonnya | 0.011 | 0.120 |
| Laci, 390×844 | halaman kabur di belakangnya | 0.002 | 0.003 |
| Laci, 390×844 | isi laci (memuat "About Acme") | 0.148 | 0.126 |
| Menu akun, 390×844 | isi di bawah nama | 0.010 | 0.009 |
| Menu `Manage Feeds`, 390×844 | seluruh menu | 0.005 | 0.010 |

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 42 keadaan per tema di 1440×1000, dinilai sebagai perubahan terhadap halaman diam per kotak 24 px. Di tema terang 36 ada di bawah batas 8, di tema gelap 35. Yang melewatinya:

- **Klik pada lima baris navigasi (10.0 gelap, 10.5 terang).** Di replika baris yang diklik menjadi baris aktif. Di referensi sorotan tetap di Public Profiles.
- **Klik pada merek (17.1 dan 15.8).** Di replika merek adalah tautan ke `homeHref`, di galeri ini kembali ke halaman galeri. Di referensi tidak terjadi apa-apa.
- **Menu akun, hanya gelap (10.6).** Pengukuran ini membuka replika dengan `?theme=dark`, jadi pilihan temanya Dark, sedangkan di referensi System. Dengan pilihan yang sama nilainya seperti di tabel.

### Waktu transisi

| Gerak | Referensi | Replika |
| --- | --- | --- |
| Sidebar menutup atau membuka, 240 ↔ 56 px | 200 ms, lurus | sama, posisi tepinya sama di tiap frame |
| Tombol pengalih bergeser ke tengah deretan ikon | 200 ms | sama, beda paling banyak 1 px |
| Label grup memudar dan naik 32 px | 200 ms, lurus | sama |
| Kotak baris aktif menyempit | 150 ms | sama, beda paling banyak 1 px |
| Menu membuka dan menutup | 5–6 frame | 5–6 frame |
| Tooltip muncul | 600 ms setelah pointer masuk | sama |

Saat pointer langsung berpindah ke ikon di bawahnya, tooltip kedua di referensi tidak muncul dalam satu detik. Di replika ia muncul setelah 600 ms.

### Keyboard

Empat puluh tujuh langkah dibandingkan per tema; perubahan terburuk per kotak 24 px bernilai 4.8 gelap dan 5.5 terang, tidak ada yang melewati 8.

- `Tab`: merek, pengalih sidebar, pencarian, `Create`, tiga tombol ikon, akun, lalu baris navigasi.
- Menu akun: panah berjalan di Profile, Preferences, Inbox, Theme, dan Sign Out. Baris Theme tidak disorot; hanya ikon pilihannya yang menyala. `Tab` berhenti di tiap pilihan tema, dan `Enter` atau `Space` memilihnya tanpa menutup menu.
- `Manage Feeds`: panah kanan membuka submenu, panah kiri menutupnya, `Escape` menutup menu dan mengembalikan fokus ke tombolnya.
- `Ctrl`/`Cmd` + `B` menutup dan membuka sidebar.

### Tipografi

Semua teks memakai Inter. Versi pertama blok ini memakai Geist dengan ukuran pecahan; dengan Inter ukurannya kembali ke skala biasa dan kotak teks turun dari 1–3 ke 0.00–0.01.

| Teks | Ukuran | Bobot |
| --- | --- | --- |
| Judul halaman | 16 px | 500 |
| Deskripsi, baris navigasi, isi menu | 14 px | 400 |
| Baris aktif, `Create`, `Manage Feeds`, merek | 14 px | 500 |
| Nama di menu akun | 14 px | 600 |
| Label grup, chip, angka penghitung | 12 px | 500 |
| Surel, pintasan, tooltip | 12 px | 400 |

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya. Angkanya ada di tabel-tabel di atas. Pilihan tema di menu akun mengganti tema seluruh galeri, dan tombolnya dibandingkan setelah diklik: 0.059 di kotak (1325,205,95,40).

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari `reui.io/preview/base/app-shell-13` pada ukuran di tabel pertama. Untuk tema, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 3,5 detik. Replika dibuka dengan `?theme=system` dan skema warna yang sama, supaya pilihan tema di menu akun sama.

```bash
node tools/diff.mjs referensi-1440x1000.png replika-1440x1000.png merek=8,8,90,38 tombol=200,9,36,36 cari=550,11,320,32 create=1179,11,90,32 ikon=1278,11,105,32 akun=1388,5,40,44 sidebar=0,54,240,946 kepala=328,62,1024,56 kartu=327,133,1026,867
# menu akun:     isi=1196,110,224,174
# manage feeds:  kotak=932,108,424,236
# tertutup:      rel=0,54,56,946 halaman=56,54,1384,946      tooltip: kotak=8,270,190,50
# 390×844:       halaman=0,54,390,790   laci: isi=0,0,287,844 belakang=294,60,96,780
#                menu akun: isi=146,110,224,174              manage feeds: kotak=8,158,236,236
```

Titik yang diklik pada 1440×1000: akun (1406,27), `Manage Feeds` (1268,94), pengalih sidebar (218,27). Lalu pointer ke Profile (1340,128), Sign Out (1340,266), Filter Posts (1200,225), View Options (1200,253), dan ikon kedua grup Custom Feed saat tertutup (28,294). Pada 390×844: akun (357,27), `Manage Feeds` (74,144), laci (22,27). Beri jeda 700 ms setelah klik dan 450 ms setelah pointer pindah. Pakai server yang benar-benar mengirim berkas hurufnya; bila Inter gagal dimuat, teks jatuh ke huruf sistem dan skornya melonjak.

## Keterbatasan blok ini

- **Teks halaman di belakang menu yang terbuka sedikit lebih tipis** daripada di referensi (4.8 per kotak 24 px). Di referensi seluruh halaman berganti ke penghalusan abu-abu selama menu terbuka.
- **Tulisan `Create` bernilai 1.667** di kotaknya sendiri (1208,11,60,32): ukuran dan bobotnya benar, letaknya terpaut kurang dari 0,1 px.
- **Saat sidebar menutup, logo di referensi bergeser beberapa piksel ke kanan** sambil memudar. Di replika ia memudar di tempat.
- **Tooltip di tema terang bernilai 0.120** karena tepi hurufnya; kotak dan letaknya sama.
- **Baris navigasi tidak berpindah halaman.** Klik hanya memindahkan sorotan, dan di laci juga menutup lacinya; di referensi laci tetap terbuka.
- **Keadaan tanpa referensi**: pilihan di dalam submenu dan tombol `Create` tidak mengubah apa pun di referensi. Di replika semuanya hanya memanggil `onAction`.
- **Ada isi yang sengaja diganti**: logo dan nama merek (nama fiktif "Acme", ikon RSS), foto (inisial), nama dan surel akun, serta teks yang menyebut merek ("About Acme", "Search Acme"). Kartu feed dibiarkan kosong seperti di referensi.

## Memakai shell sebagai komponen

```tsx
import { FeedManageButton, FeedPageHeader, FeedPlaceholders, FeedShell } from "@/blocks/app-shell-13"

<FeedShell data={data} homeHref="/" onAction={(id) => jalankan(id)}>
  <FeedPageHeader title="Community Feeds" description="…" action={<FeedManageButton pending={3} saved={12} onAction={jalankan} />} />
  <FeedPlaceholders cards={data.cards} />
  {/* isi halaman yang sebenarnya */}
</FeedShell>
```

Tanpa `children`, `FeedShell` menampilkan kepala halaman dan panel kosong itu dengan isi contoh. Bentuk `data` (`FeedData`: grup navigasi dengan chip plan dan titik feed aktif, baris footer, user, kartu, counter) ada di [`feed-model.ts`](../src/blocks/app-shell-13/feed-model.ts).

| Props | Arti |
| --- | --- |
| `children` | isi halaman |
| `data` | navigasi, akun, kartu, dan penghitung |
| `homeHref` | tujuan klik pada merek, bawaan `#/` |
| `onAction` | dipanggil dengan id perintah yang dipilih: `create`, `messages`, `drafts`, `settings`, `profile`, `preferences`, `inbox`, `sign-out`, `saved`, `recent`, `trending`, `filter-…`, `view-…`, `notifications`, `feed-preferences` |

Keadaan shell (baris aktif, sidebar tertutup, laci) hanya dipegang React di dalam `FeedShell`: tidak ada yang ditulis ke `localStorage`. Pilihan tema memakai [`use-theme.ts`](../src/hooks/use-theme.ts), yang sama dengan tombol tema galeri.

## Yang bisa dicoba

- **Ctrl/Cmd + B**, atau klik tombol panel di bar atas: sidebar menyempit menjadi deretan ikon. Arahkan kursor ke sebuah ikon untuk melihat namanya.
- Klik foto di kanan atas, lalu ganti temanya: menu tetap terbuka dan seluruh halaman ikut berganti.
- `Manage Feeds` → Filter Posts atau View Options membuka submenu.
- Lebar di bawah 1024px: pencarian hilang dan tombol panel pindah ke kiri logo. Di bawah 768px tombol itu membuka laci.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/app-shell-13/index.tsx) | `FeedShell`: kerangka, kepala halaman, panel kosong, laci di layar sempit |
| [`feed-shell.css`](../src/blocks/app-shell-13/feed-shell.css) | token blok untuk kedua tema, terbatas pada `html[data-block="app-shell-13"]` |
| [`feed-header.tsx`](../src/blocks/app-shell-13/feed-header.tsx) | merek, pengalih sidebar, pencarian, tombol ikon, menu akun dengan pilihan tema |
| [`feed-manage.tsx`](../src/blocks/app-shell-13/feed-manage.tsx) | tombol `Manage Feeds` dengan menu dan dua submenunya |
| [`feed-sidebar.tsx`](../src/blocks/app-shell-13/feed-sidebar.tsx) | grup dan baris navigasi, chip plan, titik feed aktif, baris footer, bentuk tertutup dengan tooltip |
| [`feed-model.ts`](../src/blocks/app-shell-13/feed-model.ts) | tipe data dan contoh data |
