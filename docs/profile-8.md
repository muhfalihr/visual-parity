# Billing Settings (`profile-8`)

Halaman tagihan sebuah ruang kerja: peringatan bahwa perpanjangan tertahan, paket dan pemakaiannya, data penagihan dengan tooltip, dan riwayat faktur. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/profile-8) saja. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

Yang ditiru adalah desain dan perilaku tampilannya. Di referensi semua tombol dan nomor faktur hanya berubah warna saat disentuh; tidak ada yang membuka dialog atau mengubah data. Di replika setiap tombol memanggil satu callback, dan logikanya diisi oleh aplikasi yang memakainya.

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi.

Nama contoh di referensi diganti (lihat [keterbatasan](#keterbatasan-blok-ini)). "Apa adanya" membandingkan halaman seperti yang tampil. "Nama dikembalikan" menaruh kembali nama referensi ke halaman replika sesaat sebelum gambar diambil, hanya untuk pengukuran.

| Jendela | Apa adanya | Nama dikembalikan | Piksel berselisih > 24 tingkat |
| --- | ---: | ---: | ---: |
| 1920×1720 | 0.065 | 0.001 | 2 |
| 1440×1720 | 0.086 | 0.001 | 2 |
| 1024×1720 | 0.121 | 0.002 | 2 |
| 768×1720 | 0.161 | 0.002 | 2 |
| 640×1820 | 0.183 | 0.002 | 3 |
| 390×2520 | 0.310 | 0.002 | 4 |

Piksel yang tersisa adalah piksel tunggal di tepi huruf. Di 1440 ada 31 yang berselisih lebih dari 10 tingkat, tersebar di 11 tempat.

| Wilayah di 1440×1720, nama dikembalikan | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Judul dan keterangan | 336,48,400,50 | 0.001 |
| Back to profile | 964,57,140,32 | 0.000 |
| Peringatan | 336,138,768,84 | 0.029 |
| Judul Plan | 336,262,250,45 | 0.002 |
| Ubin ikon paket | 356,343,50,52 | 0.025 |
| Growth, harga, keterangan | 418,345,380,110 | 0.001 |
| Tanggal, status, dan pemilik | 886,346,216,148 | 0.000 |
| Kaki kartu paket | 336,513,768,53 | 0.005 |
| Pemakaian | 336,582,768,124 | 0.002 |
| Kaki kartu pemakaian | 336,706,768,53 | 0.005 |
| Edit details | 997,808,107,28 | 0.003 |
| Billing Details | 336,864,768,319 | 0.000 |
| Download all | 990,1232,114,28 | 0.000 |
| Kepala tabel faktur | 336,1288,768,41 | 0.000 |
| Baris faktur | 336,1329,768,269 | 0.001 |
| Sudut kartu | 334,325,16,16 | 0.000 |

Isi halaman paling lebar 768. Bantalannya 16 piksel di bawah 640, 32 dari 640, dan 48 dari 768. Jarak antarbagian 40, antara judul bagian dan kartunya 20, antara kartu paket dan pemakaian 16. Kartu beradius 14, ubin ikon 10 dengan ukuran 42 dan 36. Lebar kolom tabel faktur 22, 22, 18, 14, 16, dan 8 persen, dengan lebar paling kecil 672; di bawah itu tabelnya digulir ke samping.

| Lebar jendela | Yang berubah |
| ---: | --- |
| 480 | baris Billing Details dari bertumpuk menjadi berdampingan; patokannya lebar kartu (448), bukan jendela |
| 640 | kepala bagian, peringatan, dan kaki kartu menjadi sebaris; pemakaian menjadi tiga kolom |
| 768 | tanggal, status, dan pemilik pindah ke kanan paket |

### Keadaan

105 tangkapan dinilai per piksel dengan nama dikembalikan: 6 ukuran, 13 lebar di sekitar titik patah, 37 keadaan pointer, 30 langkah keyboard, dan 19 keadaan halaman sempit.

| Kelompok | Jumlah | Luma seluruh gambar, tertinggi | Piksel > 24 |
| --- | ---: | ---: | ---: |
| Pointer di atas, menekan, dan melepas di 1440 | 37 | 0.001 | 2 |
| Keyboard di 1440 | 30 | 0.001 | 2 |
| Halaman sempit: gulir, tooltip, tombol ditekan, keyboard | 19 | 0.002 | 2–4 |
| Titik patah, di luar 480–540 | 6 | 0.002 | 2–4 |
| Lebar 480–540 | 7 | 0.010 | 59–286 |

Di lebar 480 sampai 540 nilai yang panjang dipotong dengan elipsis, dan teks yang dipotong itu mulai sepersekian piksel di samping referensi. Titik potong dan patah barisnya sama.

| Tooltip | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Billing contact | 351,806,240,82 | 0.000 |
| Region | 302,984,240,62 | 0.001 |
| Payment method | 477,1047,240,76 | 0.001 |

Perilaku yang terbaca di referensi dan ditiru:

- Tooltip terbuka setelah pointer diam 600 ms di ikonnya, juga saat pindah dari ikon lain yang tooltipnya masih terbuka. Dengan fokus keyboard ia langsung terbuka. Menekan ikonnya atau Escape menutupnya.
- Nomor faktur bergaris bawah dan sedikit meredup saat disentuh.
- Di bawah 768 tombol yang ditekan memudar ke 60%.

### Waktu transisi

Rekaman 60 frame per detik. Angkanya jarak dari frame pertama ke frame terakhir yang berubah di kotaknya; satu frame 17 ms.

| Animasi | Kotak | Referensi | Build |
| --- | --- | ---: | ---: |
| Pointer tiba sampai tooltip mulai muncul | 365,810,220,60 | 674 ms | 666 ms |
| Tooltip muncul | 365,810,220,60 | 150 ms | 133 ms |
| Tooltip hilang | 365,810,220,60 | 133 ms | 133 ms |
| Tooltip hilang setelah ditekan | 365,810,220,60 | 133 ms | 133 ms |
| Pindah ke ikon lain sampai tooltipnya muncul | 310,990,220,40 | 667 ms | 657 ms |
| Sorot Back to profile, masuk dan keluar | 970,60,130,26 | 134 dan 117 ms | 83 dan 117 ms |
| Sorot Add company card, masuk dan keluar | 945,167,140,26 | 117 dan 116 ms | 116 dan 117 ms |
| Sorot View usage | 990,722,86,22 | 84 ms | 83 ms |

Transisi sorotnya 150 ms; perubahan warnanya hanya beberapa tingkat, jadi frame pertama atau terakhirnya sering tidak terlihat.

### Keyboard

| Tab | Tujuan |
| ---: | --- |
| 1, 2 | Back to profile, Add company card |
| 3, 4, 5 | Manage plan, View usage, Edit details |
| 6, 7, 8 | tiga ikon info; tooltipnya terbuka selama fokus di sana |
| 9 | Download all |
| 10–21 | nomor faktur lalu tombol unduhnya, baris demi baris |

Di 390 tabel ikut bergeser supaya tombol unduh yang difokuskan terlihat, sama seperti di referensi.

### Tipografi

Hurufnya Inter.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul halaman | 20 | 600 | 28 |
| Judul bagian | 16 | 600 | 24 |
| Nama paket | 16 | 500 | 22 |
| Keterangan bagian | 14 | 400 | 21 |
| Keterangan paket | 14 | 400 | 24 |
| Judul peringatan, rapat −0,025em | 14 | 500 | 20 |
| Label Renewal date dst., kapital, renggang 0,025em | 12 | 500 | 16 |
| Angka pemakaian, rapat −0,025em, `tabular-nums` | 18 | 600 | 28 |
| Total faktur, rapat −0,025em, `tabular-nums` | 14 | 600 | 20 |
| Label detail | 14 | 500 | 19,25 |
| Nilai, kepala tabel, nomor faktur | 14 | 500 | 20 |
| Badge | 12 | 500 | 16 |
| Badge Trial | 10 | 500 | 10 |
| Tooltip | 12 | 400 | 19,5 |

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya, dengan cara yang sama seperti tema gelap. Angka lama yang berasal dari thumbnail tidak dipakai lagi.

| Seluruh gambar | Terang | Gelap |
| --- | ---: | ---: |
| 1440×1000 | 0.143 | 0.148 |
| 1024×1000 | 0.201 | 0.208 |
| 768×1000 | 0.268 | 0.277 |
| 390×1000 | 0.158 | 0.170 |

Selisih kedua tema hampir sama karena asalnya sama: huruf dan isi yang sengaja diganti.

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 12 keadaan terang di 1440×1000. Dinilai sebagai perubahan terhadap halaman diam, kotak 24 px terburuk bernilai 0.0 dan tidak ada yang melewati batas 8. Enam langkah Tab pertama juga dibandingkan, dan warna cincin fokusnya sama.

Yang dibetulkan setelah diukur langsung: tepi putih 2 px dan bayangan ubin ikon, ikon di dalamnya `#171717`, dan garis tepi lencana 15%.

Untuk mengulang, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 4,5 detik sebelum mengambil gambar.

### Mengulang pengukuran

```bash
id=profile-8
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
for s in 1920x1720 1440x1720 1024x1720 768x1720 640x1820 390x2520
do
  node tools/shot.mjs "$ref" r$s.png --size $s --wait 5000
  node tools/shot.mjs "$build" b$s.png --size $s --wait 3500
  node tools/diff.mjs r$s.png b$s.png
done
```

Untuk kolom "nama dikembalikan", jalankan ini di halaman replika dengan `page.evaluate` tepat sebelum gambar diambil:

```js
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
for (let node; (node = walker.nextNode()); )
  node.data = node.data.replace(/solarport/g, "northstar").replace(/Solarport/g, "Northstar").replace("Maya Meyer", "Mina Ortega")
```

Pusat kontrol di 1440×1720: Back to profile 1034,73; Add company card 1016,180; Manage plan 1030,540; View usage 1033,733; Edit details 1050,821; ikon info 471,892, 422,1051, dan 597,1133; Download all 1046,1246; nomor faktur dan unduhan baris 1 di 376,1351 dan 1082,1351, dengan jarak antarbaris 45. Keadaan diambil 500 ms setelah pointer tiba, 1200 ms untuk tooltip, 300 ms setelah ditekan, dan 700 ms setelah tiap langkah keyboard.

Dev dan build paling banyak berbeda 33 piksel sebesar 4 tingkat (di 1440); di empat dari enam ukuran tidak berbeda satu piksel pun.

## Keterbatasan blok ini

- **Nama contoh diganti dengan sengaja.** Perusahaannya menjadi Solarport Studio dan pemilik tagihannya Maya Meyer. Keduanya selebar aslinya, jadi tata letak tidak bergeser.
- **Nilai yang terpotong** di lebar 480 sampai 540 mulai sepersekian piksel di samping referensi.
- **Kartu kredit tanpa garis kecil.** Ikon Lucide versi sekarang punya satu garis kecil di kiri bawah, referensi tidak, jadi garis itu disembunyikan.

## Memakai BillingSettings sebagai komponen

```tsx
import { BillingSettings } from "@/blocks/profile-8"

<BillingSettings
  alert={null}
  invoices={[{ id: "A-102", period: "Sep 2026", date: "Sep 1, 2026", total: "$40.00", status: "paid" }]}
  onManagePlan={() => openPlanDialog()}
  onDownload={(invoices) => download(invoices.map((invoice) => invoice.id))}
/>
```

| Prop | Tipe | Guna |
| --- | --- | --- |
| `title`, `description` | `string` | teks di atas halaman |
| `alert` | `{ title, description, action } \| null` | peringatan; `null` menghilangkannya |
| `plan` | `Plan` | nama, badge, harga, keterangan, tiga fakta di kanan, dan catatan di kaki kartu |
| `usage`, `usageNote` | `readonly UsageStat[]`, `string` | kolom pemakaian dan catatan di kakinya; tata letaknya untuk tiga kolom |
| `details` | `readonly BillingDetail[]` | baris data penagihan; `help` menjadi tooltip, `badge` menjadi label kuning, `empty` membuat nilainya abu-abu |
| `invoices` | `readonly Invoice[]` | baris faktur, berstatus `paid` atau `credited` |
| `onBack`, `onAlertAction`, `onManagePlan`, `onViewUsage`, `onEditDetails` | `() => void` | tombol-tombolnya |
| `onOpenInvoice` | `(invoice: Invoice) => void` | nomor faktur ditekan |
| `onDownload` | `(invoices: readonly Invoice[]) => void` | unduh satu faktur, atau semuanya dari Download all |

## Yang bisa dicoba

- Diamkan pointer di ikon info di samping Billing contact.
- Tekan Tab berulang: tooltip terbuka begitu ikonnya mendapat fokus.
- Sempitkan jendela sampai di bawah 672: tabel faktur bisa digulir ke samping.

## Berkas

- [`index.tsx`](../src/blocks/profile-8/index.tsx): komponen.
- [`billing.ts`](../src/blocks/profile-8/billing.ts): tipe data dan isi contoh.
- [`billing.css`](../src/blocks/profile-8/billing.css): token kedua tema.
