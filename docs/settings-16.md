# Connected Apps (`settings-16`)

Halaman pengaturan ini mendaftar aplikasi yang tersambung ke workspace: ikon, nama, status, keterangan satu baris, dan satu tombol per aplikasi. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/settings-16) saja. Lihat [batas pengerjaan](../README.md#batas-pengerjaan-clean-room).

## Hasil pengukuran

Angka di bawah adalah selisih luma rata-rata pada skala 0–255; nol berarti luma identik. Semua gambar replika berasal dari build produksi. Selisih seluruh gambar hampir semuanya dari tujuh logo merek yang diganti ikon Lucide. Kolom "tanpa ikon" menilai semua yang berada di kanan petak ikon.

| Jendela | Seluruh gambar | Tanpa ikon, kotak | Tanpa ikon |
| --- | ---: | --- | ---: |
| 1920×900 | 0.096 | 582,0,826,600 | 0.001 |
| 1440×900 | 0.128 | 342,0,826,600 | 0.001 |
| 1024×900 | 0.180 | 134,0,826,600 | 0.001 |
| 768×900 | 0.240 | 118,0,602,600 | 0.001 |
| 700×900 | 0.263 | 102,0,566,600 | 0.001 |
| 640×900 | 0.288 | 102,0,506,600 | 0.001 |
| 639×900 | 0.288 | 84,0,539,600 | 0.001 |
| 390×1100 | 0.386 | 84,0,290,600 | 0.002 |

| Wilayah di 1440×900 | Kotak x,y,lebar,tinggi | Luma |
| --- | --- | ---: |
| Judul | 268,48,130,20 | 0.000 |
| Keterangan | 268,72,540,22 | 0.003 |
| Build Connector | 1048,64,120,28 | 0.002 |
| Nama dan badge baris 1 | 340,120,74,21 dan 418,119,78,22 | 0.000 dan 0.000 |
| Badge Available dan Preview | 462,311,68,22 dan 396,439,60,22 | 0.002 dan 0.000 |
| Tombol Configure dan Install | 1062,126,86,30 dan 1087,318,60,30 | 0.014 dan 0.000 |
| Baris 1 sampai 7 tanpa ikon | 340,y,822,63 dengan y = 109, 173, 237, 301, 365, 429, 493 | 0.001–0.002 |
| Sudut kartu, atas dan bawah | 272,104,16,16 dan 272,545,16,16 | 0.055 dan 0.046 |
| Tepi petak ikon, kiri dan atas | 290,117,8,48 dan 294,117,40,10 | 0.060 dan 0.025 |
| Garis antarbaris | 900,160,120,30 | 0.000 |
| Ikon baris 1 | 304,131,20,20 | 55.123 |

Isi halaman paling lebar 896. Bantalan halaman 16 piksel di bawah 640, 32 dari 640, dan 48 dari 768. Kartu berlapis dua: bingkai luar beradius 14 dengan sela 3 piksel, lalu daftar beradius 10. Baris berjarak 64, petak ikon 40×40 beradius 10, ikon 20×20. Di bawah 640 tombol Build Connector pindah ke bawah judul dan memenuhi lebar, dan bantalan samping baris berkurang 2 piksel. Keterangan yang tidak muat dipotong per satu baris: kata yang tidak muat dibuang dulu, baru elipsis ditaruh.

### Keadaan

Mengeklik Build Connector, Configure, Install, atau barisnya tidak mengubah apa pun di referensi selain sorotan tombol. Nama, badge, dan ikon tidak bereaksi pada pointer.

20 keadaan dinilai per petak 24×24 terhadap keadaan diam (`d4-stateblocks.mjs`, perubahan dipotong di 24 luma). **20 dari 20** berada dalam 8, dan juga dalam 6. Yang terburuk 3.5.

| Tombol | Kotak | Sorot | Tekan 80 ms | Tekan 600 ms | Setelah klik |
| --- | --- | ---: | ---: | ---: | ---: |
| Build Connector | 1049,65,118,27 | 0.001 | 1.188 | 0.001 | 0.001 |
| Configure | 1063,127,83,29 | 0.015 | 0.043 | 0.015 | 0.015 |
| Install | 1088,319,58,29 | 0.000 | 2.578 | 0.000 | 0.000 |

Tombol turun 1 piksel saat ditekan. Nilai pada 80 ms diambil di tengah transisi 150 ms, jadi bergantung pada frame yang tertangkap.

### Waktu transisi

Rekaman 60 frame per detik, dibaca di satu piksel per tombol. Di setiap frame kedua halaman melewati luma yang sama.

| Efek | Referensi | Build | Cara baca |
| --- | ---: | ---: | --- |
| Sorot Build Connector | 133 ms | 133 ms | (1055,78), 229 → 186 |
| Sorot Configure | 83 ms | 84 ms | (1070,141), 33 → 40 |
| Sorot Install | 67 ms | 67 ms | (1094,333), 33 → 40 |
| Sorot Install hilang | 67 ms | 66 ms | (1094,333), 39 → 33 |

Halaman tidak punya animasi muat.

### Keyboard

Semua 17 langkah berada dalam 6; kelebihannya 0.0. Kotak memuat piksel yang berubah lebih dari 30 tingkat. Kotak dan jumlah pikselnya sama di kedua halaman.

| Tab | Tujuan | Kotak |
| ---: | --- | --- |
| 1 | Build Connector | 1045,61,126,34 |
| 2, 3, 4 | Configure baris 1 sampai 3 | 1060,y,89,34 dengan y = 124, 188, 252 |
| 5, 6 | Install baris 4 dan 5 | 1085,y,64,34 dengan y = 316, 380 |
| 7 | Configure baris 6 | 1060,444,89,34 |
| 8 | Install baris 7 | 1085,508,64,34 |
| 9 | Keluar dari halaman, lalu mulai lagi | |

Enter pada Build Connector dan Space pada Configure tidak mengubah tampilan. Shift+Tab kembali ke tombol sebelumnya.

### Tipografi

Hurufnya Inter. Dengan ukuran dan bobot ini kotak teksnya bernilai 0.000 sampai 0.014.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul | 14 | 600 | 20 |
| Keterangan judul | 14 | 400 | 20 |
| Nama aplikasi | 14 | 500 | 20 |
| Keterangan aplikasi | 14 | 400 | 21 |
| Badge | 12 | 500 | 18 |
| Tombol | 12.8 | 500 | 18.29 |

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya, dengan cara yang sama seperti tema gelap. Angka lama yang berasal dari thumbnail tidak dipakai lagi.

| Seluruh gambar | Terang | Gelap |
| --- | ---: | ---: |
| 1440×1000 | 0.129 | 0.115 |
| 1024×1000 | 0.182 | 0.162 |
| 768×1000 | 0.242 | 0.216 |
| 390×1000 | 0.477 | 0.424 |

Selisih kedua tema hampir sama karena asalnya sama: huruf dan isi yang sengaja diganti.

Pointer di atas tiap kontrol dan klik pada kontrol yang berbeda menghasilkan 16 keadaan terang di 1440×1000. Dinilai sebagai perubahan terhadap halaman diam, kotak 24 px terburuk bernilai 1.0 dan tidak ada yang melewati batas 8. Enam langkah Tab pertama juga dibandingkan, dan warna cincin fokusnya sama.

Yang dibetulkan setelah diukur langsung: ubin ikon `#f9f9f9` dengan tepi putih 2 px dan bayangannya, dan garis tepi lencana 15%.

Untuk mengulang, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 4,5 detik sebelum mengambil gambar.

### Mengulang pengukuran

```bash
id=settings-16
ref="https://reui.io/preview/base/$id"
build="http://localhost:4173/?theme=dark&bare=1#/$id"
for s in 1920x900 1440x900 1024x900 768x900 700x900 640x900 639x900 390x1100
do
  node tools/shot.mjs "$ref" r$s.png --size $s --wait 5000
  node tools/shot.mjs "$build" b$s.png --size $s --wait 3000
  node tools/diff.mjs r$s.png b$s.png
done
node tools/diff.mjs r1440x900.png b1440x900.png judul=268,48,130,20 tanpaikon=342,0,826,600 \
  badge1=418,119,78,22 conf1=1062,126,86,30 inst4=1087,318,60,30 sudut=272,104,16,16
```

Pusat tombol di 1440×900: Build Connector 1108,78; Configure baris 1 1104,141; Install baris 4 1117,333. Sorotan diambil 450 ms setelah pointer tiba, tekanan setelah 80 dan 600 ms, langkah keyboard setelah 250 ms. Dev dan build tidak berbeda satu piksel pun di 1440×900 dan 390×1100.

## Keterbatasan blok ini

- **Logo merek diganti dengan sengaja.** Ketujuh logo menjadi ikon Lucide berukuran sama, dengan warna yang mendekati. Nama aplikasinya tetap sebagai isi contoh. Tata letak tidak bergeser.
- **Sudut kartu** masih berselisih 0.046–0.055 dan **bayangan petak ikon** 0.025–0.060.
- **Nama tombol untuk pembaca layar ditambah** dengan nama aplikasinya, misalnya "Configure Slack". Teks yang terlihat tidak berubah.

## Memakai ConnectedApps sebagai komponen

```tsx
import { ActivityIcon } from "lucide-react"
import { ConnectedApps } from "@/blocks/settings-16"

<ConnectedApps
  apps={[
    {
      id: "metrics",
      name: "Metrics",
      description: "Read service health into the weekly report.",
      status: "available",
      installed: false,
      icon: ActivityIcon,
      iconClassName: "text-emerald-500",
    },
  ]}
  onInstall={(app) => console.log(app.id)}
/>
```

| Prop | Tipe | Guna |
| --- | --- | --- |
| `title`, `description` | `string` | teks di atas daftar |
| `apps` | `readonly ConnectedApp[]` | daftar aplikasi; tanpa prop ini isinya sama dengan referensi |
| `onBuild` | `() => void` | Build Connector ditekan |
| `onConfigure`, `onInstall` | `(app: ConnectedApp) => void` | tombol sebuah aplikasi ditekan |

`status` (`connected`, `available`, `preview`) memilih badge, dan `installed` memilih Configure atau Install. Keduanya terpisah, karena di referensi aplikasi berstatus Preview ada yang sudah terpasang dan ada yang belum.

## Yang bisa dicoba

- Sorot dan tekan tombolnya, atau telusuri dengan Tab.
- Sempitkan jendela melewati 768 dan 640 untuk melihat bantalan dan tombol utamanya berubah.

## Berkas

- [`index.tsx`](../src/blocks/settings-16/index.tsx): komponen.
- [`apps.ts`](../src/blocks/settings-16/apps.ts): tipe data dan aplikasi contoh.
- [`connected-apps.css`](../src/blocks/settings-16/connected-apps.css): token kedua tema.
