# Run Outcome Report (`agent-activity-5`)

Kartu ini adalah laporan akhir satu run agen: hasil tiap langkah, tombol untuk mencoba ulang yang gagal, satu penghalang yang harus dibuka dulu, pilihan menyimpan yang berhasil, dan pilihan membuang run-nya. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/agent-activity-5) saja. Pengujian mengirim gerakan pointer dan tombol. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi, 8 detik setelah halaman dibuka, saat kelima baris sudah masuk.

| Jendela | Seluruh gambar | Piksel dev vs build di atas 0 / di atas 3 |
| --- | ---: | ---: |
| 1920×900 | 0.005 | 0 / 0 |
| 1440×900 | 0.006 | 0 / 0 |
| 1024×900 | 0.009 | 0 / 0 |
| 768×900 | 0.012 | 0 / 0 |
| 700×900 | 0.015 | 0 / 0 |
| 640×900 | 0.016 | 0 / 0 |
| 639×900 | 0.016 | 0 / 0 |
| 390×900 | 0.026 | 0 / 0 |

| Wilayah di 1440×900 | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Kartu | 384,64,672,403 | 0.030 |
| Judul | 398,72,192,22 | 0.000 |
| Badge kepala | 870,72,146,22 | 0.745 |
| Baris 1 sampai 5 (judul dan badge pertama) | 424,113,296,24 · 424,167,426,24 · 424,221,224,24 · 424,275,226,24 · 424,329,226,24 | 0.109 · 0.081 · 0.038 · 0.203 · 0.038 |
| Perintah (monospace) | 424,138,336,17 | 0.000 |
| Rincian baris 3 | 424,246,400,17 | 0.000 |
| Teks penghalang | 424,354,480,20 | 0.002 |
| Tombol Grant | 426,380,142,28 | 0.000 |
| Grup tombol kaki | 401,430,257,28 | 0.000 |
| Ringkasan | 820,434,222,20 | 0.523 |
| Durasi | 990,113,52,240 | 0.000 |
| Ikon status | 398,113,20,240 | 0.021 |

| Wilayah tanpa huruf | Kotak | Luma |
| --- | --- | ---: |
| Tombol menu | 1017,69,28,28 | 0.000 |
| Sudut kartu | 384,64,16,16 | 0.055 |
| Sudut panel | 384,101,16,16 | 0.000 |
| Bidang panel | 900,190,90,180 | 0.000 |
| Garis bawah panel | 400,418,640,6 | 0.000 |

Di 1440×900 kartu mulai di (384,64), lebarnya 672 dan tingginya 403. Kepala setinggi 36, panel mulai di y=101 dan setinggi 321, kaki setinggi 44. Panel selebar kartu dan menutup garis sampingnya. Radius keduanya 14. Jarak antarbaris 12, jadi baris yang punya satu rincian berjarak 54. Grup tombol di kaki beradius 10, tombol tunggal beradius 8. Kolom durasi selalu minimal 48 lebarnya: di 390 itulah yang membuat teks semua baris melipat di lebar yang sama, juga pada baris yang durasinya hanya "0s". Aksi baris selalu terlihat di lebar 700 ke bawah yang diuji; di 768 ke atas aksi muncul saat barisnya disorot atau memuat fokus.

### Keadaan

54 keadaan dinilai per petak 24×24 terhadap keadaan diam (`d4-stateblocks.mjs`, perubahan dipotong di 24 luma). **54 dari 54** berada dalam 8, dan juga dalam 6. Lima yang terburuk:

| Keadaan | Kelebihan terbesar | Sebab |
| --- | ---: | --- |
| `completed` | 5.5 | pesan sedang meluncur saat gambar diambil |
| `menu-escaped` | 4.6 | cincin fokus, lihat [Keterbatasan](#keterbatasan-blok-ini) |
| `press80-copy1` | 4.1 | penghalusan huruf pada badge Unsupported berubah di tangkapan referensi ini; di replika tidak |
| `completed-menu`, `completed-rest` | 3.9 | nomor tiket diganti |

| Kontrol | Kotak | Sorot / tekan 80 ms / tekan 600 ms |
| --- | --- | --- |
| Menu | 1017,69,28,28 | 0.000 / 0.000 / 0.000 |
| Retry | 401,430,100,29 | 0.000 / 0.000 / 0.000 |
| Keep what succeeded | 501,430,157,29 | 0.000 / 0.000 / 0.000 |
| Grant issues:create | 426,380,141,29 | 0.000 / 0.000 / 0.000 |

| Isi yang muncul | Kotak | Utuh | Atas 6 px | Kiri 6 px |
| --- | --- | ---: | ---: | ---: |
| Menu | 836,100,210,155 | 0.014 | 0.000 | 0.000 |
| Menu, Discard disorot | sama | 0.049 | 0.000 | 0.011 |
| Menu setelah dibuang | sama | 0.003 | 0.000 | 0.000 |
| Tooltip Copy this row | 688,81,102,28 | 0.000 | | |
| Tooltip Retry this item | 614,189,105,28 | 0.000 | | |
| Pesan Kept what succeeded dengan Undo | 541,23,358,58 | 0.053 | 0.000 | 0.000 |
| Pesan Blocker cleared | sama | 0.031 | 0.000 | 0.000 |
| Pesan Retry finished, gagal / semua selesai | sama | 0.009 / 0.029 | 0.000 | 0.000 |
| Pesan Copied the row | sama | 0.031 | 0.000 | 0.000 |
| Baris 3 dan 4 saat dicoba ulang | 400,221,640,42 dan 400,275,640,42 | 0.090 dan 0.092 | | |
| Kartu setelah dibuang | 384,64,672,82 | 0.032 | | |
| Kartu setelah disimpan | 384,64,672,354 | 0.026 | | |
| Kartu setelah coba ulang | 384,64,672,403 | 0.030 | | |
| Kartu setelah semua selesai | 384,64,672,354 | 0.070 | | |

Kartu yang semua barisnya selesai bernilai 0.027 bila kotaknya berhenti sebelum baris tiket (384,64,672,280).

### Waktu transisi

Rekaman 60 frame per detik, dibaca per piksel. Waktu kirim perintah ke situs tidak dihitung. Satu frame sekitar 17 ms.

| Efek | Referensi | Build | Cara baca |
| --- | ---: | ---: | --- |
| Jeda baris 2, 3, 4, 5 setelah baris sebelumnya | 766 · 900 · 484 · 850 ms | 767 · 900 · 483 · 850 ms | frame dengan perubahan di atas 20.000 piksel |
| Baris masuk | 300 ms | 300 ms | (677,125), luma 44 → 66 dan 44 → 67 |
| Coba ulang sampai baris selesai | 1616 ms | 1617 ms | frame pertama putaran sampai perubahan hasil |
| Satu putaran indikator | 1000.2 ms | 999.8 ms | sudut pusat tinta di 400,225,16,16 |
| Sorot isi menu hilang bersama menu | 83 ms | 83 ms | (1030,171), 34 → 23 |
| Tooltip masuk | 100 ms | 100 ms | (700,85), 146 → 250 |
| Tooltip keluar | 117 ms | 117 ms | (700,85), 224 → 28 |
| Aksi baris muncul | 134 ms | 133 ms | (733,125), 27 → 138 dan 27 → 136 |
| Sorot tombol menu | 83 ms | 83 ms | (1021,73), 30 → 33 |
| Sorot Keep | 83 ms | 83 ms | (530,436), 37 → 44 |
| Pesan masuk | 234 ms | 249 ms | (842,45), 180 → 250 |
| Pesan ditutup dengan Undo | 84 ms | 83 ms | (842,45), 243 → 20 |

Pesan masuk dan keluar melewati luma yang sama di setiap frame: 180, 193, 203, 211, 219, 225, 231, 236, 239, 243, 245, 247, 249, 250, lalu 243, 232, 217, 198, 170 (build 169), 20. Pesan butuh 400 ms untuk berpindah, tetapi saat pergi ia dicabut di tengah jalan. Baris masuk dari opasitas 50% dan 4 piksel di bawah tempatnya dengan `cubic-bezier(0, 0, .2, 1)`. Kilau pada "Reading the report" melintas tiap 2400 ms; pemasangan garis lurus pada rekaman referensi meleset 1.9%.

Kerangka saat memuat dibandingkan pada frame 1105 ms (referensi) dan 1115 ms (build): kotak judul 398,70,214,24 bernilai 0.033, kotak tombol 1014,66,34,34 bernilai 0.145, batang baris 424,138,226,17 bernilai 0.003, batang durasi 1004,112,40,17 bernilai 0.019, batang kaki 398,176,262,34 bernilai 0.038 dan batang ringkasan 858,184,184,18 bernilai 0.058.

### Keyboard

Semua 35 langkah berada dalam 6 pada penilaian per petak; yang terburuk 2.4. Kotak di bawah memuat piksel yang berubah lebih dari 12 luma terhadap keadaan sebelum menekan tombol, dan sama di kedua halaman.

| Tab | Tujuan | Kotak |
| ---: | --- | --- |
| 1 | Menu | 1014,66,34,34 |
| 2, 3 | Copy baris 1 dan 2 | 688,81,102,59 · 818,135,102,59 |
| 4, 5 | Retry dan Copy baris 3 | 614,189,105,59 · 642,189,102,59 |
| 6, 7 | Copy baris 4 dan 5 | 619,243,102,59 · 618,297,102,59 |
| 8 | Grant | 423,335,252,76 |
| 9, 10 | Retry dan Keep di kaki | 398,427,106,34 · 498,427,163,34 |
| 11 | Keluar dari halaman, lalu mulai lagi dari menu | |

Mulai Tab ke-7 referensi meninggalkan dua piksel di (642,223), sehingga kotak hitungannya di sana ikut memanjang. Kotak di tabel untuk langkah 7 sampai 10 dibaca dari build.

Dua jalur lain: Tab, Enter, ↓, ↓, ↑, Escape, Space, ↑, Escape, Tab, Tab, Shift+Tab dengan jeda 220 ms, dan Tab, Enter, ↓, Escape, Tab, Tab, Tab dengan jeda 1000 ms. ↓ memperlihatkan menu 836,100,210,155. Escape mengembalikan fokus ke pemicu. Di dua jalur itu Enter dikirim tanpa karakternya, jadi tombolnya tidak terpicu.

**Enter dan Space diuji ulang** dengan karakternya (`text: "\r"` dan `" "` pada event `keyDown`), di setiap kontrol: menu dan isinya, Copy, Retry di baris 3, Grant, Retry dan Keep di kaki, Discard, dan Restore run. Dari 23 tangkapan, 21 bernilai 0.001–0.013 untuk seluruh gambar. Enter dan Space sama-sama membuka menu, dan Enter di isinya menjalankannya. Dua sisanya adalah Tab dan Enter setelah Keep. Di referensi Tab pertama berhenti di kotak pesannya, dan Tab kedua di Undo tanpa cincin fokus. Di replika Tab pertama langsung ke Undo dengan cincin. Undo lewat keyboard mengembalikan halaman seperti semula di keduanya.

### Tipografi

Hurufnya **Inter**, bukan Geist seperti blok lain. Buktinya: dengan Geist, teks rincian lebih sempit belasan piksel; dengan Inter teks yang sama bernilai 0.000. Ukuran dan bobot dipilih dengan mengubah nilainya di halaman replika lalu menilai kotak teksnya.

| Bagian | Huruf | Ukuran px | Bobot | Tinggi baris px |
| --- | --- | ---: | ---: | ---: |
| Judul | Inter | 14 | 600 | 20 |
| Judul baris | Inter | 13 | 400 | 20 |
| Rincian | Inter | 12 | 400 | 18 |
| Teks penghalang | Inter | 14 | 400 | 21 |
| Perintah | monospace sistem (Consolas di Windows) | 12 | 400 | 18 |
| Badge | Inter | 12 | 400 | 20 |
| Durasi dan ringkasan | Inter, angka tabular | 12 | 400 | 20 dan 16 |
| Tombol | Inter | 12.8 | 500 | 20 |
| Isi menu | Inter | 14 | 400 | 20 |
| Pesan, judul dan keterangan | huruf sistem (Segoe UI di Windows) | 14 dan 12 | 600 dan 400 | 20 dan 18 |

### Model datanya

[`model.ts`](../src/blocks/agent-activity-5/model.ts) menyimpan lima langkah dan durasinya. Jumlahnya dihitung, tidak ditulis: 4m 43s di awal, 5m 49s setelah coba ulang pertama, 6m 7s setelah semua selesai, dan 5m 1s bila hanya baris 5 yang dicoba ulang. Keempatnya sama dengan referensi.

- "Retry N failed" hanya menghitung yang gagal dan tidak terhalang. Langkah yang dilewati ikut dijalankan bila langkah yang ditunggunya ikut dicoba ulang.
- "N still failed" hanya menghitung yang gagal, bukan yang dilewati.
- Membuang run di tengah coba ulang menghentikan coba ulangnya. Referensi tidak diuji untuk urutan ini.

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya, dengan cara yang sama seperti tema gelap. Angka lama yang berasal dari thumbnail tidak dipakai lagi.

| Seluruh gambar | Terang | Gelap |
| --- | ---: | ---: |
| 1440×1000 | 0.005 | 0.006 |
| 1024×1000 | 0.006 | 0.008 |
| 768×1000 | 0.009 | 0.010 |
| 390×1000 | 0.022 | 0.023 |

Selisih kedua tema hampir sama karena asalnya sama: huruf dan isi yang sengaja diganti.

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 16 keadaan terang di 1440×1000. Dinilai sebagai perubahan terhadap halaman diam, kotak 24 px terburuk bernilai 2.3 dan tidak ada yang melewati batas 8. Enam langkah Tab pertama juga dibandingkan. Di langkah Tab pertama referensi belum menyorot tombol menu karena ikonnya masih dimuat, jadi urutannya terpaut satu langkah di rekaman ini.

Yang dibetulkan setelah diukur langsung: garis tepi lencana 15% (dulu 10%).

Untuk mengulang, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 4,5 detik sebelum mengambil gambar.

### Mengulang pengukuran

Sajikan build produksi, lalu ambil kedua halaman dengan jeda 8 detik karena laporannya masuk bertahap.

```bash
id=agent-activity-5
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
for w in 1920 1440 1024 768 700 640 639 390
do
  node tools/shot.mjs "$ref" r$w.png --size ${w}x900 --wait 8000
  node tools/shot.mjs "$build" b$w.png --size ${w}x900 --wait 8000
  node tools/diff.mjs r$w.png b$w.png seluruh=0,0,$w,900
done
node tools/diff.mjs r1440.png b1440.png kartu=384,64,672,403 judul=398,72,192,22 lencana=870,72,146,22 \
  menu=1017,69,28,28 perintah=424,138,336,17 rincian3=424,246,400,17 penghalang=424,354,480,20 \
  izin=426,380,142,28 kaki=401,430,257,28 ringkasan=820,434,222,20 durasi=990,113,52,240
```

Pusat kontrol di 1440×900: menu 1031,83; Retry 451,444; Keep 579,444; Grant 496,394; Copy baris 1 739,125; Retry baris 3 667,233; Copy baris 3 693,233; isi menu x=920 dengan y = 143, 171, 199, 236; Undo 862,41; Restore run 447,120. Satu keadaan diambil seperti ini:

```js
const page = await openPage(url, { width: 1440, height: 900, wait: 6500 })
await page.click({ x: 451, y: 444 })
await page.wait(700)
await page.screenshot("retrying.png")
await page.close()
```

## Keterbatasan blok ini

- **Badge dan ringkasan.** Badge kepala bernilai 0.745 dan ringkasan 0.523. Di ringkasan, huruf di x=853 sampai 877 jatuh di posisi subpiksel lain; penyebabnya tidak dicari.
- **Cincin fokus setelah Escape.** Bila menu dibuka dengan mouse lalu ditutup dengan Escape, referensi tidak menampilkan cincin fokus. Replika menampilkannya, supaya pengguna keyboard tahu letak fokusnya.
- **Fokus ke pesan.** Referensi punya satu perhentian Tab tambahan di kotak pesan dan tidak menggambar cincin di Undo. Replika melewati kotak itu dan menampilkan cincinnya.
- **Pesan yang pergi setelah coba ulang, kartu yang baru dibuang, dan menu yang tertutup setelah Discard** tidak tergambar di rekaman referensi. Waktunya tidak bisa dibandingkan. Waktu pergi pesan dibaca dari rekaman Grant dan Undo.
- **Diganti dengan sengaja:** nomor tiket menjadi fiktif, `LAB-482`. Teksnya sedikit berbeda lebar dan hanya tampak setelah baris 5 selesai.
- **Ditambahkan:** pesan bila peramban menolak papan klip. Referensi tidak diuji untuk itu.

## Memakai RunOutcomeReport sebagai komponen

```tsx
import { RunOutcomeReport } from "@/blocks/agent-activity-5"

<RunOutcomeReport
  title="Nightly import"
  runId="run_12ab34"
  stream={false}
  items={[
    { id: "fetch", title: "Fetch the export", outcome: "done", detail: "1,204 rows", seconds: 12 },
    {
      id: "load",
      title: "Load the rows",
      outcome: "failed",
      detail: "The connection was closed",
      seconds: 4,
      retry: { detail: "1,204 rows loaded", seconds: 20 },
    },
  ]}
  onOpenActivity={(id) => console.log(id)}
/>
```

| Prop | Tipe | Bawaan | Guna |
| --- | --- | --- | --- |
| `title` | `string` | contoh | judul kartu |
| `runId` | `string` | `run_7c31be` | disalin dari menu dan disebut di pesannya |
| `items` | `readonly RunItem[]` | lima langkah contoh | langkah beserta hasil, penghalang, dan hasil coba ulangnya |
| `stream` | `boolean` | `true` | `false` langsung menampilkan laporan lengkap |
| `onOpenActivity` | `(runId: string) => void` | | dipanggil oleh Full activity |

Coba ulang adalah simulasi: hasilnya diambil dari `retry` milik tiap langkah setelah 1,6 detik. Tokennya berlaku di bawah `html[data-block="agent-activity-5"]`.

## Yang bisa dicoba

- **Retry 1 failed** menjalankan baris 3 dan baris 4 yang menunggunya.
- **Grant issues:create** membuka penghalang baris 5; tombol di kaki menjadi Retry 2 failed.
- **Keep what succeeded** menutup yang tersisa; **Undo** di pesannya mengembalikan.
- Menu berisi Full activity, Copy run id, Copy the report, dan Discard. Setelah dibuang, run bisa dipulihkan dari kaki atau dari menu.
- Sorot sebuah baris untuk menyalin atau mencoba ulang baris itu saja.

## Berkas

- [`index.tsx`](../src/blocks/agent-activity-5/index.tsx): komponen, baris, pesan.
- [`model.ts`](../src/blocks/agent-activity-5/model.ts): tipe data, aturan coba ulang, jumlah durasi, data contoh.
- [`report.css`](../src/blocks/agent-activity-5/report.css): token kedua tema, animasi baris dan pesan.
