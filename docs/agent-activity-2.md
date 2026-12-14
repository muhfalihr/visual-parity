# Live Run Feed (`agent-activity-2`)

Kartu ini menampilkan riwayat pekerjaan agen, langkah aktif dan antreannya. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/agent-activity-2) saja. Pengujian mengirim gerakan pointer dan tombol. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

## Hasil pengukuran

Diukur langsung terhadap pratinjau publik, pada hasil build, di kedua tema. Angka adalah selisih luma rata-rata (0 = identik). Halaman diam diambil setelah **Done**, 11 detik sesudah halaman dimuat.

| Jendela | Gelap | Terang |
| --- | ---: | ---: |
| 1920×900 | 0.150 | 0.152 |
| 1440×900 | 0.200 | 0.203 |
| 1024×900 | 0.281 | 0.286 |
| 768×900 | 0.374 | 0.381 |
| 700×900 | 0.411 | 0.418 |
| 640×900 | 0.449 | 0.457 |
| 639×900 | 0.447 | 0.456 |
| 390×900 | 0.690 | 0.742 |

Sebagian sisa itu berasal dari cara referensi menggambar teks saat halaman diam. Begitu menu, tooltip, atau notifikasi muncul, referensi menggambar ulang huruf yang sama dan teksnya cocok dengan replika. Karena itu tiap wilayah dinilai dua kali.

| Wilayah, 1440×900 | Kotak x,y,lebar,tinggi | Diam, gelap / terang | Menu terbuka, gelap / terang |
| --- | --- | ---: | ---: |
| Ring atas dan kiri, garis kepala dan kaki | 447,63,546,1 · 431,80,1,420 · 432,134,576,1 · 432,465,576,1 | 0.000 / 0.000 | 0.000 / 0.000 |
| Sudut kartu | 431,63,16,16 | 0.105 / 0.039 | 0.105 / 0.039 |
| Judul | 486,80,139,20 | 3.311 / 3.762 | 0.000 / 0.000 |
| Lencana Done | 632,80,42,20 | 0.584 / 0.349 | 0.239 / 0.000 |
| Baris 1–7, bagian kiri | 444,y,330,34 dengan y = 147, 181, 215, 249, 283, 317, 351 | 0.679–1.010 / 0.413–0.844 | 0.000–0.005 / 0.000–0.001 |
| Baris 8, sesudah label layanan | 540,385,230,34 | 3.882 / 3.234 | 3.172 / 2.807 |
| Run complete | 444,419,210,34 | 1.005 / 0.780 | 0.004 / 0.004 |
| Hitungan di kaki | 440,470,200,40 | 0.561 / 0.248 | 0.167 / 0.170 |
| Rerun | 918,478,78,28 | 0.939 / 1.098 | 0.010 / 0.030 |

Baris 8 memuat nomor tiket yang diganti. Avatar dan nama juga diganti dan tidak dinilai.

Pada 1440×900 kartu mulai di (432,64), lebarnya 576 dan tingginya 454 sebelum ring. Kepala setinggi 71, isi berjarak 12 dari pemisah dan tiap baris setinggi 34; di Raw tiap baris 25,5. Kaki setinggi 53 mulai di y=465 untuk Done dan Stopped, 431 untuk Working dan 469 untuk Paused. Di lebar 390, kartu menempati x=24 sampai sebelum 366. Tombol salin dan buka selalu tampak di bawah 768px. Pada 768 ke atas keduanya muncul ketika baris disorot atau aksinya menerima fokus.

### Keadaan

Pada 1440×900, 26 keadaan pointer dan klik serta 19 langkah keyboard per tema dinilai sebagai perubahan terhadap halaman diam, per kotak 24px. Tidak ada yang melewati batas 8.

| Keadaan | Kotak terburuk, gelap / terang |
| --- | ---: |
| Sorot menu, baris, Rerun, Pause, Stop, Resume; Rerun ditahan | 0.3 / 0.5 |
| Menu terbuka, empat pilihannya disorot | 0.0 / 0.0 |
| Tooltip salin dan buka, klik buka berkas | 0.1 / 0.0 |
| Rerun, jeda, berhenti, berhenti saat jeda, berhenti setelah grep, notifikasi habis | 0.5 / 1.0 |
| Summary | 0.0 / 0.0 |
| Raw, juga dengan menu terbuka, dijeda, dan dihentikan | 6.8 / 3.2 |
| Tab 1–15 | 0.2 / 0.1 |
| Tab, Space, ↓, ↓, Escape di menu | 0.1 / 0.2 |

Angka 6.8 muncul pada Raw yang dijeda: gambarnya diambil tepat saat notifikasi sedang pergi.

| Isi yang muncul | Kotak | Gelap | Terang |
| --- | --- | ---: | ---: |
| Menu | 787,120,210,207 | 0.001 | 0.000 |
| Copy path | 704,154,82,32 | 0.380 | 0.226 |
| Open file | 734,154,75,32 | 0.368 | 0.203 |
| Notifikasi buka berkas | 542,24,356,37 | 0.000 | 0.001 |
| Dua notifikasi bertumpuk | 542,24,356,52 | 0.288 | 0.037 |
| Paused here | 444,249,552,38 | 0.000 | 0.000 |
| Log Raw | 432,135,576,254 | 0.104 | 0.102 |
| Log Raw sesudah Stop | 432,135,576,254 | 0.307 | 0.135 |

Simulasi tetap berjalan selama gambar diambil. Tangkapan sorot Pause dan Stop yang jatuh satu langkah lebih lambat daripada referensinya diambil ulang, bukan dinilai.

### Waktu transisi

- **Langkah simulasi** berganti tiap ±1,4 detik di kedua halaman.
- **Notifikasi masuk dan keluar** pada posisi dan kepekatan yang sama di tiap frame. Ia turun dari atas selama 400ms, bertahan 4 detik, lalu naik. Gerak keluarnya terpotong setelah 200ms, seperti di referensi.
- **Notifikasi kedua** mendorong yang pertama 14px ke bawah dan mengecilkannya menjadi 95%. Yang lama hilang pada waktunya sendiri.
- Sorot tombol dan menu memakai transisi bawaan komponennya. Keduanya tidak direkam ulang setelah hurufnya diganti.

### Keyboard

Tab berjalan dari menu, ke tombol salin dan buka di tiap baris dari atas ke bawah, lalu Rerun: 15 perhentian. Space membuka menu, panah memindahkan sorotan, dan Escape mengembalikan fokus ke tombolnya. Setelah Rerun, Pause, Resume, atau Stop ditekan, fokus pindah ke tombol penggantinya di kaki kartu.

### Tipografi

Teksnya Inter dan detailnya huruf mono bawaan sistem (Consolas di mesin pengukur). Notifikasi memakai huruf antarmuka sistem (Segoe UI). Versi pertama blok ini memakai Geist dan Geist Mono dengan ukuran pecahan, dan kotak teksnya berhenti di 3–14.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul | 14 | 500 | 20 |
| Pilihan menu | 14 | 400 | 20 |
| Status | 12 | 400 | 18 |
| Identitas, durasi, hitungan | 12, angka selebar sama | 400 | 20 |
| Label langkah | 13 | 400 | 20 |
| Detail langkah | 12 mono | 400 | 16 |
| Baris log Raw | 12 mono | 400 | 19,5 |
| Tombol kaki | 12,8 | 500 | bawaan |
| Notifikasi | 14 sistem | 500 | 19 |

### Model datanya

Demo dimulai dari dua langkah yang sudah selesai. Rerun kembali ke posisi ini. Durasi log dibaca di sisi kanan tiap baris Detailed. Urutannya 8.0 s, 5.0 s, 2.0 s, 320 ms, 9.0 s, 12.4 s, 6.0 s dan 2.0 s. Jumlah tampil sebagai 44.7 s. Setelah grep, Stop memberi 3 langkah dalam 15.0 s dan 5 dibatalkan. Stop lebih awal memberi 2 langkah dalam 13.0 s dan 6 dibatalkan. Raw memperlihatkan waktu dari 14:02:04 sampai 14:02:48. Berkas dihitung sekali per jalur unik, sedangkan pemanggilan alat dihitung dari langkah yang sudah selesai. Di akhir terdapat 2 berkas dan 4 panggilan.

Summary menghilangkan durasi namun tetap menampilkan detail. Raw juga memperlihatkan baris yang dilewati sesudah Stop. Menu tetap terbuka setelah mengganti tampilan atau menyalin transkrip. Semua perintah di log adalah teks contoh.

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya. Angkanya ada di tabel-tabel di atas. Yang dibetulkan kali ini: lencana Paused dan Cancelled berlatar putih, dan tombol menu tetap berlatar abu-abu saat disorot dalam keadaan terbuka.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori. Ambil sendiri dari `reui.io/preview/base/agent-activity-2`, 11 detik setelah halaman dimuat. Untuk tema, ikuti [langkah 7 QA visual](../README.md#qa-visual). Lalu nilai dengan kotak dari tabel:

```bash
node tools/diff.mjs referensi.png replika.png judul=486,80,139,20 lencana=632,80,42,20 baris1=444,147,330,34 hasil=444,419,210,34 kaki=440,470,200,40 rerun=918,478,78,28 menu=787,120,210,207
```

```js
import { openPage } from "./tools/cdp.mjs"
const page = await openPage("https://reui.io/preview/base/agent-activity-2", { width: 1440, height: 900, wait: 11000 })
await page.click({ x: 957, y: 492 })   // Rerun
await page.wait(700)
await page.click({ x: 880, y: 458 })   // Pause
await page.wait(700)
await page.screenshot("referensi-pause.png")
await page.close()
```

- Titik kontrol: Menu (982,99), Rerun (957,492), Pause (880,458), Stop (961,458), Resume (854,496), Stop saat jeda (961,496). Pilihan menu di x=895 dengan y=163, 191, 219, 280, 308. Klik (30,555) untuk menutup menu.
- Baris kedua (545,198), salin (745,198), buka (771,198). Tunggu 450 ms untuk sorot, 700 ms untuk klik.
- Untuk keyboard parkir pointer di (2,898), lalu `page.key("Tab")` dengan satu gambar per langkah.
- Sebagian tangkapan memuat kartu dua kali. Pastikan bagian bawah mulai y=560 hanya berisi latar, dan ulangi bila tidak.

## Keterbatasan blok ini

- **Teks saat halaman diam bernilai 0.4–3.8**, padahal huruf yang sama bernilai 0.000 begitu ada menu, tooltip, atau notifikasi. Itu cara peramban menggambar huruf di halaman referensi dan tidak dikejar.
- **Isi yang diganti.** Foto menjadi inisial MW dan nama menjadi Marina Weiss, yang 1px lebih lebar. Label layanan menjadi `issues` dan tiket menjadi `LAB-482`.
- **Kartu diberi filter netral** (`brightness-100`). Filter itu tidak mengubah warna, hanya membuat tepi huruf abu-abu seperti di referensi.
- **Kilau teks langkah aktif** tidak diukur terpisah. Ikon sementara berbentuk kotak selama aset publik dimuat tidak ditiru.
- Hasil clipboard, isi berkas yang diunduh dari referensi, dan tujuan tautan tidak diperiksa. Tidak ada pekerjaan sungguhan yang dijalankan.

## Memakai LiveRunFeed sebagai komponen

```tsx
import { FileText } from "lucide-react"
import { LiveRunFeed } from "@/blocks/agent-activity-2"

<LiveRunFeed
  title="Review notes"
  author="Nara Putri"
  started="09:30:00"
  initialCompleted={0}
  steps={[{
    icon: FileText,
    pending: "Reading notes",
    label: "Read notes",
    detail: "notes.md",
    file: "notes.md",
    durationMs: 2400,
    copy: "path",
    open: "file",
  }]}
/>
```

| Prop | Kegunaan |
| --- | --- |
| `title`, `author` | Judul dan nama yang menghasilkan inisial avatar. |
| `started` | Jam pada kartu. Pakai HH:mm:ss untuk menentukan detik awal log. Jika hanya HH:mm, detik mengikuti contoh publik. |
| `steps` | Daftar berurutan. Tiap langkah memerlukan `icon`, `label`, `detail` dan `durationMs`. `pending` mengisi judul sebelum selesai. `tag`, `copy` dan `open` mengatur penanda dan aksi baris. `raw` dan `result` mengisi log teks. |
| `initialCompleted` | Jumlah langkah yang sudah selesai pada awal simulasi dan setelah Rerun. Daftar sendiri dimulai dari awal secara bawaan. |
| `summary` | Teks pengganti hitungan berkas unik dari `file` dan jumlah langkah selesai dengan `tool: true`. |

## Yang bisa dicoba

- Tekan Pause, tunggu, lalu Resume. Tekan Stop dan perhatikan baris yang dicoret. Rerun mengembalikan posisi awal demo.
- Pilih Summary lalu Detailed sambil memperhatikan durasi di kanan. Pilih Raw untuk membaca log. Tutup menu dengan Escape.
- Sorot baris yang sudah selesai atau gunakan Tab. Coba salin jalur berkas. Aksi buka hanya menampilkan pemberitahuan simulasi. Download Log membuat berkas lokal saat dipilih.

## Berkas

| Berkas | Isi |
| --- | --- |
| [index.tsx](../src/blocks/agent-activity-2/index.tsx) | Kartu, langkah, jeda, penghentian, pengulangan dan notifikasi |
| [model.ts](../src/blocks/agent-activity-2/model.ts) | Data contoh, format durasi dan penyusunan log |
| [actions.tsx](../src/blocks/agent-activity-2/actions.tsx) | Menu, tooltip, salin dan unduh |
| [feed.css](../src/blocks/agent-activity-2/feed.css) | Token kedua tema, notifikasi dan animasi |
