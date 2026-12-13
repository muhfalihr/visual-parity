# Live Run Feed (`agent-activity-2`)

Kartu ini menampilkan riwayat pekerjaan agen, langkah aktif dan antreannya. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/agent-activity-2) saja. Pengujian mengirim gerakan pointer dan tombol. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255. Nol berarti luma identik. Semua gambar replika berasal dari build produksi pada port 4173 kecuali kolom pemeriksaan dev. Keadaan diam diambil setelah **Done**, saat ikon centang dan panah Rerun sudah tampil.

| Jendela | Seluruh gambar | Piksel dev vs build di atas 0 / di atas 3 |
| --- | ---: | ---: |
| 1920×900 | 0.635 | 0 / 0 |
| 1440×900 | 0.847 | 0 / 0 |
| 1024×900 | 1.191 | 0 / 0 |
| 768×900 | 1.588 | 0 / 0 |
| 700×900 | 1.913 | 0 / 0 |
| 640×900 | 2.093 | 0 / 0 |
| 639×900 | 2.140 | 0 / 0 |
| 390×900 | 2.391 | 0 / 0 |

Pada 1440×900 kartu mulai di (432,64), lebarnya 576 dan tingginya 454 sebelum ring. Kepala setinggi 71, isi berjarak 12 dari pemisah dan tiap baris setinggi 34. Kaki setinggi 53 mulai di y=465 untuk Done dan Stopped, 431 untuk Working dan 469 untuk Paused. Di lebar 390, kartu menempati x=24 sampai sebelum 366. Tombol salin dan buka selalu tampak pada lebar 700 ke bawah yang diuji. Pada 768 ke atas keduanya muncul ketika baris disorot atau aksinya menerima fokus.

| Elemen | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Kartu dengan ring | 431,63,578,456 | 4.163 |
| Avatar | 444,83,32,32 | 54.368 |
| Judul | 486,80,139,20 | 14.224 |
| Nama | 486,100,76,20 | 20.657 |
| Started | 577,100,80,20 | 20.423 |
| Done | 632,80,42,20 | 5.118 |
| Daftar | 432,135,576,330 | 4.777 |
| Baris dari atas ke bawah | 444,y,552,34 dengan y = 147, 181, 215, 249, 283, 317, 351, 385 | 5.917 · 5.299 · 3.758 · 6.869 · 4.401 · 5.558 · 6.980 · 5.665 |
| Run complete | 444,419,210,34 | 10.335 |
| Rerun | 918,478,78,28 | 3.988 |

| Wilayah tanpa huruf | Kotak | Luma |
| --- | --- | ---: |
| Atas dan kiri ring | 447,63,546,1 dan 431,80,1,420 | 0.000 dan 0.000 |
| Sudut kiri atas | 431,63,16,16 | 0.105 |
| Garis kepala dan kaki | 432,134,576,1 dan 432,465,576,1 | 0.000 dan 0.000 |
| Bidang kaki | 800,467,110,50 | 0.000 |
| Atas Rerun | 918,478,78,6 | 0.000 |

### Keadaan

Pada 1440×900 saya membandingkan 55 keadaan pointer dan 34 langkah keyboard terhadap Done. Untuk tiap piksel, ambil nilai mutlak perubahan luma dari diam dan batasi pada 24. Bandingkan kedua perubahan itu, rata-ratakan selisih mutlaknya per petak 24×24 lalu kurangi selisih diam di petak yang sama. Ambil kelebihan terbesar, dengan batas bawah nol. **88 dari 89** berada dalam 6 dan juga dalam 8. Satu pengulangan dilaporkan terpisah.

Sebagai kontrol, `d4-stateblocks.mjs` membandingkan kedua gambar keadaan secara langsung dengan potongan yang sama lalu mengurangi selisih diam. Hasilnya **42 dari 89** dalam 6 dan **86 dari 89** dalam 8. Kedua cara ini bisa berbeda pada tulisan baru dan ikon yang bergeser.

| Kontrol | Bingkai sorot / tekan 80 / tekan 600 ms | Perubahan maksimum per petak dalam urutan yang sama |
| --- | --- | --- |
| Menu | 0.000 / 0.000 / 0.000 | 0.00 / 3.43 / 3.43 |
| Rerun | 0.000 / 0.000 / 0.000 | 0.00 / 0.00 / 0.00 |
| Pause | 0.000 / 0.000 / 0.033 | 2.98 / 9.34 / 2.98 |
| Stop | 0.000 / 0.037 / 0.037 | 2.98 / 2.98 / 2.98 |

Bingkai adalah gabungan pita atas dan bawah setebal 5 piksel. Tombol kaki turun 1 piksel saat ditekan. Pada **Pause 80 ms**, referensi masih di grep dan replika sudah di query. Di (438,232) dan (438,266) warnanya bertukar antara #1e1e1e dan #171717. Petak (432,240) mencapai 9.34 atau 9.72 pada uji langsung. Diulang sendirian dengan urutan sama, kedua sorotan tetap di grep dan skornya 2.98 atau 7.64 pada uji langsung. Pengambilan gambar sebelumnya ikut memakan waktu saat simulasi tetap berjalan.

| Alur | Kelebihan maksimum per petak |
| --- | --- |
| Rerun lalu 4,5 dan 6,5 detik | 2.98 / 2.98 / 2.48 |
| Pause awal, setelah 6,5 detik, Resume | 4.25 / 4.22 / 2.98 |
| Stop awal, Stop setelah jeda, Stop setelah grep | 3.80 / 3.80 / 3.80 |
| Menu terbuka, Summary, Raw dengan menu terbuka | 3.43 / 3.43 / 3.43 |
| Setelah menu ditutup, Summary dan Raw | 0.00 / 3.28 |
| Raw dijeda dan dihentikan | 3.42 / 3.32 |
| Sorot baris, Copy path, klik salin, Open file | 1.92 / 1.81 / 1.48 / 1.42 |
| Klik buka berkas lalu pointer pergi | 3.71 / 3.71 |
| Copy Transcript, Download Log | 1.89 / 2.08 |

Pada uji langsung, **klik buka berkas** dan **pointer pergi** masing-masing mencapai 8.34. Keduanya masih menampilkan notifikasi jalur berkas. Tinta pesan mulai di (555,38) pada referensi dan (555,37) pada replika. Setelah pointer pergi referensi masih memperlihatkan ikon baris pada tangkapan itu. Bingkai salin di 733,186,24,24 bernilai 3.533. Tidak ada kelebihan lain di atas 8.

| Isi yang muncul | Kotak | Utuh | Atas 6 px | Kiri 6 px |
| --- | --- | ---: | ---: | ---: |
| Menu | 787,120,210,207 | 3.914 | 0.000 | 0.226 |
| Copy path | 704,154,82,28 | 10.629 | 5.179 | 36.849 |
| Open file | 734,154,75,28 | 15.405 | 5.662 | 35.001 |
| Run restarted | 542,24,356,37 | 4.317 | 0.015 | 0.090 |
| Run stopped | 542,24,356,37 | 4.403 | 0.015 | 0.090 |
| Opening | 542,24,356,37 | 12.640 | 0.015 | 0.090 |
| Downloading | 542,24,356,37 | 4.208 | 0.015 | 0.090 |
| Paused here | 444,249,552,38 | 0.579 | 0.000 | 0.000 |
| Run stopped di daftar awal | 444,215,552,34 | 5.714 | 0.000 | 0.000 |
| Langkah aktif setelah Rerun | 432,215,576,34 | 6.317 | 0.000 | 0.000 |
| Baris pertama yang dicoret setelah grep | 432,283,576,34 | 4.129 | 0.000 | 0.000 |
| Log Raw lengkap | 432,135,576,254 | 5.654 | 0.000 | 0.000 |

Kedua tooltip bergeser 1 piksel ke kanan mengikuti lebar teks baris. Jika kotak replika digeser dengan `@1,0`, nilai utuh, atas, kiri menjadi 9.468 / 0.008 / 0.185 untuk Copy path dan 4.046 / 0.009 / 0.095 untuk Open file.

### Waktu transisi

Rekaman berukuran 1406×769. Saya membaca kotak perubahan seluruh frame terlebih dahulu, lalu luma dan tepi di dalamnya. Waktu relatif di bawah mulai pada frame pertama yang terukur untuk masing-masing efek. Jeda mengirim perintah ke situs tidak dihitung.

| Efek | Referensi | Build | Cara baca |
| --- | ---: | ---: | --- |
| Muat, dari sorotan pertama sampai Done | 8467 ms | 8483 ms | Kaki berubah di (421,492) |
| Rerun sampai Done | 8483 ms | 8450 ms | Perubahan kaki dari Working ke Done |
| Putaran indikator | 1000.08 ms | 1000.08 ms | Sudut pusat tinta di 965,225,14,14 |
| Sorot Rerun | 84 ms | 84 ms | (909,487), luma 40 → 46 |
| Sorot Pause | 83 ms | 83 ms | (829,454), 40 → 46 |
| Sorot Stop | 83 ms | 84 ms | (915,454), 40 → 46 |
| Sorot menu | 83 ms | 83 ms | (957,99), 26 → 30 |
| Menu muncul | 83 ms | 83 ms | (975,232), dari sampel pertama yang berubah sampai 23 |
| Menu hilang | 83 ms | 84 ms | Tepi bawah di x=883, dari posisi terakhir y=326 sampai hilang, memakai frame terakhir sebelum tepi mulai bergerak |
| Copy path masuk | 133 ms | 134 ms | (698,164), dari perubahan pertama sampai dalam 1 tingkat dari 250 |
| Copy path hilang | 116 ms | 117 ms | Titik yang sama, menuju warna kartu atau teks di bawahnya |
| Run restarted masuk | 317 ms | 283 ms | (833,43), perubahan pertama sampai warna akhir 23 |
| Run restarted keluar | 167 ms | 250 ms | (833,43), perubahan pertama sampai warna halaman 18 |

Sesudah Rerun posisi sorotan adalah y=232, 266, 300, 334, 368, 402 pada x=421. Selang ke langkah berikutnya sampai Done berturut-turut 1400, 1433, 1400, 1417, 1417, 1416 ms pada referensi dan 1417, 1400, 1417, 1399, 1417, 1400 ms pada build. Saat pemuatan awal, selangnya 1417, 1400, 1416, 1400, 1434, 1400 ms dan 1434, 1416, 1400, 1417, 1400, 1416 ms. Tombol Pause, Resume dan Stop mengganti susunan daftar dalam satu perubahan besar. Warna tombol masih bertransisi sesudahnya.

### Keyboard

Kotak di bawah memuat piksel yang berubah lebih dari 35 luma terhadap keadaan sebelum menekan tombol. Ambang kotak menyaring perubahan kecil rasterisasi saat tooltip tampil. Perhitungan petak tetap memakai seluruh piksel. Semua 34 langkah di bawah ambang 6. Tekan Tab berulang dengan jeda 220 ms setelah Done.

| Tab | Tujuan | Referensi | Build | Petak terburuk |
| ---: | --- | --- | --- | ---: |
| 1 | Menu | 965,82,34,34 | 965,82,34,34 | 0.02 |
| 2 | Copy topic | 712,120,85,59 | 711,120,85,59 | 1.0 |
| 3 | Copy path | 704,154,82,59 | 705,154,82,59 | 3.5 |
| 4 | Open file | 734,154,75,59 | 735,154,75,59 | 3.48 |
| 5 | Copy command | 793,188,113,59 | 794,188,112,59 | 1.18 |
| 6 | Copy query | 798,222,90,59 | 801,222,89,59 | 3.05 |
| 7 | Open in console | 812,222,116,59 | 813,222,115,59 | 3.0 |
| 8 | Copy path | 753,256,82,59 | 753,256,82,59 | 0.0 |
| 9 | Open file | 782,256,75,59 | 783,256,75,59 | 0.9 |
| 10 | Copy command | 850,290,113,59 | 851,290,112,59 | 2.57 |
| 11 | Copy path | 738,324,82,59 | 737,324,82,59 | 4.2 |
| 12 | Open file | 767,324,75,59 | 767,324,75,59 | 4.19 |
| 13 | Copy name | 740,358,89,59 | 742,358,88,59 | 3.58 |
| 14 | Open in tracker | 755,358,111,59 | 756,358,112,59 | 3.68 |
| 15 | Rerun | 915,475,84,34 | 915,475,84,34 | 0.0 |
| 16 | Keluar | - | - | 0.0 |

Pada dua jalur berikut, M berarti ring menu 965,82,34,34 dan P adalah isi menu 788,132,208,184 di kedua halaman. T dan J memakai pasangan kotak Tab kedua dan ketiga di atas. Kotak P hanya meliputi perubahan yang melewati ambang, sedangkan ukuran menu penuh ada di tabel keadaan.

| Jeda | Tombol berurutan | Kotak per langkah | Petak per langkah |
| --- | --- | --- | --- |
| 220 ms | Tab, Enter, ↓, ↓, ↑, Escape, Space, ↓, Enter, Tab, Shift+Tab | M M P P P M P P P T M | 0.02 · 0.02 · 3.43 · 3.43 · 3.43 · 0.02 · 3.43 · 3.43 · 3.43 · 1.0 · 0.0 |
| 1000 ms | Tab, Enter, ↓, ↓, Escape, Tab, Tab | M M P P M T J | 0.02 · 0.02 · 3.43 · 3.43 · 0.02 · 1.0 · 3.5 |

Di dua jalur itu Enter dikirim tanpa karakternya (`page.key`), jadi Enter pertama hanya meninggalkan ring di pemicu. Panah bawah memperlihatkan Summary yang disorot, lalu Detailed. Panah atas kembali ke Summary. Escape mengembalikan fokus ke tombol. Space membuka menu, panah berikutnya menuju Detailed. Enter mempertahankan centangnya dan menu masih terlihat. Tab beralih ke Copy topic dan Shift+Tab kembali ke pemicu.

Enter dan Space lalu diuji ulang dengan karakternya (`text` pada event `keyDown`). Keduanya membuka menu, Enter memilih Detailed dan menyalin transkrip dengan menu tetap terbuka, dan tombol Copy serta Open file bekerja sama di kedua halaman. Uji itu menemukan satu cacat: setelah Rerun atau Stop ditekan lewat keyboard, replika kehilangan fokus. Sekarang fokus berpindah seperti di referensi: Rerun ke Pause, Pause ke Resume dan sebaliknya, Stop ke Rerun. Kesembilan langkah jalur Rerun, Pause, Resume, dan Stop menampilkan ring di tombol yang sama.

### Tipografi

Nilai berikut dibaca dari build. Referensi hanya diperiksa melalui posisi kata dan tinta. Hurufnya Geist, kecuali detail dan log yang memakai Geist Mono.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul dan opsi menu | 14.25 | 500 | 20 |
| Status di kepala | 12 | 500 | 20 |
| Identitas dan durasi | 12.375 | 375 | 20 |
| Langkah selesai | 13.5 | 410 | 20 |
| Langkah aktif | 13.75 | 400 | 20 |
| Detail | 11 | 400 | 16 |
| Tombol kaki | 13.25 | 500 | 20 |
| Notifikasi | 13.875 | 500 | 19 |

### Model datanya

Demo dimulai dari dua langkah yang sudah selesai. Rerun kembali ke posisi ini. Durasi log dibaca di sisi kanan tiap baris Detailed. Urutannya 8.0 s, 5.0 s, 2.0 s, 320 ms, 9.0 s, 12.4 s, 6.0 s dan 2.0 s. Jumlah tampil sebagai 44.7 s. Setelah grep, Stop memberi 3 langkah dalam 15.0 s dan 5 dibatalkan. Stop lebih awal memberi 2 langkah dalam 13.0 s dan 6 dibatalkan. Raw memperlihatkan waktu dari 14:02:04 sampai 14:02:48. Berkas dihitung sekali per jalur unik, sedangkan pemanggilan alat dihitung dari langkah yang sudah selesai. Di akhir terdapat 2 berkas dan 4 panggilan.

Summary menghilangkan durasi namun tetap menampilkan detail. Raw juga memperlihatkan baris yang dilewati sesudah Stop. Menu tetap terbuka setelah mengganti tampilan atau menyalin transkrip. Semua perintah di log adalah teks contoh.

### Tema terang

| Wilayah pada thumbnail | Gelap | Terang |
| --- | ---: | ---: |
| Seluruh 1080×720 | 1.913 | 1.021 |
| Kartu 323,47,434,343 | 5.738 | 5.291 |
| Atas 338,45,400,6 | 2.254 | 0.831 |
| Isi 635,106,75,35 | 0.000 | 0.000 |
| Kaki 550,354,120,28 | 0.000 | 0.000 |

| Sampel | Gelap publik / build | Terang publik / build |
| --- | --- | --- |
| Halaman 5,5 | #111111 / #121212 | #ffffff / #ffffff |
| Kartu 646,116 | #171717 / #171717 | #ffffff / #ffffff |
| Kaki 610,375 | #1e1e1e / #1e1e1e | #fafafa / #fafafa |
| Atas 580,48 | #1b1b1b / #191919 | #fefefe / #fdfdfd |

### Mengulang pengukuran

Jalankan `npm run build` dan sajikan hasil pada port 4173. Saat pengujian, dev aktif yang bisa memuat modul berada di 5174. Simpan referensi dan build dalam folder terpisah. Jangan masukkan gambar ke git.

```bash
id=agent-activity-2
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
dev="http://localhost:5174/?theme=dark&bare=1#/$id"
for w in 1920 1440 1024 768 700 640 639 390
do
  node tools/shot.mjs "$ref" r$w.png --size ${w}x900 --wait 10500
  node tools/shot.mjs "$build" b$w.png --size ${w}x900 --wait 10500
  node tools/shot.mjs "$dev" d$w.png --size ${w}x900 --wait 10500
  node tools/diff.mjs r$w.png b$w.png seluruh=0,0,$w,900
  node _research/scripts/mm-countdiff.mjs d$w.png b$w.png 0
  node _research/scripts/mm-countdiff.mjs d$w.png b$w.png 3
done
node tools/diff.mjs r1440.png b1440.png kartu=431,63,578,456 atas=447,63,546,1 kiri=431,80,1,420 \
  sudut=431,63,16,16 kepala=432,134,576,1 kaki=432,465,576,1 bidang=800,467,110,50 \
  avatar=444,83,32,32 judul=486,80,139,20 nama=486,100,76,20 mulai=577,100,80,20 done=632,80,42,20 \
  daftar=432,135,576,330 hasil=444,419,210,34 ulang=918,478,78,28 bingkai=918,478,78,6
for y in 147 181 215 249 283 317 351 385
do
  node tools/diff.mjs r1440.png b1440.png baris=444,$y,552,34
done
node tools/png.mjs words b1440.png 482,100,195,20
node tools/png.mjs scany b1440.png 438 80 500
```

Jika centang masih berupa kotak kosong, gerakkan pointer ke (2,890), tunggu 550 ms lalu tangkap ulang. Pastikan bagian bawah mulai y=550 hanya berisi latar. Untuk build dan dev saya juga memakai `page.setViewport(w,900)` setelah Done dan menunggu 550 ms per ukuran. Periksa geometri pada replika dengan `getBoundingClientRect()` dan `getComputedStyle()` untuk article, header, h1, li, code, footer, button, menu dan notifikasi. Uji radius dengan mengubah `article.style.borderRadius` di replika dari 12 hingga 16 px dan menilai sudut di tabel.

Contoh pengambilan satu keadaan dari akar proyek, dengan proses baru untuk tiap rangkaian. Ganti URL dengan URL build untuk pasangan kedua.

```js
import { openPage } from "./tools/cdp.mjs"
const p = await openPage("https://reui.io/preview/base/agent-activity-2",
  { width: 1440, height: 900, wait: 9600 })
try {
  await p.click({ x: 957, y: 492 })
  await p.wait(500)
  await p.screenshot("rerun.png")
  await p.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 880, y: 458 })
  await p.wait(450)
  await p.screenshot("pauseHover.png")
  await p.send("Input.dispatchMouseEvent", { type: "mousePressed", x: 880, y: 458, button: "left", clickCount: 1 })
  await p.wait(80)
  await p.screenshot("pause80.png")
  await p.wait(520)
  await p.screenshot("pause600.png")
  await p.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: 880, y: 458, button: "left", clickCount: 1 })
  await p.wait(700)
  await p.screenshot("pause.png")
} finally {
  await p.close()
}
```

Titik kontrol dan rangkaian lain pada 1440×900 mengikuti daftar ini. Untuk setiap hover tunggu 450 ms, tekan 80 dan 600 ms sebelum melepas, klik 700 ms, lalu tangkap notifikasi pada 4500 dan 6500 ms bila berlaku.

- Menu (982,99), Rerun (957,492), Pause (880,458), Stop (961,458), Resume (854,496), Stop saat jeda (961,496). Untuk Stop tunggu 400 ms sejak Rerun sebelum hover. Untuk jeda atau Stop awal klik langsung setelah 320 ms. Tepi tombol berturut-turut 968,85,28,28 · 918,478,78,28 · 840,444,80,28 · 926,444,70,28 · 829,482,91,28 · 926,482,70,28.
- Menu dibuka lalu tunggu 500 ms. Gunakan x=895 dan y=163, 191, 219, 280, 308 untuk Summary, Detailed, Raw, Copy Transcript dan Download Log. Untuk menyorot opsi tunggu 350 ms. Klik (30,555) untuk menutup. Ulangi Raw setelah Pause dan Stop awal.
- Baris kedua (545,198), salin (745,198), buka (771,198), keluar (12,550). Untuk tombol salin pakai 733,186,24,24. Untuk tiap isi yang muncul gunakan kotak tabel, lalu ulangi dengan tinggi 6 dan lebar 6.
- Untuk keyboard parkir pointer di (2,898), tunggu 300 ms setelah Done, simpan tangkapan awal dan jalankan urutan tabel dengan `p.key("Tab")` atau `p.key("Tab", ["shift"])`. Satu gambar per langkah. Gunakan batas 35 pada `d4-keysbox.mjs`.

```bash
node tools/diff.mjs r/menu.png b/menu.png menu=787,120,210,207 atas=787,120,210,6 kiri=787,120,6,207
node tools/diff.mjs r/tip.png b/tip.png tip=704,154,82,28 atas=704,154,82,6 kiri=704,154,6,28
node tools/diff.mjs r/stop.png b/stop.png pesan=542,24,356,37 atas=542,24,356,6 kiri=542,24,6,37
node tools/diff.mjs r/pause80.png b/pause80.png atas=840,445,80,5 bawah=840,468,80,5
D4_CLIP=24 node _research/scripts/d4-stateblocks.mjs r b r1440.png b1440.png 24
node _research/scripts/d4-keysbox.mjs r-keys b-keys 900 35
```

Skrip di `_research` hanya ada di mesin pengukuran. Untuk mengulang uji perubahan dengan gambar sendiri, bentuk empat matriks luma Rec. 709. Gunakan algoritme berikut dengan R dan B untuk keadaan serta R0 dan B0 untuk gambar diam masing-masing. Isikan nol di tepi sampai ukuran habis dibagi 24.

```python
import numpy as np

def petak(x):
    h, w = x.shape
    a = np.pad(x, ((0, -h % 24), (0, -w % 24)))
    return a.reshape(a.shape[0] // 24, 24, -1, 24).mean((1, 3))

def skor(R, B, R0, B0):
    dasar = petak(np.minimum(24, abs(R0 - B0)))
    r = np.minimum(24, abs(R - R0))
    b = np.minimum(24, abs(B - B0))
    return max(0, (petak(abs(r - b)) - dasar).max())
```

Untuk waktu, rekam `Page.startScreencast` dalam PNG dengan `everyNthFrame: 1`. Simpan waktu tiap aksi dan frame. Baca perubahan seluruh gambar lalu piksel pada tabel. Abaikan frame salah ukuran dan ulangi rekaman yang rusak. Gunakan koordinat pointer di atas dikurangi 17 pada x untuk lebar 1406. Rekam muat dan Rerun sampai Done, menu buka dan tutup, klik salin dan buka, Pause, Resume, Stop dan notifikasi sampai menghilang. Untuk indikator, ambil frame 250–1300 ms sejak Rerun. Hitung sudut momen pertama luma setelah mengurangi latar 30 terhadap pusat kotak. Buka lilitan sudut lalu bagi 2π dengan kemiringan regresi linear terhadap waktu.

```bash
for t in dark light
do
  curl -fsSL "https://reui.io/thumbnails/blocks/$id-$t.webp" -o "$id-$t.webp"
  node tools/read-image.mjs "$id-$t.webp" r-$t.png
  node tools/shot.mjs "http://localhost:4173/?theme=$t&bare=1#/$id" large-$t.png --size 1440x960 --scale 2 --wait 10500
  node tools/shrink.mjs large-$t.png b-$t.png 1080x720
  node tools/diff.mjs r-$t.png b-$t.png seluruh=0,0,1080,720 kartu=323,47,434,343 atas=338,45,400,6 bidang=635,106,75,35 kaki=550,354,120,28
  node tools/png.mjs sample b-$t.png 5,5 646,116 610,375 580,48
done
```

## Keterbatasan blok ini

- Foto diganti MW dan nama menjadi Marina Weiss. Lebar nama memungkinkan Started tetap di x=577 pada keduanya. Label layanan menjadi `issues` dan tiket menjadi `LAB-482`. Detail terakhir mulai di x=644 pada keduanya. Ikon memakai Lucide. Sisa bentuk huruf dan posisi subpiksel terlihat pada skor judul dan daftar. Sudut kartu 0.105 adalah hasil terendah dari uji radius, pada 14 px.
- Pergeseran terbesar pada keyboard ada di Tab keenam. Tepi kiri Copy query bergeser 3 px, lebarnya berkurang 1 px. Tooltip mengikuti posisi akhir detail. Pada Pause 80 ms dan pesan buka berkas, lihat kedua skor di bagian keadaan.
- Notifikasi Rerun mencapai warna akhir 34 ms lebih awal dan kembali ke latar 83 ms lebih lambat pada titik sampel. Siklus kilau teks aktif dan kurva tiap ikon belum diukur terpisah. Ikon sementara berbentuk kotak selama aset publik dimuat tidak ditiru.
- Interaksi diuji pada desktop gelap. Tema terang hanya diukur terhadap thumbnail. Warna hover terang, hasil clipboard, isi berkas yang diunduh dari referensi dan tujuan eksternal tidak diperiksa. Tidak ada pekerjaan sungguhan yang dibatalkan atau dijalankan.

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
| [feed.css](../src/blocks/agent-activity-2/feed.css) | Token kedua tema, huruf monospace dan animasi |
