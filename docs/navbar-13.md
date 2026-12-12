# Navbar — Editor Action Bar (`navbar-13`)

Replika Prioritas #3: bilah aksi editor. Dari kiri: tombol tutup, pemisah tegak, judul dokumen; di ujung kanan `Send feedback`, `Collapse preview`, dan `Submit invoice`; di bawahnya area isi dengan ring tipis.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur terhadap tangkapan layar publik, tema gelap, pada enam ukuran. Angka adalah selisih luma rata-rata (0 = identik).

| Wilayah | 1440×900 | 1920×1200 | 1024×768 | 768×1024 | 640×900 | 390×844 |
| --- | --- | --- | --- | --- | --- | --- |
| Seluruh gambar | 0.096 | 0.054 | 0.159 | 0.159 | 0.179 | 0.193 |
| Bar (48px, dengan garis bawahnya) | 1.645 | 1.234 | 2.313 | 3.085 | 3.005 | 2.808 |
| Judul (pemisah dan `Invoice draft`) | 3.622 | 3.622 | 3.622 | 3.622 | 3.622 | 3.622 |
| Aksi di ujung kanan | 3.738 | 3.737 | 3.738 | 3.738 | 4.206 | 2.648 |
| Kartu isi (ring, sudut, dan teks contoh) | 0.010 | 0.005 | 0.016 | 0.016 | 0.022 | 0.040 |

Rinciannya, wilayah tanpa teks lebih dulu:

| Wilayah | 1440×900 | 1920×1200 | 1024×768 | 768×1024 | 640×900 | 390×844 |
| --- | --- | --- | --- | --- | --- | --- |
| Tombol tutup (ikon `X`) | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 |
| Pemisah tegak | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 |
| Ikon megaphone | 0.000 | 0.000 | 0.000 | 0.000 | | |
| Tombol `Submit invoice` tanpa labelnya | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 |
| Tombol `Collapse preview` tanpa labelnya (garis dan sudutnya) | 0.022 | 0.020 | 0.022 | 0.022 | 0.020 | |
| Sisi atas ring kartu | 0.008 | 0.006 | 0.011 | 0.015 | 0.018 | 0.031 |
| Empat sudut kartu | 0.014–0.029 | sama | sama | sama | sama | sama |

Lalu wilayah yang memuat teks:

| Wilayah | 1440×900 | 1920×1200 | 1024×768 | 768×1024 | 640×900 | 390×844 |
| --- | --- | --- | --- | --- | --- | --- |
| Teks contoh `Content area` | 1.140 | 1.140 | 1.140 | 1.140 | 1.140 | 1.140 |

Skor bar dan aksi naik-turun menurut berapa teks yang muat di dalam wilayahnya (di 640px `Send feedback` hilang, di 390px tinggal `Submit invoice`), bukan menurut ketepatannya.

Tata letak cocok sampai piksel: bar 48px dengan garis bawah 1px, jarak 8px di kiri dan 16px di kanan; tombol setinggi 32px dengan jarak 8px antar aksi; tombol bertuliskan beradius 10px, tombol tutup yang persegi beradius 8px; kartu isi 16px dari tepi, beradius 14px, dengan ring 1px di luarnya. `Collapse preview` baru muncul pada lebar 640px dan `Send feedback` pada 768px (diperiksa pada 639, 640, 700, dan 768px). Ikon `X` dan `Megaphone` dikenali dari pikselnya dengan `icon-match.mjs` (0.000) dan cocok sampai 0.000.

Dari sepuluh kata, lima mulai dan berakhir pada piksel yang sama dengan referensinya, empat bergeser 1px di satu ujung, dan `draft` 1px di kedua ujungnya. Jumlah tinta replika terhadap referensi: 0.98–1.05 (paling berat `Collapse` 1.046 dan `draft` 1.052, paling ringan `area` 0.984).

### Keadaan

Keadaan dengan pointer dan dengan fokus keyboard juga ditangkap dari pratinjau publik (hanya event mouse dan tombol `Tab` yang dikirim, lalu pikselnya dibaca), jadi keduanya terukur, pada 1440×900:

| Keadaan | Bar | Kontrol yang disentuh, tanpa teksnya |
| --- | --- | --- |
| Pointer di tombol tutup | 1.645 | 0.000 |
| Pointer di `Send feedback` | 1.621 | 0.000 (empat sudutnya) |
| Pointer di `Collapse preview` | 1.613 | 0.046–0.055 (empat sudutnya) |
| Pointer di `Submit invoice` | 1.590 | 0.000 (empat sudutnya) |
| Ditekan: `Collapse preview` berubah menjadi `Show preview` | 1.528 | kotaknya 1180–1296px di keduanya |
| Ditekan: `Submit invoice` berubah menjadi `Sent for review` | 1.691 | kotaknya 1301–1424px di keduanya |
| Fokus keyboard pada tiap tombol (empat tangkapan) | 1.645 | tombol tutup 0.000 |

Saat disentuh, tinta tombol tutup, `Send feedback`, dan `Collapse preview` redup dari `#ffffff` menjadi `#fafafa`; `Submit invoice` meredup dari `#e5e5e5` menjadi `#b9b9b9` dan setelah dikirim tetap merespons pointer meski sudah nonaktif. Ring fokus keyboard 3px setengah tembus dengan garis 1px di tepi tombol cocok sampai 0.000 pada tombol tutup; pada `Collapse preview` garisnya sendiri tetap.

Tipografi yang terukur:

| Teks | Ukuran | Bobot | Lain-lain |
| --- | --- | --- | --- |
| Ketiga label aksi | 14.28125px | 500 | tinggi baris 20px |
| Judul dokumen | 16.5px | 475 | tinggi baris 20px |
| Teks contoh di area isi | 14.1875px | 400 | tinggi baris 20px |

Ukuran dan bobot dengan pecahan adalah angka yang paling pas dengan referensi, bukan nilai bulat.

### Tema terang

Tema terang tidak punya tangkapan berukuran penuh, hanya thumbnail publik 1080×720. Thumbnail itu ternyata tangkapan 1440×960 pada skala 2 yang diperkecil, dan `tools/shrink.mjs` mengulang pengecilannya: tangkapan referensi gelap yang diperkecil bernilai 0.126 terhadap thumbnail gelap, dan itulah biaya pengecilannya sendiri. Dengan patokan itu:

| Wilayah thumbnail | Replika gelap terhadap thumbnail gelap | Replika terang terhadap thumbnail terang |
| --- | --- | --- |
| Seluruh gambar | 0.188 | 0.180 |
| Bar | 2.582 | 2.354 |
| Kartu isi | 0.062 | 0.066 |
| Teks di bar | 2.724 | 2.509 |

Jadi tema terang sejauh ini sama dekatnya dengan thumbnailnya seperti tema gelap dengan thumbnailnya. Garis tipisnya (garis bawah bar, pemisah, ring kartu, garis `Collapse preview`) dipasang satu per satu terhadap thumbnail terang dengan thumbnail gelap sebagai pembanding, dan tidak bisa dibedakan lebih tajam dari beberapa tingkat luma.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari pratinjau publik `reui.io/preview/base/navbar-13`, tema gelap, pada ukuran-ukuran di atas, lalu:

```bash
npm run build && npm run preview
node tools/shot.mjs "http://localhost:4173/?theme=dark&bare=1#/navbar-13" replika-1440x900.png --size 1440x900   # begitu juga ukuran lainnya

# 1440×900
node tools/diff.mjs referensi-1440x900.png replika-1440x900.png seluruh=0,0,1440,900 bar=0,0,1440,48 judul=48,0,200,48 aksi=1000,0,440,48 kartu=16,64,1408,820 tutup=8,8,32,32 pemisah=44,8,9,32 megaphone=1017,16,16,16 lipat=1159,8,138,10 kirim=1304,8,121,10 ring=15,63,1410,1 ki=15,63,30,30 ka=1395,63,30,30 bi=15,854,30,30 ba=1395,854,30,30 contoh=640,444,160,60
# 1920×1200: aksi=1480,0,440,48 kartu=16,64,1888,1120 megaphone=1497,16,16,16 lipat=1639,8,138,10 kirim=1784,8,121,10 ring=15,63,1890,1 ka=1875,63,30,30 bi=15,1154,30,30 ba=1875,1154,30,30 contoh=880,594,160,60
# 1024×768:  aksi=584,0,440,48 kartu=16,64,992,688 megaphone=601,16,16,16 lipat=743,8,138,10 kirim=888,8,121,10 ring=15,63,994,1 ka=979,63,30,30 bi=15,722,30,30 ba=979,722,30,30 contoh=432,378,160,60
# 768×1024:  aksi=328,0,440,48 kartu=16,64,736,944 megaphone=345,16,16,16 lipat=487,8,138,10 kirim=632,8,121,10 ring=15,63,738,1 ka=723,63,30,30 bi=15,978,30,30 ba=723,978,30,30 contoh=304,506,160,60
# 640×900:   aksi=355,0,285,48 kartu=16,64,608,820 lipat=359,8,138,10 kirim=504,8,121,10 ring=15,63,610,1 ka=595,63,30,30 ba=595,854,30,30 contoh=240,444,160,60   (tanpa megaphone)
# 390×844:   aksi=250,0,140,48 kartu=16,64,358,764 kirim=254,8,121,10 ring=15,63,360,1 ka=345,63,30,30 bi=15,798,30,30 ba=345,798,30,30 contoh=115,416,160,60   (tanpa megaphone dan lipat)
```

Setiap wilayah ditulis `x,y,lebar,tinggi` dan mengikuti kotak elemennya: bar 48px, kartu dari `16,64` sampai 16px dari tepi bawah dan kanan, aksi menempel 16px dari tepi kanan; wilayah yang tidak disebut untuk suatu ukuran memakai nilai ukuran di atasnya. `ki`, `ka`, `bi`, `ba` adalah sudut kartu kiri-atas, kanan-atas, bawah-kiri, bawah-atas.

Keadaan dengan pointer, ditekan, dan fokus keyboard ditangkap dengan mengirim event ke pratinjau publik, lalu hal yang sama ke replika:

```js
import { openPage } from "./tools/cdp.mjs";
const page = await openPage("https://reui.io/preview/base/navbar-13", { width: 1440, height: 900, wait: 2500 });
await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1079, y: 24 });   // pointer di atas Send feedback
await page.wait(600);
await page.screenshot("referensi-hover-send.png");
await page.close();   // ulangi dengan click({ x, y }) untuk ditekan dan page.key("Tab") untuk fokus keyboard
```

Pusat keempat tombol pada 1440×900: (24, 24), (1079, 24), (1227, 24), (1364, 24). Tangkapannya dinilai dengan wilayah yang sama seperti di atas, ditambah `tutup=4,4,40,40` untuk tombol tutup saat disentuh, `tutup=1,1,46,46` saat terfokus, dan untuk tombol lain sudut-sudutnya 20×14 di atas dan di bawah label (contohnya `1154,4,20,14` untuk `Collapse preview`).

Tema terang:

```bash
node tools/read-image.mjs navbar-13-light.webp thumbnail-terang.png   # thumbnail publik, diubah ke PNG
node tools/read-image.mjs navbar-13-dark.webp thumbnail-gelap.png     # pembandingnya
node tools/shot.mjs "http://localhost:4173/?theme=light&bare=1#/navbar-13" replika-terang@2x.png --size 1440x960 --scale 2
node tools/shot.mjs "http://localhost:4173/?theme=dark&bare=1#/navbar-13" replika-gelap@2x.png --size 1440x960 --scale 2
node tools/shot.mjs "https://reui.io/preview/base/navbar-13" referensi-gelap@2x.png --size 1440x960 --scale 2 --wait 2500
node tools/shrink.mjs replika-terang@2x.png replika-terang-kecil.png 1080x720        # begitu juga dua lainnya
node tools/diff.mjs thumbnail-terang.png replika-terang-kecil.png seluruh=0,0,1080,720 bar=0,0,1080,36 kartu=0,36,1080,684 teks=36,4,990,28
```

## Keterbatasan blok ini

- **Sisa selisih teks adalah cara rasteriser menggambar glyph, bukan ukuran, bobot, atau posisinya.** Ujung kata sama sampai 1px dan jumlah tinta sama sampai 5%, tetapi huruf demi huruf dalam satu kata diletakkan pada pecahan piksel yang berbeda, sehingga kotak 16px yang penuh huruf masih bernilai puluhan. Teks yang berwarna terang di atas gelap tidak bisa lebih dekat dari ini di Edge pada Windows.
- **Sudut tombol `Collapse preview` bernilai 0.02–0.06, bukan 0.** Garis dan latarnya adalah lapisan tembus pandang (cahaya halaman 15% dan 4.5%); dengan cat pekat warna yang sama sudutnya bernilai 0.40–0.51. Sisanya beberapa tingkat luma pada satu-dua piksel di lengungan dalam sudutnya, yang tidak diubah oleh radius, alfa, atau cara menggambar garis.
- **Tema terang terukur hanya sampai thumbnail.** Garis dan bidangnya pas dalam beberapa tingkat luma. Teks hitam replika 4–8% lebih ringan daripada di thumbnail untuk semua ukuran dan bobot, termasuk ikon, jadi itu sifat rasteriser thumbnail dan bukan warna: tinta labelnya diambil `#000000`, cermin label putih `#ffffff` di tema gelap, karena thumbnail paling dekat ke sana. Warna hover tema terang tidak terlihat di thumbnail dan mengikuti varian tombolnya (`--muted`).
- **Keadaan tanpa referensi**: apa yang terjadi setelah tombol tutup, `Send feedback`, dan `Submit invoice` ditekan tidak kelihatan di pratinjau (tampilannya tidak berubah), jadi ketiganya hanya melaporkan lewat `onClose`, `onSendFeedback`, dan `onSubmit`. Fokus keyboard hanya diukur pada 1440×900.
- **Nama tombol tutup untuk pembaca layar (`Close`) adalah pilihan sendiri**: tombol itu hanya berikon dan pratinjau tidak memperlihatkan teks tersembunyinya.

## Memakai bar sebagai komponen

```tsx
import { EditorActionBar } from "@/blocks/navbar-13"

<EditorActionBar title="Invoice draft" onTogglePreview={(hidden) => setPreviewHidden(hidden)}>
  {/* isi halaman editor, misalnya pratinjau dokumen */}
</EditorActionBar>
```

Tanpa `children`, area isinya menampilkan teks contoh `Content area` seperti di referensi.

| Prop | Kegunaan |
| --- | --- |
| `title` | judul dokumen setelah tombol tutup; dipotong dengan elipsis bila tidak muat |
| `children` | isi area di bawah bar |
| `labels` | mengganti sebagian atau seluruh kata bar (`close`, `feedback`, `collapse`, `show`, `submit`, `sent`) |
| `previewHidden`, `onTogglePreview` | keadaan terbuka pratinjau; tanpa `previewHidden` bar menyimpannya sendiri, dan tombolnya berbalik antara `Collapse preview` dan `Show preview` |
| `sent`, `onSubmit` | keadaan terkirim; tanpa `sent` bar menyimpannya sendiri, dan tombolnya berubah menjadi `Sent for review` yang nonaktif |
| `onSendFeedback`, `onClose` | dipanggil saat tombolnya ditekan |

Token warnanya ada di [`action-bar.css`](../src/blocks/navbar-13/action-bar.css), terbatas pada `html[data-block="navbar-13"]`.

## Yang bisa dicoba

- Arahkan kursor ke keempat tombol, lalu tekan `Tab` empat kali: ring fokus keyboard pindah dari tombol tutup ke `Submit invoice`.
- Klik `Collapse preview`: labelnya berubah menjadi `Show preview`. Klik `Submit invoice`: labelnya berubah menjadi `Sent for review` dan tombol itu tidak bisa ditekan lagi, tetapi tetap menyala saat disentuh.
- Perkecil jendela: di bawah 768px `Send feedback` hilang, di bawah 640px `Collapse preview` juga, dan tinggal `Submit invoice`.
- Buka `?theme=light#/navbar-13` untuk tema terang, dan beri `title` yang panjang untuk melihat elipsisnya.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/navbar-13/index.tsx) | `EditorActionBar`: bar, keempat tombol, area isi |
| [`action-bar.css`](../src/blocks/navbar-13/action-bar.css) | token blok untuk kedua tema, terbatas pada `html[data-block="navbar-13"]` |
