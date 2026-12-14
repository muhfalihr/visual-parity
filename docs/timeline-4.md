# Team Activity Feed (`timeline-4`)

Linimasa kegiatan tim: satu garis tegak dengan foto untuk orang dan titik untuk tim. Tiap baris memuat berkas, rapat dan pesertanya, pesan, tenggat, atau progres sprint, dan punya menu tindakan. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/timeline-4) saja. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

Yang ditiru adalah desain dan perilaku tampilannya. Di referensi tidak ada tombol yang mengubah isi halaman: menu menutup setelah dipilih, dan tombol lain hanya berubah warna. Di replika semuanya memanggil satu callback, dan logikanya diisi oleh aplikasi yang memakainya.

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi. Kedua tema dibandingkan langsung dengan pratinjau, karena pratinjau ikut skema warna sistem.

Nama dan foto contoh di referensi diganti (lihat [keterbatasan](#keterbatasan-blok-ini)). "Apa adanya" membandingkan halaman seperti yang tampil. "Nama dikembalikan" menaruh kembali nama referensi ke halaman replika sesaat sebelum gambar diambil, hanya untuk pengukuran. "Tanpa foto" juga melewatkan foto, yang di replika berupa inisial.

| Jendela | Gelap: apa adanya | nama dikembalikan | tanpa foto | Terang: apa adanya | nama dikembalikan | tanpa foto |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1920×900 | 0.160 | 0.064 | 0.003 | 0.210 | 0.121 | 0.001 |
| 1440×900 | 0.213 | 0.085 | 0.004 | 0.280 | 0.161 | 0.002 |
| 1024×900 | 0.300 | 0.120 | 0.005 | 0.393 | 0.227 | 0.002 |
| 768×900 | 0.400 | 0.160 | 0.007 | 0.525 | 0.302 | 0.003 |
| 640×900 | 0.480 | 0.192 | 0.008 | 0.629 | 0.363 | 0.004 |
| 390×960 | 0.695 | 0.296 | 0.012 | 0.922 | 0.558 | 0.005 |

Tiga belas ukuran lain juga dibandingkan: lebar 320, 360, 430, 480, 540, 600, 639, 700, 767, 1023, 1279, dan 1280, serta 1440×600. Tanpa foto nilainya paling tinggi 0.014 (gelap) dan 0.006 (terang), dengan paling banyak 8 piksel yang berbeda lebih dari 24 tingkat. Piksel itu ada di tepi tumpukan foto.

| Wilayah di 1440×900, nama dikembalikan | Kotak x,y,lebar,tinggi | Gelap | Terang |
| --- | --- | ---: | ---: |
| Judul baris pertama | 498,48,230,20 | 0.006 | 0.003 |
| Keterangan | 498,74,456,20 | 0.002 | 0.001 |
| Dua berkas | 498,100,200,32 | 0.061 | 0.005 |
| Label `Files 2` | 560,138,56,24 | 0.139 | 0.066 |
| Bintang | 498,166,86,20 | 0.043 | 0.083 |
| Penanda tim | 458,208,28,28 | 0.042 | 0.042 |
| Garis tegak | 466,74,12,132 | 0.034 | 0.000 |
| Tombol `+2` | 550,288,16,16 | 0.000 | 0.000 |
| Waktu rapat | 498,312,166,30 | 0.057 | 0.046 |
| Label `Room Huddle` | 568,348,96,24 | 0.183 | 0.072 |
| Pesan | 498,422,398,38 | 0.056 | 0.004 |
| Label `Thread Open` | 563,466,94,24 | 0.054 | 0.071 |
| Label `Due Tomorrow` | 558,590,104,24 | 0.147 | 0.086 |
| Label `3 Tasks In Progress` | 498,712,144,24 | 0.087 | 0.093 |
| Label `Sprint 18` | 644,712,82,24 | 0.052 | 0.055 |
| Batang progres berarsir | 498,740,196,8 | 0.007 | 0.004 |
| Label `Focus API` | 567,754,76,24 | 0.090 | 0.069 |
| Tombol menu | 956,208,28,28 | 0.000 | 0.000 |
| Latar | 0,0,440,900 | 0.000 | 0.000 |

Isinya selebar paling banyak 520 di tengah halaman, dengan bantalan samping 20. Bantalan atas dan bawahnya 20, menjadi 28 mulai lebar 640, dan 44 mulai 768. Foto dan penanda berukuran 24; garisnya selebar 2 dan berjarak 6 dari keduanya. Teks mulai 40 dari tepi kiri. Jarak antarbaris 26 dari isi terakhir sampai penanda berikutnya.

### Keadaan

161 tangkapan per tema dinilai per piksel dengan nama dikembalikan dan tanpa foto.

| Kelompok | Jumlah | Gelap: luma seluruh gambar, tertinggi | piksel > 24 | Terang: luma, tertinggi | piksel > 24 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Tanpa menu terbuka: ukuran, pointer, keyboard, panel peserta, halaman sempit | 131 | 0.020 | 7 | 0.015 | 8 |
| Menu terbuka, 1440 | 28 | 0.144 | 4 | 0.097 | 1057 |
| Menu terbuka, 390 | 2 | 0.462 | 4 | 0.316 | 1046 |

Menunya sendiri cocok. Yang berbeda saat menu terbuka adalah teks halaman di belakangnya: referensi lalu menghaluskan huruf dengan cara lain, sedikit lebih tebal. Letak dan warnanya tetap sama.

| Isi yang muncul | Kotak | Gelap | Terang |
| --- | --- | ---: | ---: |
| Menu baris kedua | 791,241,194,131 | 0.009 | 0.008 |
| Menu baris ketiga, dengan teks dua baris | 791,427,194,151 | 0.010 | 0.011 |
| Panel peserta, judul | 550,312,124,24 | 0.005 | 0.004 |
| Panel peserta, nama | 588,334,88,156 | 0.005 | 0.001 |
| Panel peserta, tepi atas | 547,309,134,22 | 0.030 | 0.009 |

Perilaku yang terbaca di referensi dan ditiru:

- Tombol `+2` membuka panel berisi kelima peserta. Klik di luar, Escape, atau tombolnya lagi menutup panel itu.
- Teks pertama di menu berbeda per baris (`Open Shared Files`, `Open Meeting Notes`, dan seterusnya); tiga yang lain sama.
- Saat disentuh, nama berkas dan isi pesan menjadi terang, tetapi ukuran berkas dan ikon di depannya tetap redup. Ikon unduh ikut terang.
- Judul, label, bintang, foto, dan waktu rapat tidak bereaksi. Bintangnya hanya tampilan.
- Menekan Escape mengembalikan fokus ke tombol yang membuka menu atau panel.
- Di bawah 768 tombol yang ditekan memudar ke 60%.

### Waktu transisi

Rekaman 60 frame per detik di 1440×900, tema gelap. Angkanya jarak dari frame pertama ke frame terakhir yang berubah pada satu piksel. Satu frame 17 ms.

| Animasi | Piksel | Referensi | Build |
| --- | --- | ---: | ---: |
| Menu membuka | 900,290 | 83 ms | 83 ms |
| Menu menutup | 900,290 | 83 ms | 83 ms |
| Panel peserta membuka | 640,312 | 83 ms | 83 ms |
| Panel peserta menutup | 640,312 | 83 ms | 84 ms |
| Berkas disentuh | 600,106 | 83 ms | 83 ms |
| Berkas ditinggalkan | 600,106 | 116 ms | 116 ms |
| Tombol menu disentuh | 960,50 | 84 ms | 100 ms |
| Pesan disentuh | 620,428 | 83 ms | 84 ms |

Menu dan panel memudar dan membesar dari 95% dalam 100 ms; warna tombol berganti dalam 150 ms. Frame pertama dan terakhirnya terlalu samar untuk terbaca.

### Keyboard

| Tab | Tujuan |
| ---: | --- |
| 1 | menu baris pertama |
| 2, 3 | `timeline.pdf`, unduh |
| 4, 5 | `scope-notes.csv`, unduh |
| 6 | menu baris kedua |
| 7 | `+2` |
| 8 | menu baris ketiga |
| 9 | pesan |
| 10, 11 | menu baris keempat dan kelima |

Enter, Space, dan panah bawah membuka menu dengan butir pertama tersorot; panah atas membukanya dengan butir terakhir. Di dalam menu panah berputar dari ujung ke ujung, Home dan End melompat, dan huruf `a` menyorot butir pertama yang berawalan itu. Tab menutup menu dan pindah ke kontrol berikutnya.

### Tipografi

Hurufnya Inter.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Pelaku dan subjek di judul | 14 | 500 | 20 |
| Pesan | 14 | 500 | 20 |
| Kata kerja di judul, keterangan, butir menu | 14 | 400 | 20 |
| Berkas, `View` | 12,8 | 500 | 18,3 |
| Waktu, lencana, nilai label | 12 | 500 | 16 |
| Nama label (`Files`, `Room`) | 12 | 400 | 16 |
| Judul panel peserta | 12 | 500 | 16 |
| Nama di panel peserta | 14 | 400 | 20 |
| Hari dan jam rapat | 11 | 500, lalu 400 | 15,7 |
| `+2` | 9 | 400, angka selebar sama | 9 |

### Tema terang

Pratinjau publik tampil terang bila browser melaporkan skema warna terang, jadi tema ini diukur dengan cara yang sama seperti tema gelap. Hasilnya ada di tabel-tabel di atas. Warna labelnya:

| Label | Isi | Garis tepi | Teks |
| --- | --- | --- | --- |
| Ungu | `#8e51ff` 10% | 15% | `violet-900` |
| Merah | `#e7000b` 10% | 15% | `red-800` |
| Kuning | `yellow-500` 10% | 15% | `yellow-900` |
| Tegas | `#171717` 10% | 10% | `#171717` |

Di tema gelap keempatnya memakai isi 15%, garis tepi 25%, dan teks dengan warna dasarnya.

### Mengulang pengukuran

```js
import { openPage } from "./tools/cdp.mjs"

const page = await openPage("https://reui.io/preview/base/timeline-4", { width: 1440, height: 900, wait: 3500 })
await page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] })
await page.wait(1000)
await page.screenshot("r.png")
await page.close()
```

Tanpa baris kedua halaman tampil gelap. Replika diambil dari `http://localhost:4173/?theme=light&bare=1#/timeline-4` atau `theme=dark`, lalu `node tools/diff.mjs r.png b.png <kotak>`.

Untuk "nama dikembalikan", jalankan ini di halaman replika dengan `page.evaluate` tepat sebelum gambar diambil:

```js
const back = { "Kira Cole": "Dara Kim", "Clara Roth": "Nora Patel", "@Tara": "@Alex", "Noor Sato": "Nina Ortiz", "Tomas Lang": "Caleb Stone", "Marta Chen": "Maya Singh", "Yara Park": "Ava Chen", "Simon Lund": "Jonah Reed" }
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
for (let node; (node = walker.nextNode()); )
  node.data = Object.entries(back).reduce((text, [mine, theirs]) => text.replace(mine, theirs), node.data)
```

Kotak foto yang dilewatkan di 1440: 459,44,26,28 dan 459,394,26,28 di garis, 498,284,50,24 di tumpukan, dan 556,330,28,160 saat panel peserta terbuka.

Pusat kontrol di 1440×900: menu 970,58; 970,222; 970,408; 970,526; 970,650. Berkas 580,116 dan 800,116; unduh 681,116 dan 911,116; `+2` 558,296; pesan 620,441. Butir menu pertama 900,96; 900,124; 900,152; 900,189. Keadaan diambil 500 ms setelah pointer tiba, 300 ms setelah ditekan, 700 ms setelah dilepas, dan 500 ms setelah tiap langkah keyboard.

Dev dan build berbeda di paling banyak 80 piksel (gelap) dan 370 piksel (terang) di enam ukuran utama. Di 1440, 640, dan 390 tidak ada yang berbeda lebih dari tiga tingkat; satu tangkapan 640 gelap yang semula berbeda di 11 piksel diambil ulang.

## Keterbatasan blok ini

- **Nama dan foto diganti dengan sengaja.** Foto menjadi inisial. Nama orang diganti nama fiktif selebar aslinya, jadi tata letak tidak bergeser.
- **Teks di belakang menu yang terbuka** sedikit lebih tipis daripada di referensi (lihat [Keadaan](#keadaan)).
- **Halaman memakai lapisan filter.** `brightness-100` pada elemen `main` tidak mengubah warna. Ia membuat browser menghaluskan huruf dalam abu-abu seperti di referensi; tanpanya Edge di Windows memberi pinggiran berwarna. Di layar lain pengaruhnya bisa tidak terlihat, dan kelas itu boleh dihapus. Elemen `position: fixed` yang ditaruh di dalam `main` akan ikut bergulir selama filter itu ada.
- **Tiga ikon digambar sendiri.** Referensi memakai bentuk Lucide sebelum versi 1 untuk kalender, kalender dengan tanda tambah, dan rantai. Bentuk itu ada di `icons.ts`.
- **Animasi hanya direkam di tema gelap.**
- **Gaya blok hanya aktif dengan penandanya**: lihat [Memasang blok di dashboard sendiri](../README.md#memasang-blok-di-dashboard-sendiri).

## Memakai ActivityTimeline sebagai komponen

```tsx
import { ActivityTimeline } from "@/blocks/timeline-4"

<ActivityTimeline
  activity={[
    {
      id: "1",
      actor: "Lena Voss",
      verb: "shared",
      subject: "Budget",
      files: [{ name: "budget.pdf", size: "1 MB" }],
      time: "2 min ago",
      tag: { label: "Files", value: "1", tone: "violet" },
      open: "Open Files",
    },
  ]}
  onAction={(activity, action) => run(activity.id, action)}
/>
```

| Prop | Tipe | Guna |
| --- | --- | --- |
| `activity` | `readonly Activity[]` | baris-barisnya, dari atas ke bawah; tanpa prop ini tampil isi contoh |
| `onAction` | `(activity, action) => void` | sesuatu di baris ditekan |

`action` adalah teks butir menunya, `"View"` untuk pesan, dan `"Open <nama>"` atau `"Download <nama>"` untuk berkas.

Satu `Activity` wajib punya `id`, `actor`, `verb`, `subject`, `time`, `tag`, dan `open` (butir pertama menunya). Selebihnya pilihan: `team` (titik, bukan inisial), `description`, `files`, `participants`, `event`, `message`, `badges`, `progress`, dan `rating`. Tiga peserta pertama ditampilkan, sisanya di balik tombol `+n`.

## Yang bisa dicoba

- Tekan `+2` untuk melihat semua peserta.
- Buka menu titik tiga dengan panah atas, lalu tekan Home dan End.
- Sempitkan jendela sampai 390 untuk melihat pesan dan judul terlipat.

## Berkas

- [`index.tsx`](../src/blocks/timeline-4/index.tsx): komponen.
- [`activity.ts`](../src/blocks/timeline-4/activity.ts): tipe data dan isi contoh.
- [`icons.ts`](../src/blocks/timeline-4/icons.ts): tiga ikon dalam bentuk lamanya.
- [`timeline.css`](../src/blocks/timeline-4/timeline.css): token kedua tema.
