# Dashboard — Voice Agent Calls (`dashboard-4`)

Replika #5 dari antrean yang lama: dasbor panggilan agen suara. Dari atas: judul `Overview` dengan pil `Active Calls 294`; bilah alat dengan tiga pilihan (`Last 7 days`, `Daily`, `All agents`), tombol `Add Filter`, `+ Add`, dan `Configure`; panel enam angka yang sekaligus menjadi tab (`Calls` 482,032 sampai `Avg. LLM cost` $0.096) dengan grafik garis berarsir di bawahnya dan tombol `View more`; lalu dua kartu, `Most Called Agents` (tujuh baris dengan bilah bagian dan pilihan `Calls`/`Share`) dan `Integrations` (lima koneksi dengan lencana dan tombol tindakannya).

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur terhadap tangkapan layar publik, tema gelap, pada enam ukuran, dari build produksi. Angka adalah selisih luma rata-rata (0 = identik).

| Wilayah | 1920×1140 | 1440×1140 | 1024×1140 | 768×1640 | 640×1640 | 390×1970 |
| --- | --- | --- | --- | --- | --- | --- |
| Seluruh gambar | 0.983 | 1.311 | 1.844 | 1.773 | 2.086 | 2.761 |

Per wilayah, 1440×1140 dan 390×1970:

| Wilayah | 1440×1140 | 390×1970 |
| --- | --- | --- |
| Judul dan pil `Active Calls` | 1.798 | 5.414 (judulnya sendiri 12.833) |
| Bilah alat | 3.026 | 2.854 |
| Panel utuh: keenam angka, grafik, tombolnya | 0.751 | 1.570 |
| di dalamnya: baris keenam angka | 3.800 | bertumpuk di dalam panel |
| di dalamnya: grafik dengan label dan tombolnya | 0.309 | idem |
| Kedua kartu | 3.064 | 4.469 |
| di dalamnya: `Most Called Agents` | 2.379 | bertumpuk di dalam kartu |
| di dalamnya: `Integrations` | 3.749 | idem |

Angka pada kotak yang penuh huruf adalah sisa cara rasteriser menggambar teks (lihat [Keterbatasan](#keterbatasan-blok-ini)): di 1440 baris tab dan bilah alat dengan teks kecil abu-abunya, di 390 judul 24px yang digambar referensi dengan pinggiran warna. Wilayah tanpa teks ada di bawah 0.1: bidang grafik 0.091 (1440) dan 0.089 (390), sudut kiri-bawah panel 0.043, sudut kanan-atas kartu `Integrations` 0.096, sudut kanan-atas kartu di 390 0.100. Build dan server pengembangan menggambar halaman yang sama: 999 piksel di 1440 dan 621 di 390 yang berbeda satu tingkat luma, tidak ada yang lebih.

Tata letak cocok sampai piksel. Pada 1440×1140 isi halaman 1152px lebar (kolom 144–1296): judul 24px bobot 600 dengan tinggi baris 32px; bilah alat 32px tinggi di baris 68–100 dengan tiga pilihan 160×32px yang berjarak 10px, lalu di ujung kanan `+ Add` 72,25×32px dan `Configure` 110×32px dengan 10px di antaranya. Panel (baris 112–704) adalah kartu beradius 13px bergaris 1px; di dalamnya daftar tab 1146×73px beradius 10px bergaris 1px dengan padding 2px, dan enam tab 190,67×72px. Grafik 1110×444px di (165, 241): bidangnya 350px tinggi (baris 269–619), satu hari 183,67px, garis kisi putus-putus 3–3, label tanggal di bawahnya, dan tombol `View more` 115,23×32px di kanan bawah panel. Dua belas baris di bawah panel dua kartu 395px tinggi dengan celah 4px (garis kartu di kolom 143, 717, 721, dan 1296): `Calls` 112×32px, `Manage` 90×28px, baris yang berjarak 66,25px, lencana 20px tinggi, dan tombol tindakan 28px tinggi selebar labelnya (`Disconnect` 91px, `Reconnect` 87px). Pada 390×1970 isi 366px lebar: dua pilihan di satu baris dan yang ketiga di baris berikutnya, `+ Add` di baris ketiga, enam tab bertumpuk 358×72px, grafik 324×444px di (33, 675), kartu bertumpuk.

### Keadaan

Keadaan dengan pointer, ditekan, menu dan dialog terbuka, toast, tooltip, dan pilihan di dalam kotaknya ditangkap dari pratinjau publik (hanya event mouse dan tombol yang dikirim, lalu pikselnya dibaca): 144 keadaan pada 1440×1140, lalu hal yang sama pada replika. Tangkapan keadaan referensi adalah *frame* rekaman yang memampatkan gambar, dan tangkapan diamnya diambil sebelum logo koneksi dimuat, maka tiap keadaan dinilai **sebagai perubahan terhadap tangkapan diamnya**, per blok 24×24px: seberapa besar |keadaan − diam| referensi berbeda dari |keadaan − diam| replika, dengan perubahan tiap piksel dipotong pada 24 tingkat luma supaya derau teks tidak ikut dihitung. Sebuah keadaan dihitung cocok bila di setiap blok selisih itu paling 8 tingkat luma di atas selisih sepasang tangkapan diam (yang tersisa dari rasteriser teks).

| Jenis keadaan | Banyak | Cocok | Sisa terbesar (tingkat luma, letak blok) |
| --- | --- | --- | --- |
| Pointer di atas kontrol (36 keadaan) | 36 | 36 | 7.3 di teks tooltip |
| Tooltip grafik: tab ke-1 sampai ke-6, hari ke-2, ke-4, ke-6, dan tujuh hari tab pertama | 22 | 22 | 7.3 di teks tooltip |
| Ditekan (16 keadaan) | 16 | 16 | 7.9 di teks kotak pilihan |
| Kotak pilihan terbuka dan itemnya disentuh | 8 | 8 | 7.9 di teks kotak pilihan |
| Pilihan dibuat: `14 days`, `Hourly`, `Support`, `Sales`, `Share` | 8 | 8 | 7.4 di angka agen |
| Menu `Add Filter` dan `Configure`: terbuka, item disentuh, item dicentang | 8 | 8 | 6.7 di teks menu |
| Toast: muncul, kira-kira 4,5 dan 6,5 detik kemudian, `Undo` disentuh dan ditekan | 4 | 4 | 7.6 di teks toast |
| Tab diklik, lalu tab lain disentuh | 3 | 3 | 3.4 |
| `Reconnect` ditekan | 1 | 1 | 7.6 di teks toast |
| Klik lain: `+ Add`, `View more`, `Manage`, `Disconnect`, baris dan angka | 16 | 12 | 23.9 (lihat di bawah) |
| Item filter dicentang dan dicabut, menu `Configure` | 8 | 5 | 16.6 di label `1 Filter` |
| `Add Filter` dengan filter aktif | 6 | 0 | 17.5 di label `1 Filter` |
| Dialog terbuka dan tombol-tombolnya | 8 | 2 | 9.4 di teks dialog |

Dengan batas 6 tingkat luma, 87 dari 144 keadaan cocok; dengan batas 8, 125. Yang di luar batas 8:

- **Dua keadaan setelah dialog ditutup tombolnya** (`Cancel`, `Confirm`; 23.9 di 102–130 blok): halaman referensi, di peramban headless, tidak melukis penutupan itu dan tetap menampilkan latar yang meredup sampai pointer bergerak; replika menampilkan halaman setelah ditutup.
- **Tujuh keadaan dengan `1 Filter` di bilah alat** (16.6–17.5 di 3–4 blok): label dan ikon corong referensi hanya ada di *frame* rekaman, yang mengaburkan teks sekecil itu; ikon corong referensi kira-kira 1,5px lebih lebar daripada `Funnel` Lucide.
- **`Min and Max` dicentang** (dua keadaan, 16.6 di 3 blok): logo koneksi ada di *frame* keadaan referensi tetapi tidak di tangkapan diamnya.
- **Delapan keadaan tanpa satu blok pun di atas 10**: tujuh keadaan dialog (9.4 di teks deskripsinya) dan `View more` diklik (8.6 di teks toast).

Isi yang muncul dinilai sekali lagi sebagai satu kotak utuh, teks termasuk:

| Kotak | Keadaan | Seluruh kotak | Pita kiri 6px | Pita atas 6px |
| --- | --- | --- | --- | --- |
| Kotak pilihan pertama (lima keadaan) | terbuka, item pertama disentuh, item kedua dan ketiga, pointer pergi | 6.140–6.270 | 0.009 | 0.000 |
| Kotak pilihan kedua dan ketiga | terbuka, `Hourly` dipilih | 1.678–2.390 | 0.001 | 0.000 |
| Menu `Add Filter` (tiga keadaan) | terbuka, `After Hours` disentuh, item keempat | 3.178–3.232 | 0.002 | 0.000 |
| Menu `Configure` (tiga keadaan) | terbuka, item disentuh, label | 5.218–5.273 | 4.315 | 0.000 |
| Dialog (tiga keadaan) | terbuka, `Cancel` disentuh, `Confirm` ditekan | 5.748–5.797 | 0.094 | 0.063 |
| Toast (dua keadaan) | muncul, `Undo` disentuh | 8.259 | 0.125 | 0.011 |
| Tooltip hari ke-2 / hari ke-7 (berbalik ke kiri) | pointer di grafik | 4.979 / 7.474 | 0.459 / 3.517 | 0.600 / 0.334 |

Angka kotak utuh adalah teksnya. Pita 3.517 di kiri tooltip hari ke-7: kotak tooltip replika untuk label itu 2px lebih sempit (156px terhadap 158px) sehingga tepi kirinya 2px lebih ke kanan, dengan tepi kanannya sama. Pita 4.315 di kiri menu `Configure`: sudut kiri-bawah menunya bergeser 1px. Sisanya bidang datar yang cocok.

**Waktu animasinya**, dibaca dari *frame* yang dilukis peramban (60 per detik) untuk referensi dan untuk build replika. Satu piksel per bidang diikuti dari *frame* ke *frame*: kapan ia pertama berubah, walau hanya satu tingkat luma, dan kapan warnanya tak berubah lagi (dalam 1 tingkat luma); untuk yang bergerak (tepi toast, tepi arsiran, tooltip) posisinya dibaca di tiap *frame*. Waktu dihitung dari aksinya; *frame*-nya datang tiap 16ms atau lebih jarang, maka satu angka tepat sampai satu *frame*. Halaman referensi dijawab dari jauh, maka yang dibandingkan terutama lamanya dan lintasannya; rekaman di server pengembangan tidak dipakai (di sana popup dan dialog replika terlukis puluhan milidetik lebih lambat daripada di build).

| Animasi | Referensi | Replika |
| --- | --- | --- |
| Kotak pilihan dibuka (klik) | +79ms, warna akhirnya +146ms (67ms) | +56ms, +123ms (67ms) |
| Kotak pilihan ditutup (`Escape`) | +42ms, +92ms (50ms) | +27ms, +77ms (50ms) |
| Menu `Configure` dibuka (klik) | +83ms, +149ms (66ms) | +68ms, +134ms (66ms) |
| Dialog dibuka (klik `Disconnect`) | +80ms; piksel di tombolnya mencapai warna akhirnya +263ms (183ms); latarnya meredup dari +80ms sampai +196ms | +54ms; +254ms (200ms); latarnya dari +54ms sampai +120ms |
| Dialog ditutup (`Escape`) | tidak terbaca: halaman tidak melukisnya di peramban headless | latarnya mulai pulih +89ms dan kembali +156ms; animasinya 200ms |
| Toast masuk (klik `+ Add`) | bayangannya +101ms; tepi bawah kotaknya terlihat +151ms (baris 46) dan berhenti di baris 79 pada +401ms | +47ms; +80ms (baris 47) dan +347ms |
| Toast keluar | mulai memudar +4051ms setelah klik, warna halaman kembali +4267ms (216ms) | +4046ms, +4230ms (184ms; animasinya 200ms) |
| Arsiran grafik: tab lain diklik | garisnya sudah di posisi barunya pada *frame* pertama (+41ms); arsirannya disapu dari titik pertama ke titik terakhir (kolom 165→1266) dalam 1500ms kurva `ease`, dimulai +108ms | *frame* pertama +47ms; sapuan yang sama, dimulai +114ms |
| Arsiran grafik: `Daily` diganti `Hourly` | garisnya sekaligus (+44ms); arsirannya berubah bentuk dari bentuk lamanya: piksel yang berubah antar-*frame* memuncak 1037 pada +461ms dan terakhir berubah +1394ms | +39ms; puncak 1010 piksel pada +456ms, terakhir +1389ms |
| `Smooth Line` dinyalakan | garis dan arsirannya berubah dalam dua *frame* (+17ms, +33ms), tanpa luncuran | sama (+7ms, +24ms) |
| Tooltip mengikuti pointer | tepi kirinya pada +104, +121, +138ms ada di kolom 540, 585, 634 | +93, +110, +127ms di kolom 539, 585, 634 |
| Tooltip saat grafik mendapat fokus keyboard | tergambar +38ms setelah `Tab` dengan tepi atasnya di baris 272, lalu meluncur ke baris 470, yang dicapainya +421ms | +28ms, baris 272; mencapai baris 470 +411ms; di antaranya kurva yang sama dalam satu *frame* (pada waktu yang sama paling jauh 5px) |

Kurva tooltip itu bukan tebakan: posisi kotaknya di tiap *frame* referensi dicocokkan dengan kurva CSS, dan `transform 400ms ease` (bawaan Recharts) cocok sampai rata-rata 0.85px (keyboard) dan 0.55px (pointer); kurva itu cepat di tengah, sehingga yang terlihat bergerak hanya separuh waktunya. Sapuan arsirannya dibaca dengan cara yang sama: dari 68 *frame*-nya, tepi arsiran referensi paling pas dengan `ease` 1500ms yang dimulai +108ms setelah klik (rata-rata selisih 2.6px; kurva CSS lain paling sedikit berselisih 19px), dan sapuan replika dengan kurva yang sama yang dimulai +114ms (0.6px). Keduanya perilaku bawaan Recharts: `Area` dengan animasinya menggambar dirinya dari titik pertama ke titik terakhir dalam 1500ms kurva `ease` saat baru dibuat, dan mengubah bentuk dari bentuk lamanya bila datanya berganti di bawahnya; garisnya terpisah dari arsirannya (`Line` tanpa animasi) dan berdiri diam selama arsiran bergerak. Grafik tidak punya animasi masuk lain: saat halaman pertama kali digambar, garisnya sudah lengkap dan hanya arsirannya yang disapu masuk.

Jalur keyboard-nya dibaca dengan cara yang sama. Urutan `Tab` referensi: tiga pilihan, `Add Filter`, `+ Add`, `Configure`, enam tab (masing-masing perhentian sendiri), grafik, `View more`, pilihan `Calls`, `Manage`, empat `Disconnect`, `Reconnect`, lalu keluar dari halaman: 21 perhentian, dan replika sama di setiap langkah (ring `+ Add` 78×38px, enam tab 197×78px, `View more` 121×38px, `Disconnect` 97×34px; ring `Manage` dan `Reconnect` replika 1–2px lebih lebar). Jalan pertama (`Tab` ×26) dinilai per blok seperti keadaan lain: 26 dari 27 tangkapan (termasuk yang diam) cocok; langkah ke-13, ketika grafik difokuskan, 9.0 sebab tooltip-nya masih meluncur dan posisinya berbeda satu-dua *frame*. Pada tangkapan itu pula tulisan `View more` replika kehilangan pinggiran subpikselnya, hanya selama luncuran tooltip (400ms); di referensi tidak, dan setelah luncuran itu tulisannya sama lagi.

Jalan kedua (32 langkah): `Tab`, `Enter` membuka pilihan pertama; `ArrowDown` dua kali lalu `Enter` memilih `Last 14 days` (482,032 menjadi 949,558, grafik dan ketujuh bilah agen mengikuti, sama dengan referensi); `Tab` tiga kali, `Enter` membuka menu `Add Filter`; `ArrowDown` dua kali, `Enter` mencentang `Business Hours`: pemicunya menjadi `1 Filter`, menunya tetap terbuka, tetapi fokus melompat ke `+ Add`; `Tab` pertama menutup menunya tanpa memindahkan fokus, `Tab` kedua pergi ke `Configure`; `Space` di sana hanya menampakkan keadaan ditekan sebentar, `Escape` tidak mengubah apa pun; `Tab` sebelas kali melewati enam tab, grafik, `View more`, `Calls`, dan `Manage` sampai `Disconnect` pertama; `Enter` membuka dialog, `Tab` dua kali berpindah di dalamnya, `Escape` menutupnya, `Shift+Tab` pergi ke `Manage`. Tiap langkahnya sama dengan referensinya kecuali tiga blok di label `1 Filter` (langkah ke-12 sampai ke-32), dan langkah ke-10, yang di referensi adalah *frame* rekaman yang rusak (halamannya tergambar dua kali). Saat grafik difokuskan dari keyboard, tepi atas tooltip-nya berdiri 201 baris di bawah tepi atas bidang grafik (baris 470 pada 1440×1140 dan 1024×1140; 576 pada 768×1640, yang bidangnya mulai di baris 375) dan tetap di baris itu ketika `ArrowRight` memindahkannya ke hari berikutnya. Replika sama (baris 470 pada 1440×1140).

Tipografi yang terukur:

| Teks | Ukuran | Bobot | Lain-lain |
| --- | --- | --- | --- |
| Judul `Overview` | 24px | 600 | tinggi baris 32px |
| Pilihan dan tombol bilah alat, tombol dialog | 14.25px | 500 | tinggi baris 20px (bawaan primitif `Button`) |
| `View more` | 14.5px | 500 | |
| Opsi kotak pilihan, item menu | 14.5px | 400 | tinggi baris 20px |
| Keterangan koneksi, label hitungan di kepala halaman | 12.55px | 400 | |
| Label menu (`Hours`, `Days`, `Chart`) | 12px | 500 | abu-abu |
| Tombol `Manage`, `Disconnect`, `Reconnect` | 13.6px | 400 | |
| Pemicu pilihan `Calls` | 13.8px | 500 | |
| Label tab | 12.15px | 400 | |
| Angka tab | 14.5px | 600 | angka tabular |
| Lencana | 12.5px | 500 | |
| Angka agen | 12px, Geist Mono | 600 | |
| Label sumbu grafik | 12.8px | 400 | `#666666` |
| `Min` dan `Max` | 12.4px / 13.4px | 400 | |
| Tooltip: hari, baris angkanya | 12.5px | 500 / 400 | tinggi baris 20px, angka tabular |
| Toast: judul, keterangan, `Undo` | 13.25px / 11.5px / 11.5px | 600 / 400 / 500 | |
| Dialog: judul, deskripsi, tombol | 16px / 14.5px / 14.25px | 500 / 400 / 500 | tinggi baris 24px / 20px |

Ukuran dan bobot dengan pecahan adalah angka yang paling pas dengan referensi, bukan nilai bulat.

### Model datanya

Angka di halaman bukan tangkapan yang dihafal, melainkan model kecil di [`dashboard-model.ts`](../src/blocks/dashboard-4/dashboard-model.ts): enam ukuran dengan deretnya, tujuh agen dengan pangsa jam kerjanya, dan aturan yang menghitung tiap tampilan dari pilihan bilah alat dan menunya. Deret tujuh hari dibaca dari tooltip referensi (42 nilai), deret per jam ditelusuri dari garisnya (18 kolom di antaranya ditaksir), angka empat belas hari dan `Business Hours` dari *frame* jalan keyboard, dan tampilan yang tidak pernah terlihat (tim × filter, 28 hari per agen) diturunkan dari pangsa masing-masing. Skala grafiknya mengikuti aturan referensi: seperlima dari rentang deret dibiarkan kosong di atas titik tertinggi dan di bawah terendahnya (tidak pernah di bawah nol), garis kisi dari bawah skala dengan langkah bulat.

Tampilan yang terbaca di referensi dan dihasilkan model tanpa selisih: 7 hari 482,032 / 2:55 / 207,732 / 0.43 / $46,342 / $0.096; `Business Hours` 369,475; `After Hours` 112,557; `Weekdays` 386,758; `Weekends` 95,274; tim `Support` 300,431; `Sales` 181,601; 28 hari 1,863,847; 14 hari 949,558 beserta ketujuh bilah agennya. Angka 14 hari dengan `Business Hours` berselisih di digit terakhirnya: biayanya 312,520 terhadap 312,530, biaya LLM $69,728 terhadap $69,732, bilah agen 282,186 terhadap 282,183 dan seterusnya.

### Tema terang

Tema terang tidak punya tangkapan berukuran penuh, hanya thumbnail publik 1080×720 (tangkapan 1440×960 pada skala 2 yang diperkecil). Replika diperkecil dengan cara yang sama, dan thumbnail gelapnya dinilai terhadap replika gelap sebagai pembanding, supaya terlihat berapa selisih yang berasal dari pengecilan dan dari teks thumbnail itu sendiri.

| Wilayah | Thumbnail terang / replika terang | Thumbnail gelap / replika gelap (pembanding) |
| --- | --- | --- |
| Seluruh gambar | 1.828 | 1.661 |
| Judul dan pil | 1.964 | 2.039 |
| Bilah alat | 4.072 | 4.232 |
| Enam angka | 4.265 | 4.583 |
| Grafik | 1.314 | 0.864 |
| Dua kartu | 3.717 | 3.694 |

Tema terang bernilai setinggi pembandingnya di mana-mana kecuali di grafiknya (1,314 terhadap 0,864). Warna bidang datarnya:

| Bidang | Thumbnail terang | Replika terang |
| --- | --- | --- |
| Halaman | `#ffffff` | `#ffffff` |
| Kartu panel | `#ffffff` | `#ffffff` |
| Kartu bawah | `#fafafa` | `#fafafa` |
| Tab terpilih | `#f7f7f7` | `#f7f7f7` |
| Tab lain, pemicu `Calls` | `#f9f9f9`–`#fafafa` | `#fafafa` |
| Bidang grafik dengan arsirnya | `#f4f7ff`–`#f7fbff` | `#f2f6fe`–`#fafbff` |
| Bilah agen pertama | `#cbdef5`–`#cdddf5` | `#cbddf8` |

Selisihnya paling banyak tiga tingkat per kanal pada tema terang; pada pembanding gelap arsiran grafik dan bilah agen berbeda empat tingkat di kanal birunya. Itu derau pemampatan WebP pada thumbnail: pada tangkapan berukuran penuh 1440×1140, yang tidak dimampatkan, arsiran dan bilah yang sama berselisih paling banyak dua tingkat (`#171e2c` terhadap `#171d2a` di (800, 573), `#273853` terhadap `#263853` di (373, 808)).

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari pratinjau publik `reui.io/preview/base/dashboard-4`, tema gelap, pada ukuran-ukuran di atas (tinggi jendelanya 1140, 1140, 1140, 1640, 1640, dan 1970), lalu:

```bash
npm run build && npm run preview
node tools/shot.mjs "http://localhost:4173/?theme=dark&bare=1#/dashboard-4" replika-1440x1140.png --size 1440x1140 --wait 3500   # begitu juga ukuran lainnya; arsiran grafik disapu masuk selama 1,5 detik saat halaman digambar

# seluruh gambar pada tiap ukuran
node tools/diff.mjs referensi-1440x1140.png replika-1440x1140.png seluruh=0,0,1440,1140
# 1440×1140
node tools/diff.mjs referensi-1440x1140.png replika-1440x1140.png seluruh=0,0,1440,1140 header=144,14,1152,44 toolbar=144,62,1152,44 tabs=144,112,1152,75 panel=144,187,1152,518 kartu=144,718,1152,395 agen=144,718,576,395 koneksi=720,718,576,395 panelutuh=144,112,1152,593
# 1440×1140, wilayah tanpa teks
node tools/diff.mjs referensi-1440x1140.png replika-1440x1140.png bidang=165,269,1111,350 kiribawah=144,644,144,60 kartukananatas=1180,718,116,18
# 390×1970 (yang dua terakhir wilayah tanpa teks)
node tools/diff.mjs referensi-390x1970.png replika-390x1970.png seluruh=0,0,390,1970 header=12,10,366,46 toolbar=0,56,390,84 panel=12,140,366,996 kartu=12,1136,366,834 bidang=33,703,325,350 kartukananatas=300,1136,78,60
```

Setiap wilayah ditulis `x,y,lebar,tinggi`. `tabs` adalah baris keenam angkanya (baris 112–186), `panel` grafik dengan label dan tombolnya, `panelutuh` keenam angka, grafik, dan tombolnya sekaligus, `kartu` kedua kartu sekaligus, `agen` dan `koneksi` masing-masing kartu.

Keadaan ditangkap dengan mengirim event ke pratinjau publik, lalu hal yang sama ke replika, dan dinilai sebagai perubahan terhadap tangkapan diamnya:

```js
import { openPage } from "./tools/cdp.mjs";
const page = await openPage("https://reui.io/preview/base/dashboard-4", { width: 1440, height: 1140, wait: 2500 });
await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 433, y: 150 });   // pointer di atas tab kedua
await page.wait(1200);
await page.screenshot("referensi-hover-tab2.png");
await page.close();   // ulangi dengan click({ x, y }) untuk ditekan dan page.key("Tab") untuk fokus keyboard
```

Pusat kontrol pada 1440×1140 di referensi: tiga pilihan (223, 84), (393, 84), (563, 84); `Add Filter` (707, 84), `+ Add` (1140, 84), `Configure` (1240, 84); keenam tab (243, 150), (433, 150), (624, 150), (814, 150), (1005, 150), (1196, 150); hari ke-*n* di grafik pada (165 + 183,67·(*n* − 1), 450); `View more` (1217, 672); pilihan `Calls` (641, 746); `Manage` (1231, 749); baris agen pertama (400, 806); `Disconnect` pertama (1232, 811); `Reconnect` (1232, 1076); di dalam dialog `Cancel` (647, 621) dan `Confirm` (797, 621); di menu `Configure` ketiga itemnya (1220, 146), (1220, 174), (1220, 202); di menu `Add Filter` `All Hours` (735, 146), `Business Hours` (735, 174), `After Hours` (735, 202), `All Days` (735, 263), `Weekdays` (735, 291), `Weekends` (735, 320). Pointer "di halaman" diletakkan di (720, 300) dengan lebar jendela 450, atau di pojok kiri bawah.

Kotak yang dinilai utuh dengan teksnya: kotak pilihan `143,103,162,94` (kedua `313,103,162,94`, ketiga `483,103,162,94`), menu `Add Filter` `653,103,173,235`, menu `Configure` `1142,103,155,121`, dialog `556,464,328,196`, toast `540,20,360,56`, tooltip hari ke-2 `356,457,184,72`, tooltip hari ke-7 `1098,459,172,69`.

```bash
node tools/diff.mjs referensi-click-configure.png replika-click-configure.png menu=1142,103,155,121
node tools/diff.mjs referensi-click-disconnect1.png replika-click-disconnect1.png dialog=556,464,328,196
node tools/diff.mjs referensi-tooltip-tab2-day2.png replika-tooltip-tab2-day2.png tooltip=356,457,184,72
```

Jalur keyboard: `Tab` dua puluh enam kali, lalu urutan `Tab;Enter;ArrowDown;ArrowDown;Enter;Tab;Tab;Tab;Enter;ArrowDown;ArrowDown;Enter;Tab;Tab;Space;Escape;Tab×11;Enter;Tab;Tab;Escape;Shift+Tab`, dengan satu tangkapan setelah tiap tombol (220ms). Satu tangkapan kadang keluar sebagai *frame* yang rusak (halaman tergambar dua kali, atau sebagian hitam), di referensi maupun di replika; tangkap ulang.

Waktu animasi dibaca dari *frame* `Page.screencastFrame` (60 per detik): satu event dikirim, lalu satu piksel per bidang diikuti dari *frame* ke *frame* (latar kotak pilihan di (150, 108), menu `Configure` di (1150, 110), tombol `Confirm` di (797, 621) dan latar di (400, 900), toast di (800, 30)), atau tepi sesuatu yang bergerak (tepi bawah toast di kolom 800, tepi atas tooltip di kolom 200–320 di dalam bidang grafik, tepi kirinya pada baris 425–475). Yang berubah di seluruh halaman dari satu *frame* ke berikutnya menunjukkan apa yang masih dilukis: arsiran grafik dibaca sebagai piksel paling kanan di atas kartu bawah yang berubah dari *frame* sebelumnya, setelah `c:433,150` (klik tab), `c:393,84;w:600;c:393,121` (`Hourly`) atau `c:1240,84;w:600;c:1220,202` (`Smooth Line`), dengan 2300ms untuk menunggu sapuan selesai. Untuk tooltip, posisi tiap *frame* dinormalkan ke 0–1 lalu dicari kurva CSS yang rata-rata selisihnya paling kecil. Rekaman replika diambil dari build: di server pengembangan popup dan dialognya terlukis puluhan milidetik lebih lambat.

Tema terang:

```bash
node tools/read-image.mjs dashboard-4-light.webp thumbnail-terang.png   # thumbnail publik, diubah ke PNG; begitu juga -dark.webp
node tools/shot.mjs "http://localhost:4173/?theme=light&bare=1#/dashboard-4" replika-terang@2x.png --size 1440x960 --scale 2 --wait 3500
node tools/shrink.mjs replika-terang@2x.png replika-terang-kecil.png 1080x720
node tools/diff.mjs thumbnail-terang.png replika-terang-kecil.png seluruh=0,0,1080,720 header=108,10,864,33 toolbar=108,46,864,34 tabs=108,84,864,56 panel=108,140,864,389 kartu=108,538,864,182
# pembandingnya: tema gelap dengan `?theme=dark` diperlakukan sama (thumbnail-gelap.png, replika-gelap-kecil.png), lalu diff yang sama
# halaman, kartu panel, kartu bawah, tab terpilih, tab lain, pilihan Calls, arsiran grafik (dua titik), bilah agen pertama (dua titik)
node tools/png.mjs sample thumbnail-terang.png 20,300 115,300 300,548 150,112 300,112 480,560 600,430 700,458 280,606 400,606
node tools/png.mjs sample replika-terang-kecil.png 20,300 115,300 300,548 150,112 300,112 480,560 600,430 700,458 280,606 400,606
# arsiran dan bilah yang sama tanpa pemampatan, tema gelap, ukuran penuh
node tools/png.mjs sample referensi-1440x1140.png 800,573 373,808
node tools/png.mjs sample replika-1440x1140.png 800,573 373,808
```

## Keterbatasan blok ini

- **Sisa selisih teks adalah cara rasteriser menggambar glyph, bukan ukuran, bobot, atau posisinya** (lihat [Keterbatasan](../README.md#keterbatasan)). Di blok ini terbesar pada judul (12.833 di 390px) dan pada baris tab serta bilah alat (2.9–3.8), yang penuh teks kecil abu-abu.
- **Logo koneksi diganti.** OpenAI, Slack, Google Meet, dan Zoom digambar dengan ikon Lucide seukuran logo mereka (`Sparkles`, `Hash`, `Video`, `MonitorPlay`); `Voice Gateway` memakai ikon jaringan di dalam kotak bergaris kecil, seperti referensi. Ikon corong pemicu `1 Filter` kira-kira 1,5px lebih lebar di referensi.
- **Tema terang hanya terukur dari thumbnail** 1080×720: selisih per wilayah dan warna bidang datarnya ada di bagian Tema terang, tetapi hover, garis, ring fokus, dan animasinya tidak punya pembanding dan hanya mengikuti token tema terang.
- **Tangkapan keadaan referensi adalah *frame* rekaman**: teks 11–12px di dalamnya kabur, dan tangkapan diamnya diambil sebelum logo koneksi dimuat. Karena itu keadaan dinilai per blok sebagai perubahan terhadap tangkapan diam, dan label `1 Filter` serta logo selalu tersisa.
- **Penutupan dialog referensi tidak terbaca di peramban headless**: setelah `Cancel` atau `Confirm` halaman tetap menampilkan latar yang meredup sampai pointer bergerak, dan dengan `Escape` pun tidak ada *frame* yang dilukis. Waktu penutupan replika (200ms) karena itu tidak punya pembanding.
- **Tampilan yang diturunkan** (tim × filter, 28 hari per agen, dua filter sekaligus) tidak pernah terlihat di referensi dan hanya dijamin jumlahnya: angka 14 hari `Business Hours` berselisih di digit terakhirnya.
- **Tombol `Reconnect` replika 2px lebih lebar daripada referensinya** (88,6 terhadap 87px) sehingga lencananya 2px lebih ke kiri dan labelnya 1px lebih ke kiri; ring fokus `Manage` 1px lebih lebar; kotak tooltip untuk label hari ke-7 2px lebih sempit. Lebar itu dihitung dari huruf Geist tanpa hinting, yang menaruh side-bearing tiap glyph sedikit berbeda.
- **Beberapa waktu animasi replika berselisih dua sampai tiga *frame* dari referensinya**: latar dialog meredup dalam 66ms (referensi 116ms), kotak dialognya 200ms (183ms), toast terlihat meluncur masuk 267ms (250ms) dan memudar keluar 184ms (216ms). Lamanya yang lain sama dalam satu *frame*.
- **`Weekly` dimatikan referensi**, dan replika mengulang itu; item jam dan hari di menu `Add Filter` berperilaku seperti kotak centang (`All Hours` dan `All Days` tetap tercentang dan tetap dihitung satu filter), menunya tetap terbuka setelah sebuah item dipilih dan fokus melompat ke `+ Add`, di keduanya.
- **Yang tidak terukur:** nama untuk pembaca layar dan keadaan `aria` (pratinjau hanya dibaca sebagai piksel), tangkapan di atas 1920px, `Connect` pada koneksi yang statusnya `Off`, yang tidak ada di referensi, dan penutupan dialog di referensi (lihat di atas).

## Memakai dasbor sebagai komponen

```tsx
import { BotIcon } from "lucide-react"
import { VoiceCallsDashboard } from "@/blocks/dashboard-4"
import { type AgentVolume, type Integration, type KpiTab } from "@/blocks/dashboard-4/dashboard-model"

const kpis: KpiTab[] = [{ label: "Calls", value: "482,032", format: (value) => Math.round(value).toString(), series: [...] }]
const agents: AgentVolume[] = [{ name: "Docs Support Agent", calls: 190241, business: 144232, fortnight: 372201, tone: "blue", scope: "support" }]
const integrations: Integration[] = [{ name: "OpenAI", description: "Transcripts and response traces", status: "live", icon: BotIcon }]

<VoiceCallsDashboard kpis={kpis} agents={agents} integrations={integrations} />
```

Tanpa prop, isinya seperti di referensi. `series` tiap angka adalah deret titik grafiknya (`label`, `value`, dan untuk grafik per jam `tick`: nama hari yang ditulis di bawahnya).

| Prop | Kegunaan |
| --- | --- |
| `kpis` | enam angka di atas grafik beserta deretnya; yang pertama terpilih (bawaan `VOICE_CALLS_KPIS`) |
| `agents` | baris `Most Called Agents`: `calls` seminggu, `business` pangsa jam kerjanya, `fortnight` empat belas hari, `tone` warna bilahnya, `scope` timnya (bawaan `VOICE_CALLS_AGENTS`) |
| `integrations` | koneksi di kartu kanan: `name`, `description`, `status` (`live`, `syncing`, `expired`, `off`), `icon`, dan `framed` bila ikonnya berdiri di dalam kotak bergaris (bawaan `VOICE_CALLS_INTEGRATIONS`) |
| `header` | judul halaman dan jumlah panggilan aktif di pilnya (bawaan `VOICE_CALLS_HEADER`) |

Model di [`dashboard-model.ts`](../src/blocks/dashboard-4/dashboard-model.ts) juga diekspor: `callView(kpis, agents, filters)` menghitung angka, grafik, dan agen untuk satu set pilihan (`DEFAULT_FILTERS`, `RANGE_OPTIONS`, `INTERVAL_OPTIONS`, `AGENT_OPTIONS`, `FILTER_GROUPS`). Token warnanya ada di [`dashboard.css`](../src/blocks/dashboard-4/dashboard.css), terbatas pada `html[data-block="dashboard-4"]`.

## Yang bisa dicoba

- Arahkan kursor ke grafik: tooltip mengikuti dengan meluncur, dan berbalik ke kiri di hari-hari terakhir. Tekan `Tab` tiga belas kali: tooltip muncul di hari pertama, dan `ArrowRight` memindahkannya.
- Klik tab keenam angka yang lain: garisnya berpindah sekaligus, arsirannya disapu masuk dari kiri selama satu setengah detik. Ganti `Daily` menjadi `Hourly`: garisnya berpindah sekaligus, arsirannya berubah bentuk dari yang lama menjadi yang baru.
- Pilih `Last 14 days` atau `Last 28 days`, `Hourly`, tim `Support` atau `Sales`: angka, grafik, dan bilah agen mengikuti.
- Buka `Add Filter`, centang `Business Hours` dan `Weekdays`: pemicunya berubah menjadi `2 Filters` dan grafik mengecil.
- Buka `Configure` dan matikan `Min and Max`, `Area Fill`, atau `Smooth Line`.
- Klik `Disconnect` pada koneksi: dialognya membuka, dan mengeklik halaman di belakangnya tidak menutupnya. `Confirm` mematikan koneksi dan menampilkan toast dengan `Undo`.
- Klik `+ Add`, `View more`, atau `Manage`: toast muncul di atas, tetap empat detik, lalu pergi ke atas.
- Perkecil jendela: di bawah 1024px keenam tab berbaris dalam tiga kolom dua baris dan kedua kartu bertumpuk; di bawah 640px tab bertumpuk satu kolom.
- Buka `?theme=light#/dashboard-4` untuk tema terang.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/dashboard-4/index.tsx) | `VoiceCallsDashboard`: kepala halaman, bilah alat, panel angka dan grafiknya, dua kartu, dialog, toast |
| [`dashboard-model.ts`](../src/blocks/dashboard-4/dashboard-model.ts) | data bawaan dan `callView`, yang menghitung tiap tampilan |
| [`calls-chart.tsx`](../src/blocks/dashboard-4/calls-chart.tsx) | `CallsChart`: skala, label sumbu, garis yang berdiri diam, arsiran beranimasi, dan tooltip Recharts |
| [`dashboard.css`](../src/blocks/dashboard-4/dashboard.css) | token blok untuk kedua tema, terbatas pada `html[data-block="dashboard-4"]` |
