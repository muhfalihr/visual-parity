# Navbar — Marketing Mega Menu (`navbar-12`)

Replika Prioritas #4: bilah pemasaran. Dari kiri: merek, pemisah tegak, dua menu (`Product`, `Company`) yang masing-masing membuka panel dua kolom berisi ikon, judul, dan keterangan, lalu tautan `Pricing`; di ujung kanan tombol `Get Started` yang menampilkan panah selama disentuh; di bawahnya halaman dengan kartu isian bergaris putus.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur terhadap tangkapan layar publik, tema gelap, pada enam ukuran. Angka adalah selisih luma rata-rata (0 = identik).

| Wilayah | 1440×900 | 1920×1200 | 1024×768 | 768×1024 | 640×900 | 390×844 |
| --- | --- | --- | --- | --- | --- | --- |
| Seluruh gambar | 0.198 | 0.112 | 0.325 | 0.325 | 0.443 | 0.211 |
| Halaman di bawah bar | 0.002 | 0.001 | 0.001 | 0.001 | 0.002 | 0.003 |
| Bar (48px, dengan garis bawahnya) | 3.687 | 2.765 | 5.185 | 6.914 | 8.270 | 3.661 |
| Merek (tile dan nama; diganti) | 22.870 | sama | sama | sama | sama | 17.329 |
| Menu dan tautan harga (digeser 9px) | 2.904 | sama | sama | sama | 3.045 | 3.908 |
| Tombol `Get Started` | 2.066 | sama | sama | sama | sama | 2.079 |
| Empat sudut kartu pertama | 0.014–0.030 | 0.014–0.027 | 0.014–0.024 | 0.014–0.032 | 0.023–0.026 | 0.021–0.029 |
| Garis atas kartu lebar | 0.631 | 0.684 | 0.192 | 0.440 | 0.460 | 0.159 |

Angka bar, menu, dan tombol adalah sisa cara rasteriser menggambar huruf (lihat [Keterbatasan](#keterbatasan-blok-ini)); wilayah tanpa teks ada di bawah 0.1 (sebagian besar di bawah 0.03), kecuali garis putus kartu lebar: dash-nya bergeser fasa sampai 2px di sepanjang garis. Bar naik di layar sempit karena teks yang sama menempati bagian lebih besar dari baris 48px yang dinilai.

Tata letak cocok sampai piksel: bar 48px dengan garis bawah 1px di dalamnya; tile merek 28×28 beradius 10px, 16px dari tepi kiri, nama merek 8px setelahnya; pemisah tegak 1×16px, 12px dari nama dan 12px dari menu pertama, mulai lebar 768px; pemicu menu setinggi 36px, beradius 10px, selebar teksnya ditambah 8px padding di tiap sisi, 4px, dan chevron 12px; `Pricing` 63px (62px di bawah 640px); tombol 126,11×32px, 16px dari tepi kanan. Halaman: padding 16px, jarak 16px, tiga kartu 16:9 dan satu kartu 200px di bawahnya, masing-masing bergaris putus 1px. Pemisah dan nama merek muncul pada 768px dan 640px (diperiksa pada 639, 640, 700, dan 768px).

Panel: 510px lebar, `Product` 248px dan `Company` 187px tinggi, beradius 10px, garis 1px di luarnya (foreground 10%), bayangan tipis; tepi atasnya 1px di bawah bar dan tepi kirinya 1px di kiri pemicunya. Di dalamnya 4px padding, dua kolom 248px dengan jarak 4px; entri 56,44px tinggi, padding 12px, beradius 8px, ikon 16px dan teks 8px setelahnya.

Dari 32 baris teks, 6 mulai dan berakhir pada piksel yang sama dengan referensinya, 18 bergeser di satu ujung, dan 8 di kedua ujungnya; terjauh 3px (keterangan yang digambar tanpa hinting menjadi sedikit lebih pendek). Jumlah tinta replika terhadap referensi: 1,004–1,070 (label bar saja 1,004–1,032).

### Keadaan

Keadaan dengan pointer, ditekan, dan fokus keyboard ditangkap dari pratinjau publik (hanya event mouse dan tombol yang dikirim, lalu pikselnya dibaca). Bingkai tiap kontrol dinilai tanpa teksnya: delapan pita di tepi dalam dan tepi luarnya.

| Keadaan | 1440×900 | 768×1024 | 640×900 | 390×844 |
| --- | --- | --- | --- | --- |
| Pointer di tile merek (tidak berubah) | 0.000–0.036 | | | 0.000–0.036 |
| Pointer di `Product` | 0.000–0.019 | | | 0.000–0.083 |
| Pointer di `Company` | 0.000–0.019 | | | 0.000 |
| Pointer di `Pricing` | 0.000–0.005 | | | |
| Pointer di `Get Started` | 0.000 | | | 0.000 |
| Ditekan: `Product` | 0.000–0.019 | | | |
| Ditekan: `Company` | 0.000–0.005 | | | |
| Ditekan: `Pricing` | 0.000–0.005 | | | |
| Ditekan: `Get Started` | 0.000 | | | |
| Fokus keyboard: `Product` | 0.000 | 0.000 | 0.000 | 0.000 |
| Fokus keyboard: `Company` | 0.000–0.011 | 0.000–0.011 | 0.000 | 0.000 |
| Fokus keyboard: `Pricing` | 0.000–0.011 | 0.000–0.011 | 0.000 | 0.000 (pita ring saja) |
| Fokus keyboard: `Get Started` | 0.000 | 0.000 | 0.000 | 0.000 |
| Setelah `Escape`: `Product` | 0.000 | 0.000 | 0.000 | 0.000 |
| Setelah `Escape`: `Company` | 0.000–0.011 | 0.000–0.011 | 0.000 | 0.000 |

Sel kosong berarti keadaan itu tidak ditangkap pada ukuran tersebut. Pita 0.011–0.019 adalah satu-dua piksel anti-aliasing di lengungan sudut; menangkap ulang halaman yang sama bisa menggeser angka itu 0.01. Di bawah 640px tautan `Pricing` terletak di bawah tombol (lihat [Keterbatasan](#keterbatasan-blok-ini)), jadi ring fokusnya hanya bisa dibandingkan di pita atas, bawah, dan kirinya: 0.000.

Panel terbuka (kotak panel termasuk teksnya):

| Keadaan | Panel `Product` | Panel `Company` |
| --- | --- | --- |
| Menu terbuka, pointer di halaman | 4.163 | 2.781 |
| Menu terbuka, pointer pada baris pertama panel | 4.082 | 2.754 |
| Menu terbuka, pointer pada baris terakhir panel | 4.132 | 2.749 |

| Ukuran | Panel `Product` | Panel `Company` |
| --- | --- | --- |
| 768×1024 | 4.161 | 2.778 |
| 640×900 | 4.002 | 2.599 |
| 390×844 | 4.234 | 3.041 |

Angka panel seluruhnya adalah teksnya: 28 baris judul dan keterangan. Latarnya sendiri cocok: keempat belas entri disentuh satu per satu, dan delapan wilayah masing-masing (sisi, sudut, tepi luarnya) bernilai 0.000. Saat disentuh entri berlatar `#262626`; pemicu yang disentuh juga `#262626`, dengan teks yang tetap putih; saat menunya terbuka pemicunya tetap `#262626` dan chevronnya berbalik ke atas.

**Perubahan terhadap keadaan diam.** Kotak yang dinilai tanpa teksnya bisa menyembunyikan isi yang muncul (panah tombol di bawah baru kelihatan begitu cara ini dipakai), jadi tiap keadaan juga dinilai sebagai *perubahan* terhadap tangkapan diamnya: seberapa besar |keadaan − diam| referensi berbeda dari |keadaan − diam| replika, di bar, panel, dan halaman.

| Keadaan | 1440×900 | 768×1024 | 640×900 | 390×844 |
| --- | --- | --- | --- | --- |
| Tile merek, `Pricing`, `Tab` (keadaan tanpa panel) | 0 piksel | 0 | 0 | 0–1 |
| `Get Started` disentuh atau ditekan | 197 (label bergeser) | | | 269 |
| `Product` / `Company` disentuh atau ditekan | 4076 / 2196 | | | 4878 / 2554 |
| Panel terbuka (enam keadaan) | 2161–4076 | 2167–4072 | 1896–3905 | 2536–4878 |
| Entri panel disentuh (empat belas) | 2143–4045 | | | |
| Setelah `Escape` | 0 | 0 | 0 | 1 |

Angka adalah banyaknya piksel yang perubahannya berbeda lebih dari 30 tingkat luma. Di halaman: 0 di semua keadaan dan ukuran, jadi membuka menu tidak mengubah apa pun di luar bar dan panel, di referensi maupun di replika. Angka panel adalah teksnya (baris yang sama dengan tabel panel), angka `Get Started` adalah label yang bergeser 8px, dan 1 piksel di 390px adalah sudut tombol yang rasterisasi perambannya berganti antar tangkapan (lihat [Keterbatasan](#keterbatasan-blok-ini)).

**Tombol dan panahnya** (kotak tombol termasuk labelnya / kotak ikon 16×16 / kotak label):

| Keadaan | 1440×900 | 390×844 |
| --- | --- | --- |
| Diam | 2.818 / 0.057 / 12.651 | 2.835 / 0.057 / 12.651 |
| Disentuh | 2.215 / **0.000** / 9.947 | 2.570 / **0.000** / 11.007 |
| Ditekan | 2.215 / **0.000** / 9.947 | |
| Fokus keyboard | 2.818 / 0.057 / 12.651 | 2.818 / 0.057 / 12.651 |

Keadaan diam di 1920, 1024, 768, dan 640px sama dengan 1440px. Panahnya cocok sampai 0.000: `ArrowRight` Lucide 16px, 10px dari tepi dalam tombol; tinta label dimulai dan berakhir pada piksel yang sama dengan referensinya, saat diam 1324–1397 dan saat disentuh 1316–1389.

**Waktu animasinya**, dibaca dari *frame* yang dilukis peramban (60 per detik) untuk referensi dan replika:

| Animasi | Referensi | Replika |
| --- | --- | --- |
| Isi tombol 229 → 185 | ≈100ms | 100ms |
| Label bergeser −8px | ≈250ms | 250ms |
| Panah masuk | mulai ≈65ms setelah pointer tiba, 350ms melengkung cepat-awal, dari 32px di kanan sambil memudar masuk | sama |
| Panah keluar saat pointer pergi | langsung, ≈200ms sambil memudar | sama, hilang ≈20ms lebih cepat |
| Panel dibuka oleh pointer | tinta pertama 167ms setelah pemicu menyala, separuh ≈117ms kemudian, membesar dari ≈95% sambil memudar masuk | 167ms, 117ms |
| Panel ditutup saat pointer pergi | mulai ≈60ms setelah pointer pergi, memudar keluar di bawah sepersepuluh detik | sama, ≈1 *frame* lebih singkat |

Jalur keyboard-nya dibaca dengan cara yang sama, dengan dua urutan tombol yang bersama-sama 42 langkah dari `Tab` pertama sampai `Tab` terakhir, di 1440×900; referensi dan replika sama di setiap langkah: `Tab` memfokuskan `Product`; `Space` atau `ArrowDown` membuka menunya dan langsung memfokuskan entri pertama; panah dan `Tab` berpindah antar entri *per baris* (Individuals, LLCs, Freelancers, Investors, …) dan panah berputar di ujung; `Escape` menutup dan fokus kembali ke pemicunya; `Tab` dari pemicu pergi ke `Company`, lalu `Pricing`; di `Pricing` panah kiri membawa fokus ke `Company`. Menu yang dibuka dengan klik meninggalkan fokus di pemicunya sampai `Tab` ditekan, juga sama di keduanya. Keadaan yang dibuka dari keyboard (`Tab`, `ArrowDown`) bernilai 3.308 pada pemicunya, 4.082 pada panelnya (sama dengan entri pertama yang disentuh), dan 0.002 di halaman.

`Enter` diuji terpisah, karena alat QA mengirimnya tanpa karakter dan tombol asli tidak terpicu oleh itu. Dengan `text: "\r"` pada event `keyDown`, 11 tangkapan sama di kedua halaman (geseran 9px karena merek): `Enter` di `Product` dan `Company` membuka menu dan memfokuskan entri pertama seperti `Space`, `Escape` mengembalikan fokus, dan `Enter` di entri, `Pricing`, atau `Get Started` tidak mengubah tampilan.

Tipografi yang terukur:

| Teks | Ukuran | Bobot | Lain-lain |
| --- | --- | --- | --- |
| Label bar (`Product`, `Company`, `Pricing`) | 14.4px | 500 | tinggi baris 20px, putih |
| Nama merek | 14.4px | 700 | tinggi baris 1 |
| Label tombol | 14px | 500 | tinggi baris 20px (bawaan primitif `Button`) |
| Judul entri | 14.25px | 500 | tinggi baris 1 |
| Keterangan entri | 12.4px | 400 | tinggi baris 21.5px, `#a1a1a1` |

Ukuran dan bobot dengan pecahan adalah angka yang paling pas dengan referensi, bukan nilai bulat.

### Tema terang

Tema terang tidak punya tangkapan berukuran penuh, hanya thumbnail publik 1080×720, dan thumbnail ini menunjukkan **versi yang lebih lama dari blok ini**: barnya letaknya lebih rendah di halaman dan kartunya bidang pekat bergaris tipis, bukan garis putus. Karena itu hanya warna bidang datarnya yang diambil. Thumbnail gelap pasangannya menunjukkan seberapa tepat warna thumbnail: bidang datar bergeser satu tingkat luma ke arah mana pun (tombol `#e4e4e4` untuk `#e5e5e5`, halaman `#111111` untuk `#121212`).

| Bidang | Thumbnail terang | Replika terang |
| --- | --- | --- |
| Halaman dan bar | `#ffffff` | `#ffffff` |
| Kartu | `#fdfdfd` | `#fdfdfd` |
| Tombol | `#151515`–`#171717` | `#171717` |
| Tile merek | `#111111`–`#1a1a1a` | `#171717` |
| Teks tombol | `#ffffff` | `#ffffff` |
| Teks label | `#000000` | `#000000` |

Tile dan tombol memakai satu token (`--primary`), jadi keduanya `#171717`. Rentang thumbnail adalah derau kompresinya sendiri (satu tingkat luma ke arah mana pun), bukan warna yang berbeda. Warna hover dan garis tema terang tidak terbaca dari thumbnail dan mengikuti primitifnya (`--muted`, `--border`).

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari pratinjau publik `reui.io/preview/base/navbar-12`, tema gelap, pada ukuran-ukuran di atas, lalu:

```bash
npm run build && npm run preview
node tools/shot.mjs "http://localhost:4173/?theme=dark&bare=1#/navbar-12" replika-1440x900.png --size 1440x900   # begitu juga ukuran lainnya

# 1440×900
node tools/diff.mjs referensi-1440x900.png replika-1440x900.png seluruh=0,0,1440,900 halaman=0,48,1440,852 bar=0,0,1440,48 merek=14,8,80,32 menu=107,0,258,48@9,0 tombol=1290,0,150,48 ki=16,64,30,30 ka=445,64,30,30 bi=16,292,30,30 ba=445,292,30,30 garis=60,338,1320,1
# 1920×1200: tombol=1770,0,150,48 ka=605,64,30,30 bi=16,382,30,30 ba=605,382,30,30 garis=60,428,1800,1   (halaman sampai 1152)
# 1024×768:  tombol=874,0,150,48 ka=306,64,30,30 bi=16,214,30,30 ba=306,214,30,30 garis=60,260,904,1   (halaman sampai 720)
# 768×1024:  tombol=618,0,150,48 ka=221,64,30,30 bi=16,166,30,30 ba=221,166,30,30 garis=60,212,648,1   (halaman sampai 976)
# 640×900:   menu=94,0,246,48@9,0 tombol=490,0,150,48 ka=594,64,30,30 bi=16,376,30,30 ba=594,376,30,30 garis=60,422,520,1   (halaman sampai 852)
# 390×844:   merek=14,8,32,32 menu=55,0,191,48 tombol=240,0,150,48 ka=344,64,30,30 bi=16,235,30,30 ba=344,235,30,30 garis=60,281,270,1   (halaman sampai 796)
```

Setiap wilayah ditulis `x,y,lebar,tinggi` dan mengikuti kotak elemennya. `ki`, `ka`, `bi`, `ba` adalah sudut kartu pertama kiri-atas, kanan-atas, bawah-kiri, bawah-atas; `garis` adalah baris atas kartu lebar. Wilayah yang tidak disebut untuk suatu ukuran memakai nilai ukuran di atasnya. `@9,0` di akhir sebuah wilayah berarti wilayah yang sama di replika digeser 9px ke kanan: nama merek fiktif lebih lebar 9px dari wordmark referensi, dan menu serta panel mengikutinya.

Panel terbuka (pointer di halaman, di baris pertama, di baris terakhir; ketiganya bernilai hampir sama):

```bash
# 1440×900 dan 768×1024
node tools/diff.mjs referensi-1440x900-open-product-rest.png replika-1440x900-open-product-rest.png panel=107,48,510,250@9,0 pemicu=108,6,89,36@9,0
node tools/diff.mjs referensi-1440x900-open-company-rest.png replika-1440x900-open-company-rest.png panel=195,48,510,190@9,0 pemicu=197,6,100,36@9,0
# 640×900 (panel Product mengikuti geseran, panel Company didorong ke kiri agar muat): panel=94,48,510,250@9,0 dan panel=126,48,510,190
# 390×844 (panel dikempit ke tepi layar): panel=4,48,382,250 dan panel=4,48,382,190
```

Keadaan dengan pointer, ditekan, dan fokus keyboard ditangkap dengan mengirim event ke pratinjau publik, lalu hal yang sama ke replika:

```js
import { openPage } from "./tools/cdp.mjs";
const page = await openPage("https://reui.io/preview/base/navbar-12", { width: 1440, height: 900, wait: 2500 });
await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 145, y: 24 });   // pointer di atas Product
await page.wait(1200);
await page.screenshot("referensi-hover-product.png");
await page.close();   // ulangi dengan click({ x, y }) untuk ditekan dan page.key("Tab") untuk fokus keyboard
```

Pusat kontrol pada 1440×900 di referensi: tile merek (30, 24), `Product` (145, 24), `Company` (239, 24), `Pricing` (328, 24), `Get Started` (1360, 24); pointer "di halaman" diletakkan di (720, 675), dan di panel pada (300, 80) serta (300, 200). Di replika tiga titik tengah itu digeser 9px ke kanan. Di 640px: `Product` (132, 24), `Company` (225, 24), `Pricing` (316, 24), `Get Started` (561, 24); di 390px: `Product` (96, 24), `Company` (187, 24), `Get Started` (311, 24).

Bingkai kontrol dinilai tanpa teksnya. Untuk kotak kontrol `x,y,w,h` dipakai delapan pita: strip `t` px di tepi atas dan bawah dalam kotak, strip 6px di tepi kiri dan kanan dalam kotak, dan strip 4px tepat di luar kotak pada keempat sisinya; `t` = 8 untuk menu dan tautan, 4 untuk tile merek, 3 untuk tombol. Kotaknya pada 1440×900 (dan 768px): merek `16,10,28,28`, `Product` `108,6,89,36`, `Company` `197,6,100,36`, `Pricing` `297,6,63,36`, tombol `1297,8,126,32`; pada 640px ketiga yang di tengah `95,6,89,36`, `184,6,100,36`, `284,6,63,36`; pada 390px `56,6,89,36`, `145,6,100,36`, `234,6,62,36`, tombol `247,8,126,32`. Contoh untuk `Product` yang disentuh:

```bash
node tools/diff.mjs referensi-hover-product.png replika-hover-product.png atas=108,6,89,8@9,0 bawah=108,34,89,8@9,0 kiri=108,6,6,36@9,0 kanan=191,6,6,36@9,0 luar-atas=104,2,97,4@9,0 luar-bawah=104,42,97,4@9,0 luar-kiri=104,2,4,44@9,0 luar-kanan=197,2,4,44@9,0
```

Entri yang disentuh: buka menu dengan klik pemicunya, letakkan pointer di ujung kanan tiap entri (kolom pertama x = 345, kolom kedua x = 597; y = 82, 142, 203, 263), dan nilai latar entri `112,54,248,56` pada pita sisinya dan sudut-sudutnya 10×10.

Satu tangkapan kadang keluar sebelum peramban selesai melukis satu pita halaman; bandingkan area halaman dengan tangkapan diam dan tangkap ulang bila berbeda.

Tema terang:

```bash
node tools/read-image.mjs navbar-12-light.webp thumbnail-terang.png   # thumbnail publik, diubah ke PNG
node tools/shot.mjs "http://localhost:4173/?theme=light&bare=1#/navbar-12" replika-terang@2x.png --size 1440x960 --scale 2
node tools/shrink.mjs replika-terang@2x.png replika-terang-kecil.png 1080x720
node tools/png.mjs sample thumbnail-terang.png 540,80 540,160 180,290 540,470 540,620 981,170 29,170   # halaman, bar, kartu, kartu lebar, halaman, tombol, tile
node tools/png.mjs sample replika-terang-kecil.png 540,600 540,10 180,150 540,355 981,18 15,16
```

## Keterbatasan blok ini

- **Sisa selisih teks adalah cara rasteriser menggambar glyph, bukan ukuran, bobot, atau posisinya.** Referensi digambar dengan hinting (batang lebih tebal, ada pinggiran warna ClearType), replika tidak. Ujung kata sama sampai 3px dan jumlah tinta sama sampai 7%, tetapi kotak yang penuh huruf masih bernilai 2,9–3,9 (label bar), ≈4,7 (judul entri) dan ≈10 (keterangan) tingkat luma. Teks putih di atas gelap tidak bisa lebih dekat dari ini di Edge pada Windows.
- **Mereknya diganti.** Logo dan wordmark referensi tidak direplika: tile 28px memakai `BoltIcon`, namanya "Acme". Nama itu 9px lebih lebar dari wordmarknya, sehingga menu dan panel bergeser 9px ke kanan mulai 640px; semua angka menu dan panel dihitung dengan geseran itu. Kotak merek (22.870) adalah tile dan nama yang diganti, bukan kesalahan tata letak.
- **Tema terang hanya terukur sampai warna bidangnya**, dari thumbnail yang berasal dari versi lebih lama blok ini (bar letaknya berbeda, kartunya pekat). Tata letak, garis, hover, dan fokusnya di tema terang mengikuti primitif dan tidak diberi angka.
- **Di bawah 640px tautan `Pricing` terletak di bawah tombol.** Referensi membiarkan tautan itu di tempatnya, tersembunyi di bawah `Get Started` tetapi tetap dilalui `Tab` (ring fokusnya kelihatan melingkari tombol) dan sedikit lebih sempit (padding 7,5px, bukan 8px). Replika mengulang kejadian itu apa adanya, termasuk urutan `Tab`-nya; dengan lebih dari satu tautan, tautan-tautan itu bertumpuk di tempat yang sama.
- **Yang tidak terukur:** animasi panel dibaca saat pointer beristirahat di pemicunya, bukan saat dibuka dengan klik; nama untuk pembaca layar dan keadaan `aria` tidak dibandingkan, sebab pratinjau hanya dibaca sebagai piksel; dan entri yang keterangannya panjang sehingga terbungkus ke baris kedua tidak ada di referensi pada ukuran yang ditangkap. Entri replika tumbuh mengikuti keterangannya, tetapi itu tidak terukur.
- **Dua animasi sedikit lebih singkat**: panah tombol keluar ≈20ms lebih cepat daripada di referensi, dan panel memudar keluar ≈1 *frame* lebih singkat.
- **Satu sudut tombol di 390px berganti anti-aliasing antar tangkapan.** Peramban melukis bar dalam dua cara yang berbeda tipis untuk halaman yang sama: tiga piksel sudut kiri-bawah tombol berbeda sampai 31 tingkat luma dan sekitar 700 piksel label berbeda sampai 5. Referensi selalu menunjukkan cara yang satu; replika menunjukkannya di setiap keadaan kecuali kadang di tangkapan pertama setelah halaman dimuat (itu sebabnya tombol di 390px membaca 2.079, bukan 2.066).
- **Ukuran huruf dan tinggi entri adalah pecahan** (14.4px, 14.25px, 12.4px, 21.5px, 56.4375px): angka yang paling pas dengan referensi, bukan langkah skala yang biasa.

## Memakai bar sebagai komponen

```tsx
import { Building2Icon, UserIcon } from "lucide-react"
import { MarketingNavbar, type MarketingMenu } from "@/blocks/navbar-12"

const menus: MarketingMenu[] = [
  {
    label: "Product",
    columns: [
      [
        { title: "Individuals", description: "Keep your finances organized.", icon: UserIcon, href: "/individuals" },
        { title: "Enterprise", description: "Run your finances at scale.", icon: Building2Icon },
      ],
      [{ title: "LLCs", description: "Benefit from tax write-offs.", icon: Building2Icon }],
    ],
  },
]

<MarketingNavbar menus={menus} links={[{ label: "Pricing", href: "/pricing" }]} onNavigate={(target) => console.log(target)}>
  {/* isi halaman di bawah bar */}
</MarketingNavbar>
```

Tanpa `menus`, `links`, dan `action`, isinya seperti di referensi; tanpa `children`, halamannya menampilkan kartu isian. Entri tanpa `href` dan tautan tanpa `href` menjadi tombol yang hanya melaporkan lewat `onNavigate`.

| Prop | Kegunaan |
| --- | --- |
| `brand` | nama di samping tile; tersembunyi di bawah 640px (bawaan `Acme`) |
| `menus` | menu-menu dan panelnya: tiap menu punya `label` dan `columns`, tiap kolom adalah daftar entri `title`, `description`, `icon`, dan `href` pilihan |
| `links` | tautan polos setelah menu (bawaan `Pricing`) |
| `action` | label tombol di ujung kanan (bawaan `Get Started`) |
| `children` | isi halaman di bawah bar |
| `onNavigate` | dipanggil dengan `{ label, href }` saat sebuah entri, tautan, atau tombol diaktifkan |

Kolom-kolom ditata berdampingan dari kiri; setiap kolom selebar entri referensi (248px), dan di layar sempit kolom terakhir terpotong, bukan teksnya yang dipadatkan. Keyboard melewati entri baris demi baris. Token warnanya ada di [`marketing-navbar.css`](../src/blocks/navbar-12/marketing-navbar.css), terbatas pada `html[data-block="navbar-12"]`.

## Yang bisa dicoba

- Arahkan kursor ke `Get Started`: labelnya bergeser dan panah masuk dari tepi kanan. Tekan `Tab` empat kali: ring fokus pindah dari `Product` ke tombol, dan tombol tidak menampilkan panah.
- Sentuh atau klik `Product` dan `Company`: panelnya membuka dua kolom entri, chevron pemicunya berbalik. Arahkan kursor ke entri-entri, lalu tekan `Escape`.
- Tekan `Tab`, lalu `Space` atau `ArrowDown`: panel terbuka dan entri pertamanya tersorot. Pindah antar entri dengan tombol panah, tekan `Escape` untuk kembali ke pemicunya.
- Perkecil jendela: di bawah 768px pemisah tegak hilang dan kartu bertumpuk; di bawah 640px nama merek hilang dan panel dikempit ke tepi layar dengan kolom keduanya terpotong.
- Buka `?theme=light#/navbar-12` untuk tema terang.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/navbar-12/index.tsx) | `MarketingNavbar`: bar, menu dan panelnya, tombol berpanah, halaman kartu isian |
| [`marketing-navbar.css`](../src/blocks/navbar-12/marketing-navbar.css) | token blok untuk kedua tema, terbatas pada `html[data-block="navbar-12"]` |
