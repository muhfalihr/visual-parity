# Drive Explorer

Penjelajah berkas dengan pohon folder, daftar, kisi, pencarian dan pengaturan akses. Replika ini dibuat dari tangkapan layar serta rekaman piksel [pratinjau publik](https://reui.io/preview/base/solution-files-1). Hanya halaman lokal yang diperiksa melalui DOM.

## Hasil pengukuran

Rata-rata selisih luma absolut pada seluruh jendela, dari (0,0). Makin kecil makin dekat. Dua kolom terakhir menunjukkan jumlah piksel yang berbeda antara dev dan build pada ambang lebih dari 0 dan 3 luma.

| Jendela | Gelap | Terang | Dev gelap >0 / >3 | Dev terang >0 / >3 |
|---|---:|---:|---:|---:|
| 1920×900 | 0,7429 | 0,7545 | 0 / 0 | 0 / 0 |
| 1440×900 | 0,9814 | 0,9980 | 44 / 16 | 64 / 3 |
| 1024×900 | 1,6949 | 1,7277 | 0 / 0 | 0 / 0 |
| 768×900 | 1,9037 | 1,6836 | 0 / 0 | 0 / 0 |
| 700×900 | 1,9307 | 1,6955 | 0 / 0 | 0 / 0 |
| 640×900 | 2,0306 | 1,8011 | 0 / 0 | 0 / 0 |
| 639×900 | 0,1998 | 0,1930 | 0 / 0 | 0 / 0 |
| 480×900 | 0,2660 | 0,2569 | 0 / 0 | 0 / 0 |
| 390×900 | 0,3274 | 0,3163 | 0 / 0 | 0 / 0 |
| 320×900 | 0,3995 | 0,3861 | 0 / 0 | 0 / 0 |

Pada 1440×900, tepi dalam bingkai dimulai di (24,24). Panel kiri berakhir di x=279. Bilah alat berada di y=83–135. Kartu pertama mulai di (296,172) dan tinggi kartu 58 px. Baris daftar pertama menempati y=372–422. Di 1024 px panel kiri masih terlihat. Di 768 px tombol navigasi membuka panel samping. Kartu tersusun dalam tiga kolom di 1440 px, dua di 1024, 768 dan 640 px, satu di 639 px. Tabel lebar dapat digulir ke samping. Pada lebar 390 px, baris daftar pertama mulai di y=574 dengan jarak antarbaris 41 px.

Koordinat ditulis sebagai x,y,lebar,tinggi. Bagian tanpa huruf mencakup garis, bidang kosong, ikon dan kotak centang.

| Bagian | Kotak | Gelap | Terang |
|---|---|---:|---:|
| Judul (1440) | 40,35,115,18 | 47,351 | 45,714 |
| Pengantar (1440) | 40,54,185,16 | 0,000 | 0,000 |
| Tombol atas (1440) | 1180,34,224,38 | 0,000 | 0,000 |
| My Drive di pohon (1440) | 32,91,239,36 | 0,000 | 0,333 |
| Studio Operations (1440) | 80,325,178,22 | 0,010 | 0,008 |
| Kapasitas (1440) | 32,760,239,110 | 0,660 | 0,542 |
| Jalur folder (1440) | 296,96,95,25 | 0,000 | 0,000 |
| Bilah alat (1440) | 876,90,524,38 | 0,318 | 0,117 |
| Tombol View (1440) | 1323,93,77,32 | 0,000 | 0,000 |
| Pencarian (1440) | 876,93,224,32 | 0,001 | 0,000 |
| Jenis (1440) | 1108,93,132,32 | 0,006 | 0,002 |
| Kelompok folder (1440) | 296,172,1104,124 | 0,053 | 0,058 |
| Kartu pertama (1440) | 296,172,363,58 | 0,103 | 0,115 |
| Nama kartu (1440) | 357,181,200,20 | 0,000 | 0,000 |
| Ukuran dan jumlah (1440) | 357,203,190,16 | 0,233 | 0,256 |
| Kepala tabel (1440) | 280,341,1136,31 | 0,440 | 0,633 |
| Ikon dan nama berkas (1440) | 320,372,360,458 | 0,003 | 0,002 |
| Lencana Folder (1440) | 944,388,48,20 | 0,686 | 0,448 |
| Kolom ukuran (1440) | 1056,372,100,458 | 0,000 | 0,000 |
| Tanggal pertama (1440) | 1179,375,105,24 | 0,020 | 0,005 |
| Pemilik (1440) | 731,372,138,458 | 10,606 | 10,772 |
| Garis tabel (1440) | 280,371,1136,1 | 0,000 | 0,000 |
| Bidang kosong (1440) | 560,385,100,30 | 0,000 | 0,000 |
| Centang baris (1440) | 296,389,16,16 | 0,000 | 0,000 |
| Batas panel (1440) | 279,91,1,738 | 0,000 | 0,000 |
| Ikon baris (1440) | 331,389,16,16 | 0,062 | 0,098 |
| Centang semua (1440) | 296,348,16,16 | 0,000 | 0,000 |
| Daftar ponsel (390) | 16,574,358,287 | 0,001 | 0,001 |
| Bilah ponsel (390) | 32,83,326,112 | 0,174 | 0,064 |
| Pencarian ponsel (390) | 32,123,326,32 | 0,000 | 0,000 |

### Keadaan

Untuk setiap piksel, hitung perubahan absolut dari gambar diam dan batasi pada 24 luma. Ambil rata-rata selisih kedua perubahan per blok 24×24, lalu kurangi selisih gambar diam yang dibatasi dengan cara sama. Kolom terakhir menghitung tangkapan di kedua tema dengan setidaknya satu blok melewati ambang.

| Kelompok | Per tema | Maks. gelap | Maks. terang | >6 | >8 |
|---|---:|---:|---:|---:|---:|
| Keyboard | 92 | 5,972 | 6,000 | 0 | 0 |
| Pohon, lokasi dan ponsel | 13 | 7,511 | 7,465 | 5 | 0 |
| Bilah alat dan pengurutan | 20 | 6,285 | 8,694 | 2 | 1 |
| Pilihan dan bintang | 11 | 5,684 | 5,486 | 0 | 0 |
| Menu dan panel | 25 | 10,447 | 8,557 | 13 | 2 |
| Buat, unggah dan notifikasi | 17 | 5,986 | 5,812 | 0 | 0 |

Klik nama folder membuka isinya. Klik berkas menampilkan pemberitahuan singkat. Klik cabang pohon memilih folder sekaligus melipat atau membukanya. Tanda bintang mengubah isi Starred. Memilih baris menampilkan jumlah dan ukuran total. Remove memindahkan pilihan ke Bin. Menu titik tiga menawarkan berbagi, salin tautan, ganti nama, bintang, pindah, riwayat, unduh dan buang. Menu View mengubah kepadatan, urutan dan kolom. Pencarian menyaring isi lokasi aktif.

**Bingkai kontrol tanpa teks**

| Keadaan | Kotak | Gelap | Terang |
|---|---|---:|---:|
| press01 left | 1184,37,6,32 | 0,000 | 0,042 |
| press02 left | 1184,37,6,32 | 0,010 | 0,026 |
| press03 left | 1184,37,6,32 | 0,010 | 0,000 |
| check box | 296,438,16,16 | 0,000 | 0,000 |
| hover edge | 280,423,6,50 | 0,000 | 0,000 |
| tab01 top | 1181,34,124,6 | 0,000 | 0,013 |
| grid edge | 296,340,6,241 | 0,000 | 0,010 |

**Konten yang muncul**

Setiap pasangan menunjukkan gelap / terang. Strip kiri dan atas masing-masing 6 px. Untuk panel yang menutupi layar, sudut membulat juga menangkap sebagian latar yang diburamkan.

| Keadaan | Kotak | Utuh | Kiri | Atas |
|---|---|---:|---:|---:|
| check | 280,136,1136,49 | 1,272 / 1,168 | 0,000 / 0,000 | 0,000 / 0,000 |
| file | 542,24,356,37 | 11,004 / 11,927 | 1,117 / 1,252 | 0,016 / 0,074 |
| menu | 1185,415,192,241 | 0,637 / 0,677 | 0,000 / 0,003 | 0,000 / 0,006 |
| item02 | 1185,415,192,241 | 0,637 / 0,727 | 0,000 / 0,003 | 0,000 / 0,006 |
| more | 1185,466,192,241 | 0,637 / 0,677 | 0,000 / 0,003 | 0,000 / 0,006 |
| view | 1100,129,300,236 | 4,096 / 4,014 | 0,432 / 0,597 | 0,028 / 0,024 |
| types | 1108,129,132,232 | 3,853 / 4,109 | 0,000 / 0,003 | 0,000 / 0,009 |
| new | 496,345,448,210 | 0,328 / 0,372 | 0,095 / 0,117 | 0,003 / 0,003 |
| rename02 | 496,345,448,210 | 0,277 / 0,313 | 0,095 / 0,117 | 0,003 / 0,003 |
| move02 | 464,193,512,514 | 3,749 / 3,873 | 0,652 / 0,774 | 0,351 / 0,500 |
| trash02 | 528,366,384,168 | 5,685 / 6,209 | 0,486 / 0,804 | 1,891 / 6,801 |
| share02 | 944,16,480,868 | 3,937 / 4,050 | 0,159 / 0,163 | 0,015 / 0,011 |
| history02 | 976,16,448,868 | 2,346 / 2,408 | 0,097 / 0,018 | 0,016 / 0,012 |
| phone | 0,0,288,900 | 1,174 / 1,087 | 0,000 / 0,000 | 0,000 / 0,000 |
| storage | 542,24,356,37 | 7,083 / 7,801 | 1,117 / 1,252 | 0,016 / 0,074 |
| density02 | 1246,201,140,64 | 5,888 / 6,351 | 0,089 / 0,164 | 0,026 / 0,046 |
| order02 | 1246,237,140,148 | 5,892 / 6,279 | 0,014 / 0,028 | 0,026 / 0,046 |
| none02 | 674,395,348,225 | 4,690 / 4,316 | 0,000 / 0,000 | 0,267 / 0,434 |

**Blok di atas 8 luma**

- Gelap share02 di (960,192) mencapai 10,447. Ada 3 blok di atas ambang 8. Inisial menggantikan foto anggota pada baris kedua panel berbagi.
- Terang none02 di (840,456) mencapai 8,694. Ada 1 blok di atas ambang 8. Ikon kosong dibuat ulang dengan Lucide dan lapisan kartu sederhana.
- Terang share02 di (960,192) mencapai 8,557. Ada 3 blok di atas ambang 8. Inisial menggantikan foto anggota pada baris kedua panel berbagi.

### Waktu transisi

Rentang dalam milidetik antara bingkai pertama dan terakhir yang berbeda pada seluruh halaman. Kolom berisi acuan / build. Satu bingkai bernilai 0, tanda – berarti tidak ada perubahan yang tertangkap. Penanda aksi berasal dari `marks.txt`. Rentang dapat mencakup sorotan sebelumnya, pemulihan fokus dan pengecatan ulang. Muat awal juga mencakup indikator situs. Pengukuran pemberitahuan mencakup waktu tampil.

| Aksi | Gelap | Terang |
|---|---:|---:|
| Menu sebelum Rename | 200 / 233 | 167 / 200 |
| Rename | 650 / 650 | 600 / 634 |
| Tutup Rename | 267 / 283 | 300 / 300 |
| Menu sebelum Move | 200 / 200 | 184 / 200 |
| Move | 400 / 317 | 400 / 383 |
| Tutup Move | 416 / 450 | 334 / 399 |
| Menu sebelum riwayat | 166 / 233 | 167 / 267 |
| Riwayat | 483 / 367 | 500 / 366 |
| Tutup riwayat | 350 / 383 | 383 / 384 |
| Menu sebelum buang | 184 / 183 | 183 / 183 |
| Buang | 250 / 333 | 250 / 350 |
| Tutup konfirmasi | 267 / 250 | 267 / 267 |
| Panel ponsel | 350 / 367 | 300 / 333 |
| Tutup panel ponsel | 417 / 350 | 366 / 400 |
| Sorot nama | 183 / 66 | 166 / 117 |
| Menu baris | 234 / 100 | 117 / 117 |
| Sorot Share | 183 / 216 | 183 / 200 |
| Share | 384 / 300 | 450 / 316 |
| Tutup Share | 383 / 450 | 417 / 550 |
| Centang | 300 / 283 | 250 / 250 |
| Bersihkan pilihan | 300 / 217 | 183 / 150 |
| Buka folder | 366 / 250 | 350 / 234 |
| Lipat pohon | 167 / 33 | 217 / 116 |
| Notifikasi berkas | 4266 / 4316 | 4233 / 4266 |
| Muat awal | 733 / 0 | 517 / 0 |
| Sorot New Folder | 150 / 83 | 134 / 134 |
| New Folder | 584 / 667 | 567 / 666 |
| Tutup New Folder | 383 / 450 | 366 / 366 |
| Jenis | 184 / 166 | 150 / 133 |
| Tutup jenis | 250 / 217 | 234 / 250 |
| View | 200 / 217 | 167 / 134 |
| Tutup View | 250 / 267 | 267 / 216 |
| Kisi | 267 / 250 | 183 / 300 |
| Daftar | 416 / 200 | 200 / 300 |

Pada irisan y=72–77 panel Share, tepi gelap yang terdeteksi bergerak dari x=984 ke x=944 dalam 200 ms pada acuan dan dari x=978 ke x=944 dalam 234 ms pada build. Pada tema terang, tepi bergerak dari x=959 ke x=945 dalam 117 ms pada acuan dan dari x=975 ke x=945 dalam 150 ms pada build. Deteksi memakai gradien terbesar di x=937–1009. Sampel pertama saat panel masih transparan dapat terlewat. Angka ini mengukur bagian gerakan yang terekam.

Pada titik (1253,41) di tombol New Folder, durasi sejak kanal hijau berubah sampai menetap dalam satu tingkat dari nilai akhir adalah 50 / 50 ms untuk gelap dan 50 / 134 ms untuk terang. Di (535,453) pada dialog, hasilnya 67 / 117 dan 83 / 117 ms. Interval antarbingkai tidak seragam.

### Keyboard

Tab melewati New Folder, Upload, pohon folder, Shared With Me, Recent, Starred, Bin, Get More Storage, pencarian, filter, pemilih tampilan, View, kartu folder, centang semua dan tombol urut. Setiap baris kemudian memiliki kotak centang, nama, bintang dan menu. Langkah terakhir keluar dari halaman.

Enter pada New Folder membuka dialog, Tab dan Shift+Tab berpindah di dalamnya. Escape kembali ke pemicu. Di pohon, panah berpindah ke cabang dan anaknya. Spasi dan Enter mengaktifkan cabang. Pada filter, Spasi membuka daftar, panah bawah menyorot Folders dan Enter memilihnya. Urutan lambat dimulai dengan klik menu baris pertama.

Kotak mencakup semua piksel dengan perubahan lebih dari 35 luma terhadap posisi diam. Bila berbeda, urutannya acuan / build. Kolom angka menunjukkan maksimum per blok. Pengambilan dilakukan setelah 220 ms per tombol atau 1000 ms untuk urutan lambat.

| Langkah | Tombol | Kotak gelap | Kotak terang | Gelap | Terang |
|---|---|---|---|---:|---:|
| tab01 | Tab | 1181,34,124,38 | 1181,34,124,38 | 0,104 | 0,033 |
| tab02 | Tab | 1307,34,96,38 | 1307,34,96,38 | 0,104 | 0,064 |
| tab03 | Tab | 29,88,245,42 | 29,88,245,42 | 0,104 | 0,066 |
| tab04 | Tab | 29,614,245,38 | 29,614,245,38 | 0,104 | 0,066 |
| tab05 | Tab | 29,648,245,38 | 29,648,245,38 | 0,104 | 0,066 |
| tab06 | Tab | 29,682,245,38 | 29,682,245,38 | 0,104 | 0,066 |
| tab07 | Tab | 29,716,245,38 | 29,716,245,38 | 0,104 | 0,066 |
| tab08 | Tab | 33,833,237,34 | 33,833,237,34 | 0,104 | 0,066 |
| tab09 | Tab | 873,90,230,38 / 36,39,1352,816 | 873,90,230,38 / 46,42,1343,813 | 2,322 | 2,778 |
| tab10 | Tab | 1105,90,138,38 | 1105,90,138,38 | 0,035 | 0,033 |
| tab11 | Tab | 1245,90,40,38 / 1246,91,38,36 | 1245,90,40,38 / 1246,91,38,36 | 1,125 | 1,795 |
| tab12 | Tab | 1320,90,83,38 | 1320,90,83,38 | 0,045 | 0,054 |
| tab13 | Tab | 293,169,369,64 | 293,169,369,64 | 0,059 | 0,064 |
| tab14 | Tab | 664,169,368,64 | 664,169,368,64 | 0,059 | 0,064 |
| tab15 | Tab | 1034,169,369,64 | 1034,169,369,64 | 0,059 | 0,064 |
| tab16 | Tab | 293,235,369,64 | 293,235,369,64 | 0,059 | 0,064 |
| tab17 | Tab | 293,345,22,22 | 293,345,22,22 | 0,059 | 0,064 |
| tab18 | Tab | 320,341,82,30 | 320,341,82,30 | 0,833 | 0,738 |
| tab19 | Tab | 720,341,87,30 | 720,341,87,30 | 0,833 | 0,844 |
| tab20 | Tab | 933,341,76,30 | 933,341,76,30 | 0,665 | 0,467 |
| tab21 | Tab | 1045,341,71,30 | 1045,341,71,30 | 0,819 | 0,828 |
| tab22 | Tab | 1168,341,101,30 | 1168,341,101,30 | 0,672 | 0,684 |
| tab23 | Tab | 293,386,22,22 | 293,386,22,22 | 0,059 | 0,064 |
| tab24 | Tab | 354,386,93,22 | 354,386,93,22 | 2,292 | 2,000 |
| tab25 | Tab | 447,380,34,34 | 447,380,34,34 | 0,422 | 0,441 |
| tab26 | Tab | 1346,380,34,34 | 1346,380,34,34 | 0,000 | 0,000 |
| tab27 | Tab | 293,437,22,22 | 293,437,22,22 | 0,000 | 0,000 |
| tab28 | Tab | 354,437,124,22 | 354,437,124,22 | 1,628 | 1,358 |
| tab29 | Tab | 478,431,34,34 | 478,431,34,34 | 0,422 | 0,441 |
| tab30 | Tab | 1346,431,34,34 | 1346,431,34,34 | 0,000 | 0,000 |
| tab31 | Tab | 293,488,22,22 | 293,488,22,22 | 0,000 | 0,000 |
| tab32 | Tab | 354,488,128,22 | 354,488,128,22 | 1,292 | 1,000 |
| tab33 | Tab | 482,482,34,34 | 482,482,34,34 | 0,000 | 0,017 |
| tab34 | Tab | 1346,482,34,34 | 1346,482,34,34 | 0,000 | 0,003 |
| tab35 | Tab | 293,539,22,22 | 293,539,22,22 | 0,000 | 0,000 |
| tab36 | Tab | 354,539,172,22 | 354,539,172,22 | 1,578 | 1,075 |
| tab37 | Tab | 526,533,34,34 | 526,533,34,34 | 0,247 | 0,266 |
| tab38 | Tab | 1346,533,34,34 | 1346,533,34,34 | 0,000 | 0,000 |
| tab39 | Tab | 293,590,22,22 | 293,590,22,22 | 0,000 | 0,000 |
| tab40 | Tab | 354,590,142,22 | 354,590,142,22 | 1,292 | 1,000 |
| tab41 | Tab | 496,584,34,34 | 496,584,34,34 | 0,273 | 0,286 |
| tab42 | Tab | 1346,584,34,34 | 1346,584,34,34 | 0,000 | 0,000 |
| tab43 | Tab | 293,641,22,22 | 293,641,22,22 | 0,000 | 0,000 |
| tab44 | Tab | 354,641,127,22 | 354,641,127,22 | 1,594 | 1,240 |
| tab45 | Tab | 481,635,34,34 | 481,635,34,34 | 0,000 | 0,016 |
| tab46 | Tab | 1346,635,34,34 | 1346,635,34,34 | 0,000 | 0,000 |
| tab47 | Tab | 293,692,22,22 | 293,692,22,22 | 0,000 | 0,000 |
| tab48 | Tab | 354,692,119,22 | 354,692,119,22 | 1,497 | 1,090 |
| tab49 | Tab | 473,686,34,34 | 473,686,34,34 | 0,000 | 0,028 |
| tab50 | Tab | 1346,686,34,34 | 1346,686,34,34 | 0,000 | 0,000 |
| tab51 | Tab | 293,743,22,22 | 293,743,22,22 | 0,000 | 0,000 |
| tab52 | Tab | 354,743,123,22 | 354,743,123,22 | 2,464 | 2,000 |
| tab53 | Tab | 477,737,34,34 | 477,737,34,34 | 0,422 | 0,443 |
| tab54 | Tab | 1346,737,34,34 | 1346,737,34,34 | 0,000 | 0,003 |
| tab55 | Tab | 293,794,22,22 | 293,794,22,22 | 0,000 | 0,000 |
| tab56 | Tab | 354,794,150,22 | 354,794,150,22 | 2,639 | 2,380 |
| tab57 | Tab | 504,788,34,34 | 504,788,34,34 | 0,422 | 0,441 |
| tab58 | Tab | 1346,788,34,34 | 1346,788,34,34 | 0,000 | 0,000 |
| tab59 | Tab | - | - | 0,000 | 0,000 |
| dialog01 | Tab | 1181,34,124,38 | 1181,34,124,38 | 0,010 | 0,033 |
| dialog02 | Enter | 36,34,1366,824 / 36,34,1366,823 | 31,31,1375,831 / 32,31,1374,831 | 3,288 | 1,290 |
| dialog03 | Tab | 36,34,1366,824 / 36,34,1366,823 | 31,31,1375,831 / 32,31,1374,831 | 3,288 | 1,290 |
| dialog04 | Shift+Tab | 36,34,1366,824 / 36,34,1366,823 | 31,31,1375,831 / 32,31,1374,831 | 3,288 | 1,290 |
| dialog05 | Escape | 1181,34,124,38 | 1181,34,124,38 | 0,000 | 0,033 |
| arrows01 | Tab | 1181,34,124,38 | 1181,34,124,38 | 0,064 | 0,033 |
| arrows02 | Tab | 1307,34,96,38 | 1307,34,96,38 | 0,064 | 0,049 |
| arrows03 | Tab | 29,88,245,42 | 29,88,245,42 | 0,059 | 0,064 |
| arrows04 | ↓ | 49,126,225,42 | 49,126,225,42 | 0,028 | 0,049 |
| arrows05 | → | 69,164,205,42 | 69,164,205,42 | 0,059 | 0,064 |
| arrows06 | ← | 49,126,225,42 | 49,126,225,42 | 0,028 | 0,049 |
| arrows07 | Spasi | 49,103,1316,720 | 49,103,1316,720 | 5,972 | 6,000 |
| arrows08 | Enter | 49,103,1316,720 | 49,103,1316,720 | 5,972 | 6,000 |
| arrows09 | Escape | 49,103,1316,720 | 49,103,1316,720 | 5,972 | 6,000 |
| layout01 | Tab | 1181,34,124,38 | 1181,34,124,38 | 0,010 | 0,064 |
| layout02 | Tab | 1307,34,96,38 | 1307,34,96,38 | 0,064 | 0,064 |
| layout03 | Tab | 29,88,245,42 | 29,88,245,42 | 0,059 | 0,064 |
| layout04 | Tab | 29,614,245,38 | 29,614,245,38 | 0,021 | 0,064 |
| layout05 | Tab | 29,648,245,38 | 29,648,245,38 | 0,021 | 0,064 |
| layout06 | Tab | 29,682,245,38 | 29,682,245,38 | 0,002 | 0,064 |
| layout07 | Tab | 29,716,245,38 | 29,716,245,38 | 0,002 | 0,064 |
| layout08 | Tab | 33,833,237,34 | 33,833,237,34 | 0,000 | 0,064 |
| layout09 | Tab | 873,90,230,38 / 36,39,1352,816 | 873,90,230,38 / 46,42,1343,813 | 2,322 | 2,778 |
| layout10 | Tab | 1105,90,138,38 | 1105,90,138,38 | 0,035 | 0,033 |
| layout11 | Spasi | 1108,141,130,220 | 1108,142,130,220 | 3,425 | 3,802 |
| layout12 | ↓ | 1108,141,130,220 | 1108,142,130,220 | 3,425 | 3,802 |
| layout13 | Enter | 296,90,1069,733 | 331,90,1034,733 | 3,559 | 3,052 |
| layout14 | Escape | 296,90,1069,733 | 331,90,1034,733 | 3,559 | 3,052 |
| slow01 | Klik | 458,391,907,265 / 457,391,908,265 | 458,391,917,266 / 457,391,918,266 | 3,425 | 3,802 |
| slow02 | ↓ | 458,391,907,265 / 457,391,908,265 | 458,391,917,266 / 457,391,918,266 | 3,425 | 3,802 |
| slow03 | ↓ | 458,391,907,265 / 457,391,908,265 | 458,391,917,266 / 457,391,918,266 | 3,425 | 3,802 |
| slow04 | Escape | 458,380,922,34 / 457,380,923,34 | 458,380,922,34 / 457,380,923,34 | 0,418 | 0,101 |
| slow05 | Shift+Tab | 447,380,34,34 | 447,380,34,34 | 0,418 | 0,365 |

Dari 184 langkah, 164 menghasilkan kotak perubahan yang sama persis dan 16 lainnya berselisih hingga 2 px. Pada tab09 dan layout09 di kedua tema, teks di luar pencarian ikut digambar ulang. Kotak seluruh perubahan pada build menjadi (36,39,1352,816) untuk gelap dan (46,42,1343,813) untuk terang. Jika diukur hanya di sekitar pencarian, keempat cincin fokus di kedua halaman berada di (873,90,230,38). Gunakan `python $k-ring.py` untuk mengulang pengukuran lokal.

### Tipografi

Inter Variable, dibaca dari gaya terhitung pada build di kedua tema.

| Elemen | Ukuran px | Bobot | Tinggi baris px |
|---|---:|---:|---:|
| Judul halaman | 16 | 600 | 16 |
| Pengantar, keterangan kartu, lencana jenis | 12 | 400 | 16 |
| Judul kelompok | 12 | 500 | 16 |
| Nama kartu folder | 14 | 500 | 20 |
| Nama folder di tabel | 14 | 600 | 20 |

### Model datanya

Angka ukuran dan jumlah berasal dari tampilan folder utama serta penelusuran anak folder. Ukuran berkas contoh sudah dibulatkan pada acuan. Model menjumlahkan ukuran dalam bita, menghitung folder dan berkas turunannya, lalu memformat satuan berbasis 1024. Pemakaian awal terlihat sebagai 1,77 TB dari 2,00 TB atau 88%. Angka riwayat versi selain baris yang diamati merupakan simulasi.

### Tema terang

Kedua tema diukur langsung dengan preferensi sistem Edge. Tabel berikut berisi nilai acuan / build pada 1440×900. Thumbnail publik disimpan terpisah.

| Titik | Gelap | Terang |
|---|---|---|
| Latar (0,0) | #121212 / #121212 | #ffffff / #ffffff |
| Bingkai dalam (25,50) | #171717 / #171717 | #ffffff / #ffffff |
| Garis (280,82) | #2e2e2e / #2e2e2e | #e5e5e5 / #e5e5e5 |
| Kartu (500,218) | #212121 / #212121 | #ffffff / #ffffff |
| Pencarian (900,116) | #212121 / #212121 | #ffffff / #ffffff |
| My Drive (142,118) | #262626 / #262626 | #f5f5f5 / #f5f5f5 |

### Mengulang pengukuran

Skrip bantu dan PNG di `_research` hanya tersedia di ruang kerja lokal. Gunakan direktori baru untuk rekaman. Pengambilan acuan memakai halaman baru per urutan, misalnya untuk menu baris pertama.

```js
const p = await openPage("https://reui.io/preview/base/solution-files-1", {
  width: 1440, height: 900, scheme: "light", wait: 2450
})
try {
  await p.click({ x: 1363, y: 397 })
  await p.wait(700)
  await p.screenshot("_research/previews/solution-files-1-light/menu.png")
} finally {
  await p.close()
}
```

New Folder (1244,53), Upload (1350,53), pencarian (969,109), jenis (1170,110), kisi (1298,109), View (1364,109), urut ukuran (1065,356), centang semua (305,356), centang baris (304,396), bintang (460,397), kartu (435,205), berkas (442,448) dan navigasi ponsel (48,99). Sesudah menu pertama terbuka, gunakan x=1286 di y=435,490,545,574,638. Untuk sorotan tunggu 450 ms, tekan selama 80 dan 600 ms sebelum dilepas. Pemberitahuan diperiksa lagi pada 4500 dan 6500 ms. Daftar koordinat dan urutan lengkap tersimpan di `solution-files-1-assist-series.mjs`.

```bash
id=solution-files-1
k=_research/scripts/$id-assist
r=_research/previews/$id
q=_research/qa/$id
npm run build
# Jalankan pratinjau produksi di port 4173 dan dev di 5173.
for t in dark light; do
  node $k-sizes.mjs ref $t
  node $k-sizes.mjs dev $t
  node $k-browser.mjs ref $t dialog arrows layout tab slow phone menu view new upload types grid check row folder file more tree fold shared recent star bin storage sort all search none hover rename share move history trash density order owner filter studio brand campaign client add press item mark clear toast download binmenu filtering staritem version current swap
  bash $k-measured-film.sh ref $t
done
node $k-reref.mjs ref dark layout
bash $k-measured.sh
node $k-series.mjs retake dark layout
cp "$q/retake-dark/layout01.png" "$q/measured-dark/layout01.png"
for t in dark light; do
  for p in 5173 4173; do
    node tools/shot.mjs "http://localhost:$p/?theme=$t&bare=1#/$id" "$q/check-$t-$p.png" --size 1440x900 --wait 3000
  done
  for n in 0 3; do
    node _research/scripts/mm-countdiff.mjs "$q/check-$t-5173.png" "$q/check-$t-4173.png" "$n"
  done
done
for t in dark light; do
  bash $k-measured-film.sh build $t
  a=$r-$t/w1440.png
  b=$q/measured-$t/w1440.png
  node tools/diff.mjs $a $b seluruh=0,0,1440,900 nama=320,372,360,458 ukuran=1056,372,100,458
  node tools/diff.mjs $r-$t/menu.png $q/measured-$t/menu.png menu=1185,415,192,241 kiri=1185,415,6,241 atas=1185,415,192,6
  for f in "$a" "$b"; do node tools/png.mjs sample "$f" 0,0 25,50 280,82 500,218 900,116 142,118 946,395; done
  python $k-motion.py $r-$t-film-* $q/measured-$t-film-*
done
python $k-release-score.py measured
python $k-prodregions.py measured
python $k-measured-trace.py
python $k-edge.py $r-dark-film-rows $r-light-film-rows $q/measured-dark-film-rows $q/measured-light-film-rows
python $k-ring.py
node $k-focus.mjs
node $k-flow.mjs
```

Skrip skor memakai koefisien luma 0,2126, 0,7152 dan 0,0722. Perhitungan memakai PNG ukuran asli. Untuk layout05 gelap, pengambilan ulang menggantikan tangkapan yang rusak. Skrip alur menggunakan berkas teks lokal `_research/qa/solution-files-1/local-check.txt` dan memeriksa DOM replika saja.

## Keterbatasan blok ini

- Selisih seluruh layar paling besar pada lebar 640 px, yakni 2,0306 gelap dan 1,8011 terang. Pada lebar ini tabel masih menampilkan kolom pemilik. Di 1440 px, judul Luma Drive menghasilkan 47,351 dan 45,714, kolom pemilik 10,606 dan 10,772.
- Ada 3 keadaan di atas 8 luma dan 20 di atas 6, termasuk ketiga keadaan tadi. Rinciannya ada di bagian Keadaan. Gerak tepi Share yang terukur lebih lama 34 ms pada gelap dan 33 ms pada terang. Saat muat awal hanya satu bingkai perubahan lokal terukur, sehingga durasi masuk tidak bisa dibandingkan secara terpisah.
- Pada 1440×900, pengambilan awal dev terhadap build mencatat 16 piksel gelap dan 3 piksel terang di atas 3 luma. Pengambilan ulang dengan waktu tunggu 3000 ms memberi 0 piksel di atas 3 pada kedua tema. Ada 161 piksel terang yang berbeda hingga 2 luma dan 0 piksel gelap yang berbeda. Penyebab variasi antarrekaman belum dipastikan.

- Luma pada judul dan kolom pemilik mencakup penggantian nama dan foto. Inisial memakai ruang avatar yang sama. Panjang teks dan urutan alfabet beberapa berkas contoh berubah. Ilustrasi kosong dibuat dari bentuk sederhana dan ikon Lucide.
- Semua perubahan berada dalam memori selama komponen terpasang. Unggahan tetap lokal. Unduhan nyata hanya tersedia untuk berkas yang dipilih pengguna. Data bawaan, riwayat versi, pengembalian revisi, kapasitas dan undangan merupakan simulasi. Izin berbagi hanya berlaku selama panel terbuka. Salin tautan tidak memberikan akses ke berkas lokal di perangkat lain.
- Tidak ada pengujian pengiriman undangan, layanan penyimpanan, pengunduhan dari server, kedaluwarsa otomatis Bin atau isi asli revisi. Dialog sistem pemilih berkas tidak diberi skor. Durasi CSS murni dan semua kombinasi urutan tindakan tidak diukur.

## Memakai DriveExplorer sebagai komponen

```tsx
import { DriveExplorer } from "@/blocks/solution-files-1"

export function Library() {
  return <DriveExplorer title="Atlas Drive" onChange={files => console.log(files.length)} />
}
```

Pasang `data-block="solution-files-1"` pada elemen html. Tambahkan kelas `dark` untuk tema gelap.

| Prop | Tipe | Fungsi |
|---|---|---|
| title | string | Judul halaman dan panel seluler. Bawaan Luma Drive. |
| initialFiles | DriveItem[] | Data awal. Gunakan ID unik dan parent bernilai root atau ID folder induk. Isi bytes untuk berkas, nol untuk folder. |
| onChange | (files: DriveItem[]) => void | Menerima daftar setelah perubahan data lokal. |

## Yang bisa dicoba

- Buka folder dari pohon atau kartu. Kembali melalui jalur folder di atas tabel.
- Cari `pdf`, ganti jenis berkas, lalu aktifkan kisi atau sembunyikan kolom dari View.
- Buat folder, ganti nama, pindahkan, buang dan pulihkan dari Bin.
- Buka Share dan Version History dari menu baris. Gunakan Escape untuk menutup.

## Berkas

- [Komponen utama](../src/blocks/solution-files-1/index.tsx)
- [Data dan perhitungan](../src/blocks/solution-files-1/model.ts)
- [Navigasi](../src/blocks/solution-files-1/navigation.tsx)
- [Daftar dan kisi](../src/blocks/solution-files-1/files.tsx)
- [Kontrol](../src/blocks/solution-files-1/controls.tsx)
- [Dialog dan panel](../src/blocks/solution-files-1/overlays.tsx)
- [Tema dan tata letak](../src/blocks/solution-files-1/drive.css)
