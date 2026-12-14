# Connect App Picker (`dialog-6`)

Dialog untuk memilih satu aplikasi yang akan disambungkan ke workspace: kolom pencarian, kisi kartu dengan satu pilihan, keadaan kosong, dan tombol Add app. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/dialog-6) saja. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi. Selisih seluruh gambar hampir semuanya dari dua belas logo merek yang diganti ikon Lucide. Kolom "tanpa logo" mengecualikan kotak ikon 20×20 itu beserta 1 piksel di sekelilingnya.

| Jendela | Seluruh gambar | Tanpa logo | Piksel berselisih lebih dari 8 (tanpa logo) |
| --- | ---: | ---: | ---: |
| 1920×900 | 0.176 | 0.0004 | 19 |
| 1440×900 | 0.234 | 0.0005 | 19 |
| 1024×900 | 0.330 | 0.0007 | 19 |
| 768×900 | 0.440 | 0.0009 | 19 |
| 700×900 | 0.482 | 0.0010 | 19 |
| 640×900 | 0.527 | 0.0011 | 19 |
| 639×900 | 0.529 | 0.0050 | 67 |
| 390×900 | 0.866 | 0.0019 | 19 |
| 390×600 (pendek, kisi bergulir) | 0.903 | 0.0026 | 19 |
| 1440×500 (pendek, kisi bergulir) | 0.425 | 0.0008 | 19 |

| Wilayah di 1440×900 | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Judul | 440,152,300,24 | 0.002 |
| Keterangan | 440,182,300,22 | 0.003 |
| Kolom pencarian | 448,217,544,33 | 0.026 |
| Petunjuk ⌘K | 950,222,40,24 | 0.486 |
| Tombol tutup | 968,154,28,28 | 0.000 |
| Nama dan keterangan kartu 1 | 455,312,160,18 dan 455,333,160,16 | 0.002 dan 0.002 |
| Lingkaran pilihan kartu 1 | 586,276,24,24 | 0.000 |
| Sudut kartu dan sudut dialog | 448,265,12,12 dan 430,140,20,14 | 0.000 dan 0.000 |
| Garis di atas kaki dialog | 432,690,576,8 | 0.000 |
| Tombol Add app | 448,710,544,33 | 0.000 |

Dialog selebar 576 dengan bantalan 16 dan selalu di tengah jendela. Di bawah 640 lebarnya menjadi lebar jendela dikurangi 24, dan kisi berubah dari tiga kolom menjadi dua. Kartu setinggi 94 dengan sela 12, radius 10, bantalan 12, ikon 20×20, dan lingkaran pilihan 20. Tinggi kisi paling besar 70% tinggi jendela; lebih dari itu kisinya bergulir dengan batang gulir tipis di atas kartu.

### Perilaku

- Hanya satu aplikasi yang bisa dipilih. Mengeklik kartu lain memindahkan pilihan, mengeklik kartu yang sama melepasnya.
- Add app mati selama belum ada pilihan. Setelah ditekan dialog menutup.
- Pencarian mencocokkan nama dan keterangan, tanpa membedakan huruf besar: "track" menemukan Claude, Stripe, dan Instagram. Pilihan tetap tersimpan walau kartunya sedang tersaring.
- Kata kunci dan pilihan bertahan saat dialog ditutup dan dibuka lagi, termasuk setelah Add app.
- Dialog menutup lewat tombol X, Escape, atau klik di luar.
- ⌘K hanya petunjuk gambar: di referensi Ctrl+K dan Meta+K tidak melakukan apa pun, begitu juga di replika.

### Keadaan

40 keadaan dinilai per petak 24×24 terhadap keadaan diam (`d4-stateblocks.mjs`, perubahan dipotong di 24 luma). **33 dari 40** berada dalam 8, dan juga dalam 6.

Tujuh sisanya adalah hasil pencarian satu baris (`find-go`, `find-team`, `find-track`, `find-sel`, `find-slack`, `find-reopened`, `find-added-open`). Pada masing-masing hanya satu petak yang lewat, yaitu 456,432 dengan nilai 10.3–13.7, tempat logo kartu pertama berada. Bagian lain dialognya bernilai 0.000–0.011.

| Kontrol | Kotak | Keadaan dan luma |
| --- | --- | --- |
| Kartu 1 tanpa ikon | 485,262,140,102 | sorot 0.026, dipilih 0.029, dilepas 0.000 |
| Add app | 444,706,552,42 | sorot 0.000, tekan 80 ms 0.000, tekan 600 ms 0.000, mati 0.000 |
| Tombol tutup | 962,148,40,40 | sorot 0.000, tekan 80 ms 0.000, tekan 600 ms 0.000 |
| Kolom pencarian berfokus | 442,212,556,44 | 0.019 |
| Keadaan kosong | 425,180,590,540 | 0.002; judulnya 0.001, keterangannya 0.003 |
| Open app connector | 636,427,168,46 | diam 0.004, sorot 0.004, tekan 80 ms 0.005, tekan 600 ms 0.004 |

### Waktu transisi

Rekaman 60 frame per detik dari kedua halaman, dibaca di satu piksel per permukaan.

| Efek | Referensi | Build | Cara baca |
| --- | --- | --- | --- |
| Dialog menutup | tepi kiri 431, 439, 461, lalu hilang | 431, 439, 461, lalu hilang | tepi pertama di baris y = 200 |
| Dialog membuka | tepi kiri 442, 437, 432, 431 | 442, 434, 431 | sama; frame yang tertangkap berbeda |
| Latar menggelap | 18, 17, 16 | 18, 17, 16 | (100,100) |
| Add app menyala setelah memilih | 129, 132, 174, 212, 220, 228, 229 | 129, 132, 174, 212, 220, 228, 229 | (500,716) |
| Lingkaran kartu 2 terisi | 71, 125, 171, 197, 222, 227, 229 | 70, 125, 197, 214, 222, 227, 229 | (784,283) |
| Lingkaran kartu 2 kosong lagi | 222, 142, 69, 53, 39, 37 | 222, 142, 69, 53, 39, 37 | (784,283) |

Dialog membesar dan mengecil 5% selama 100 ms; warna berganti selama 150 ms. Tinggi dialog langsung berubah saat hasil pencarian berubah, tanpa animasi.

### Keyboard

Semua 33 langkah berada dalam 6; yang terburuk 3.6.

| Tab | Tujuan |
| ---: | --- |
| awal | kolom pencarian sudah berfokus |
| 1 sampai 12 | lingkaran pilihan kartu 1 sampai 12 |
| 13 | tombol tutup; Add app dilewati selama mati |
| 14 | kolom pencarian lagi |

Space memilih kartu yang berfokus dan memindahkan pilihan bila ditekan di kartu lain. Enter dan panah di kartu tidak mengubah apa pun. Bila ada pilihan, Add app ikut dalam urutan sebelum tombol tutup, dan Enter menutup dialog. Space dan Enter pada Open app connector membuka dialog lagi. Fokus pada lingkaran pilihan hanya mencerahkan garis tepinya, tanpa cincin.

### Tipografi

Hurufnya Inter.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul dialog | 16 | 500 | 16 |
| Keterangan dialog | 14 | 400 | 20 |
| Pencarian | 14, dan 16 di bawah 768 | 400 | 20 dan 24 |
| ⌘K | 12, spasi huruf 0.3 | 500 | 16 |
| Nama aplikasi | 14 | 700 | 20 |
| Keterangan aplikasi | 12 | 400 | 12 |
| Judul keadaan kosong | 18, spasi huruf −0.45 | 600 | 28 |
| Tombol | 14 | 500 | 20 |

Tinggi baris keterangan aplikasi sama dengan ukuran hurufnya, jadi ekor huruf seperti g dan y terpotong. Referensi juga begitu.

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya, dengan cara yang sama seperti tema gelap. Angka lama yang berasal dari thumbnail tidak dipakai lagi.

| Seluruh gambar | Terang | Gelap |
| --- | ---: | ---: |
| 1440×1000 | 0.241 | 0.211 |
| 1024×1000 | 0.339 | 0.297 |
| 768×1000 | 0.451 | 0.396 |
| 390×1000 | 0.889 | 0.779 |

Selisih kedua tema hampir sama karena asalnya sama: huruf dan isi yang sengaja diganti.

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 19 keadaan terang di 1440×1000. Dinilai sebagai perubahan terhadap halaman diam, kotak 24 px terburuk bernilai 7.5 dan tidak ada yang melewati batas 8. Enam langkah Tab pertama juga dibandingkan, dan warna cincin fokusnya sama.

Yang dibetulkan setelah diukur langsung: teks dialog `#0a0a0a` (dulu hitam penuh) dan isi kartu yang disentuh atau dipilih `#fbfbfb`.

Untuk mengulang, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 4,5 detik sebelum mengambil gambar.

### Mengulang pengukuran

```bash
id=dialog-6
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
for s in 1920x900 1440x900 1024x900 768x900 700x900 640x900 639x900 390x900 390x600 1440x500
do
  node tools/shot.mjs "$ref" r$s.png --size $s --wait 5000
  node tools/shot.mjs "$build" b$s.png --size $s --wait 3000
  node tools/diff.mjs r$s.png b$s.png
done
node tools/diff.mjs r1440x900.png b1440x900.png judul=440,152,300,24 cari=448,217,544,33 \
  nama=455,312,160,18 rinci=455,333,160,16 cek=586,276,24,24 sudut=448,265,12,12 tombol=448,710,544,33
```

Titik di 1440×900: kartu 1 540,340; kartu 2 726,340; tombol tutup 982,168; Add app 720,727; Open app connector 720,450. Sorotan diambil 450 ms setelah pointer tiba, tekanan setelah 80 dan 600 ms, buka dan tutup setelah 900 ms, langkah keyboard setelah 250 ms. Teks pencarian dikirim dengan `Input.insertText`. Enter dan Space harus dikirim bersama karakternya (`text`), kalau tidak tombol asli tidak terpicu. Dev dan build tidak berbeda satu piksel pun di sepuluh ukuran.

## Keterbatasan blok ini

- **Logo merek diganti dengan sengaja.** Kedua belas logo menjadi ikon Lucide 20×20 dengan warna yang mendekati. Nama aplikasinya tetap sebagai isi contoh. Tata letak tidak bergeser.
- **Huruf K pada petunjuk ⌘K** bergeser kurang dari satu piksel: 0.486 di kotaknya.
- **Di lebar 639** tepi kartu jatuh di pecahan piksel; 67 piksel berselisih lebih dari 8.
- **Fokus setelah penutupan pertama berbeda dengan sengaja.** Di referensi fokusnya hilang, jadi Tab berikutnya baru sampai ke Open app connector. Di replika fokus langsung kembali ke tombol itu. Setelah dialog dibuka lewat tombolnya, keduanya sama.
- **Centang pertama di referensi** didahului kotak kosong sekitar 0,3 detik karena ikonnya baru dimuat. Itu cara pratinjaunya memuat ikon dan tidak ditiru.

## Memakai AppPicker sebagai komponen

```tsx
import { ActivityIcon } from "lucide-react"
import { AppPicker } from "@/blocks/dialog-6"

<AppPicker
  defaultOpen={false}
  apps={[
    { id: "metrics", name: "Metrics", description: "Read service health", icon: ActivityIcon, iconClassName: "text-emerald-500" },
  ]}
  onAdd={(app) => console.log(app.id)}
/>
```

| Prop | Tipe | Guna |
| --- | --- | --- |
| `title`, `description` | `string` | teks di atas pencarian |
| `apps` | `readonly PickerApp[]` | aplikasi yang ditawarkan; tanpa prop ini isinya sama dengan referensi |
| `defaultOpen` | `boolean` | dialog terbuka sejak awal, bawaannya `true` seperti referensi |
| `onAdd` | `(app: PickerApp) => void` | Add app ditekan; dialog menutup sendiri |

## Yang bisa dicoba

- Ketik "track", lalu "zzz" untuk melihat keadaan kosong.
- Pilih kartu, tutup dialog, lalu buka lagi: pilihannya masih ada.
- Telusuri kartu dengan Tab dan pilih dengan Space.
- Pendekkan jendela sampai kisinya bergulir.

## Berkas

- [`index.tsx`](../src/blocks/dialog-6/index.tsx): komponen.
- [`apps.ts`](../src/blocks/dialog-6/apps.ts): tipe data dan aplikasi contoh.
- [`app-picker.css`](../src/blocks/dialog-6/app-picker.css): token kedua tema.
