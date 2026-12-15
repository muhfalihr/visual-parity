# Project Timeline (`gantt-1`)

Halaman jadwal proyek: tabel tugas di kiri, linimasa berisi batang tugas di kanan. Batang bisa digeser dan ditarik ujungnya, panah menunjukkan tugas yang saling menunggu, dan linimasa punya lima skala waktu. Ada filter orang, menu tiap baris, dialog tugas, dan pesan dengan Undo. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/gantt-1) saja. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

Blok ini **desain saja**: perubahan disimpan di dalam komponen dan dilaporkan lewat `onChange`. Penyimpanan ke server ditulis oleh pemakainya.

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi terakhir.

| Jendela | Gelap | Terang |
| --- | ---: | ---: |
| 1920×1080 | 0.187 | 0.200 |
| 1440×900 | 0.276 | 0.285 |
| 1024×900 | 0.393 | 0.395 |
| 768×1000 | 0.493 | 0.498 |
| 640×1000 | 0.593 | 0.596 |
| 390×844 | 0.303 | 0.327 |

Hampir semua selisih itu berasal dari foto orang yang diganti inisial. Angkanya naik di jendela kecil karena foto mengisi bagian gambar yang lebih besar.

| Wilayah di 1440×900 | Kotak x,y,lebar,tinggi | Gelap | Terang |
| --- | --- | ---: | ---: |
| Bilah kiri: Today, skala, panah, judul | 16,16,700,48 | 0.001 | 0.005 |
| Tombol Add Task | 1274,24,140,32 | 0.126 | 0.114 |
| Filter orang (foto diganti) | 1168,20,104,40 | 13.701 | 13.163 |
| Kepala tabel | 16,65,520,64 | 0.005 | 0.002 |
| Nama tugas | 16,130,194,738 | 0.014 | 0.015 |
| Status | 216,130,96,738 | 0.019 | 0.063 |
| Orang (foto diganti) | 312,130,72,738 | 5.223 | 5.082 |
| Tanggal dan tombol baris | 384,130,150,738 | 0.001 | 0.000 |
| Kepala linimasa | 537,65,887,64 | 0.141 | 0.141 |
| Batang, panah, dan kisi | 537,130,887,738 | 0.014 | 0.045 |
| Kaki dengan penggeser | 16,868,1408,16 | 0.052 | 0.003 |
| Sudut kartu | 15,15,16,16 | 0.059 | 0.070 |
| Bidang tabel yang kosong | 100,855,200,10 | 0.000 | 0.000 |

Kartu mulai 16 piksel dari tepi jendela. Bilah atas setinggi 48, kepala tabel 65, tiap baris 40, kaki 16. Tabel selebar 520 dan bisa ditarik antara 180 dan 640. Kolomnya: nama 216, status 96, orang 72, tanggal 72, prioritas 96, diperbarui 84, dan tombol baris 64. Batang setinggi 20 dengan radius 6. Warnanya 20% untuk sisa pekerjaan dan 40% lagi untuk yang sudah selesai.

Tombol zoom berada 12 piksel dari tepi kanan linimasa. Bila penanda bulat di tepi kanan sejajar dengan tombol itu, tombolnya bergeser 28 piksel ke kiri, dan kembali setelah baris penanda itu tergulir menjauh. Ini diukur di referensi pada 1440×700, 768×700, 640×700, dan 390×844, saat diam dan setelah digulir 10, 30, dan 300 piksel.

Satu hari selebar 1920 piksel di skala Day, 160 di Week, 64 di Month, 128/7 di Quarter, dan 1920/365 di Year. Zoom berjalan dari 75% sampai 300%, 25% tiap langkah.

### Keadaan

79 keadaan per tema dinilai per petak 24×24 sebagai perubahan terhadap halaman diam (`d4-stateblocks.mjs`, perubahan dipotong di 24 luma).

| | Gelap | Terang |
| --- | ---: | ---: |
| Dalam batas 8 | 69 dari 79 | 69 dari 79 |
| Dalam batas 6 | 52 dari 79 | 50 dari 79 |

Yang di luar batas 8:

| Keadaan | Gelap / terang | Sebab |
| --- | ---: | --- |
| Kolom ditambah atau dilepas, lalu Escape | 23.4 / 23.0 | Replika mengembalikan fokus ke tombol `+`, dengan cincin dan tooltip-nya. Referensi kehilangan fokusnya: `Tab` berikutnya mulai lagi dari Today. Bila menu ditutup tanpa mengubah kolom, kedua halaman mengembalikan fokus ke `+`. Fokus yang hilang tidak ditiru |
| Mobile crash dilipat | 15.4 / 15.4 | foto diganti inisial, barisnya ikut naik |
| Satu daftar dilipat | 7.8 / 8.4 | sama |
| Dialog dengan seseorang dipilih | 14.0 / 14.1 | nama dan foto diganti |
| Skala Day | 12.1 / 12.1 | referensi salah menggambar kemajuan, lihat [Keterbatasan](#keterbatasan-blok-ini) |
| Filter orang terbuka | 10.1 / 10.3 | nama dan foto diganti |
| Submenu Assignee, dan pesannya | 8.3 / 7.7 | nama dan foto diganti |
| Tugas baru disimpan | 9.2 / 8.3 | baris yang tersorot setelah dialog menutup berbeda |
| Penanda di tepi diklik | 8.6 / ≤ 8 | baris di bawah pointer tersorot di referensi, tidak di replika |
| Dialog Edit | ≤ 8 / 9.5 | batang yang kabur di balik dialog masih tersorot di referensi |
| Dialog Edit, tugas terkunci | ≤ 8 / 11.5 | sama |

| Isi yang muncul | Kotak | Gelap | Terang |
| --- | --- | ---: | ---: |
| Menu skala | 94,55,146,180 | 0.348 | 0.345 |
| Menu tombol Add | 1282,58,136,68 | 0.094 | 0.081 |
| Menu kolom | 352,95,176,174 | 0.023 | 0.018 |
| Menu baris | 304,205,194,160 | 0.010 | 0.009 |
| Submenu Status / Priority | 492,264,162,124 / 492,292,162,124 | 0.005 / 0.003 | 0.003 / 0.005 |
| Menu klik kanan batang | 849,229,180,144 | 0.385 | 0.409 |
| Dialog New Task | 496,105,448,691 | 0.194 | 0.351 |
| Dialog dengan kalender terbuka | sama | 0.191 | 0.347 |
| Dialog dengan daftar Depends on terbuka | sama | 0.206 | 0.351 |
| Dialog New List / Rename List | 496,340,448,220 | 0.036 / 0.001 | 0.001 / 0.001 |
| Dialog Delete Task | 560,380,334,130 | 0.001 | 0.003 |
| Tooltip Today | 10,50,180,32 | 0.001 | 0.003 |
| Tooltip tombol kolom | 430,90,170,36 | 0.003 | 0.025 |
| Tooltip batang | 740,180,230,40 | 0.567 | 0.824 |
| Pesan Task moved dengan Undo | 540,22,360,98 | 0.036 | 0.003 |
| Pesan Unscheduled | 540,22,360,60 | 0.000 | 0.000 |
| Pesan Status / Priority updated | 542,24,356,57 | 0.005 / 0.005 | 0.002 / 0.002 |
| Pesan Removed / Task reordered | sama | 0.005 / 0.000 | 0.001 / 0.000 |
| Pesan List added / renamed | sama | 0.005 / 0.005 | 0.001 / 0.001 |
| Tooltip saat ujung batang ditarik | 970,185,200,50 | 4.180 | 4.389 |

Tooltip tarik masih bernilai 4 karena hurufnya duduk sepecahan piksel lebih ke kanan daripada referensi; menggesernya satu piksel penuh ke kiri atau ke kanan memperburuk nilainya. Hurufnya dihaluskan abu-abu seperti referensi, dan letak serta ukuran kotaknya sama.

| Linimasa di skala lain | Gelap | Terang |
| --- | ---: | ---: |
| Week | 0.087 | 0.132 |
| Quarter | 0.017 | 0.017 |
| Year | 0.196 | 0.223 |
| Day | 1.241 | 1.257 |

Kotaknya 537,65,887,804. Posisi gulir skala Year ikut jam saat itu, di kedua halaman, seperti Today; tangkapan referensinya diambil bersamaan dengan tangkapan replika.

### Waktu transisi

Rekaman 60 frame per detik di tema gelap, dibaca dari piksel yang berubah antar-frame. Satu frame sekitar 17 ms.

| Efek | Referensi | Build |
| --- | --- | --- |
| Tooltip mulai terlihat setelah pointer diam | 653–670 ms | 645–648 ms |
| Tooltip meluncur sampai diam | 134 ms | 117 ms |
| Tooltip pindah ke tombol sebelahnya | langsung, tanpa jeda | langsung, tanpa jeda |
| Pesan masuk | 416 ms | 400 ms |
| Pesan dengan Undo pergi | sekitar 8 detik | sekitar 8 detik |
| Pesan tanpa tombol pergi | sekitar 4 detik | sekitar 4 detik |
| Sorot baris | langsung | langsung |

Pesan melewati kotak yang sama di hampir setiap frame, saat datang dan saat pergi.

Dialog dan latar kaburnya dilukis jarang-jarang oleh peramban, 33 sampai 100 ms sekali, jadi lamanya tidak bisa dibandingkan dengan teliti. Pembukaannya selesai dalam 134–266 ms di referensi dan 117–133 ms di build. Linimasa bergulir halus dengan kurva bawaan peramban saat penanda di tepi diklik.

### Keyboard

`Tab` ditekan 76 kali di kedua halaman. Kotak piksel yang berubah dibandingkan.

| Tab | Tujuan | Kotak referensi dan replika |
| ---: | --- | --- |
| 1–4 | Today, skala, panah kiri, panah kanan | sama; lebar tooltip Today mengikuti tanggalnya |
| 5–7 | Filter orang, Add Task, panahnya | sama |
| 8 | Tombol kolom | sama |
| 9–59 | Tiap baris: pegangan, kotak centang atau panah lipat, tombol menu | pegangan bergeser 1 piksel, yang lain sama |
| 60 | Add task | sama |
| 61 | Garis pemisah | sama |
| 62–63 | Zoom in, zoom out | sama |
| 64 | Linimasa | Fokusnya jalur 3 piksel di tepi kiri linimasa, di bawah garis baris; tidak ada cincin di sisi lain |
| 65–76 | Batang, dari atas ke bawah; yang di luar layar digulir masuk | sama |

Enter dan Space diuji dengan karakternya di 16 urutan. Yang sama di kedua halaman: membuka menu skala dan memilih isinya, membuka menu kolom dan menu baris, masuk ke submenu dengan →, melipat daftar, mencentang baris, dan membuka dialog dari Add Task atau dari sebuah batang. Garis pemisah bergeser 16 piksel dengan ← dan →.

Yang ditambahkan di replika: ↑ dan ↓ di pegangan memindahkan baris itu. Di referensi Space dan ↓ di pegangan tidak mengubah apa pun.

### Tipografi

Hurufnya **Inter**.

| Bagian | Ukuran px | Bobot |
| --- | ---: | ---: |
| Judul bulan | 14 | 600 |
| Tombol bilah | 12.8 | 500 |
| Tombol Add Task | 14 | 500 |
| Isi menu | 14 | 400 |
| Kepala tabel | 12 | 500 |
| Nama tugas, tanggal, hari | 12 | 400 |
| Nama daftar, tugas induk, dan label batang | 12 | 500 |
| Status | 12 | 500 |
| Label hari ini | 12 | 500 |
| Pesan, judul dan keterangan | huruf sistem, 14 dan 12 | 600 dan 400 |

### Model datanya

[`gantt-model.ts`](../src/blocks/gantt-1/gantt-model.ts) memuat 2 daftar dan 15 tugas contoh, aturan rentang tiap skala, dan pemindahan baris.

- Kemajuan daftar dan tugas induk dihitung dari tugas di bawahnya, ditimbang dengan jumlah harinya. Hasilnya 49%, 27%, dan 21%, sama dengan referensi.
- Tugas induk mengikuti rentang anak-anaknya, jadi tidak punya batang sendiri.
- Linimasa memuat periode yang dilihat dan satu periode di tiap sisinya, lalu bertambah saat digulir ke ujung.
- Satu pemeriksaan bisa dijalankan sendiri: `node src/blocks/gantt-1/gantt-model.check.ts`. Isinya angka kemajuan, kolom yang bersambung di kelima skala, dan pemindahan baris.

### Tema terang

Pratinjau ikut skema warna sistem, jadi tema terang diukur langsung dengan cara yang sama. Angkanya ada di tabel di atas. Keyboard dan waktu animasi hanya diukur di tema gelap.

### Mengulang pengukuran

```bash
id=gantt-1
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
for s in 1920x1080 1440x900 1024x900 768x1000 640x1000 390x844
do
  node tools/shot.mjs "$ref" r$s.png --size $s --wait 3500
  node tools/shot.mjs "$build" b$s.png --size $s --wait 3500
  node tools/diff.mjs r$s.png b$s.png seluruh=0,0,${s%x*},${s#*x}
done
node tools/diff.mjs r1440x900.png b1440x900.png bilah=16,16,700,48 tambah=1274,24,140,32 \
  pil=1168,20,104,40 kepala=16,65,520,64 nama=16,130,194,738 status=216,130,96,738 \
  orang=312,130,72,738 tanggal=384,130,150,738 skala=537,65,887,64 batang=537,130,887,738 \
  kaki=16,868,1408,16 sudut=15,15,16,16 kosong=100,855,200,10
```

Untuk tema terang, pakai `?theme=light` dan ikuti [langkah 7 QA visual](../README.md#qa-visual).

Pusat kontrol di 1440×900: Today 57,40; skala 134,40; panah 199,40 dan 227,40; filter 1220,40; Add Task 1325,40; panahnya 1398,40; kolom 514,81; menu baris pertama 484,190; batang Access rules 850,230; ujungnya 695,230 dan 1006,230; penanda 1400,750; zoom 1401,833 dan 1401,853; garis pemisah 536,600. Satu keadaan diambil seperti ini:

```js
const page = await openPage(url, { width: 1440, height: 900, wait: 3500 })
await page.click({ x: 484, y: 190 })
await page.wait(800)
await page.screenshot("menu-baris.png")
await page.close()
```

Keadaan Today bergantung pada jam saat gambar diambil. Ambil kedua halaman berdekatan.

## Keterbatasan blok ini

- **Skala Day.** Referensi menghitung bagian yang selesai hanya dari potongan batang yang sedang dimuat: iOS audit tampak penuh dan tugas induknya tanpa kemajuan. Replika menghitungnya dari seluruh batang, jadi gambarnya sengaja berbeda (12.1 per blok, 1.24 untuk linimasa).
- **Label minggu di skala Month.** Di referensi jarak label dari garisnya ikut bulan yang ditampilkan: 6–7 piksel di Juli, 13 di Agustus, 18–19 di Juni. Replika selalu 6–7, jadi di bulan lain labelnya bergeser sampai 12 piksel (7.0–7.3 per blok). Di Week, Quarter, dan Year jaraknya sama, paling banyak berbeda 1 piksel.
- **Ujung gulir tegak.** Referensi berhenti 6 piksel lebih awal, jadi baris Add task terpotong 6 piksel di ujung gulir; replika menampilkannya utuh. Penggeser referensi juga lebih panjang (589 dan 578 piksel di 390×844, 404 dan 399 di 1440×700). Lebarnya, 7 piksel, dan bilahnya (642 piksel di 390×844) sama.
- **Fokus setelah kolom diubah.** Referensi kehilangan fokus setelah menu kolom ditutup dengan Escape, bila sebuah kolom ditambah atau dilepas. Replika mengembalikannya ke tombol `+` (23.4 per blok). Ini tidak ditiru.
- **Filter orang** adalah menu di replika dan panel berisi tombol di referensi. Pilihan yang terfokus diberi latar, bukan cincin. ↓ juga membukanya.
- **Sorot di bawah pointer yang diam.** Setelah dialog menutup, setelah penanda diklik, atau di balik dialog Edit, referensi menyorot baris atau batang di bawah pointer yang tidak bergerak, replika tidak (8.3–11.5 per blok). Setelah Unschedule sebaliknya: replika menampilkan tooltip batang yang masuk ke bawah pointer, referensi tidak.
- **Diganti dengan sengaja:** nama orang dan foto, menjadi nama fiktif dan inisial. Nama tugas dan daftar memakai label umum yang terlihat.
- **Belum diukur:** layar sentuh, lebar di antara enam ukuran di atas, serta animasi dan keyboard di tema terang (di sana hanya fokus linimasa, langkah 64, yang dibandingkan: 0.192).

## Memakai ProjectTimeline sebagai komponen

```tsx
import { ProjectTimeline } from "@/blocks/gantt-1"

<ProjectTimeline
  lists={[{ id: "web", name: "Website" }]}
  members={[{ id: "ana", name: "Ana Ruiz", role: "Design", initials: "AR", tint: "#1d4ed8" }]}
  tasks={[
    {
      id: "t1",
      name: "Draft the pages",
      listId: "web",
      status: "progress",
      priority: "normal",
      assignees: ["ana"],
      start: "2026-07-15",
      due: "2026-07-19",
      progress: 40,
      color: "violet",
      dependsOn: [],
      updated: "2026-07-14",
    },
  ]}
  date={new Date(2026, 6, 16)}
  onChange={({ lists, tasks }, change) => console.log(change.type, lists, tasks)}
/>
```

| Prop | Tipe | Bawaan | Guna |
| --- | --- | --- | --- |
| `lists` | `GanttList[]` | 2 daftar contoh | daftar dari atas ke bawah |
| `tasks` | `GanttTask[]` | 15 tugas contoh | tugas; tanpa `start` dan `due` tugas tidak punya batang |
| `members` | `GanttMember[]` | 4 orang contoh | orang yang bisa diberi tugas |
| `date` | `Date` | 19 Juli 2026 | hari yang dibuka; tugas yang jatuh tempo sebelumnya dianggap terlambat |
| `now` | `Date` | saat ini | letak garis merah dan tujuan tombol Today |
| `minDate`, `maxDate` | `Date` | 1 Januari 2026, 31 Desember 2027 | batas linimasa |
| `scale` | `"day" \| "week" \| "month" \| "quarter" \| "year"` | `"month"` | skala awal |
| `taskLink` | `(task) => string` | alamat halaman dengan `?task=` | alamat yang disalin Copy Task Link |
| `onChange` | `({ lists, tasks }, change) => void` | | dipanggil setelah tiap perubahan, juga setelah Undo |
| `onSelectionChange` | `(taskIds: string[]) => void` | | dipanggil saat baris dicentang |

`lists` dan `tasks` adalah isi awal. Perubahan prop itu setelah halaman tampil tidak dibaca; beri `key` baru untuk memulai ulang. Isi `date` sendiri, karena bawaannya adalah tanggal data contoh.

`change.type` berisi `task-added`, `task-changed`, `task-removed`, `task-moved`, `list-added`, `list-renamed`, `list-removed`, atau `list-moved`.

Warna dan huruf hanya aktif bila `<html>` membawa `data-block="gantt-1"`, lihat [README](../README.md#memasang-blok-di-dashboard-sendiri).

## Yang bisa dicoba

- Geser sebuah batang, atau tarik ujungnya. Pesannya punya **Undo**.
- Klik batang untuk membuka dialognya, klik kanan untuk menunya.
- Seret pegangan di kiri sebuah baris ke tempat lain, juga ke daftar lain.
- Klik penanda bulat di tepi linimasa untuk membawa batangnya ke tampilan.
- Pilih skala lain, lalu zoom dengan tombol di pojok.
- Tombol `+` di kepala tabel menambah kolom Priority dan Updated.
- Tarik garis antara tabel dan linimasa.

## Berkas

- [`index.tsx`](../src/blocks/gantt-1/index.tsx): komponen, bilah atas, filter, garis pemisah, pesan.
- [`gantt-model.ts`](../src/blocks/gantt-1/gantt-model.ts): tipe data, data contoh, skala, rentang, baris.
- [`gantt-model.check.ts`](../src/blocks/gantt-1/gantt-model.check.ts): pemeriksaan modelnya.
- [`use-timeline.ts`](../src/blocks/gantt-1/use-timeline.ts): skala, zoom, rentang, dan letak gulir.
- [`timeline.tsx`](../src/blocks/gantt-1/timeline.tsx): kepala linimasa, kisi, batang, panah, penanda, zoom.
- [`task-table.tsx`](../src/blocks/gantt-1/task-table.tsx): tabel, menu baris, seret baris.
- [`task-dialog.tsx`](../src/blocks/gantt-1/task-dialog.tsx): formulir tugas dan daftar.
- [`parts.tsx`](../src/blocks/gantt-1/parts.tsx), [`toast.tsx`](../src/blocks/gantt-1/toast.tsx), [`scrollbar.tsx`](../src/blocks/gantt-1/scrollbar.tsx), [`use-scroll.ts`](../src/blocks/gantt-1/use-scroll.ts): bagian kecil.
- [`gantt.css`](../src/blocks/gantt-1/gantt.css): token kedua tema dan animasi pesan.
