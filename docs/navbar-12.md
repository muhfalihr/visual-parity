# Navbar — Marketing Mega Menu (`navbar-12`)

Replika Prioritas #4: bilah pemasaran. Dari kiri: merek, pemisah tegak, dua menu (`Product`, `Company`) yang masing-masing membuka panel dua kolom berisi ikon, judul, dan keterangan, lalu tautan `Pricing`; di ujung kanan tombol `Get Started` yang menampilkan panah selama disentuh; di bawahnya halaman dengan kartu isian bergaris putus.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur terhadap tangkapan layar publik, tema gelap, pada enam ukuran. Angka adalah selisih luma rata-rata (0 = identik).

| Wilayah | 1440×900 | 1920×1200 | 1024×768 | 768×1024 | 640×900 | 390×844 |
| --- | --- | --- | --- | --- | --- | --- |
| Seluruh gambar | 0.034 | 0.019 | 0.054 | 0.054 | 0.074 | 0.057 |
| Halaman di bawah bar | 0.002 | 0.001 | 0.001 | 0.001 | 0.002 | 0.003 |
| Bar (48px, dengan garis bawahnya) | 0.600 | 0.450 | 0.843 | 1.124 | 1.349 | 0.948 |
| Merek (tile dan nama; diganti) | 16.169 | sama | sama | sama | sama | 17.329 |
| Menu dan tautan harga | 0.004 | sama | sama | sama | sama | 0.000 |
| Tombol `Get Started` | 0.000 | sama | sama | sama | sama | sama |
| Panel `Product` terbuka | 0.000 | 0.000 | 0.000 | 0.000 | 0.001 | 0.000 |
| Panel `Company` terbuka | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 |

Angka seluruh gambar dan bar hampir seluruhnya adalah merek yang sengaja diganti.

Tata letak: bar 48px dengan garis bawah 1px di dalamnya; tile merek 28×28 beradius 10px, 16px dari tepi kiri, nama merek 8px setelahnya; pemisah tegak 1×16px, 12px dari nama dan 12px dari menu pertama, mulai lebar 768px; pemicu menu setinggi 36px, beradius 10px, selebar teksnya ditambah 8px padding di tiap sisi, 4px, dan chevron 12px; `Pricing` dengan padding 8px; tombol 126,11×32px, 16px dari tepi kanan. Halaman: padding 16px, jarak 16px, tiga kartu 16:9 dan satu kartu 200px di bawahnya, masing-masing bergaris putus 1px. Pemisah dan nama merek muncul pada 768px dan 640px (diperiksa pada 639, 640, 700, dan 768px).

Panel: 510px lebar, `Product` 248px dan `Company` 187px tinggi, beradius 10px, garis 1px di luarnya (foreground 10%), bayangan tipis; tepi atasnya 1px di bawah bar dan tepi kirinya 1px di kiri pemicunya. Di dalamnya 4px padding, dua kolom 248px dengan jarak 4px; entri 56,44px tinggi, padding 12px, beradius 8px, ikon 16px dan teks 8px setelahnya.

### Keadaan

Keadaan ditangkap dari pratinjau publik dan dari build dengan event mouse dan tombol yang sama, lalu **seluruh halaman** dibandingkan beserta teksnya, kecuali kotak merek. Kolom terakhir adalah tangkapan yang paling buruk di ukuran itu.

| Ukuran | Tangkapan | Selisih rata-rata terbesar | Piksel yang berbeda lebih dari 3 tingkat luma |
| --- | --- | --- | --- |
| 1440×900 | 48 | 0.0019 | paling banyak 10 |
| 1920×1200 | 3 | 0.0014 | paling banyak 10 |
| 1024×768 | 3 | 0.0013 | paling banyak 10 |
| 768×1024 | 21 | 0.0013 | paling banyak 10 |
| 640×900 | 21 | 0.0023 | paling banyak 8 |
| 390×844 | 19 | 0.0029 | paling banyak 6 |

Yang ditangkap: diam dan kedua panel terbuka di enam ukuran; pointer di atas dan menekan merek, `Product`, `Company`, `Pricing`, dan `Get Started`; empat `Tab` pertama; `Space`, `ArrowDown`, dan `Escape` di kedua menu (semuanya di 1440, 768, 640, dan 390px, tanpa `Pricing` di 390px karena tertutup tombol); lalu di 1440px keempat belas entri panel yang disentuh, sebelas langkah panah dan `Tab` di dalam panel, serta `Enter` di kedua pemicu. Piksel yang tersisa adalah titik anti-aliasing tunggal di lengkung huruf dan ikon.

Teks label tetap putih saat disentuh maupun difokuskan. Entri dan pemicu yang disentuh berlatar `#262626`, dan chevron pemicu berbalik ke atas saat menunya terbuka.

**Di bawah 768px kontrol yang ditekan memudar.** Selama ditahan, pemicu, `Pricing`, entri panel, dan tombol menjadi 60% tembus, lalu kembali saat dilepas; merek tidak. Di 768px ke atas tidak ada perubahan (diperiksa pada 639, 640, 700, 767, 768, 900, 1023, dan 1024px).

**Waktu animasinya**, dibaca dari *frame* yang dilukis peramban (60 per detik) untuk referensi dan replika:

| Animasi | Referensi | Replika |
| --- | --- | --- |
| Isi tombol 229 → 185, dan kembali | 150ms, kurva bawaan Tailwind | sama |
| Label bergeser −8px | 300ms, kurva bawaan | sama |
| Panah masuk dan keluar | 300ms, kurva yang sama, dari 32px di kanan sambil memudar | sama |
| Kontrol yang ditekan di bawah 768px | 150ms, transisi kontrolnya sendiri | sama |
| Panel dibuka oleh pointer | tinta pertama ≈132ms setelah pointer tiba | ≈136ms |

Kotak tombol dicocokkan *frame* demi *frame*: ke-39 *frame* referensi yang berbeda, saat pointer masuk dan keluar, punya pasangan di replika dengan selisih 0.0. Panel bernilai 0.0 sebelum dan sesudah animasinya; di tengahnya, selama ≈350ms, selisih kotak panel paling besar 3.0, karena teks yang sedang diskalakan digambar sedikit berbeda.

Jalur keyboard-nya dibaca lebih dulu dengan dua urutan tombol, bersama-sama 42 langkah dari `Tab` pertama sampai `Tab` terakhir di 1440×900; referensi dan replika sama di setiap langkah: `Tab` memfokuskan `Product`; `Space`, `Enter`, atau `ArrowDown` membuka menunya dan langsung memfokuskan entri pertama; panah dan `Tab` berpindah antar entri *per baris* (Individuals, LLCs, Freelancers, Investors, …) dan panah berputar di ujung; `Escape` menutup dan fokus kembali ke pemicunya; `Tab` dari pemicu pergi ke `Company`, lalu `Pricing`; di `Pricing` panah kiri membawa fokus ke `Company`. Menu yang dibuka dengan klik meninggalkan fokus di pemicunya sampai `Tab` ditekan, juga sama di keduanya. `Enter` di entri, `Pricing`, atau `Get Started` tidak mengubah tampilan.

`Enter` harus dikirim dengan karakternya (`text: "\r"` pada event `keyDown`); tanpa itu tombol asli tidak terpicu.

### Tipografi

Hurufnya Inter, dengan langkah ukuran yang biasa:

| Teks | Ukuran | Bobot | Lain-lain |
| --- | --- | --- | --- |
| Label bar (`Product`, `Company`, `Pricing`) | 14px | 500 | tinggi baris 20px, putih |
| Nama merek | 14px | 600 | tinggi baris 1 |
| Label tombol | 14px | 500 | tinggi baris 20px (bawaan primitif `Button`) |
| Judul entri | 14px | 500 | tinggi baris 1 |
| Keterangan entri | 12px | 400 | tinggi baris 20px, `#a1a1a1` |

Versi pertama blok ini memakai Geist dengan ukuran pecahan (14.4px, 14.25px, 12.4px) yang dicocokkan ke lebar katanya. Panelnya waktu itu berhenti di 4.163 dan `Get Started` di 2.066, dan sisanya disangka cara peramban menggambar huruf. Penyebabnya jenis hurufnya.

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

# w dan h adalah lebar dan tinggi ukurannya
node tools/diff.mjs referensi-1440x900.png replika-1440x900.png seluruh=0,0,1440,900 halaman=0,48,1440,852 bar=0,0,1440,48 merek=14,8,80,32 menu=94,0,266,48 tombol=1290,0,150,48
# ukuran lain: seluruh=0,0,w,h halaman=0,48,w,h-48 bar=0,0,w,48 tombol=w-150,0,150,48
# 640×900: menu=94,0,246,48     390×844: merek=14,8,32,32 menu=55,0,185,48
```

Setiap wilayah ditulis `x,y,lebar,tinggi`. Nama merek fiktifnya selebar wordmark referensi (31,42px), jadi tidak ada wilayah yang perlu digeser.

Panel terbuka (klik pemicunya, lalu pointer di halaman):

```bash
# 1440×900 dan 768×1024
node tools/diff.mjs referensi-product.png replika-product.png panel=107,48,510,250
node tools/diff.mjs referensi-company.png replika-company.png panel=195,48,510,190
# 640×900: panel=94,48,510,250 dan panel=126,48,510,190
# 390×844: panel=4,48,382,250 dan panel=4,48,382,190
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

Pusat kontrol pada 1440×900 di referensi: tile merek (30, 24), `Product` (145, 24), `Company` (239, 24), `Pricing` (328, 24), `Get Started` (1360, 24); pointer "di halaman" diletakkan di (720, 675), dan di panel pada (300, 80) serta (300, 200). Titik-titik itu sama di replika. Di 640px: `Product` (132, 24), `Company` (225, 24), `Pricing` (316, 24), `Get Started` (561, 24); di 390px: `Product` (96, 24), `Company` (187, 24), `Get Started` (311, 24).

Keadaan dinilai pada seluruh halaman di luar kotak merek (`14,8,80,32`; di 390px `14,8,36,32`): selisih luma rata-ratanya, dan banyaknya piksel yang berbeda lebih dari 3 tingkat.

Entri yang disentuh: buka menu dengan klik pemicunya, letakkan pointer di ujung kanan tiap entri (kolom pertama x = 345, kolom kedua x = 597; y = 82, 142, 203, 263); untuk `Company` tambahkan 89px ke kedua x dan pakai tiga baris pertama.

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

- **Mereknya diganti.** Logo dan wordmark referensi tidak direplika: tile 28px memakai `BoltIcon`, dan namanya "Kura", nama karangan yang dipilih karena lebarnya sama dengan wordmark referensi. Dengan `brand` lain yang lebih lebar atau lebih sempit, menu dan panel ikut bergeser. Kotak merek (16.169) adalah penggantian itu, bukan kesalahan tata letak.
- **Tema terang hanya terukur sampai warna bidangnya**, dari thumbnail yang berasal dari versi lebih lama blok ini (bar letaknya berbeda, kartunya pekat). Tata letak, garis, hover, dan fokusnya di tema terang mengikuti primitif dan tidak diberi angka.
- **Di bawah 640px tautan `Pricing` terletak di bawah tombol.** Referensi membiarkan tautan itu di tempatnya, tersembunyi di bawah `Get Started` tetapi tetap dilalui `Tab` (ring fokusnya kelihatan melingkari tombol). Replika mengulang kejadian itu apa adanya, termasuk urutan `Tab`-nya; dengan lebih dari satu tautan, tautan-tautan itu bertumpuk di tempat yang sama.
- **Yang tidak terukur:** animasi panel dibaca saat pointer beristirahat di pemicunya, bukan saat dibuka dengan klik; nama untuk pembaca layar dan keadaan `aria` tidak dibandingkan, sebab pratinjau hanya dibaca sebagai piksel; dan entri yang keterangannya panjang sehingga terbungkus ke baris kedua tidak ada di referensi pada ukuran yang ditangkap. Entri replika tumbuh mengikuti keterangannya, tetapi itu tidak terukur.
- **Teks panel berbeda sedikit selama panel membuka dan menutup** (kotak panel paling besar 3.0, ≈350ms); begitu animasinya selesai nilainya 0.0.
- **Tinggi entri adalah pecahan** (56,4375px): angka yang membuat keempat barisnya jatuh di piksel yang sama dengan referensi.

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
| `brand` | nama di samping tile; tersembunyi di bawah 640px (bawaan `Kura`) |
| `menus` | menu-menu dan panelnya: tiap menu punya `label` dan `columns`, tiap kolom adalah daftar entri `title`, `description`, `icon`, dan `href` pilihan |
| `links` | tautan polos setelah menu (bawaan `Pricing`) |
| `action` | label tombol di ujung kanan (bawaan `Get Started`) |
| `children` | isi halaman di bawah bar |
| `onNavigate` | dipanggil dengan `{ label, href }` saat sebuah entri, tautan, atau tombol diaktifkan |

Kolom-kolom ditata berdampingan dari kiri; setiap kolom selebar entri referensi (248px), dan di layar sempit kolom terakhir terpotong, bukan teksnya yang dipadatkan. Keyboard melewati entri baris demi baris. Token warnanya ada di [`marketing-navbar.css`](../src/blocks/navbar-12/marketing-navbar.css), terbatas pada `html[data-block="navbar-12"]`.

## Yang bisa dicoba

- Arahkan kursor ke `Get Started`: labelnya bergeser dan panah masuk dari tepi kanan. Tekan `Tab` empat kali: ring fokus pindah dari `Product` ke tombol, dan tombol tidak menampilkan panah. Di bawah 768px, tahan sebuah kontrol: ia memudar selama ditekan.
- Sentuh atau klik `Product` dan `Company`: panelnya membuka dua kolom entri, chevron pemicunya berbalik. Arahkan kursor ke entri-entri, lalu tekan `Escape`.
- Tekan `Tab`, lalu `Space`, `Enter`, atau `ArrowDown`: panel terbuka dan entri pertamanya tersorot. Pindah antar entri dengan tombol panah, tekan `Escape` untuk kembali ke pemicunya.
- Perkecil jendela: di bawah 768px pemisah tegak hilang dan kartu bertumpuk; di bawah 640px nama merek hilang dan panel dikempit ke tepi layar dengan kolom keduanya terpotong.
- Buka `?theme=light#/navbar-12` untuk tema terang.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/navbar-12/index.tsx) | `MarketingNavbar`: bar, menu dan panelnya, tombol berpanah, halaman kartu isian |
| [`marketing-navbar.css`](../src/blocks/navbar-12/marketing-navbar.css) | token blok untuk kedua tema, terbatas pada `html[data-block="navbar-12"]` |
