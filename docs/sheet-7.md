# Notifications Feed (`sheet-7`)

Lembar notifikasi di sisi kanan halaman, di balik satu tombol. Isinya 19 baris: sebutan, permintaan persetujuan, berkas, undangan, acara, penilaian, progres, dan pemberitahuan sistem. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/sheet-7) saja. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

Yang ditiru adalah desain dan perilaku tampilannya. Di referensi hanya dua hal yang mengubah halaman: menandai semua sudah dibaca, dan menutup atau membuka lembar. Tombol dan tautan lain hanya berubah warna. Di replika semuanya memanggil callback, dan logikanya diisi oleh aplikasi yang memakainya.

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi.

Nama dan foto contoh di referensi diganti (lihat [keterbatasan](#keterbatasan-blok-ini)). "Apa adanya" membandingkan halaman seperti yang tampil. "Nama dikembalikan" menaruh kembali nama referensi ke halaman replika sesaat sebelum gambar diambil, hanya untuk pengukuran. "Tanpa foto" juga melewatkan delapan foto, yang di replika berupa inisial.

| Jendela | Apa adanya | Nama dikembalikan | Tanpa foto | Piksel > 24 tingkat, tanpa foto |
| --- | ---: | ---: | ---: | ---: |
| 1920×1000 | 0.275 | 0.093 | 0.004 | 97 |
| 1440×1000 | 0.367 | 0.124 | 0.006 | 97 |
| 1024×1000 | 0.516 | 0.174 | 0.008 | 97 |
| 768×1000 | 0.688 | 0.232 | 0.011 | 97 |
| 640×1000 | 0.825 | 0.278 | 0.013 | 97 |
| 390×900 | 1.299 | 0.494 | 0.020 | 97 |
| 390×2640 | 0.563 | 0.175 | 0.010 | 97 |
| 1440×2440 | 0.168 | 0.051 | 0.003 | 97 |

Di lebar 639, 540, 460, dan 430 nilainya 0.013–0.019, dengan 97 piksel yang sama. Ke-97 piksel itu ada di semua ukuran: tepi foto terakhir di dua tumpukan foto, dan beberapa huruf di teks sesudah `@nama`.

| Wilayah di 1440×2440, nama dikembalikan | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Kepala lembar | 1010,18,412,60 | 0.000 |
| Sebutan | 1056,86,340,68 | 0.040 |
| Pending approval | 1010,170,412,150 | 0.001 |
| Berkas | 1056,360,340,86 | 0.002 |
| Task assigned | 1010,450,412,118 | 0.008 |
| People joined, teks | 1010,571,412,60 | 0.001 |
| Reactions, teks dan lencana | 1010,694,412,84 | 0.004 |
| Penilaian bintang | 1056,870,340,76 | 0.049 |
| Acara | 1010,950,412,170 | 0.016 |
| Team Invitation | 1010,1123,412,124 | 0.000 |
| Slack connected | 1010,1250,412,110 | 0.002 |
| Payment processed | 1010,1363,412,90 | 0.004 |
| Monthly milestone | 1010,1456,412,132 | 0.001 |
| New sign-in | 1010,1591,412,90 | 0.003 |
| Feedback requested | 1010,1684,412,124 | 0.000 |
| AI Copilot | 1010,1811,412,110 | 0.000 |
| New comment | 1010,1924,412,110 | 0.000 |
| Deployment | 1010,2037,412,98 | 0.003 |
| API usage, dengan batang berarsir | 1010,2138,412,104 | 0.001 |
| Scheduled maintenance | 1010,2245,412,120 | 0.000 |
| Tombol di belakang lembar, kabur | 560,1150,320,140 | 0.000 |
| Sudut lembar | 1006,14,18,18 | 0.000 |

Lembarnya selebar 416, atau selebar jendela dikurangi 32 bila jendelanya lebih sempit dari 448. Jaraknya 16 dari tepi atas, kanan, dan bawah; radiusnya 14. Kepalanya setinggi 64 dan tidak ikut bergulir. Tiap baris berbantalan 12 di atas dan bawah serta 20 di samping. Ikon atau foto menempati kotak 20, lalu teks.

Ada dua macam baris. Baris dengan tombol, tautan, atau berkas hanyalah wadah. Baris lain adalah satu tombol utuh, dan teksnya mewarisi bobot 500 dari tombol itu, jadi keterangannya sedikit lebih tebal daripada di baris macam pertama.

### Keadaan

120 tangkapan dinilai per piksel dengan nama dikembalikan dan tanpa foto: 12 ukuran, 56 keadaan pointer dan gulir, 32 langkah keyboard, dan 20 keadaan di 390×900.

| Kelompok | Jumlah | Luma seluruh gambar, tertinggi | Piksel > 24, tertinggi |
| --- | ---: | ---: | ---: |
| Ukuran | 12 | 0.020 | 97 |
| Pointer di atas, menekan, melepas, dan menggulir | 56 | 0.006 | 100 |
| Keyboard di 1440 | 32 | 0.003 | 97 |
| Halaman sempit | 20 | 0.023 | 98 |

Saat diam sudah ada 97 piksel seperti itu, jadi sebuah keadaan menambah paling banyak 3. Tooltip (1299,58,118,36) dan halaman dengan lembar tertutup (636,482,168,36) bernilai 0.000.

Perilaku yang terbaca di referensi dan ditiru:

- Lembar sudah terbuka saat halaman dimuat. X, Escape, dan klik di luar menutupnya; tombol di tengah halaman membukanya lagi.
- Tombol tandai semua menghapus lencana angka dan ketiga titik, lalu menjadi nonaktif. Tooltipnya terbuka tanpa jeda.
- Tautan menjadi terang dan bergaris bawah saat disentuh. Baris tidak punya sorotan pointer.
- Batang gulir selalu tampak dan tidak berubah saat disentuh.
- Di bawah 768 tombol dan tautan yang ditekan memudar ke 60%.

### Waktu transisi

Rekaman 60 frame per detik di 1440×1000. Angkanya jarak dari frame pertama ke frame terakhir yang berubah pada tepi lembar (baris 560) atau pada piksel 1310,76 di tooltip. Satu frame 17 ms, tetapi rekaman sering hanya memuat satu dari dua atau tiga frame. Karena itu selisih sampai 50 ms masih dalam ketelitian rekaman: di dua rekaman build sebelumnya, tooltip dengan keyboard hilang dalam 117 dan 100 ms.

| Animasi | Referensi | Build |
| --- | ---: | ---: |
| Lembar menutup dengan X | 150 ms | 150 ms |
| Lembar membuka | 200 ms | 217 ms |
| Lembar menutup dengan klik di luar | 150 ms | 150 ms |
| Tooltip muncul, pointer | 117 ms | 116 ms |
| Tooltip hilang, pointer | 100 ms | 117 ms |
| Tooltip muncul, keyboard | 150 ms | 150 ms |
| Tooltip hilang, keyboard | 100 ms | 150 ms |

Lembar bergeser 40 piksel sambil memudar, `ease-in-out` 200 ms; frame terakhir saat menutup sudah terlalu samar untuk terbaca.

### Keyboard

| Tab | Tujuan |
| ---: | --- |
| 1 | tombol Open notifications di belakang lembar |
| 2 | baris terakhir, Scheduled maintenance |
| 3, 4 | tandai semua (tooltip terbuka), tutup |
| 5, 6 | `@nama` dan `#PR-1024` |
| 7, 8 | Approve, Review |
| 9, 10, 11 | `@nama`, berkas, unduh |
| 12, 13, 14 | baris Task assigned, People joined, Reactions |
| 15 | `@nama` di penilaian |
| 16–19 | Join, Decline, Accept, Decline |
| 20–23 | baris Slack, Payment, Milestone, Sign-in |
| 24 | Rate |

Dua langkah pertama terjadi karena referensi tidak memindahkan fokus ke lembar saat terbuka. Replika meniru itu dengan `initialFocus={false}`; lihat [keterbatasan](#keterbatasan-blok-ini). Enter di langkah 1 menutup lembar. Shift+Tab sebagai langkah pertama sampai di tombol tandai semua. Setelah Escape fokus kembali ke tombol di tengah halaman, dan Space membuka lembar lagi.

### Tipografi

Hurufnya Inter.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul lembar | 16 | 500 | 24 |
| Angka di judul | 9,6 | 500 | 9,6 |
| Judul baris | 14 | 500 | 20 |
| Teks di samping `@nama` | 14 | 400 | 20 |
| `@nama`, `#PR-1024` | 14 | 500 | 20 |
| Keterangan, baris dengan kontrol | 14 | 400 | 20 |
| Keterangan, baris yang berupa tombol | 14 | 500 | 20 |
| Waktu | 12 | 400 atau 500, seperti keterangannya | 16 |
| Tag | 12 | 500 | 16 |
| Tombol dan berkas | 12 | 500 | 16 |
| Lencana `+5`, `$49.00` | 10 | 500 | 10 |
| Tooltip | 12 | 400 | 16 |

### Tema terang

| Wilayah pada thumbnail 1080×720 | Gelap (kontrol) | Terang |
| --- | ---: | ---: |
| Seluruh gambar | 0.803 | 0.726 |
| Judul 770,22,100,24 | 5.252 | 3.121 |
| Tombol kepala 1005,20,50,28 | 1.201 | 0.924 |
| Pending approval 757,126,304,114 | 1.747 | 1.323 |
| Berkas 790,264,270,64 | 1.456 | 0.930 |
| Task assigned 757,338,304,88 | 1.633 | 1.220 |
| Reactions 790,522,270,54 | 3.711 | 2.780 |
| Penilaian 790,644,270,60 | 4.344 | 3.685 |
| Latar 0,0,740,720 | 0.021 | 0.013 |

| Warna bidang | Thumbnail | Build |
| --- | --- | --- |
| Latar di balik lembar | #e5e5e5 | #e5e5e5 |
| Lembar | #ffffff | #ffffff |
| Tombol Approve | #181818 | #141414 |
| Label tag | #f9f9f9 | #f9f9f9 |
| Batang gulir | #e2e2e2 | #e5e5e5 |

Batang progres, sorotan, dan tooltip di tema terang tidak punya referensi.

### Mengulang pengukuran

```bash
id=sheet-7
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
for s in 1920x1000 1440x1000 1024x1000 768x1000 640x1000 390x900 390x2640 1440x2440
do
  node tools/shot.mjs "$ref" r$s.png --size $s --wait 3500
  node tools/shot.mjs "$build" b$s.png --size $s --wait 3000
  node tools/diff.mjs r$s.png b$s.png
done
```

Untuk kolom "nama dikembalikan", jalankan ini di halaman replika dengan `page.evaluate` tepat sebelum gambar diambil:

```js
const back = { adam_keller: "sarah_smith", max_frey: "maverick", "Adam, Mika, Simon and Tomas": "Sarah, Mike, Emma and James", "Adam and 2": "Sarah and 2", "Simon left": "Emma left", "Iona invited": "Alex invited", "Tidal HQ": "ReUI Pro" }
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
for (let node; (node = walker.nextNode()); )
  node.data = Object.entries(back).reduce((text, [mine, theirs]) => text.replace(mine, theirs), node.data === "simon" ? "emma" : node.data)
```

Kotak foto yang dilewatkan, di 1440: 1027,86,23,26; 1027,332,23,26; 1053,633,55,26; 1053,776,39,26; 1027,846,23,26.

Pusat kontrol di 1440×2440: tandai semua 1358,46; tutup 1390,46; `@nama` 1100,98; `#PR-1024` 1305,98; Approve 1090,263; Review 1157,263; berkas 1140,398; unduh 1232,398; Join 1078,1063; Decline 1133,1063; Accept 1086,1198; Rate 1079,1759; Later 1128,1759. Keadaan diambil 500 ms setelah pointer tiba (1200 ms untuk dua tombol kepala), 300 ms setelah ditekan, 600 ms setelah dilepas, dan 700 ms setelah tiap langkah keyboard.

Dev dan build tidak berbeda satu piksel pun di kedelapan ukuran.

Thumbnail diambil pada 1440×960 skala 2, lalu dikecilkan dengan `tools/shrink.mjs` ke 1080x720.

## Keterbatasan blok ini

- **Nama dan foto diganti dengan sengaja.** Foto menjadi inisial. Nama orang dan ruang kerja diganti nama fiktif selebar aslinya, jadi tata letak tidak bergeser.
- **Beberapa huruf di teks sesudah `@nama`** bergeser sepersekian piksel (0.040 dan 0.049 di kotak teksnya).
- **Fokus tidak pindah ke lembar saat terbuka**, sama seperti di referensi. Akibatnya Tab pertama menyentuh tombol di belakang lembar, dan pembaca layar tidak diberi tahu bahwa lembar terbuka. Bila di aplikasi Anda itu lebih penting daripada kesamaan dengan referensi, hapus `initialFocus={false}` di `index.tsx`; fokus lalu masuk ke tombol pertama di lembar.
- **Lima ikon digambar sendiri.** Referensi memakai bentuk Lucide sebelum versi 1 untuk kalender, centang dalam lingkaran, kartu kredit, rantai, dan senyum. Bentuk itu ada di `icons.ts`.
- **Warna batang progres di tema terang** adalah perkiraan, karena thumbnail tidak memuatnya.
- **Gaya blok hanya aktif dengan penandanya**: lihat [Memasang blok di dashboard sendiri](../README.md#memasang-blok-di-dashboard-sendiri).

## Memakai NotificationsSheet sebagai komponen

```tsx
import { NotificationsSheet } from "@/blocks/sheet-7"

<NotificationsSheet
  defaultOpen={false}
  notifications={[
    { id: "1", unread: true, actor: { handle: "lena", name: "Lena Voss" }, title: "shared", description: "Budget", file: { name: "budget.pdf", size: "1mb" }, time: "2m ago" },
  ]}
  onOpen={(notification) => open(notification.id)}
  onAction={(notification, action) => run(notification.id, action)}
  onReadAll={() => markAllRead()}
/>
```

| Prop | Tipe | Guna |
| --- | --- | --- |
| `title`, `trigger` | `string` | judul lembar dan teks tombol pembukanya |
| `notifications` | `readonly Notification[]` | baris-barisnya, dari atas ke bawah |
| `defaultOpen` | `boolean` | terbuka saat dimuat; bawaannya `true`, seperti referensi |
| `onOpen` | `(notification) => void` | baris, `@nama`, atau subjeknya ditekan |
| `onAction` | `(notification, action) => void` | tombol di baris ditekan; `action` adalah teksnya, atau `"Open"` dan `"Download"` untuk berkas |
| `onReadAll` | `() => void` | tandai semua ditekan; titik dan angkanya hilang dengan sendirinya |

Satu `Notification` wajib punya `id`, `title`, `description`, dan `time`. Selebihnya pilihan: `unread`, `icon` (ikon dan `tone`) atau `actor`, `subject`, `figure`, `people`, `rating`, `event`, `file`, `progress`, `actions`, dan `tag`.

## Yang bisa dicoba

- Tekan tombol centang ganda di kepala lembar: angka dan ketiga titik hilang.
- Tutup lembar dengan Escape, lalu tekan Space untuk membukanya lagi.
- Gulir ke bawah sampai baris API usage untuk melihat batang berarsir.

## Berkas

- [`index.tsx`](../src/blocks/sheet-7/index.tsx): komponen.
- [`notifications.ts`](../src/blocks/sheet-7/notifications.ts): tipe data dan isi contoh.
- [`icons.ts`](../src/blocks/sheet-7/icons.ts): lima ikon dalam bentuk lamanya.
- [`notifications.css`](../src/blocks/sheet-7/notifications.css): token kedua tema.
