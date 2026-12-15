# Operations Workbench (`app-shell-11`)

Kerangka aplikasi kerja dengan empat bagian: sidebar kiri, panel utama, panel rincian, dan bangku kerja di bawah, ditambah kalender di kanan. Tiap bagian bisa dibuka, ditutup, dan sebagian bisa ditarik ukurannya. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/app-shell-11) saja. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

Blok ini **desain saja**: setiap tombol dan pilihan menu dilaporkan lewat `onAction`. Yang terjadi sesudahnya ditulis oleh pemakainya.

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi terakhir. Tinggi jendela selalu 900.

Nama dan kalimat contoh di replika sengaja berbeda dari acuan, jadi hurufnya pasti berbeda. Karena itu ada dua kolom. Di kolom **teks disamakan**, teks acuan ditulis ke halaman sesaat sebelum gambar diambil, hanya untuk pengukuran. Di kolom **apa adanya**, halaman diambil tanpa perubahan.

| Lebar | Gelap, teks disamakan | Gelap, apa adanya | Terang, teks disamakan | Terang, apa adanya |
| ---: | ---: | ---: | ---: | ---: |
| 1920 | 0.285 | 0.724 | 0.286 | 0.685 |
| 1440 | 0.374 | 0.958 | 0.377 | 0.910 |
| 1024 | 0.544 | 1.330 | 0.551 | 1.267 |
| 768 | 0.798 | 1.809 | 0.793 | 1.665 |
| 700 | 0.103 | 0.246 | 0.090 | 0.228 |
| 640 | 0.111 | 0.267 | 0.098 | 0.249 |
| 639 | 0.111 | 0.176 | 0.096 | 0.161 |
| 480 | 0.142 | 0.230 | 0.125 | 0.212 |
| 390 | 0.169 | 0.277 | 0.152 | 0.259 |
| 320 | 0.202 | 0.333 | 0.184 | 0.314 |

Yang tersisa setelah teksnya disamakan adalah foto yang diganti inisial dan logo yang diganti ikon. Pada 1440 piksel hanya 21 petak 24×24 di tema gelap dan 25 di tema terang yang berbeda lebih dari 10 luma, semuanya di foto dan logo. Di 768 piksel ada 27 dan 30, lihat [Keterbatasan](#keterbatasan-blok-ini).

| Wilayah di 1440×900, teks disamakan | Kotak x,y,lebar,tinggi | Gelap | Terang |
| --- | --- | ---: | ---: |
| Nama merek | 40,10,200,30 | 0.017 | 0.009 |
| Pencarian dan notifikasi | 8,57,232,73 | 0.664 | 0.344 |
| Navigasi | 8,138,232,200 | 0.179 | 0.108 |
| Nama operator | 40,384,200,232 | 0.030 | 0.019 |
| Kartu AI Drafts | 8,742,232,106 | 0.127 | 0.044 |
| Baris organisasi | 40,857,208,43 | 0.611 | 0.327 |
| Nama proyek dan lingkungan | 250,0,400,49 | 0.039 | 0.041 |
| Tombol kanan atas | 900,0,260,49 | 0.157 | 0.223 |
| Judul (logo diganti) | 290,50,310,47 | 2.001 | 1.732 |
| Add note dan pengatur panel | 840,56,300,36 | 0.396 | 0.594 |
| Tab panel utama | 250,98,563,43 | 0.025 | 0.023 |
| Tab panel rincian | 815,98,345,43 | 0.020 | 0.021 |
| Isi panel utama | 250,142,563,468 | 0.011 | 0.004 |
| Isi panel rincian | 815,142,344,468 | 0.006 | 0.001 |
| Kepala bangku kerja | 250,612,910,39 | 0.050 | 0.080 |
| Isi bangku kerja | 250,652,910,203 | 0.040 | 0.019 |
| Tab bangku kerja | 250,857,910,43 | 0.026 | 0.027 |
| Bulan | 1161,0,279,255 | 0.478 | 0.360 |
| Daftar kalender | 1161,256,279,248 | 0.442 | 0.408 |
| Acara, tanpa foto | 1161,505,205,211 | 0.970 | 0.798 |
| Kaki kalender | 1161,717,279,183 | 0.308 | 0.174 |
| Garis pemisah | 813,200,3,300 | 0.287 | 0.000 |
| Bidang kosong | 100,650,100,60 | 0.000 | 0.000 |

Sidebar selebar 250 piksel dan menjadi 48 saat dilipat. Kalender selebar 280. Bilah atas setinggi 50, baris judul 48, bilah tab 44, kepala bangku kerja 40. Panel utama mengambil 62% lebar tengah dan 64% tingginya. Di bawah 1024 piksel panel rincian turun ke bawah panel utama. Di bawah 768 piksel sidebar dan kalender menjadi laci, selebar 288 dan 300 piksel.

Jumlah tab yang tampil ikut lebar panelnya. Sisanya masuk menu `+N more`.

### Keadaan

337 keadaan per tema dinilai per petak 24×24 sebagai perubahan terhadap halaman diam (`d4-stateblocks.mjs`, perubahan dipotong di 24 luma, teks disamakan). Sepuluh di antaranya di ponsel.

| | Gelap | Terang |
| --- | ---: | ---: |
| Dalam batas 8, 1440 piksel | 306 dari 327 | 309 dari 327 |
| Dalam batas 6, 1440 piksel | 301 dari 327 | 295 dari 327 |
| Dalam batas 8, 390 piksel | 9 dari 10 | 9 dari 10 |
| Dalam batas 6, 390 piksel | 3 dari 10 | 3 dari 10 |

Yang di luar batas 8:

| Keadaan | Jumlah gelap / terang | Gelap / terang | Sebab |
| --- | ---: | ---: | --- |
| Tombol lipat sidebar mendapat fokus keyboard | 4 / 4 | 16.8 / 16.6 | replika menampilkan tooltip Collapse, acuan tidak menampilkan apa pun |
| Notifikasi dibuka atau digulir | 7 / 7 | 14.5 / 15.0 | foto diganti inisial |
| Akun kalender dibuka atau dilipat | 6 / 6 | 13.1 / 13.3 | foto peserta acara ikut bergeser |
| Menu akun | 3 / 0 | 9.6 / ≤ 8 | pilihan tema: acuan selalu memulai dari System, replika menunjukkan tema yang sedang dipakai |
| Kalender maju ke Maret | 1 / 1 | 8.4 / 8.7 | foto bergeser karena bulannya lebih tinggi |
| Laci kalender di ponsel | 1 / 1 | 13.1 / 13.2 | foto peserta acara |

Dua set tambahan dinilai dengan cara yang lebih sederhana: petak yang berbeda lebih dari 10 luma dihitung, lalu dibandingkan dengan jumlahnya di halaman diam.

- **Semua tab**, di jendela setinggi 4200 piksel supaya isinya terlihat sampai bawah: 15 gambar per tema, semuanya sama dengan halaman diamnya (21 gelap, 24 terang).
- **Kalender**: memilih hari, melepas pilihan, hari ini, dan mode fokus sama dengan halaman diam. Maret dan Januari 37–38 petak, April 51 dan 57, karena sebagian barisnya berbeda satu piksel, lihat [Keterbatasan](#keterbatasan-blok-ini).

| Isi yang muncul | Kotak | Gelap | Terang |
| --- | --- | ---: | ---: |
| Menu proyek | 250,49,226,204 | 0.080 | 0.079 |
| Menu lingkungan | 411,48,195,120 | 0.017 | 0.018 |
| Pencarian | 496,421,448,58 | 0.303 | 0.333 |
| Notifikasi (foto diganti) | 244,97,326,408 | 0.801 | 1.045 |
| Menu akun (logo diganti) | 256,560,242,336 | 1.049 | 1.011 |
| Menu operator | 217,420,201,157 | 0.066 | 0.080 |
| Menu warna kalender | 1231,333,197,155 | 0.139 | 0.130 |
| Menu `+4 more` | 625,105,178,156 | 0.049 | 0.050 |
| Menu panel rincian | 923,107,194,161 | 0.015 | 0.012 |
| Menu bangku kerja | 887,618,194,161 | 0.003 | 0.002 |
| Bangku kerja diperbesar | seluruh gambar | 0.191 | 0.148 |
| Laci sidebar, 390 piksel (foto diganti) | 0,0,289,900 | 0.902 | 0.954 |
| Laci kalender, 390 piksel (foto diganti) | 90,0,300,900 | 1.276 | 0.998 |
| Menu `+6 more`, 390 piksel | 201,105,178,212 | 0.056 | 0.050 |
| Menu tab bangku kerja, 390 piksel | 201,738,178,156 | 0.319 | 0.040 |

### Waktu transisi

Rekaman 60 frame per detik di tema gelap, dibaca dari piksel yang berubah antar-frame. Satu frame sekitar 17 ms. Angkanya rentang dari frame pertama sampai frame terakhir yang berubah. Untuk isi yang besar hanya frame dengan 1000 piksel berubah atau lebih yang dihitung.

| Gerakan | Acuan | Build |
| --- | ---: | ---: |
| Sidebar dilipat / dibuka | 200 / 216 ms | 200 / 200 ms |
| Kalender ditutup | 266 ms | 284 ms |
| Mode fokus | 300 ms | 300 ms |
| Tab berganti | 167 ms | 134 ms |
| Panah Operators / Brief Queue berputar | 217 / 200 ms | 217 / 167 ms |
| Menu tab dibuka / ditutup | 116 / 200 ms | 84 / 200 ms |
| Menu proyek dibuka | 100 ms | 83 ms |
| Notifikasi dibuka / ditutup | 83 / 67 ms | 83 / 100 ms |
| Pencarian dibuka / ditutup | 133 / 134 ms | 167 / 166 ms |
| Bangku kerja diperbesar | 183 ms | 166 ms |
| Tooltip tombol lipat | 150 ms | 117 ms |

Tepi sidebar berjalan lurus, sekitar 17 piksel per frame. Tepi kalender mengikuti kurva `cubic-bezier(.4, 0, .2, 1)` selama 300 ms: di rekaman, posisinya sama dengan acuan di setiap frame dengan selisih paling banyak 1 piksel. Dialog dan latar kaburnya dilukis jarang-jarang oleh peramban, jadi angka pencarian dan bangku kerja hanya perkiraan.

### Keyboard

`Tab` ditekan 90 kali di kedua halaman, di tema gelap. Kotak piksel yang berubah dibandingkan.

| Tab | Tujuan | Kotak acuan dan replika |
| ---: | --- | --- |
| 1–2 | Pencarian, Notifications | sama |
| 3–8 | Halaman di sidebar | sama |
| 9–21 | Operators, lalu tiap nama dan tombol tiga titiknya | sama |
| 22 | Baris organisasi | cincinnya sama; di acuan beberapa piksel lain ikut berubah |
| 23 | Tombol lipat sidebar | replika menampilkan tooltip, acuan tidak menampilkan apa pun |
| 24–34 | Bilah atas, Add note, lima pengatur panel | sama |
| 35–42 | Tab, menu, dan garis pemisah | sama; satu garis berbeda 2 piksel tingginya |
| 43–48 | Bangku kerja dan tabnya | sama |
| 49–51 | Bulan sebelum dan sesudah, hari terpilih | sama |
| 52–53, 55, 57, 59–60 | Akun, kotak centang, Add account | sama |
| 54, 56, 58 | Tombol tiga titik tiap kalender | replika memperlihatkan tombolnya, acuan menyembunyikannya |
| 61–65 | Acara, New Event, Share Availability | sama |
| 66 | Keluar dari halaman | sama |

Langkah 67–90 mengulang urutan yang sama. Di bilah tab, ← dan → berpindah tab, Home dan End menuju tab pertama dan terakhir. Di kalender, tombol panah memindahkan hari terpilih. Garis pemisah bergeser 24 piksel dengan tombol panah. `Ctrl+K` atau `⌘K` membuka pencarian.

### Tipografi

Hurufnya **Inter**.

| Bagian | Ukuran px | Bobot |
| --- | ---: | ---: |
| Nama organisasi di judul | 20 | 400 |
| Merek, tab, judul acara | 14 | 500 |
| Navigasi, isi menu, angka tanggal | 14 | 400 |
| Judul bangku kerja dan notifikasi | 14 | 600 |
| Akun kalender | 12.8 | 500 |
| Nama hari | 12.8 | 400 |
| Judul bagian, jam acara | 12 | 500 |
| Waktu notifikasi, tooltip | 11 | 400 |
| Angka di lencana | 10 | 500 |

### Model datanya

[`calendar-model.ts`](../src/blocks/app-shell-11/calendar-model.ts) menghitung minggu yang ditampilkan untuk sebuah bulan, dimulai dari hari Minggu. Pemeriksaannya bisa dijalankan sendiri: `node src/blocks/app-shell-11/calendar-model.check.ts`.

[`notices-model.ts`](../src/blocks/app-shell-11/notices-model.ts) memuat contoh notifikasi. Kalimatnya ditulis sendiri untuk replika ini, dengan panjang yang mirip supaya tingginya sama dengan acuan.

### Tema terang

Pratinjau ikut skema warna sistem, jadi tema terang diukur langsung dengan cara yang sama. Angkanya ada di tabel di atas. Waktu transisi dan kotak fokus keyboard hanya dibaca di tema gelap.

| Titik | Gelap acuan / replika | Terang acuan / replika |
| --- | --- | --- |
| Latar, 700,125 | `#0a0a0a` / `#0a0a0a` | `#ffffff` / `#ffffff` |
| Sidebar, 120,300 | `#151515` / `#151515` | `#fcfcfc` / `#fcfcfc` |
| Kartu AI Drafts bagian atas, 100,752 | `#1b1b1b` / `#1b1b1b` | `#f5f5f5` / `#f5f5f5` |
| Hari terpilih, 1262,212 | `#e5e5e5` / `#e5e5e5` | `#171717` / `#171717` |
| New Event, 1300,742 | `#e5e5e5` / `#e5e5e5` | `#171717` / `#171717` |

Halaman dari server pengembangan dan dari build sama persis di 1440×900, di kedua tema.

### Mengulang pengukuran

```bash
id=app-shell-11
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
for w in 1920 1440 1024 768 700 640 639 480 390 320
do
  node tools/shot.mjs "$ref" r$w.png --size ${w}x900 --wait 3500
  node tools/shot.mjs "$build" b$w.png --size ${w}x900 --wait 3500
  node tools/diff.mjs r$w.png b$w.png seluruh=0,0,$w,900
done
node tools/diff.mjs r1440.png b1440.png tabutama=250,98,563,43 tabrincian=815,98,345,43 \
  utama=250,142,563,468 rincian=815,142,344,468 bangku=250,652,910,203 \
  tabbangku=250,857,910,43 bulan=1161,0,279,255 kosong=100,650,100,60
```

Perintah ini menghasilkan kolom **apa adanya**. Untuk kolom yang lain, ganti teks contoh di halaman replika dengan teks yang terlihat di acuan sebelum gambar diambil, misalnya lewat `page.evaluate`.

Untuk tema terang, pakai `?theme=light` dan ikuti [langkah 7 QA visual](../README.md#qa-visual).

Pusat kontrol di 1440×900: pencarian 90,74; notifikasi 90,114; Brief Queue 225,285; Operators 225,399; akun 225,878; lipat sidebar 258,450; proyek 340,25; lingkungan 480,25; kalender 1130,25; pengatur panel 1000, 1032, 1064, 1096, dan 1128 di y 74; `+4 more` 760,119; perbesar bangku kerja 1098,631; bulan berikutnya 1415,21. Satu keadaan diambil seperti ini:

```js
const page = await openPage(url, { width: 1440, height: 900, wait: 2500 })
await page.click({ x: 90, y: 114 })
await page.wait(700)
await page.screenshot("notifikasi.png")
await page.close()
```

## Keterbatasan blok ini

- **Bagian atas di 768 piksel.** Sidebar dan kalender sama-sama terbuka, jadi ruang di tengah sekitar 240 piksel. Di acuan nama dan tombol saling menimpa dan dua pengatur panel terpotong; replika meniru itu. Nama lingkungan di baris paling atas duduk sekitar 38 piksel lebih ke kanan daripada di acuan. Lihat juga [catatan di README](../README.md#memasang-blok-di-dashboard-sendiri).
- **Bulan dengan lima atau enam minggu.** Sebagian barisnya berbeda satu piksel karena pembulatan tinggi petak. Februari, yang tampil pertama kali, tidak terpengaruh.
- **Saat sidebar dilipat**, acuan mempersempit tulisan navigasinya sedikit demi sedikit. Replika langsung menyembunyikannya. Keduanya selesai dalam 200 ms.
- **Sengaja tidak ditiru, karena acuannya bermasalah:**
  - Angka hari terpilih yang disentuh pointer nyaris tidak terbaca di tema gelap acuan. Di replika warnanya tetap kontras.
  - Tombol tiga titik di daftar kalender tidak terlihat saat mendapat fokus keyboard di acuan. Di replika terlihat.
  - Tombol lipat sidebar tidak memberi tanda apa pun saat mendapat fokus keyboard di acuan. Di replika tooltip-nya muncul.
  - Tombol tandai semua sudah dibaca menghapus angka di notifikasi. Di acuan angkanya tetap.
  - Pilihan tema di menu akun menunjukkan tema yang sedang dipakai. Di acuan selalu System.
- **Diganti dengan sengaja:** merek, logo, nama orang, organisasi, proyek, alamat email, foto, dan kalimat contoh. Nama menjadi nama fiktif, foto menjadi inisial, logo menjadi ikon Lucide. Label umum seperti nama halaman dan menu tetap dipakai.
- **Belum diukur:** layar sentuh, lebar di antara sepuluh ukuran di atas, serta waktu transisi dan kotak fokus di tema terang.

## Memakai OperationsWorkbench sebagai komponen

```tsx
import { OperationsWorkbench } from "@/blocks/app-shell-11"

<OperationsWorkbench
  brand="Tally"
  organizations={["Nova", "Orbit"]}
  operators={[{ name: "Mira Cruz", status: "online" }]}
  today="2026-02-24"
  onAction={(name) => console.log(name)}
  renderPanel={(panel, tab) => (panel === "main" && tab === "Overview" ? <MyOverview /> : null)}
/>
```

| Prop | Tipe | Guna |
| --- | --- | --- |
| `brand` | `string` | nama di kiri atas dan di tombol Ask |
| `organizations` | `string[]` | daftar organisasi; yang terakhir terbuka lebih dulu |
| `operators` | `Operator[]` | orang di sidebar, dengan `status` `"online"` atau `"away"` |
| `notices` | `Notice[]` | isi notifikasi |
| `today` | `string` | hari ini, ditulis `2026-02-24` |
| `marked` | `string[]` | hari yang diberi titik |
| `accounts` | `CalendarAccount[]` | akun dan kalendernya |
| `events` | `UpcomingEvent[]` | daftar Up Next |
| `timezone` | `string` | tulisan di kaki kalender |
| `onAction` | `(name: string) => void` | dipanggil dengan nama halaman, tombol, atau pilihan menu |
| `renderPanel` | `(panel, tab) => ReactNode` | isi panel `"main"`, `"side"`, atau `"work"`; `null` menampilkan contoh |

Semua prop boleh dikosongkan; bawaannya data contoh. `accounts` adalah isi awal: perubahannya setelah halaman tampil tidak dibaca. Isi `today` sendiri, karena bawaannya tanggal data contoh.

Warna dan huruf hanya aktif bila `<html>` membawa `data-block="app-shell-11"`, lihat [README](../README.md#memasang-blok-di-dashboard-sendiri).

## Yang bisa dicoba

- Tarik garis di antara panel utama dan rincian, atau garis di atas bangku kerja.
- Klik lima tombol pengatur panel. Yang terakhir menyisakan satu panel saja.
- Klik garis kecil di tepi sidebar untuk melipatnya, lalu klik ikon Brief Queue.
- Perbesar bangku kerja, atau pilih **Reset layout** di menunya.
- Klik hari yang sudah terpilih untuk melepas pilihannya.
- Persempit jendela: tab yang tidak muat pindah ke menu `+N more`.

## Berkas

- [`index.tsx`](../src/blocks/app-shell-11/index.tsx): komponen, susunan panel, bilah atas, laci, dialog.
- [`sidebar.tsx`](../src/blocks/app-shell-11/sidebar.tsx): sidebar dan kartu AI Drafts.
- [`menus.tsx`](../src/blocks/app-shell-11/menus.tsx): menu proyek, lingkungan, akun, operator, panel, dan pencarian.
- [`tabs.tsx`](../src/blocks/app-shell-11/tabs.tsx): tiga bilah tab dan menu `+N more`.
- [`panels.tsx`](../src/blocks/app-shell-11/panels.tsx): isi contoh tiap tab dan garis pemisah.
- [`calendar.tsx`](../src/blocks/app-shell-11/calendar.tsx): kolom kalender.
- [`calendar-model.ts`](../src/blocks/app-shell-11/calendar-model.ts) dan [`calendar-model.check.ts`](../src/blocks/app-shell-11/calendar-model.check.ts): hitungan bulan dan pemeriksaannya.
- [`notices.tsx`](../src/blocks/app-shell-11/notices.tsx) dan [`notices-model.ts`](../src/blocks/app-shell-11/notices-model.ts): notifikasi.
- [`workbench.css`](../src/blocks/app-shell-11/workbench.css): token kedua tema.
