# Developer API Keys (`profile-10`)

Halaman ini mengelola kunci API: tabel kunci dengan menu per baris, dialog untuk membuat kunci baru, konfirmasi sebelum mencabut atau menghapus, pesan dengan tombol Undo, dan contoh kode untuk tiga topik dalam lima bahasa. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/profile-10) saja. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi.

Nama contoh di referensi diganti (lihat [keterbatasan](#keterbatasan-blok-ini)), dan nama itu muncul di kolom kunci, kolom domain, dan seluruh contoh kode. Karena itu ada dua kolom. "Apa adanya" membandingkan halaman seperti yang tampil. "Nama dikembalikan" menaruh kembali nama referensi ke halaman replika sesaat sebelum gambar diambil, hanya untuk pengukuran, sehingga letak, huruf, dan warna bisa dibandingkan piksel demi piksel. "Tanpa avatar" juga mengeluarkan kolom foto, yang diganti inisial.

| Jendela | Apa adanya | Nama dikembalikan | Nama dikembalikan, tanpa avatar | Piksel berselisih > 24 tingkat |
| --- | ---: | ---: | ---: | ---: |
| 1920×1000 | 0.310 | 0.151 | 0.099 | 0 |
| 1440×1000 | 0.414 | 0.201 | 0.133 | 0 |
| 1024×1000 | 0.582 | 0.282 | 0.187 | 0 |
| 768×1000 | 0.585 | 0.336 | 0.209 | 0 |
| 640×1100 | 0.295 | 0.014 | 0.014 | 0 |
| 390×1200 | 0.440 | 0.017 | 0.017 | 0 |

Dari 768 ke atas sisanya adalah cara peramban menggambar huruf, bukan letaknya: lihat butir "Huruf saat halaman diam" di keterbatasan. Begitu sebuah popup atau contoh kode yang bisa digulir tampil, referensi menggambar hurufnya seperti replika dan selisih seluruh gambar turun ke 0.077. Wilayah di bawah ini diambil dalam keadaan itu, dengan menu bahasa terbuka.

| Wilayah di 1440×1000 | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Judul | 660,48,120,32 | 0.002 |
| Keterangan | 530,86,380,20 | 0.004 |
| New Key | 668,120,104,34 | 0.003 |
| Kepala tabel | 272,186,896,41 | 0.001 |
| Kolom nama | 276,227,230,274 | 0.008 |
| Kolom kunci | 512,227,150,274 | 0.000 |
| Badge tipe | 690,227,120,274 | 0.000 |
| Kolom domain | 816,227,180,274 | 0.003 |
| Tanggal | 1042,227,70,274 | 0.000 |
| Tombol titik tiga | 1124,227,40,274 | 0.008 |
| Quick Start | 272,540,100,18 | 0.009 |
| Tab | 952,531,218,36 | 0.000 |
| Kepala kartu kode | 272,577,700,36 | 0.123 |
| Kode | 272,614,700,290 | 0.021 |
| Sudut kartu tabel | 268,182,16,16 | 0.047 |

Isi halaman paling lebar 896. Bantalan halaman 16 piksel di bawah 640, 32 dari 640, dan 48 dari 768. Tabel memakai lebar kolom tetap: Key 176, Type 128, Domains 192, Created 112, menu 48, dan Name mengambil sisanya. Type hilang di bawah 640, Created di bawah 768, Domains di bawah 1024. Baris tabel 55 piksel termasuk garisnya, kepala tabel 41. Kartu tabel beradius 14 dan kartu kode 10. Kode lebih dari 14 baris digulir di dalam kotak setinggi 336.

### Contoh kode

Kelima belas contoh (Events, Metrics, Webhooks dalam TypeScript, Python, Go, Ruby, PHP) dibandingkan dua kali, di atas dan setelah digulir ke bawah, dengan nama dikembalikan. Kotaknya 272,577,896,383. Ke-30 gambar bernilai 0.034 sampai 0.201, dan seluruhnya hanya punya 6 piksel yang berselisih lebih dari 24 tingkat. Jadi setiap kata berwarna sama dan berada di tempat yang sama.

Warnanya tema GitHub, dan pewarnanya [Shiki](https://shiki.style) dengan mesin regex JavaScript. Tata bahasa tiap bahasa adalah berkas terpisah yang baru diambil saat bahasanya dipilih. Kode tampil polos dulu, lalu berwarna sekitar 200 ms setelah halaman dibuka. Kalau berkasnya gagal diambil, dicoba sekali lagi, lalu kode tetap polos dan bisa disalin.

### Keadaan

123 tangkapan dinilai per piksel dengan nama dikembalikan dan tanpa kolom avatar: 6 ukuran, 41 keadaan dan hasil aksi, 44 langkah keyboard, 22 penekanan, 10 keadaan di 390 dan 1024. Di **90** di antaranya tidak ada satu piksel pun yang berselisih lebih dari 24 tingkat. Yang 33 lagi:

| Tangkapan | Jumlah | Piksel > 24 | Sebab |
| --- | ---: | ---: | --- |
| Dialog terbuka di 1024 dan 1440 | 18 | 4459–4477 | judul halaman tajam di balik kabur, hanya di referensi; dialognya sendiri cocok (tabel di bawah) |
| Pesan setelah aksi | 12 | 136–358 | empat huruf terakhir kunci baru memang acak, ditambah tepi huruf Undo dan ikon centang |
| Setelah memilih bahasa dengan keyboard | 1 | 560 | cincin fokus, lihat bagian keyboard |
| Titik tiga, 40 ms setelah ditekan | 1 | 154 | menu tertangkap di tengah animasinya |
| Fokus di kotak kode | 1 | 3 | sudut cincin fokus |

| Kotak yang muncul | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Dialog New Key | 496,296,448,409 | 0.001 |
| Dialog New Key, nama kosong | 496,282,448,437 | 0.025 |
| Dialog New Key, Publishable | 496,296,448,409 | 0.001 |
| Konfirmasi Revoke dan Delete | 560,416,320,168 | 0.016 dan 0.016 |
| Menu baris dan menu kunci yang dicabut | 1000,268,164,72 dan 1000,488,164,36 | 0.051 dan 0.086 |
| Menu bahasa | 982,610,132,146 | 0.001 |
| Kartu Allowed Domains | 950,322,174,90 | 1.411 |
| Tooltip pembuat | 960,208,132,34 | 0.426 |
| Pesan, satu dan bertumpuk | 542,24,356,56 dan 542,24,356,70 | 0.113 dan 0.091 |

Kartu domain dan tooltip tidak punya piksel yang berselisih lebih dari 24 tingkat; nilainya dari tepi huruf.

Perilaku yang terbaca di referensi dan ditiru:

- **Roll Key** berlaku langsung: empat huruf terakhir kunci berubah dan keterangannya menjadi "Never used". **Revoke Key** dan **Delete Key** bertanya dulu. Kunci yang dicabut kehilangan tombol salin, dan menunya hanya berisi Delete Key.
- Pesan dengan Undo bertahan 8 detik, yang tanpa Undo 4 detik. Waktunya berhenti selama pointer berada di atasnya, dan pesan yang bertumpuk terbuka berderet.
- Nama kosong ditolak dengan "Give the key a name." dan fokus kembali ke kolomnya.
- Tombol salin menampilkan centang selama 2 detik, tanpa pesan.
- Kartu Allowed Domains terbuka 600 ms setelah pointer tiba di +1 dan tertutup 300 ms setelah pergi.
- Di bawah 768 tombol yang ditekan memudar ke 60%. Butir menu dan kartu pilihan tidak.

### Waktu transisi

Rekaman 60 frame per detik. Kolom angka adalah jarak dari frame pertama ke frame terakhir yang berubah di kotaknya.

| Animasi | Kotak | Referensi | Build |
| --- | --- | ---: | ---: |
| Pesan masuk | 580,24,260,56 | 383 ms | 383 ms |
| Tumpukan pesan terbuka | 580,90,260,60 | 383 ms | 400 ms |
| Tooltip muncul dan hilang | 960,214,130,26 | 133 dan 133 ms | 133 dan 133 ms |
| Sorot New Key | 668,122,104,32 | 117 ms | 116 ms |
| Konfirmasi muncul | 560,405,300,70 | 133 ms | 117 ms |
| Tab berpindah | 950,533,220,32 | 167 ms | 133 ms |
| Menu baris terbuka | 1060,268,100,70 | 117 ms | 83 ms |
| Dialog muncul dan hilang | 500,440,440,180 | 166 dan 134 ms | 83 dan 83 ms |
| Kartu domain hilang | 1005,325,110,12 | 100 ms | 83 ms |

Transisinya 100 ms untuk menu, dialog, dan kartu. Halaman kabur di balik dialog dilukis peramban dengan frame yang jarang, 33 sampai 50 ms sekali, jadi selisih satu atau dua frame di sana tidak berarti durasinya berbeda.

### Keyboard

44 langkah, dengan Enter dan Space yang membawa karakternya seperti tombol sungguhan. Urutan Tab di 1440 sama di kedua halaman:

| Tab | Tujuan |
| ---: | --- |
| 1 | New Key |
| 2, 3 | salin dan menu Production Server |
| 4, 5, 6 | salin, +1, dan menu Web Checkout |
| 7, 8 dan 9, 10 | salin dan menu Staging Worker, lalu Preview Deploys |
| 11 | menu Legacy Mobile |
| 12, 13 | tab, lalu isi tab (tanpa cincin) |
| 14, 15 | menu bahasa dan salin kode |
| 16 | kotak kode |
| 17 | keluar dari halaman, lalu mulai lagi |

Kalau kodenya bisa digulir, kotak gulirnya menjadi satu perhentian lagi sebelum langkah 16. Di dalam dialog fokus berputar antara kolom nama, pilihan tipe, Cancel, Create Key, dan tombol tutup; panah bawah memilih Publishable, dan Escape mengembalikan fokus ke New Key.

Satu perbedaan disengaja: setelah bahasa dipilih dengan Enter, referensi kehilangan fokusnya, sehingga Tab berikutnya mulai lagi dari New Key. Replika mengembalikan fokus ke tombol bahasa.

### Tipografi

Hurufnya Inter, kode dan kunci memakai huruf monospace sistem (Consolas di Windows), dan pesan memakai huruf sistem.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul halaman | 24 | 600 | 32 |
| Keterangan, isi tabel, domain, tanggal | 14 | 400 | 20 |
| Kepala tabel, nama kunci, tab, tombol | 14 | 500 | 20 |
| Keterangan di bawah nama | 12 | 400 | 16 |
| Badge, +1, dan tombol bahasa | 12 | 500 | 16 |
| Quick Start | 16 | 600 | 24 |
| Judul dialog | 16 | 500 | 16 |
| Label Name dan Type | 14 | 500 | 14 dan 20 |
| Kunci dan nama berkas | 12, monospace | 400 | 16 |
| Kode | 13, monospace | 400 | 24 |

Tanggal memakai angka selebar sama (`tabular-nums`), begitu juga +1.

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya, dengan cara yang sama seperti tema gelap. Angka lama yang berasal dari thumbnail tidak dipakai lagi.

| Seluruh gambar | Terang | Gelap |
| --- | ---: | ---: |
| 1440×1000 | 0.434 | 0.414 |
| 1024×1000 | 0.611 | 0.581 |
| 768×1000 | 0.641 | 0.585 |
| 390×1000 | 0.527 | 0.528 |

Selisih kedua tema hampir sama karena asalnya sama: huruf dan isi yang sengaja diganti.

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 28 keadaan terang di 1440×1000. Dinilai sebagai perubahan terhadap halaman diam, 27 keadaan ada di bawah batas 8 dan 1 melewatinya, dengan nilai tertinggi 9.3. New Key: kabur di balik dialog (lihat [Keterbatasan blok ini](#keterbatasan-blok-ini)). Enam langkah Tab pertama juga dibandingkan, dan warna cincin fokusnya sama. Nama kunci dan kepala tabel sedikit lebih tipis di referensi. Warnanya sama (`#0a0a0a`); yang berbeda penghalusan hurufnya.

Yang dibetulkan setelah diukur langsung: garis tepi lencana 15% (dulu 10%).

Untuk mengulang, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 4,5 detik sebelum mengambil gambar.

### Mengulang pengukuran

```bash
id=profile-10
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
for s in 1920x1000 1440x1000 1024x1000 768x1000 640x1100 390x1200
do
  node tools/shot.mjs "$ref" r$s.png --size $s --wait 5000
  node tools/shot.mjs "$build" b$s.png --size $s --wait 4000
  node tools/diff.mjs r$s.png b$s.png
done
```

Untuk kolom "nama dikembalikan", jalankan ini di halaman replika dengan `page.evaluate` tepat sebelum gambar diambil:

```js
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
for (let node; (node = walker.nextNode()); )
  node.data = node.data.replace(/slpt_/g, "nstr_").replace(/solarport/g, "northstar")
    .replace(/Solarport/g, "Northstar").replace(/SOLARPORT/g, "NORTHSTAR")
    .replace("Ezra Nair", "Iris Kwon").replace("Iona Lang", "Leo Grant").replace("Vera Cole", "Nora Vale")
```

Pusat kontrol di 1440×1000: New Key 720,138; salin baris 1 652,254; +1 960,309; avatar baris 1 1026,254; titik tiga 1146,y dengan y = 254, 309, 364, 419, 474; butir menu baris 1 1080,286 dan 1080,322; tab 986, 1048, 1122 pada y 549; menu bahasa 1072,595 dengan butir di 1060,y dan y = 627, 655, 683, 711, 739; salin kode 1141,595; Cancel dan Revoke Key 660,550 dan 780,550; Undo 874,52. Keadaan diambil 400 ms setelah pointer tiba, 600–900 ms setelah popup dibuka, 1200 ms setelah +1 disentuh, dan 300 ms setelah tiap langkah keyboard.

Dev dan build tidak berbeda satu piksel pun di 1440×1000. Di 390×1200 ada 9 piksel yang berbeda paling banyak 5 tingkat, di tepi satu huruf.

## Keterbatasan blok ini

- **Nama contoh diganti dengan sengaja.** Perusahaannya menjadi Solarport, awalan kuncinya `slpt_`, dan ketiga orangnya Ezra Nair, Iona Lang, dan Vera Cole. Namanya dipilih selebar aslinya, jadi tata letak tidak bergeser. Foto diganti inisial.
- **Huruf saat halaman diam.** Dari 768 ke atas referensi menggambar tepi huruf sedikit lebih gelap selama tidak ada popup atau kode yang bisa digulir (paling jauh 24 tingkat, tanpa pergeseran). Begitu popup terbuka bedanya hilang. Menyembunyikan bagian halaman atau mengubah lapisannya tidak menirunya, jadi dibiarkan.
- **Kabur di balik dialog.** Di 1024 dan 1440 referensi membiarkan judul, keterangan, New Key, dan Quick Start tajam di balik dialog, dengan bayangan kaburnya di sekeliling. Di 390 tidak. Itu tampak seperti kesalahan gambar, jadi replika mengaburkan semuanya.
- **Ikon salin.** Di referensi ikon centang didahului sebuah kotak selama sekitar 130 ms, selagi ikonnya dimuat. Replika langsung menampilkan centang.
- **Kartu domain juga terbuka dengan klik dan Enter.** Di referensi ia hanya terbuka oleh pointer atau fokus setelah 600 ms, dan klik tidak berpengaruh. Di replika fokus saja tidak membukanya.
- **Undo di tengah tumpukan.** Setelah pesan teratas dibatalkan, pesan di bawahnya maju. Di referensi ia memudar dulu sampai setengah lalu terang lagi; di replika ia tetap terang.
- **Kode berkedip polos satu frame** saat tab diganti. Di referensi itu terjadi saat bahasa diganti, selama sekitar 100 ms.
- **Kunci dibuat di peramban.** Ini peraga: kunci baru adalah huruf acak, dan daftar kembali ke semula saat halaman dimuat ulang. Di aplikasi sungguhan kunci dibuat di server dan hanya awalan serta empat huruf terakhirnya yang dikirim ke daftar.

## Memakai ApiKeys sebagai komponen

```tsx
import { ApiKeys } from "@/blocks/profile-10"

<ApiKeys
  user="Mira Holt"
  keys={[
    {
      id: "worker",
      name: "Report Worker",
      type: "secret",
      token: "acme_live_sk_3kd92mvq71xb",
      used: "Used 5 min ago",
      domains: [],
      createdBy: "Mira Holt",
      created: "Sep 3",
    },
  ]}
  onKeysChange={(keys) => console.log(keys.length)}
/>
```

| Prop | Tipe | Guna |
| --- | --- | --- |
| `title`, `description` | `string` | teks di atas halaman |
| `keys` | `readonly ApiKey[]` | kunci pada awalnya; tanpa prop ini isinya sama dengan referensi, dengan nama lain |
| `user` | `string` | pembuat kunci baru |
| `topics` | `readonly SampleTopic[]` | tab Quick Start, masing-masing dengan satu contoh per bahasa |
| `onKeysChange` | `(keys: readonly ApiKey[]) => void` | daftar berubah: dibuat, diganti, dicabut, dihapus, atau dibatalkan |

Kunci `publishable` menampilkan `domains`; yang pertama di tabel dan sisanya di balik +1. Kunci dengan `revoked` tampil dicoret. Undo hanya mengembalikan kuncinya sendiri, juga kalau kunci lain sudah berubah sesudahnya.

## Yang bisa dicoba

- Ganti kunci Production Server lalu tekan Undo.
- Ganti dua kunci berurutan dan arahkan pointer ke pesannya: tumpukannya terbuka dan waktunya berhenti.
- Cabut sebuah kunci, lalu hapus dari menu yang sama.
- Tekan Create Key tanpa mengisi nama.
- Pilih bahasa lain, lalu pindah tab: bahasanya tetap.

## Berkas

- [`index.tsx`](../src/blocks/profile-10/index.tsx): komponen.
- [`keys.ts`](../src/blocks/profile-10/keys.ts): tipe data, kunci contoh, dan pembuat kunci.
- [`samples.ts`](../src/blocks/profile-10/samples.ts): kelima belas contoh kode.
- [`highlight.ts`](../src/blocks/profile-10/highlight.ts): pewarna kode dengan Shiki.
- [`api-keys.css`](../src/blocks/profile-10/api-keys.css): token kedua tema dan animasi pesan.
