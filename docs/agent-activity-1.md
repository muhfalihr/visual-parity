Approval Run Console menampilkan riwayat agen yang berhenti untuk meminta jawaban dan keputusan. Replika ini dibuat hanya dari tangkapan layar [pratinjau publik](https://reui.io/preview/base/agent-activity-1), termasuk bingkai rekaman interaksi dan gambar mini publik. Semua pengukuran replika memakai build produksi.

## Hasil pengukuran

Skor adalah rata-rata selisih luma absolut. Angka lebih kecil berarti kedua gambar lebih dekat. Pengujian dilakukan saat agen menunggu jawaban, tanpa penunjuk pada kartu.

| Ukuran (px) | Seluruh gambar | Piksel berbeda antara dev dan build, ambang 0 / 3 |
| --- | ---: | ---: |
| 1920 × 900 | 0.492 | 0 / 0 |
| 1440 × 900 | 0.656 | 0 / 0 |
| 1024 × 900 | 0.923 | 0 / 0 |
| 768 × 900 | 1.230 | 0 / 0 |
| 700 × 900 | 1.413 | 0 / 0 |
| 640 × 900 | 1.546 | 0 / 0 |
| 639 × 900 | 1.474 | 0 / 0 |
| 390 × 900 | 2.352 | 0 / 0 |

Pada lebar 1440, kartu berada di (432,64) dengan ukuran 576 × 498 dan radius 14 px. Kepala setinggi 44 px, panel 420 px, kaki 32 px. Baris biasa setinggi 36 px dan baris bercatatan 58 px. Pertanyaan memakai 108 px. Tinggi kartu di lebar 390 dan 639 px masing-masing 737 dan 697 px, sama dengan acuan. Pada 639 px, detail berpindah ke bawah judul. Pada 640 px, detail kembali sejajar. Di bawah 768 px, tombol salin dan buka selalu terlihat.

| Bagian | x,y,w,h | Skor |
| --- | --- | ---: |
| Kartu | 432,64,576,498 | 2.965 |
| Judul | 449,77,185,20 | 14.847 |
| Status | 642,77,73,20 | 7.878 |
| Langkah pertama | 473,118,145,20 | 18.088 |
| Catatan | 473,176,280,20 | 8.580 |
| Pertanyaan | 473,309,465,20 | 9.266 |
| Isian | 473,341,518,32 | 2.355 |
| Kaki | 433,529,574,32 | 1.109 |
| Garis atas panel | 450,109,540,1 | 0.000 |
| Garis aktif | 450,276,540,1 | 0.000 |
| Sisi kiri panel | 432,130,1,380 | 0.000 |
| Panel kosong | 812,118,130,150 | 0.000 |
| Latar aktif | 820,280,155,26 | 0.000 |
| Garis isian | 486,341,486,1 | 0.000 |
| Sudut kiri | 432,64,14,14 | 0.067 |
| Ikon centang | 449,120,16,16 | 2.484 |
| Label layanan | 473,428,32,20 | 20.699 |

### Keadaan

Untuk setiap gambar, ukur perubahan absolut dari keadaan diam pada kedua halaman. Batasi tiap perubahan pada 24 tingkat luma, kurangkan keduanya secara absolut, lalu ambil rata-rata per petak 24 × 24. Kurangi selisih diam yang juga dibatasi pada 24. Tabel menunjukkan nilai maksimum per gambar. Ambang utama 8, ambang tambahan 6.

| Kelompok | Keadaan dan skor maksimum |
| --- | --- |
| Kontrol dan menu | away 0.00, compact 3.50, copied 0.00, copy 3.52, end 0.00, fold 3.50, held 3.12, hover 0.01, late 0.00, link 0.01, menu 3.12, notes 4.36, open 1.17, opened 2.47, over 3.43, paths 3.50, pause 4.07, pressed 3.12, restart 4.75, resume 3.80, row 0.01, send 0.01, send600 0.00, send80 0.12, sent 3.29, tip 0.01, typed 0.01 |
| Keputusan | approval 5.54, denied 4.16, deny 3.37, done 4.36, no600 5.54, no80 5.54, noHover 5.54, rev600 5.54, rev80 5.54, revHover 5.54, revise 5.48, revLate 5.48, yes 2.77, yes600 5.54, yes80 5.54, yesHover 5.54 |
| Hasil lanjutan | cancel 5.54, complete 4.36, denied 4.16, retry 4.36, revised 3.77, revisedEnd 4.50, revision 5.48, timeout 2.95 |

51 keadaan diuji. Tidak ada yang melampaui 6 atau 8. Awalan yes, rev, no berarti Approve, Revise, Deny. Angka 80 dan 600 adalah waktu dalam milidetik sejak tombol ditekan. Nama timeout menandai pemeriksaan sebelum percobaan pertama berakhir. Saat retry, kegagalan sudah terlihat.

Skor bingkai tanpa huruf dihitung langsung terhadap acuan pada strip atas berikut.

| Kontrol | x,y,w,h | Sorot / tekan 80 ms / tekan 600 ms |
| --- | --- | --- |
| Approve | 473,435,74,5 | 0.000 / 0.005 / 0.000 |
| Revise | 555,435,62,5 | 0.000 / 0.000 / 0.000 |
| Deny | 625,435,54,5 | 0.000 / 0.000 / 0.000 |
| Menu | 963,73,28,5 | 0.000 / 0.000 / 0.000 |
| Send | 939,346,47,4 | 0.000 / 0.000 / 0.000 |

| Konten baru | x,y,w,h | Kotak | Atas 6 px | Kiri 6 px |
| --- | --- | ---: | ---: | ---: |
| Menu | 767,109,224,294 | 3.325 | 0.000 | 0.260 |
| Pesan | 542,24,356,37 | 9.730 | 0.015 | 0.090 |
| Copy value | 696,84,88,28 | 3.988 | 0.973 | 3.052 |
| Persetujuan | 433,370,574,104 | 3.667 | 0.000 | 0.000 |
| Isian revisi | 473,435,518,32 | 6.373 | 0.004 | 0.047 |
| Ringkasan | 433,536,574,60 | 4.477 | 0.000 | 0.069 |

Skor tombol utuh Approve (473,435,74,28), Revise (555,435,62,28) dan Deny (625,435,54,28) berturut-turut 2.564, 6.769, 1.275.

### Waktu transisi

Rekaman Page.screencastFrame di 1406 × 769 memakai bingkai valid yang dikirim Edge. Berkas marks.txt mencatat masukan. Untuk langkah, selisih waktu diambil antara dua perubahan tata letak pada seluruh halaman. Untuk permukaan, waktu dihitung dari perubahan pertama sampai nilai kanal merah stabil dalam satu tingkat dari warna akhir pada titik abu-abu. Sampel tunggal bisa melewatkan bagian gerakan di tempat lain.

| Peristiwa atau sampel | Acuan (ms) | Build (ms) |
| --- | ---: | ---: |
| Langkah membaca dokumentasi ke pengujian, sejak kartu pertama terlihat | 2617 | 2600 |
| Pengujian sampai pertanyaan | 2583 | 2600 |
| Jawaban sampai persetujuan | 2633 | 2600 |
| Menunggu kegagalan sesudah Approve | 2617 | 2600 |
| Percobaan ulang sampai pembuatan tiket | 2599 | 2600 |
| Tiket hingga Complete setelah Approve | 2617 | 2616 |
| Revisi dikirim hingga Complete | 2617 | 2600 |
| Deny hingga Complete | 2600 | 2600 |
| Restart sampai langkah kedua, termasuk jeda manual | 3283 | 3233 |
| Langkah kedua sampai membaca dokumentasi | 1733 | 1750 |
| Sorot menu (950,80) | 34 | 34 |
| Buka menu (930,225) | 84 | 67 |
| Tutup menu saat restart, pergerakan tepi bawah y=411 ke 388 | 83 | 83 |
| Sorot Approve (510,437) | 83 | 100 |
| Cincin revisi (782,433) | 0 | 0 |
| Tooltip salin (735,100) | 133 | 133 |
| Pesan masuk (841,43) | 183 | 150 |
| Pesan keluar (841,43) | 100 | 83 |
| Putaran indikator (432,217,16,16) | 994 | 1000 |

Jeda manual terukur 566 ms di kedua halaman. Pada rekaman menu, waktu restart, langkah kedua dan langkah ketiga terbaca pada 4667, 7950 dan 9683 ms di acuan serta 4635, 7868 dan 9618 ms di build. Durasi rotasi ditaksir dari perubahan sudut pusat massa piksel terang pada 800–2500 ms rekaman awal.

Pada bingkai awal build, kartu sudah tampak 5 ms setelah perekaman dimulai. Durasi muat sebelum bingkai itu tidak diketahui. Posisi ujung progres pada y=243 dihitung dari x=456. Urutan lebarnya 15, 39, 60, 73, 80, 84, 86, 87 px pada acuan dan 15, 39, 60, 73, 80, 84, 87 px pada build. Pendekatan cubic-bezier(0.4,0,0.2,1) memberi 150 ms di kedua halaman, dengan galat RMS 0.35 dan 0.42 px. Nilai 0 berarti satu titik mencapai warna akhir pada bingkai pertama yang berubah.

### Keyboard

Saat pertanyaan muncul, isian mendapat fokus. Tab menuju Send, keluar dari kartu, kembali ke menu, lalu ke dua tombol Copy value, Copy link, Open link, dua pasang Copy path dan Open file, isian, dan Send. Tombol kosong tidak mengirim jawaban. Pada uji menu, Space membuka menu, dua ArrowDown memilih Fold Finished Steps, Space mengaktifkannya, Escape menutup menu dan Shift+Tab memindahkan fokus mundur. Uji lambat menunggu 1000 ms per tombol. Uji biasa menunggu 220 ms.

Pada uji di tabel, Enter dikirim tanpa karakternya, jadi tombol dan isian tidak terpicu; persetujuan dibuka dengan klik Send. Tab berikutnya menuju Approve, Revise, Deny, keluar, kembali ke menu lalu menyusuri aksi setiap langkah sampai Open console. Tab lalu Space memilih Deny. Klik pointer pada Revise membuka isian.

Enter dan Space lalu diuji ulang dengan karakternya (`text` pada event `keyDown`) dalam 20 tangkapan. Hasilnya sama di kedua halaman, dengan kotak perubahan yang berselisih paling besar 2 piksel. Enter di isian kosong tidak mengirim apa pun. Enter di isian terisi dan Space di Send mengirim jawaban. Enter di Approve, Revise, dan Deny menjalankan keputusannya; Enter di isian revisi mengirimnya, dan Enter di Cancel kembali ke tiga tombol. Enter juga membuka menu, melipat langkah, dan menekan Copy value serta Open link.

Tabel mencatat kotak perubahan dari awal masing-masing urutan dengan selisih luma di atas 35. Tanda sama berarti koordinat persis sama. Tanda pisah berarti tidak ada piksel di atas ambang. Seluruh 63 langkah berada di bawah ambang 6 dan 8.

| Uji | Langkah | Acuan x,y,w,h | Build x,y,w,h | Maks. |
| --- | --- | --- | --- | ---: |
| Menu | 01 Tab | 470,338,524,38 | = | 0.73 |
| Menu | 02 Tab | 470,338,524,38 | = | 0.07 |
| Menu | 03 Tab | 470,70,524,306 | = | 0.07 |
| Menu | 04 Space | 470,120,524,283 | = | 3.43 |
| Menu | 05 ArrowDown | 470,120,524,283 | = | 3.43 |
| Menu | 06 ArrowDown | 470,120,524,283 | = | 3.43 |
| Menu | 07 Space | 449,120,545,432 | 449,120,545,431 | 3.50 |
| Menu | 08 Escape | 449,70,545,482 | 449,70,545,481 | 2.08 |
| Menu | 09 shift_Tab | 449,121,545,431 | 449,121,545,430 | 2.08 |
| Jawaban terisi | 01 Tab | 470,338,524,38 | 470,338,524,139 | 0.80 |
| Jawaban terisi | 02 Tab | 470,338,524,38 | 470,338,524,139 | 0.05 |
| Jawaban terisi | 03 Tab | 470,70,524,306 | 470,70,524,407 | 0.05 |
| Jawaban terisi | 04 Tab | 470,84,524,292 | 470,84,524,393 | 0.21 |
| Tab berulang | 01 Tab | 470,338,524,38 | = | 0.73 |
| Tab berulang | 02 Tab | 470,338,524,38 | = | 0.07 |
| Tab berulang | 03 Tab | 470,70,524,306 | = | 0.07 |
| Tab berulang | 04 Tab | 470,84,524,292 | = | 0.21 |
| Tab berulang | 05 Tab | 470,120,524,256 | = | 0.07 |
| Tab berulang | 06 Tab | 470,178,524,198 | = | 0.69 |
| Tab berulang | 07 Tab | 470,178,524,198 | = | 1.17 |
| Tab berulang | 08 Tab | 470,214,524,162 | = | 0.25 |
| Tab berulang | 09 Tab | 470,214,524,162 | = | 0.46 |
| Tab berulang | 10 Tab | 470,253,524,123 | = | 4.12 |
| Tab berulang | 11 Tab | 470,253,524,123 | = | 4.22 |
| Tab berulang | 12 Tab | - | = | 0.01 |
| Tab berulang | 13 Tab | 470,338,524,38 | = | 0.73 |
| Aktivasi Send kosong | 01 Tab | 470,338,524,38 | = | 0.73 |
| Aktivasi Send kosong | 02 Enter | 470,338,524,38 | = | 0.73 |
| Aktivasi Send kosong | 03 ArrowDown | 470,338,524,38 | = | 0.73 |
| Aktivasi Send kosong | 04 ArrowDown | 470,338,524,38 | = | 0.73 |
| Aktivasi Send kosong | 05 Space | 470,338,524,38 | = | 0.83 |
| Aktivasi Send kosong | 06 Escape | 470,338,524,38 | = | 0.83 |
| Aktivasi Send kosong | 07 Tab | 470,338,524,38 | = | 0.07 |
| Aktivasi Send kosong | 08 shift_Tab | 470,338,524,38 | = | 0.73 |
| Jeda panjang | 01 Tab | 470,338,524,38 | = | 0.73 |
| Jeda panjang | 02 Space | 470,338,524,38 | = | 0.83 |
| Jeda panjang | 03 ArrowDown | 470,338,524,38 | = | 0.83 |
| Jeda panjang | 04 ArrowUp | 470,338,524,38 | = | 0.83 |
| Jeda panjang | 05 Escape | 470,338,524,38 | = | 0.83 |
| Jeda panjang | 06 Tab | 470,338,524,38 | = | 0.06 |
| Persetujuan | 01 Tab | 470,432,80,34 | = | 0.00 |
| Persetujuan | 02 Tab | 552,432,68,34 | = | 0.00 |
| Persetujuan | 03 Tab | 622,432,60,34 | = | 0.00 |
| Persetujuan | 04 Tab | - | = | 0.00 |
| Persetujuan | 05 Tab | 960,70,34,34 | = | 0.00 |
| Persetujuan | 06 Tab | 696,84,88,59 | = | 0.21 |
| Persetujuan | 07 Tab | 657,120,88,59 | = | 0.00 |
| Persetujuan | 08 Tab | 702,178,77,59 | 701,178,78,59 | 0.69 |
| Persetujuan | 09 Tab | 727,178,77,59 | 727,178,79,59 | 1.17 |
| Persetujuan | 10 Tab | 727,214,82,59 | = | 0.25 |
| Persetujuan | 11 Tab | 756,214,75,59 | = | 0.46 |
| Persetujuan | 12 Tab | 682,250,82,59 | = | 3.58 |
| Persetujuan | 13 Tab | 712,250,75,59 | 711,250,75,59 | 3.54 |
| Persetujuan | 14 Tab | 821,308,82,59 | 820,308,82,59 | 1.22 |
| Persetujuan | 15 Tab | 850,308,75,59 | = | 0.44 |
| Persetujuan | 16 Tab | 727,347,89,59 | = | 3.59 |
| Persetujuan | 17 Tab | 746,347,103,59 | 746,347,102,59 | 3.55 |
| Persetujuan | 18 Tab | 470,432,80,34 | = | 0.00 |
| Persetujuan | 19 Tab | 552,432,68,34 | = | 0.00 |
| Persetujuan | 20 Enter | 552,432,68,34 | = | 0.00 |
| Persetujuan | 21 Escape | 552,432,68,34 | = | 0.00 |
| Persetujuan | 22 Tab | 622,432,60,34 | = | 0.00 |
| Persetujuan | 23 Space | 449,77,542,493 | 449,77,542,492 | 3.88 |

### Tipografi

Nilai dihitung dari gaya build pada lebar 1440 px. Keluarga huruf Geist, kecuali detail berkas dan tag yang memakai Geist Mono.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul | 14.4375 | 535 | 20 |
| Status | 12.375 | 400 | 20 |
| Langkah pertama | 13.5 | 365 | 20 |
| Langkah selesai lainnya | 13.5 | 380 | 20 |
| Langkah aktif | 13.5 | 475 | 20 |
| Catatan | 12.5 | 365 | 20 |
| Detail | 11 | 400 | 16 |
| Pertanyaan | 14.75 | 390 | 20 |
| Isian | 14.75 | 400 | 20 |
| Send | 14.25 | 400 | 20 |
| Keputusan | 13.25 | 500 | 20 |
| Kaki | 12.5 | 365 | 16 |

### Model datanya

Durasi diambil dari baris yang tampak saat pertanyaan, persetujuan dan hasil akhir. Langkah awal tercatat 8, 3, 6 dan 12 detik sehingga pertanyaan menunjukkan 0:29. Penyuntingan menambah 9 detik. Approve diikuti kegagalan 30 detik, pemulihan 6 detik dan pembuatan tiket 2 detik. Hasilnya 10 langkah dalam 1:16. Deny dan revisi yang dikirim melewati perubahan kapasitas sehingga hasilnya 9 langkah dalam 0:40. Penghitung waktu tidak memasukkan waktu berpikir pengguna. Tidak ada operasi terhadap layanan produksi.

### Tema terang

Kedua gambar mini publik diukur pada 1080 × 720. Replika dirender pada 1440 × 960 dengan skala 2 lalu diperkecil.

| Kotak | Gelap (kontrol) | Terang |
| --- | ---: | ---: |
| Seluruh gambar | 1.888 | 1.052 |
| Kartu 324,48,432,374 | 5.250 | 5.034 |
| Isian 355,256,388,24 | 6.386 | 7.831 |

| Titik | Gelap acuan / build | Terang acuan / build |
| --- | --- | --- |
| Halaman 50,50 | #111111 / #121212 | #ffffff / #ffffff |
| Kepala 330,60 | #1c1c1c / #1c1c1c | #f9f9f9 / #fafafa |
| Panel 330,100 | #171717 / #171717 | #ffffff / #ffffff |
| Baris aktif 330,222 | #1d1d1d / #1e1e1e | #fafafa / #fafafa |
| Isian 600,270 | #282828 / #272727 | #fafafa / #fafafa |

### Mengulang pengukuran

Jalankan dari akar repo dengan Git Bash. Skrip bantu dan berkas PNG hanya ada di ruang kerja lokal karena `_research/` diabaikan Git. Perintah berikut memakai server dev dan pratinjau produksi yang sudah berjalan.

```bash
id=agent-activity-1
s=_research/scripts/$id
r=_research/previews/$id
q=_research/qa/$id/refined
u=https://reui.io/preview/base/$id
b="http://localhost:4173/?theme=dark&bare=1#/$id"
d="${b/4173/5173}"
npm run build
node $s-sizes.mjs "$u" "$r"
for theme in light dark; do
  node tools/read-image.mjs "$id-$theme.webp" "$r-$theme-thumb.png"
done
bash $s-extra.sh "$u" "$r"
bash $s-keys.sh "$u" "$r"
bash $s-approvalKeys.sh "$u" "$r"
bash $s-decide.sh "$u" "$r-decide"
bash $s-out.sh "$u" "$r-out"
bash $s-batch.sh "$b" refined
bash $s-approvalKeys.sh "$b" "$q"
bash $s-refined.sh "$b" "$d"
node $s-readback.mjs "$b"
python $s-score.py "$r" "$q" states decide out tab nav slow menuKeys choice approvalKeys
bash $s-refinedboxes.sh
python $s-audit.py "$r" "$q"
node tools/png.mjs scany "$q-390x900.png" 35 55 830
for w in 1920 1440 1024 768 700 640 639 390; do
  node tools/diff.mjs "$r-${w}x900.png" "$q-${w}x900.png" seluruh=0,0,$w,900
done
node tools/diff.mjs "$r-1440x900.png" "$q-1440x900.png" \
  card=432,64,576,498 title=449,77,185,20 status=642,77,73,20 task=473,118,145,20 \
  note=473,176,280,20 question=473,309,465,20 field=473,341,518,32 footer=433,529,574,32 \
  edge=450,109,540,1 active=450,276,540,1 side=432,130,1,380 panel=812,118,130,150 \
  fill=820,280,155,26 inputEdge=486,341,486,1 corner=432,64,14,14 check=449,120,16,16 tag=473,428,32,20
node tools/diff.mjs "$r-decide/approval.png" "$q-decide/approval.png" \
  prompt=433,370,574,104 top=433,370,574,6 left=433,370,6,104 \
  approve=473,435,74,28 revise=555,435,62,28 deny=625,435,54,28
for theme in light dark; do
  node tools/shot.mjs "${b/dark/$theme}" "$q-$theme-b2.png" --size 1440x960 --scale 2 --wait 8500
  node tools/shrink.mjs "$q-$theme-b2.png" "$q-$theme-thumb.png" 1080x720
  node tools/diff.mjs "$r-$theme-thumb.png" "$q-$theme-thumb.png" seluruh=0,0,1080,720 kartu=324,48,432,374 isian=355,256,388,24
  for p in "$r" "$q"; do
    node tools/png.mjs sample "$p-$theme-thumb.png" 50,50 330,60 330,100 330,222 600,270
  done
done
bash $s-film.sh "$u" "$r"
bash $s-more.sh "$u" "$r"
bash $s-film.sh "$b" "$q"
bash $s-more.sh "$b" "$q"
python $s-restart.py "$r" "$q"
python $s-period.py "$r" "$q"
node $s-ease.mjs 0 87 "0:15,17:39,33:60,50:73,67:80,83:84,100:86,117:87"
node $s-ease.mjs 0 87 "0:15,17:39,33:60,50:73,67:80,83:84,100:87"
for p in "$r" "$q"; do
  python $s-motion.py "$p"-{enter,pass,menu,revise,tools,change}
  python $s-timing.py "$p"
done
```

Untuk mengukur satu kontrol, buka halaman baru. Contoh untuk persetujuan di dalam skrip modul yang memakai `openPage` dari `tools/cdp.mjs` berikut.

```js
const page = await openPage(url, { width: 1440, height: 900, wait: 8700 })
try {
  await page.click({ x: 550, y: 355 })
  await page.send("Input.insertText", { text: "Both" })
  await page.wait(350)
  await page.click({ x: 963, y: 357 })
  await page.wait(3500)
  await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 20, y: 650 })
  await page.wait(400)
  await page.screenshot(output)
} finally {
  await page.close()
}
```

Pusat Approve, Revise dan Deny masing-masing (510,449), (586,449), (652,449). Ketik Only one lalu klik (963,451) untuk mengirim revisi atau (900,451) untuk membatalkan. Menu (977,87) memakai x=835 dan y=151,179,207,268,296,357,386. Pause dan Resume memakai (952,459) saat langkah ketiga. Sorot 450 ms, ambil tangkapan saat ditekan, lepaskan lalu tunggu 700 ms. Untuk hasil akhir tunggu sampai status Complete. Ambil ulang bila bagian bawah gambar kosong berwarna hitam atau terbentuk dua kartu. Ulangi uji keyboard sesuai tabel dari halaman baru per urutan. Simpan satu tangkapan sebelum tombol pertama dan satu setelah tiap tombol.

## Keterbatasan blok ini

- Huruf pada acuan dan hasil render lokal memiliki tebal dan posisi subpiksel yang berbeda. Skor judul 14.847 dan baris pertama 18.088. Di lebar 390, seluruh gambar bernilai 2.352. Sudut kiri atas bernilai 0.067 dan ikon centang 2.484.
- Label layanan diganti dengan `ops` dan `issues`. Lebarnya setelah pembulatan 32 dan 52 px. Tag pertama bernilai 20.699. Tiket memakai kode fiktif LAB-482. Ikon Lucide menggantikan aset asli. Teks yang disalin dan tujuan eksternal tidak dapat dibaca dari piksel. Tombol buka menampilkan pemberitahuan lokal.
- Kotak Copy value berada di (696,84) dan berukuran 88 × 28 pada keduanya. Strip kirinya masih bernilai 3.052 di sudut lengkung. Pada urutan persetujuan, tooltip Copy link, Open file dan Copy path bergeser 1 px ke kiri. Lebar Open link berbeda 2 px dan Open console berbeda 1 px. Letak tombol mengikuti lebar teks di depannya.
- Pada empat langkah setelah mengetik Both, kotak perubahan build lebih tinggi 101 px. Ada 9 piksel di tepi huruf di bawah isian yang berubah saat fokus berpindah. Bila dihitung hanya pada y < 384, keempat kotak fokus sama dengan acuan.
- Gambar mini menampilkan cincin fokus, sedangkan tangkapan build dengan penunjuk diam tidak menampilkannya. Skor isian 7.831 pada tema terang dan 6.386 pada kontrol gelap turut dipengaruhi perbedaan ini. Warna dan interaksi tema terang hanya diperiksa sejauh yang tersedia di gambar mini.
- Selisih waktu tampak paling besar saat restart dengan jeda manual (50 ms). Awal dan akhir langkah ditandai bingkai pertama yang menunjukkan perubahan tata letak. Langkah kedua berbeda 17 ms. Pesan masuk berbeda 33 ms dan keluar 17 ms pada titik sampel. Hasil bisa berubah mengikuti waktu pengiriman bingkai.
- Kilau teks aktif di build lebih kuat. Pada area (456,217,164,16), perubahan maksimum jumlah luma per kolom sebesar 619 di build dan 38 pada acuan. Durasi rekaman sampel terlalu pendek untuk menentukan periode kilau acuan secara andal. Kurva setiap tombol belum diukur terpisah. Tidak ada pengujian pembaca layar, operasi penyedia layanan atau isi papan klip acuan.

## Memakai ApprovalRunConsole sebagai komponen

```tsx
import { ApprovalRunConsole } from "@/blocks/agent-activity-1"

export function Demo() {
  return (
    <ApprovalRunConsole
      title="Review webhook retries"
      data={{ service: "billing-worker", issue: "LAB-620" }}
      onDecision={(decision, answer, revision) => {
        console.log({ decision, answer, revision })
      }}
    />
  )
}
```

Pasang `data-block="agent-activity-1"` di elemen html, lalu kelas `dark` untuk tema gelap. Galeri melakukannya saat rute dibuka.

| Prop opsional | Fungsi |
| --- | --- |
| `title` | Judul kartu dan ringkasan yang disalin. |
| `data` | Mengganti sebagian isi contoh melalui event, link, test, file, question, impact, service atau issue. |
| `onDecision` | Menerima keputusan approve, revise atau deny, jawaban awal dan teks revisi. Teks revisi kosong untuk approve dan deny. |

## Yang bisa dicoba

- Tekan Pause lalu Resume. Saat pertanyaan muncul, ketik Both dan pilih Send.
- Pilih Approve untuk melihat kegagalan dan pemulihan. Ulangi lewat Restart Run, pilih Revise lalu Cancel atau kirim revisi. Coba Deny untuk melihat langkah yang dilewati.
- Aktifkan Step Notes, sembunyikan File Paths, lipat langkah selesai, ubah kerapatan dan salin ringkasan.

## Berkas

- [Komponen dan alur interaksi](../src/blocks/agent-activity-1/index.tsx)
- [Model simulasi](../src/blocks/agent-activity-1/model.ts)
- [Menu dan aksi baris](../src/blocks/agent-activity-1/actions.tsx)
- [Warna dan animasi](../src/blocks/agent-activity-1/console.css)
- [Registrasi galeri](../src/gallery/registry.ts)
