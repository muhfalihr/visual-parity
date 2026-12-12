# Auth — Invite-Only Sign-In (`auth-19`)

Replika #5, blok pertama dari [antrean proyek dashboard](../README.md#antrean): halaman masuk workspace berbasis undangan. Di atas: logo, nama merek, dan tautan minta undangan. Di tengah: kartu berisi judul, dua tombol penyedia login, pemisah bertuliskan `or`, kolom email kerja, dan tombol kirim tautan masuk. Di bawah kartu: catatan persetujuan syarat.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur terhadap tangkapan layar publik, tema gelap, pada enam ukuran. Angka adalah selisih luma rata-rata (0 = identik). Wilayahnya mengikuti kotak elemennya dan bisa diulang dengan perintah di bawah.

| Wilayah | 1440×900 | 1920×1200 | 1024×768 | 768×1024 | 640×900 | 390×844 |
| --- | --- | --- | --- | --- | --- | --- |
| Seluruh gambar | 0.582 | 0.328 | 0.959 | 0.960 | 1.326 | 2.167 |
| Seluruh gambar tanpa kotak yang diganti | 0.469 | 0.263 | 0.776 | 0.776 | 1.081 | 1.832 |
| Header: pertanyaan dan `Request invite` | 7.041 | 7.041 | 7.041 | 7.041 | 7.041 | 4.757 |
| Judul `Welcome back` | 5.870 | 5.870 | 5.870 | 5.870 | 5.870 | 5.870 |
| Deskripsi | 6.961 | 6.961 | 6.961 | 6.961 | 6.961 | 8.681 |
| Bingkai tombol penyedia pertama | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 |
| Label tombol penyedia pertama | 3.675 | 3.675 | 3.675 | 3.675 | 3.675 | 3.973 |
| Bingkai tombol penyedia kedua | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 |
| Label tombol penyedia kedua | 2.912 | 2.912 | 2.912 | 2.912 | 2.912 | 2.892 |
| Pemisah dengan kata `or` | 0.038 | 0.038 | 0.038 | 0.038 | 0.038 | 0.038 |
| Label `Work email` | 7.622 | 7.622 | 7.622 | 7.622 | 7.622 | 7.622 |
| Kolom email (bingkai, ikon, teksnya) | 3.030 | 3.030 | 3.030 | 3.030 | 3.732 | 3.776 |
| Tombol `Continue with email` | 2.696 | 2.696 | 2.696 | 2.696 | 2.696 | 2.727 |
| Catatan kaki, bagian sebelum nama merek | 7.330 | 7.330 | 7.330 | 7.330 | 7.330 | 7.322 |
| Catatan kaki, bagian setelah nama merek | 10.854 | 10.854 | 10.854 | 10.854 | 10.854 | 11.002 |
| Ring kartu (atas, bawah, kiri, kanan) | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 | 0.000 |

Cara membacanya:

- **Seluruh gambar** memuat logo, nama merek, dan dua logo penyedia yang diganti, dan itulah hampir seluruh angkanya. Baris kedua adalah halaman yang sama dengan kotak-kotak itu ditinggalkan.
- **Semua bingkai identik**: ring kartu dan bingkai kedua tombol penyedia 0.000 pada enam ukuran, pemisah 0.038. Warnanya sama sampai tingkat luma: halaman `#0a0a0a`, kartu `#171717`, ring kartu `#212121`, garis tombol penyedia `#393939`, isi tombol penyedia `#212121`, garis kolom email `#424242`, pemisah `#2e2e2e`, tombol primer `#e5e5e5`.
- **Catatan kaki bernilai tinggi karena digeser**, bukan karena teksnya berbeda. Nama fiktif di dalam kalimat itu (`Acme`) 6px lebih lebar daripada nama di referensinya, sehingga kalimat yang dipusatkan itu 348px lebar bukan 344px: kata-kata sebelum nama bergeser 2px ke kiri, sesudahnya 2–3px ke kanan. Kedua bagiannya karena itu dinilai terpisah, dengan geseran bulat yang paling pas (2px). Bagian kanan tetap paling tinggi dari semua kotak teks (10.9), karena kata-katanya tidak bergeser sama jauh dan satu geseran bulat tidak bisa menyeleraskan semuanya. Kata demi kata lebarnya sama sampai 1px (`continuing,` 64 terhadap 63, `you` 21 terhadap 22, `Terms` 37, `Privacy Policy` 84) dan jumlah tintanya 0.98–1.02.
- **Sisa selisih teks adalah cara rasteriser menggambar glyph**, seperti di blok-blok sebelumnya (lihat [Keterbatasan](../README.md#keterbatasan)). Ujung kata sama sampai 1px: judul `Welcome` 105px dan `back` 56px persis, label `Continue` 62, `with` 29–30, `Google` 49, `GitHub` 47, `or` di kolom 714–726 di keduanya, dan dua garis pemisahnya sama panjang. Ikon panah (kolom 784–795) dan ikon surat (kolom 558–572) identik sampai jumlah tintanya (1.000). Jumlah tinta replika terhadap referensi 0.97–1.06.

Tata letak cocok sampai piksel pada enam ukuran. Header setinggi 80px (72px di bawah 640px) dengan jarak tepi 40px di atas 1024px, 32px di atas 640px, dan 20px di bawahnya; petak logo 32px beradius 10px. Kartu 416px lebar dan 435px tinggi (350×423 di 390px), beradius 14px dengan ring 1px, berisi 36px kiri-kanan di atas 640px dan 28px di bawahnya; di 1440×900 kartu berdiri di `512–928 × 250.5–685.5`. Di dalamnya dari atas: judul (kotak baris 32px), deskripsi dua baris (20px per baris), 44px, dua tombol 344×32px dengan jarak 12px, 31px, pemisah 1px dengan `or` di tengahnya, 32px, label (kotak baris 14px), 8px, kolom email 32px, 20px, tombol primer 32px. Catatan kaki 24px di bawah kartu.

### Keadaan

Keadaan juga ditangkap dari pratinjau publik (hanya event mouse, tombol `Tab`, dan teks yang diketik yang dikirim, lalu pikselnya dibaca), jadi keduanya terukur, pada 1440×900. Setiap keadaan dinilai sebagai *perubahan* terhadap tangkapan diamnya, dan perubahan referensi dibandingkan dengan perubahan replika di kotak kontrolnya (perubahan di atas 24 tingkat luma dipotong, supaya derau rasteriser pada teks tidak ikut dihitung):

| Keadaan | Perubahan di referensi | Perubahan di replika | Perubahan referensi terhadap perubahan replika |
| --- | --- | --- | --- |
| Pointer di tombol penyedia pertama | 4.31 | 4.31 | 0.111 |
| Pointer di tombol penyedia kedua | 4.32 | 4.35 | 0.107 |
| Pointer di tombol `Continue with email` | 30.81 | 30.79 | 0.270 |
| Pointer di `Request invite` | 4.18 | 4.22 | 0.005 |
| Pointer di `Terms` | 1.81 | 1.80 | 0.846 (digeser 3px) |
| Pointer di `Privacy Policy` | 2.06 | 2.09 | 1.054 (digeser 3px) |
| Kolom email difokuskan dengan pointer | 8.54 | 8.57 | 0.003 |
| Kolom email terisi | 14.64 | 15.15 | 0.520 |
| Tombol penyedia pertama ditahan | 11.27 | 11.78 | 0.436 |
| Tombol `Continue with email` ditahan | 41.68 | 41.71 | 0.313 |
| Tab 1: `Request invite` | 11.77 | 11.88 | 0.232 |
| Tab 2: tombol penyedia pertama | 6.63 | 6.63 | 0.000 |
| Tab 3: tombol penyedia kedua | 6.63 | 6.63 | 0.000 |
| Tab 4: kolom email | 8.54 | 8.57 | 0.003 |
| Tab 5: `Continue with email` | 9.16 | 9.16 | 0.000 |
| Tab 6: `Terms` | 9.96 | 9.29 | 0.897 (digeser 3px) |

Yang terbaca dari sana:

- **Disentuh**, isi tombol penyedia berubah dari `#212121` menjadi `#282828` dan tombol primer dari `#e5e5e5` menjadi `#bbbbbb`. `Request invite` mendapat garis bawah 4px di bawah garis dasarnya. `Terms` dan `Privacy Policy` meredup dari `#fafafa` menjadi `#e5e5e5`, garis bawahnya ikut meredup di tempat yang sama.
- **Ditahan**, label kedua tombol turun 1px (`translate-y-px`), isiannya sama seperti saat disentuh.
- **Fokus keyboard**: tombol dan kolom email mendapat ring 3px setengah tembus dengan garis 1px berwarna ring di tepinya; pada tombol penyedia dan tombol primer perubahannya identik (0.000). `Request invite` (sebuah tombol bertepi transparan 1px, radius 10px) mendapat hal yang sama: ring di baris 26–28 dan 51–53, garis `#737373` di baris 29 dan 50, sama dengan referensinya. `Terms` dan `Privacy Policy` (tautan di dalam kalimat) mendapat *outline* 2px setengah tembus warna ring yang mengikuti kotak 15px di sekeliling katanya (baris 710–711 dan 727–728 di keduanya) dan menggantikan garis bawahnya. Di referensi garis itu sedikit lebih tebal: masih ada satu garis samar `#101010` di luarnya (baris 709 dan 729) dan kotaknya 1px lebih lebar di sisi kanan. Itulah sisa nilai Tab 6, dan tidak dikejar.
- **Kolom email** menunjukkan ring yang sama baik difokuskan dengan pointer maupun dengan keyboard.
- **Urutan `Tab`**: `Request invite`, tombol penyedia pertama, kedua, kolom email, tombol kirim, `Terms`, `Privacy Policy`.
- **Teks yang diketik** sama lebarnya (`maya@company.com` 143px terhadap 144px); selisihnya yang tersisa adalah kedipan kursor.
- **Setelah dikirim tidak muncul apa pun.** Dengan kolom sudah terisi, satu-satunya perubahan setelah tombolnya diklik adalah fokus meninggalkan kolom email dan isi tombol berubah seperti saat disentuh: 12.685 piksel, semuanya di dalam `545–894 × 567–652` (replika 12.670, batas yang sama). Tiga detik berikutnya pratinjau tidak melukis apa pun lagi, dan replika sama.

### Waktu transisi

Dibaca dari *frame* yang dilukis peramban (60 per detik) setelah pointer masuk. Nilai sampelnya adalah luma rata-rata bidang datar di dalam tombol, jadi isiannya:

| *Frame* ke | Penyedia: waktu, luma di referensi | di replika | Primer: waktu, luma di referensi | di replika |
| --- | --- | --- | --- | --- |
| 1 | 12ms, 33 | 20ms, 33 | 6ms, 229 | 11ms, 229 |
| 2 | 29ms, 33 | 53ms, 34 | 23ms, 227 | 28ms, 227 |
| 3 | 62ms, 36 | 70ms, 36 | 56ms, 210 | 61ms, 210 |
| 4 | 79ms, 38 | 86ms, 38 | 73ms, 201 | 78ms, 201 |
| 5 | 96ms, 39 | 103ms, 39 | 90ms, 193 | 94ms, 193 |
| 6 | 112ms, 40 | 120ms, 40 | 106ms, 191 | 111ms, 191 |
| 7 | 129ms, 40 | 136ms, 40 | 123ms, 189 | 128ms, 189 |
| 8 | 146ms, 40 | 153ms, 40 | 140ms, 187 | 144ms, 187 |
| 9 | 162ms, 40 | 170ms, 40 | 156ms, 187 | 161ms, 187 |

Nilainya sama satu per satu dan nilai terakhirnya tercapai pada ±140ms di kedua halaman: kurva transisi 150ms bawaan `Button`. Di jalan pulang (pointer pergi pada 407ms di kedua rekaman) tombol penyedia kembali 40 → 37 → 35 → 34 → 33 dalam 105–114ms berikutnya di keduanya, dan tombol primer 187 → 189 → 206 → 216 → 222 → 225 → 227 → 229 di referensi; di replika satu *frame*-nya jatuh di antara dua nilai itu (194) dan sisanya sama. Selisih tetap 5–8ms antarkedua rekaman berasal dari waktu pengiriman perintahnya. Garis bawah `Request invite` sudah utuh di *frame* pertama (6ms di referensi, 19ms di replika) dan hilang di *frame* pertama setelah pointer pergi: tidak ada transisi.

### Tipografi

Ukuran referensi pecahan dan tidak berubah menurut lebar jendela (390 sampai 1920px menghasilkan jarak kata yang sama).

| Teks | Ukuran | Bobot | Lain-lain |
| --- | --- | --- | --- |
| Judul | 24.6px | 550 | tracking −0.6px, tinggi baris 32px |
| Deskripsi | 14.66px | 385 | tinggi baris 20px |
| Pertanyaan di header | 14.66px | 375 | tersembunyi di bawah 640px |
| `Request invite` | 14.25px | 500 | warna primer |
| Label kedua tombol | 14.25px | 500 | tinggi baris 20px |
| Label `Work email` | 14.25px | 500 | tinggi baris 14px |
| Teks dan placeholder kolom email | 14.66px (16.75px di bawah 768px) | 400 | |
| `or` | 12.375px | 400 | tinggi baris 16px, setengah piksel di bawah tengah garis |
| Catatan kaki | 12.625px | 375 | tinggi baris 20px; tautannya warna teks, digarisbawahi 4px |
| Nama merek | 16px | 600 | diganti |

### Tema terang

Tema terang tidak punya tangkapan berukuran penuh, hanya thumbnail publik 1080×720, yaitu tangkapan 1440×960 pada skala 2 yang diperkecil. `tools/shrink.mjs` mengulang pengecilannya, dan replika tema gelap yang diperkecil bernilai 0.641 terhadap thumbnail gelap: itulah biaya pengecilannya sendiri.

| Wilayah thumbnail | Replika gelap terhadap thumbnail gelap | Replika terang terhadap thumbnail terang |
| --- | --- | --- |
| Seluruh gambar | 0.641 | 0.578 |
| Kartu | 2.579 | 2.382 |
| Ring kartu, sisi atas | 1.237 | 0.872 |
| Ring kartu, sisi kiri | 0.875 | 1.125 |
| Garis atas tombol penyedia | 0.920 | 1.407 |
| Pemisah | 1.590 | 1.567 |
| Garis atas kolom email | 2.410 | 0.694 |
| Bidang tombol primer | 5.819 | 6.582 |
| Petak logo | 23.999 | 25.204 |

Tema terang sama dekatnya dengan thumbnailnya seperti tema gelap dengan thumbnailnya. Di kolom yang menembus kartu, tiap garisannya (`#eeeeee` terhadap `#efefef` pada ring kartu dan garis kolom, pemisah `#f1f1f1` di keduanya) selisihnya 1–2 tingkat luma. Petak logo dan nama merek adalah isi yang diganti. Warnanya adalah netral terang bawaan pustaka: halaman dan kartu putih, primer `#171717`, teks redup `#737373`, garis `#e5e5e5`.

Thumbnail memperlihatkan versi blok yang lebih lama: deskripsinya patah setelah `receive a`, bukan setelah `secure`. Karena itu teksnya tidak dibandingkan, hanya garis dan bidangnya.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari pratinjau publik `reui.io/preview/base/auth-19`, tema gelap, pada ukuran-ukuran di atas, lalu:

```bash
npm run build && npm run preview
node tools/shot.mjs "http://localhost:4173/?theme=dark&bare=1#/auth-19" replika-1440x900.png --size 1440x900   # begitu juga ukuran lainnya

# 1440×900
node tools/diff.mjs referensi-1440x900.png replika-1440x900.png \
  header=1100,20,340,44 judul=540,286,200,34 deskripsi=540,322,360,44 \
  penyedia1=546,404,88,40 penyedia1-label=656,404,240,40 penyedia2=546,448,88,40 penyedia2-label=656,448,240,40 \
  pemisah=546,502,346,24 label=546,542,120,22 kolom=546,566,346,38 kirim=546,620,346,34 \
  catatan-a=544,707,160,26@-2,0 catatan-b=744,707,150,26@2,0 \
  ring-atas=500,246,440,6 ring-bawah=500,686,440,6 ring-kiri=508,300,4,120 ring-kanan=928,300,4,120 seluruh=0,0,1440,900
```

Setiap wilayah ditulis `x,y,lebar,tinggi` dan mengikuti kotak elemennya. `@-2,0` dan `@2,0` membandingkan kedua bagian catatan kaki dengan wilayah yang sama yang digeser, karena nama di dalam kalimat itu lebih lebar. `penyedia1` dan `penyedia2` adalah sisi kiri tombolnya tanpa logo; `ring-*` adalah sisi-sisi ring kartu.

Wilayah kartu sama pada ukuran lain, hanya digeser: +240,+150 di 1920×1200; −208,−66 di 1024×768; −336,+62 di 768×1024; −400,0 di 640×900. `header` selalu `lebar_jendela−340,20,340,44`.

390×844 berbeda: pertanyaan di header tersembunyi dan kartu lebih sempit.

```bash
node tools/diff.mjs referensi-390x844.png replika-390x844.png \
  header=250,16,140,44 judul=28,256,200,34 deskripsi=28,292,340,46 \
  penyedia1=24,370,60,42 penyedia1-label=150,370,200,42 penyedia2=24,414,60,42 penyedia2-label=150,414,200,42 \
  pemisah=24,468,342,24 label=24,508,120,22 kolom=24,530,342,38 kirim=24,583,342,34 \
  catatan-a=18,669,160,26@-2,0 catatan-b=218,669,150,26@2,0 ring-kiri=18,300,3,120 ring-kanan=369,300,3,120 seluruh=0,0,390,844
```

Keadaan ditangkap dengan mengirim event ke pratinjau publik, lalu hal yang sama ke replika:

```js
import { openPage } from "./tools/cdp.mjs";
const page = await openPage("https://reui.io/preview/base/auth-19", { width: 1440, height: 900, wait: 2500 });
await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 719, y: 423 });   // pointer di atas tombol penyedia pertama
await page.wait(450);
await page.screenshot("referensi-hover-penyedia1.png");
await page.close();   // ulangi dengan type: "mousePressed" untuk ditahan, page.key("Tab") untuk fokus keyboard,
                      // page.click({ x: 719, y: 586 }) lalu page.send("Input.insertText", { text: "…" }) untuk kolom terisi
```

Pusat kontrol pada 1440×900: `Request invite` (1351, 41), tombol penyedia (719, 423) dan (719, 467), kolom email (719, 586), tombol kirim (719, 637), `Terms` (764, 721), `Privacy Policy` (850, 721). Tangkapannya dinilai sebagai perubahan terhadap tangkapan diam di kotak kontrolnya: `invite=1294,20,124,40`, `penyedia1=544,402,350,44`, `penyedia2=544,446,350,44`, `kolom=544,562,350,42`, `kirim=544,616,350,38`, `terms=740,704,52,32`, `privacy=796,704,104,32`; untuk dua yang terakhir kotak replika digeser 3px ke kanan.

Tema terang:

```bash
node tools/read-image.mjs auth-19-light.webp thumbnail-terang.png   # thumbnail publik, diubah ke PNG
node tools/read-image.mjs auth-19-dark.webp thumbnail-gelap.png     # pembandingnya
node tools/shot.mjs "http://localhost:4173/?theme=light&bare=1#/auth-19" replika-terang@2x.png --size 1440x960 --scale 2
node tools/shot.mjs "http://localhost:4173/?theme=dark&bare=1#/auth-19" replika-gelap@2x.png --size 1440x960 --scale 2
node tools/shrink.mjs replika-terang@2x.png replika-terang-kecil.png 1080x720        # begitu juga yang gelap
node tools/diff.mjs thumbnail-terang.png replika-terang-kecil.png seluruh=0,0,1080,720 kartu=383,210,315,328 \
  ring-atas=383,206,315,8 ring-kiri=380,240,8,60 penyedia=411,325,258,9 pemisah=411,405,258,7 kolom=411,447,258,7 kirim=430,494,220,16 petak=28,16,28,30
```

Pembandingnya adalah perintah yang sama dengan `thumbnail-gelap.png` dan `replika-gelap-kecil.png`.

## Keterbatasan blok ini

- **Sisa selisih teks adalah cara rasteriser menggambar glyph, bukan ukuran, bobot, atau posisinya** (lihat [Keterbatasan](../README.md#keterbatasan)). Kotak yang penuh huruf masih bernilai 3–8; kotak yang juga memuat bingkai atau bidang datar lebih rendah.
- **Ada isi yang sengaja diganti.** Logo dan nama merek referensi tidak direplika: petak 32px memakai `BoltIcon` dan nama fiktif `Acme`, yang di header 44px lebar terhadap 33px. Logo Google dan GitHub diganti ikon netral Lucide (`Globe`, `CodeXml`) di kotak 16px yang sama. Nama di dalam kalimat catatan kaki juga `Acme`, sehingga kalimat itu 4px lebih lebar dan dibanding digeser.
- **Tema terang terukur hanya sampai thumbnail**, dan thumbnailnya menampilkan versi blok yang lebih lama (letak patah baris deskripsinya berbeda). Garis dan bidangnya pas sampai 1–2 tingkat luma; teks dan warna hover tema terang tidak terbaca dari sana, jadi warna hover mengikuti varian tombolnya.
- **Tidak ada keadaan setelah mengirim.** Pratinjau tidak menunjukkan perubahan apa pun setelah tombol kirim ditekan (tidak ada *spinner*, pesan, atau halaman lain), jadi replika hanya melaporkan lewat `onSignIn`. Keadaan *loading* atau pesan kesalahan adalah pilihan pemakai komponennya.
- **`Request invite` dibuat tombol, bukan jangkar**, karena di pratinjau tidak terlihat ke mana ia menuju; dua tautan di catatan kaki adalah jangkar dengan `href` (bawaan `#terms` dan `#privacy`) yang kliknya dicegah dan dilaporkan lewat `onSignIn`.
- **Fokus keyboard dan keadaan pointer hanya diukur pada 1440×900.**

## Memakai halaman sebagai komponen

```tsx
import { WorkspaceSignIn } from "@/blocks/auth-19"

<WorkspaceSignIn
  brand="Acme"
  providers={[
    { id: "google", label: "Continue with Google", icon: GlobeIcon },
  ]}
  onSignIn={(target) => {
    if (target.kind === "email") sendSignInLink(target.email)
    else if (target.kind === "provider") redirectToProvider(target.provider)
  }}
/>
```

| Prop | Kegunaan |
| --- | --- |
| `brand` | nama di samping petak logo di header dan di dalam kalimat catatan kaki (bawaan `Acme`) |
| `title`, `description` | judul kartu dan kalimat di bawahnya |
| `providers` | tombol penyedia dari atas ke bawah: `id`, `label` utuh, dan `icon` (Lucide) sebelum labelnya |
| `emailLabel`, `emailPlaceholder`, `submitLabel` | label kolom, placeholder-nya, dan tulisan tombol kirim |
| `dividerLabel` | kata di tengah pemisah |
| `invitePrompt`, `inviteAction` | pertanyaan dan tautan di kanan header; pertanyaannya tersembunyi di bawah 640px |
| `termsLabel`, `privacyLabel` | tulisan kedua tautan di catatan kaki |
| `termsHref`, `privacyHref` | `href` kedua jangkar itu; kliknya tetap dilaporkan lewat `onSignIn` dan tidak menavigasi |
| `onSignIn` | dipanggil dengan `{ kind: "provider", provider }`, `{ kind: "email", email }`, atau `{ kind: "invite" | "terms" | "privacy" }` |

Isi kolom email disimpan komponen sendiri; formulir memakai `type="email"`, jadi peramban memvalidasi alamatnya sebelum `onSignIn` terpanggil. Tidak ada yang ditulis ke `localStorage`.

Token warnanya ada di [`sign-in.css`](../src/blocks/auth-19/sign-in.css), terbatas pada `html[data-block="auth-19"]`.

## Yang bisa dicoba

- Tekan `Tab` tujuh kali: ring fokus pindah dari `Request invite` ke `Privacy Policy`; di `Terms` garis bawahnya digantikan garis luar.
- Arahkan kursor ke `Request invite`: garis bawah muncul. Ke `Terms`: tulisannya meredup. Ke tombol: latarnya berubah dalam 150ms, dan saat ditahan labelnya turun 1px.
- Ketik di kolom email lalu tekan `Enter`: tidak ada yang berubah di halaman, seperti di pratinjau; pasang `onSignIn` untuk menerima alamatnya.
- Perkecil jendela: di bawah 1024px tepi header 32px, di bawah 768px teks kolom email lebih besar, di bawah 640px pertanyaan di header hilang dan kartu memakai tepi halaman dengan isi 28px.
- Buka `?theme=light#/auth-19` untuk tema terang.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/auth-19/index.tsx) | `WorkspaceSignIn`: header, kartu dengan tombol penyedia, pemisah, formulir email, catatan kaki |
| [`sign-in.css`](../src/blocks/auth-19/sign-in.css) | token blok untuk kedua tema, terbatas pada `html[data-block="auth-19"]` |
