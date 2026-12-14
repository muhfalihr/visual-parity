# AI Agents Console

Kerangka aplikasi dengan navigasi bertingkat, proyek, pemakaian anggaran, pencarian, notifikasi dan pengaturan akun. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/app-shell-10) serta thumbnail publik. Pengukuran DOM hanya dilakukan pada replika.

## Hasil pengukuran

Seri awal berasal dari build `f8d4fcb`. Bagian **Menu Active Projects dan sidebar terlipat** mencatat pengujian gelap pada `7cdcb31`. Bagian **Tema terang** memuat pengujian terbaru, termasuk pembandingan ulang menu gelap setelah perubahan ikon.

Rata-rata selisih luma absolut terhadap pratinjau gelap. Dua kolom terakhir menghitung piksel yang berbeda antara server dev dan build produksi pada dua ambang luma.

| Ukuran | Seluruh gambar | >0 | >3 |
|---|---:|---:|---:|
| 1920×1200 | 0,082 | 0 | 0 |
| 1440×900 | 0,145 | 41 | 12 |
| 1024×768 | 0,237 | 0 | 0 |
| 768×1024 | 0,276 | 0 | 0 |
| 700×900 | 0,176 | 0 | 0 |
| 640×1500 | 0,107 | 0 | 0 |
| 640×900 | 0,191 | 0 | 0 |
| 639×900 | 0,081 | 0 | 0 |
| 390×1400 | 0,072 | 0 | 0 |
| 390×844 | 0,118 | 0 | 0 |

Pada 1440×900 sidebar berada di 8,8,240,884. Panel kanan mulai di x=256, bilah atas setinggi 48 px dan kartu pertama 370×208 px. Saat dilipat, tepi panel berpindah ke x=64. Mulai lebar 768 px tersedia tiga kolom. Di bawahnya kartu bertumpuk dan navigasi dibuka sebagai laci dari kiri. Dua tangkapan tinggi memperlihatkan bagian bawah susunan ini.

| Bagian pada 1440×900 | x,y,lebar,tinggi | Selisih |
|---|---|---:|
| sidebar | 8,8,240,884 | 0,636 |
| bar | 257,9,1174,48 | 0,889 |
| search | 16,72,224,32 | 0,280 |
| nav | 16,185,224,32 | 0,017 |
| projects | 16,463,224,32 | 0,126 |
| spend | 16,730,222,106 | 0,100 |
| user | 8,844,240,48 | 6,008 |
| brand | 18,22,72,28 | 25,572 |
| title | 469,23,63,20 | 0,000 |
| refresh | 1179,22,92,21 | 0,000 |
| order | 1338,22,69,20 | 0,000 |
| free | 174,812,55,19 | 0,000 |
| chat | 47,157,75,22 | 0,972 |
| agents | 45,192,60,20 | 0,003 |
| threads | 46,224,65,20 | 0,003 |
| design | 48,469,108,20 | 0,013 |
| note | 23,759,200,37 | 0,001 |
| used | 23,811,70,19 | 0,000 |

| Tanpa huruf | x,y,lebar,tinggi | Selisih |
|---|---|---:|
| panel | 257,57,1174,834 | 0,003 |
| card | 273,73,370,208 | 0,003 |
| handle | 256,426,28,48 | 0,003 |
| top | 258,56,1170,1 | 0,000 |
| dash | 289,73,330,1 | 0,224 |
| meter | 25,801,203,6 | 0,052 |
| switch | 1148,26,24,14 | 0,000 |

### Keadaan

Ambil selisih absolut keadaan terhadap gambar diam untuk tiap halaman. Batasi perubahan setiap piksel pada 24, ambil selisih absolut kedua perubahan dan rata-ratakan per blok 24×24. Kurangi rata-rata selisih pasangan diam yang juga dibatasi pada 24. Ambang dihitung per tangkapan jika ada minimal satu blok melampauinya.

| Kelompok | Tangkapan | Maksimum | >6 | >8 |
|---|---:|---:|---:|---:|
| DARK | 48 | 7,082 | 1 | 0 |
| LIGHT | 9 | 5,378 | 0 | 0 |
| MOBILE | 4 | 5 | 0 | 0 |
| A | 27 | 2 | 0 | 0 |
| B | 9 | 3,745 | 0 | 0 |
| C | 11 | 1,143 | 0 | 0 |
| E | 4 | 2,641 | 0 | 0 |
| F | 12 | 6,284 | 1 | 0 |

Seri pointer mencakup keadaan diam, sorotan, klik, menu, pencarian, pelipatan, percobaan menyeret pegangan, pilihan tema dan laci seluler. Sorotan tema tidak mengaktifkan pilihan. Pencarian berupa isian. Tautan tujuan, pembuatan proyek dan pesanan tidak dihubungkan ke layanan nyata.

| Bingkai saat disorot atau diklik | Kotak | Selisih |
|---|---|---:|
| hover-search | 17,73,6,30 | 0,572 |
| hover-agents | 16,185,6,32 | 0,297 |
| hover-new-order | 1312,24,6,15 | 2,011 |
| hover-bell | 213,24,5,18 | 0,011 |
| click-toggle | 1148,26,24,14 | 3,780 |

| Konten yang muncul | Kotak | Utuh | Kiri 6 px | Atas 6 px |
|---|---|---:|---:|---:|
| account | 244,550,240,334 | 0,377 | 0,000 | 0,000 |
| page | 1123,51,176,101 | 0,003 | 0,000 | 0,000 |
| search | 496,422,448,56 | 2,016 | 2,128 | 0,259 |
| bell | 212,58,320,406 | 6,592 | 0,000 | 0,000 |
| hover-handle | 276,439,64,22 | 2,178 | 0,213 | 0,142 |
| collapsed | 8,8,48,884 | 1,593 | 0,000 | 0,000 |
| drawer | 0,0,288,844 | 0,999 | 0,000 | 0,012 |
| Mark all as read (F02) | 447,38,115,28 | 8,811 | 0,000 | 2,096 |

#### Menu Active Projects dan sidebar terlipat

Klik tiga titik membuka Actions. Open Project, Assign Members, Set Milestone, Duplicate dan Archive menutup menu tanpa perubahan daftar atau dialog lanjutan pada pratinjau. Replika mengikuti perilaku demo itu. Saat sidebar terlipat, Agents, Threads, Tools, Knowledge dan Runs masing-masing membuka submenu. Tools berisi Integrations, Custom Tools dan API Keys. Knowledge berisi Files, Web Search dan Memory. Runs berisi Active, Scheduled dan History.

Pada build produksi, 20 keadaan proyek, 20 keadaan sidebar terlipat, 4 keadaan laci seluler dan 12 langkah keyboard menghasilkan 0 blok di atas 6 maupun 8. Selisih perubahan terbesar 1,143 pada blok 24×24 di (96,192). Tooltip Agents lebarnya 71 px pada replika dan 70 px pada acuan. Tooltip Tools dan Runs juga lebih lebar 1 px. Pada proyek terakhir, perubahan avatar di (357,24,14,17) ikut memperbesar kotak perubahan layar saat menu dibuka, disorot dan ditutup.

| Panel pertama | Kotak x,y,w,h | Seluruh panel | Kiri 6 px | Atas 6 px |
|---|---|---:|---:|---:|
| Actions 1440×900 | 240,469,176,181 | 0,010 | 0,000 | 0,000 |
| Actions 390×844 | 75,461,176,181 | 0,010 | 0,000 | 0,000 |
| Agents 1440×900 | 56,189,192,116 | 0,003 | 0,000 | 0,000 |

Tombol (216,469,20,20) bernilai 0,613 saat menu terbuka, termasuk ikon tiga titik (219,472,14,14) sebesar 1,250. Gambar diam (0,0,1440,900) bernilai 0,145. Dev dan build berbeda pada 14 piksel, semuanya di bawah ambang 3.

Fokus mencapai tombol pertama setelah 14 Tab pada acuan dan 13 pada replika. Setelah itu kotak perubahan di atas 35 luma sama pada kedua halaman untuk seluruh langkah. Fokus awal, Escape dan Enter setelah memilih berada di (214,467,24,24). Enter, lima kali ↓, ↑ dan pembukaan ulang lewat Spasi menghasilkan kotak (250,480,131,158). Tab terakhir menuju proyek berikutnya di (14,494,228,36).

Rekaman 1406×1050 dihitung dari bingkai pertama hingga terakhir yang berubah pada seluruh layar untuk tiap aksi. Angka mencakup perpindahan fokus dan jeda tooltip. Selisih penutupan sekitar satu bingkai.

| Aksi | Acuan (ms) | Build (ms) |
|---|---:|---:|
| Buka / tutup Actions | 83 / 100 | 83 / 83 |
| Sorot Agents sampai tooltip stabil | 783 | 783 |
| Buka / tutup Agents | 133 / 100 | 133 / 116 |

Untuk mengulang, jalankan perintah berikut dari Git Bash. Skrip lokal dan tangkapan di `_research` tidak masuk Git. Pada desktop klik (226,479) untuk proyek atau lipat di (258,450) lalu klik (32,205) untuk Agents. Baris berikutnya berjarak 33 px. Pada ponsel buka laci di (26,24) lalu klik (265,471) dan (265,603) dengan Escape di antaranya.

```bash
s=_research/scripts
r=_research/previews/app-shell-10-dot
q=_research/qa/app-shell-10/dot
u=https://reui.io/preview/base/app-shell-10
b='http://localhost:4173/?theme=dark&bare=1#/app-shell-10'
for mode in projects rail keys mobile; do
  node $s/app-shell-10-assist-project-final.mjs "$u" "$r" "$mode"
  node $s/app-shell-10-assist-project-final.mjs "$b" "$q" "$mode"
done
python $s/app-shell-10-assist-dot-score.py keys mobile projects rail
node tools/diff.mjs $r-projects/rest.png $q-projects/rest.png seluruh=0,0,1440,900
node tools/diff.mjs $r-projects/menu0.png $q-projects/menu0.png menu=240,469,176,181 kiri=240,469,6,181 atas=240,469,176,6 tombol=216,469,20,20 ikon=219,472,14,14
node tools/diff.mjs $r-mobile/menu471.png $q-mobile/menu471.png menu=75,461,176,181 kiri=75,461,6,181 atas=75,461,176,6
node tools/diff.mjs $r-rail/menu0.png $q-rail/menu0.png menu=56,189,192,116 kiri=56,189,6,116 atas=56,189,192,6
node tools/shot.mjs "${b/4173/5173}" $q-dev.png --size 1440x900 --wait 2500
for t in 0 3; do node $s/mm-countdiff.mjs $q-dev.png $q-projects/rest.png $t; done
actions='m:226,479;w:500;c:226,479;w:700;m:310,511;w:400;c:310,511;w:700;c:258,525;w:1700;m:32,205;w:1500;c:32,205;w:700;m:122,231;w:400;c:122,231'
D4_WARM=0 node $s/settings-4-film.mjs "$u" 1406x1050 $r-last 2500 "$actions" 1200
D4_WARM=0 node $s/settings-4-film.mjs "$b" 1406x1050 $q-last 2500 "$actions" 1200
python $s/app-shell-10-assist-dot-times.py $r-last $q-last
```

### Waktu transisi

Durasi dalam ms dari bingkai pertama hingga terakhir yang berubah di jendela aksi. Ini termasuk perubahan warna, fokus, tooltip dan kursor input bila terlihat. Waktu jaringan sebelum perubahan pertama tidak dihitung. Rekaman utama 1406×1050, laci 390×844. Untuk aksi di ujung kanan yang rekaman acuannya terpotong, pengambilan tambahan memakai 1406×769.

| Aksi | Acuan | Build |
|---|---:|---:|
| Agents buka / tutup | 216 / 200 | 216 / 217 |
| Active Projects tutup / buka | 250 / 217 | 250 / 216 |
| Pegangan disorot | 183 | 167 |
| Lipat / buka sidebar | 233 / 233 | 217 / 250 |
| Akun buka / tutup | 100 / 116 | 66 / 133 |
| Pindah sorotan dalam akun | 1 bingkai | 1 bingkai |
| Sorot lonceng | 167 | 167 |
| Notifikasi buka / tutup | 117 / 233 | 134 / 267 |
| Sakelar | 150 | 166 |
| Menu halaman buka / tutup, rekaman tambahan | 183 / 250 | 133 / 84 |
| Sorot pencarian, rekaman tambahan | 167 | 167 |
| Pencarian buka / tutup, rekaman tambahan | 534 / 300 | 550 / 367 |
| New order masuk / tekan / lepas / keluar, rekaman tambahan | 117 / 167 / 150 / 117 | 117 / 167 / 150 / 100 |
| Laci buka / tutup, seluruh layar | 333 / 367 | 267 / 250 |
| Laci buka / tutup, sampel merah di 12,510 | 233 / 117 | 200 / 150 |

Pada klik Agents, cincin proyek pertama langsung turun dari y=472 ke 568. Bingkai berikutnya memperlihatkan panah berputar. Saat lipat, x tepi panel di y=73 melalui 256, 240, 224 hingga 64 dengan langkah 16 px. Pada (240,180) warna menetap setelah 66 ms di kedua rekaman. Pencocokan kurva pada sampel sampai 330 ms memberi ease-in-out 300 ms dengan RMS 4,79 px pada acuan dan 4,12 px pada build. Ini pendekatan kurva dari rekaman, bukan durasi CSS yang dibaca dari acuan. Saat muat, indikator pratinjau terlihat sebelum kartu muncul. Di build bersih hanya ada satu bingkai awal sehingga durasi masuk tidak terukur.

### Keyboard

Acuan memiliki satu Tab tanpa perubahan yang terlihat sebelum lonceng. Langkah itu dilewati saat menyandingkan urutan. Kotak di bawah mencakup semua piksel yang berubah lebih dari 35 tingkat dari keadaan diam. Tanda = menyatakan kotak yang sama dan tanda – berarti tidak ada perubahan. Dalam kasus avatar ikut digambar ulang, pemeriksaan kedua memakai kelompok piksel terhubung terbesar. Angka per blok tetap menggunakan seluruh gambar.

| Seri | Langkah | Acuan | Build | Maksimum |
|---|---|---|---|---:|
| A | 01-bell | 209,19,34,34 | = | 0,0 |
| A | 02-search | 13,69,230,38 | = | 0,014 |
| A | 03-new-chat | 14,150,228,36 | = | 0,0 |
| A | 04-agents | 14,183,228,36 | = | 0,0 |
| A | 05-threads | 14,216,228,36 | = | 0,0 |
| A | 06-tools | 14,249,228,36 | = | 0,0 |
| A | 07-knowledge | 14,282,228,36 | = | 0,0 |
| A | 08-runs | 14,315,228,36 | = | 0,0 |
| A | 09-analytics | 14,348,228,36 | = | 0,0 |
| A | 10-settings | 14,381,228,36 | = | 0,0 |
| A | 11-projects-label | 14,429,228,36 | 14,428,228,36 | 2,0 |
| A | 12-project-1 | 14,461,228,36 | = | 0,014 |
| A | 13-project-1-options | 214,467,24,24 | = | 0,014 |
| A | 14-project-2 | 14,494,228,36 | = | 0,028 |
| A | 15-project-2-options | 214,500,24,24 | = | 0,043 |
| A | 16-project-3 | 14,527,228,36 | = | 0,028 |
| A | 17-project-3-options | 214,533,24,24 | = | 0,028 |
| A | 18-project-4 | 14,560,228,36 | = | 0,028 |
| A | 19-project-4-options | 214,566,24,24 | = | 0,066 |
| A | 20-project-5 | 14,593,228,36 | = | 0,028 |
| A | 21-project-5-options | 214,599,24,24 | = | 0,028 |
| A | 22-user-row | 10,850,228,36 | = | 0,0 |
| A | 23-crumb-workspace | 271,21,59,24 | 271,21,100,24 | 0,557 |
| A | 24-crumb-user | 352,21,93,24 | = | 0,292 |
| A | 25-switch | 1145,23,30,20 | 357,23,818,20 | 0,274 |
| A | 26-page-options | 1268,16,34,34 | 357,16,945,34 | 0,007 |
| A | 27-new-order | 1308,16,110,34 | 357,16,1061,34 | 0,418 |
| B | 01-ctrl-k | 14,16,1404,867 | 14,16,1404,869 | 3,745 |
| B | 02-escape | – | = | 0,0 |
| B | 03-user-row-focus | 10,850,228,36 | 10,24,361,862 | 0,0 |
| B | 04-enter | 10,850,228,36 | 10,24,361,862 | 0,0 |
| B | 05-down-1 | 254,561,219,313 | 254,24,219,850 | 0,668 |
| B | 06-down-2 | 254,561,219,313 | 254,24,219,850 | 1,47 |
| B | 07-escape-menu | 10,850,228,36 | 10,24,361,862 | 0,0 |
| B | 08-collapsed | 10,23,521,863 | = | 2,641 |
| B | 09-expanded | 10,850,228,36 | 10,24,361,862 | 0,0 |
| C | 01-user | 10,850,36,36 | = | 0,0 |
| C | 02-settings | 14,385,108,36 | 14,385,109,36 | 1,007 |
| C | 03-analytics | 14,352,114,36 | 14,352,115,36 | 1,0 |
| C | 04-runs | 14,319,90,36 | 14,319,91,36 | 0,625 |
| C | 05-knowledge | 14,286,126,36 | = | 0,827 |
| C | 06-tools | 14,253,92,36 | 14,253,93,36 | 0,875 |
| C | 07-threads | 14,220,109,36 | = | 0,414 |
| C | 08-agents | 14,187,102,36 | 14,187,103,36 | 1,143 |
| C | 09-new-chat | 14,154,118,36 | = | 0,861 |
| C | 10-search | 13,105,38,38 | = | 0,175 |
| C | 11-bell | 13,61,34,34 | = | 0,0 |
| E | 01-fold-bell | 13,23,518,859 | = | 2,641 |
| E | 02-tab-search | 13,23,518,859 | = | 2,641 |
| E | 03-unfold-search | 13,69,230,38 | 13,24,358,83 | 0,014 |
| E | 04-tab-new-chat | 14,150,228,36 | 14,24,357,162 | 0,0 |
| F | 01-Tab | 209,19,34,34 | = | 0,0 |
| F | 02-Enter | 220,25,341,433 | 219,38,343,420 | 5,174 |
| F | 03-Escape | 220,25,300,433 | 219,68,301,390 | 5,174 |
| F | 04-Tab | 209,25,326,433 | 209,74,326,384 | 5,174 |
| F | 05-Space | 209,25,326,433 | 209,74,326,384 | 6,284 |
| F | 06-Escape | 209,19,162,34 | 209,19,34,34 | 0,0 |
| F | 07-Tab | 13,25,358,82 | 13,69,230,38 | 0,014 |
| F | 08-Tab | 14,25,357,161 | 14,150,228,36 | 0,0 |
| F | 09-Enter | 14,150,228,36 | = | 0,0 |
| F | 10-Tab | 14,183,228,36 | = | 0,0 |
| F | 11-shift_Tab | 14,150,228,36 | = | 0,0 |
| F | 12-Space | 14,150,228,36 | = | 0,0 |

A menelusuri kontrol dengan Tab. B memanggil pencarian dengan Ctrl+K, menutupnya dengan Escape, menuju akun dengan Tab, lalu mencoba Enter, dua kali panah bawah, Escape dan dua kali Ctrl+B. C mengulang sampai rel terbuka lalu mundur dengan Shift+Tab. E memberi jeda satu detik per langkah dan memeriksa perpindahan fokus saat lipat dan buka. Titik yang diulang dari penelusuran sebelumnya hanya dihitung sekali pada tabel tiap seri.

Pada B, Enter dikirim tanpa karakter oleh helper. Panah bawah membuka menu, lalu berpindah antaritem. Seri F menyertakan karakter Enter dan Spasi. Enter membuka notifikasi, Escape menutup tooltip, Tab menyorot daftar, Spasi menggulirnya, lalu Escape mengembalikan fokus ke lonceng. Tab berikutnya menuju Search dan New Chat. Enter di New Chat tidak membuka panel. Tab mencapai Agents, Shift+Tab kembali ke New Chat dan Spasi tidak membuka panel.

Kelompok terbesar berada dalam toleransi 2 px pada 27/27 langkah A, 8/9 B, 11/11 C, 4/4 E dan 11/12 F. B02 tidak memiliki kotak pada kedua halaman. F02 memiliki kotak 114×35 dan 115×58 di 447,38 karena cincin fokus dan ujung tooltip terhitung menyatu pada build. Saat menggulir di F05, kedua bingkai fokus berukuran 326×326 di 209,104.

### Tipografi

Ukuran build dalam piksel dengan Inter Variable. Dua teks dengan warna akhir serupa dapat berbeda ketika yang satu digambar dengan tinta transparan. Navigasi gelap memakai #fafafacc.

| Teks | Ukuran | Bobot | Tinggi baris |
|---|---:|---:|---:|
| Workspace | 12 | 500 | 16 |
| Search... | 14 | 400 | 20 |
| Agents | 14 | 400 | 20 |
| New Chat | 14 | 500 | 20 |
| Design System | 14 | 400 | 20 |
| Spending Limit | 12 | 600 | 16 |
| 82% | 12 | 600 | 16 |
| Overview | 14 | 400 | 20 |
| Auto Refresh | 14 | 500 | 20 |
| New order | 12,8 | 500 | 20 |

### Model datanya

`demoConsole` berisi contoh navigasi, proyek, pemakaian, akun dan notifikasi. Proporsi cincin proyek adalah data contoh. Kartu pemakaian menghitung sisa dari proporsi yang dipakai dan membulatkannya ke persen. Penghitung notifikasi berasal dari entri belum dibaca. Tindakan menandai semuanya dibaca mengubah data lokal. Kartu halaman utama disediakan sebagai tempat konten.

### Tema terang

Pratinjau langsung mengikuti preferensi sistem. Replika diuji lewat [demo terang](http://localhost:5173/?theme=light&bare=1#/app-shell-10) dan build produksi. Tabel berikut memakai seluruh gambar dari titik (0,0).

| Ukuran | Selisih luma | Ukuran | Selisih luma |
|---|---:|---|---:|
| 1920×1200 | 0,098 | 1440×900 | 0,174 |
| 1024×768 | 0,281 | 768×1024 | 0,316 |
| 700×900 | 0,189 | 640×900 | 0,204 |
| 639×900 | 0,089 | 390×844 | 0,118 |
| 640×1500 | 0,110 | 390×1400 | 0,071 |

Pada kedua halaman, laci berwarna `#fafafa` di (10,50) dengan tepi `#e5e5e5` di (287,329). Sorotan tiga titik (220,474), Open Project (362,510) dan pilihan pertama Agents (195,230) berwarna `#f5f5f5`. Ikon Open Project dengan fokus keyboard (251,504,14,14) bernilai 0,000 pada kedua tema.

| Panel | Kotak x,y,w,h | Terang | Kiri 6 px | Atas 6 px | Gelap |
|---|---|---:|---:|---:|---:|
| Actions desktop | 240,469,176,181 | 0,001 | 0,004 | 0,007 | 0,002 |
| Actions seluler | 75,461,176,181 | 0,001 | 0,004 | 0,007 | 0,002 |
| Agents terlipat | 56,189,192,116 | 0,002 | 0,006 | 0,006 | 0,003 |
| Laci seluler | 0,0,288,844 | 0,866 | 0,000 | 0,000 | — |

Kolom tepi berlaku untuk tema terang. Laci mencakup nama, merek dan avatar pengganti. Kotak perubahan keyboard saat Actions terbuka pada tema terang adalah (242,480,172,171). Urutan tombol mengikuti pengujian gelap di atas.

Pengujian proyek, sidebar terlipat, laci dan keyboard mencakup 56 keadaan per tema. Tidak ada blok di atas 6 atau 8. Maksimum terang 1,620 pada tooltip Knowledge di (96,288) dan gelap 1,143 pada tooltip Agents di (96,192). Kotak perubahan sama pada 12 langkah keyboard di tiap tema. Dev dan build terang berbeda pada 23 piksel di 1440×900 dan 24 piksel di 390×1400, dengan selisih maksimum masing-masing 2 dan 1 tingkat luma. Delapan ukuran lain tidak berbeda.

Pada rekaman terang 1406×1050, rentang perubahan seluruh layar dalam ms dihitung seperti pada pengujian gelap. Rekaman build diulang karena bingkai terakhir penutupan Actions baru muncul saat aksi berikutnya.

| Aksi | Acuan | Build |
|---|---:|---:|
| Buka / tutup Actions | 100 / 100 | 83 / 100 |
| Lipat sidebar | 267 | 250 |
| Sorot Agents sampai tooltip stabil | 767 | 750 |
| Buka / tutup Agents | 150 / 100 | 150 / 116 |

Seri tambahan membandingkan thumbnail publik dengan gambar build 1440×960 pada skala 2 yang diperkecil ke 1080×720.

| Tema | Seluruh gambar | Sidebar 6,6,180,708 | Bilah 193,7,880,36 |
|---|---:|---:|---:|
| Terang | 0,587 | 1,416 | 1,922 |
| Gelap | 0,658 | 2,537 | 2,920 |

| Titik | Terang acuan / build | Gelap acuan / build |
|---|---|---|
| 8,100 | #ffffff / #ffffff | #111111 / #121212 |
| 260,32 | #ffffff / #ffffff | #0a0a0a / #090909 |
| 385,97 | #fcfbfc / #fbfbfb | #151515 / #151515 |
| 650,480 | #fcfbfc / #fbfbfb | #151515 / #151515 |

### Mengulang pengukuran

Untuk seri terang, jalankan perintah berikut sesudah mendefinisikan `s`, `r`, `q`, `b`, `u` dan `actions` seperti pada bagian menu proyek. Gunakan direktori keluaran kosong untuk setiap rekaman agar bingkai lama tidak ikut terhitung.

```bash
k=$s/app-shell-10-assist
light=${b/dark/light}
VP_SCHEME=light node $k-sun-sizes.mjs
for f in _research/qa/app-shell-10/sun-build-*.png; do
  size=${f##*/sun-build-}
  node tools/diff.mjs "_research/previews/app-shell-10-sun-$size" "$f"
  for t in 0 3; do node $s/mm-countdiff.mjs "$f" "${f/sun-build/sun-dev}" $t; done
done
rs=${r%-dot}-sun
qs=${q%-dot}-sun
for mode in projects rail keys mobile; do
  node $k-sun.mjs "$u" "$rs" "$mode"
  node $k-sun.mjs "$light" "$qs" "$mode"
done
python $k-sun-score.py keys mobile projects rail
node tools/diff.mjs $rs-mobile/rest.png $qs-mobile/rest.png drawer=0,0,288,844 kiri=0,0,6,844 atas=0,0,288,6
for p in "$rs" "$qs"; do
  node tools/png.mjs sample $p-mobile/rest.png 10,50 287,329
  node tools/png.mjs sample $p-projects/hover0.png 220,474
  node tools/png.mjs sample $p-keys/02-Enter.png 362,510
  node tools/png.mjs sample $p-rail/item0.png 195,230
done
VP_SCHEME=light D4_WARM=0 node $s/settings-4-film.mjs "$u" 1406x1050 $rs-film 2500 "$actions" 1200
VP_SCHEME=light D4_WARM=0 node $s/settings-4-film.mjs "$light" 1406x1050 $qs-repeat 2500 "$actions" 1200
python $k-dot-times.py $rs-film $qs-repeat
node tools/diff.mjs $r-keys/02-Enter.png $q-keys/02-Enter.png ikon=251,504,14,14
node tools/diff.mjs $rs-keys/02-Enter.png $qs-keys/02-Enter.png ikon=251,504,14,14
```

Untuk panel terang ulangi tiga perintah `diff.mjs` pada bagian menu proyek dengan `$rs` dan `$qs` sebagai awalan jalur acuan dan replika.

Jalankan dari akar repo dengan dev dan preview build aktif. Skrip QA dan gambar di `_research/` hanya tersimpan lokal. Referensi memakai koordinat piksel dan peristiwa input. Untuk mengulang emulasi tema sistem gunakan helper lokal yang mengenali `VP_SCHEME` dan opsi `scheme`. Perubahan lokal pada helper CDP tidak disertakan dalam commit.

```bash
id=app-shell-10
s=_research/scripts
k=$s/$id-assist
r=_research/previews/$id
q=_research/qa/$id
u=https://reui.io/preview/base/$id
b='http://localhost:4173/?theme=system&bare=1#/app-shell-10'
for size in 1920x1200 1440x900 1024x768 768x1024 700x900 640x900 639x900 390x844 640x1500 390x1400; do
  node tools/shot.mjs "$u" "$r-$size.png" --size "$size" --wait 3500
done
for t in light dark; do
  curl -fsSL "https://reui.io/thumbnails/blocks/$id-$t.webp" -o "$r-$t.webp"
  node tools/read-image.mjs "$r-$t.webp" "$r-$t-thumb.png"
done
node $k-activation.mjs "$u" "$q/walk-f/ref" skip
bash $k-suite.sh
node tools/diff.mjs $r-1440x900.png $q/build-1440x900.png seluruh=0,0,1440,900 sidebar=8,8,240,884 bar=257,9,1174,48 panel=257,57,1174,834 nav=16,185,224,32 title=469,23,63,20
node tools/diff.mjs $q/states-dark-ref/bell.png $q/states-dark/bell.png utuh=212,58,320,406 kiri=212,58,6,406 atas=212,58,320,6
python $k-score.py dark light mobile a b c e f
node $s/as10-keysboxes2.mjs $q/walk-a 35
node $s/mm-countdiff.mjs $q/build-1440x900.png $q/dev-1440x900.png 3
node $k-fonts.mjs "$b"
node tools/diff.mjs $q/walk-f/{ref,rep}/02-Enter.png tip=447,38,115,28 kiri=447,38,6,28 atas=447,38,115,6
for f in $q/states-dark{,-ref}/bell.png; do node tools/png.mjs sample "$f" 216,30; done
for port in 5173 4173; do
  node tools/shot.mjs "http://localhost:$port/?theme=dark&bare=1#/app-shell-10" $q/repeat-$port.png --size 1440x900 --wait 3500
done
for t in 0 3; do node $s/mm-countdiff.mjs $q/repeat-{5173,4173}.png $t; done
```

`suite.sh` memanggil `sizes.mjs`, `final.mjs`, `keys.sh`, `activation.mjs`, `verify.sh` dan `scores.py` berawalan sama. Gunakan nilai raw dari `scores.py` tanpa pergeseran. Seri keyboard menyandingkan arsip acuan dengan bantuan `as10-keysalign*.mjs`. Urutan tombol ada di `keys.sh` dan `activation.mjs`. Contoh untuk satu keadaan dari direktori skrip berikut.

```js
import { openPage } from "../../tools/cdp.mjs"
const p = await openPage(process.argv[2], {
  width: 1440, height: 900, wait: 1500, scheme: "dark"
})
try {
  await p.click({ x: 224, y: 866 })
  await p.wait(850)
  await p.screenshot(process.argv[3])
} finally {
  await p.close()
}
```

Pada 1440×900, lonceng (228,33), pencarian (112,88), Agents (73,200), proyek (71,446), lipat (258,450), sakelar (1200,33), opsi (1284,33) dan New order (1348,33). Pada 390×844, laci dibuka di (26,24). Tabel langkah dalam `final.mjs` memuat posisi, jeda dan nama tangkapan masing-masing. Untuk rekaman baru gunakan awalan direktori kosong.

```bash
bash $k-motion.sh "$u" "$r-take"
bash $k-motion.sh "$b" "$q/clean"
bash $k-extra.sh
python $k-trace.py "$r-take" "$q/clean"
python $k-more.py "$q/r" "$q/b"
python $k-edge.py "$r-take" "$q/clean"
```

`motion.sh` dan `extra.sh` memakai `Page.screencastFrame`, mencatat aksi di `marks.txt`, menahan rekaman 1200 ms setelah aksi terakhir dan membuang bingkai dengan ukuran salah. `trace.py` memeriksa kotak perubahan seluruh layar, posisi tepi dan kapan sampel warna menetap dalam satu tingkat. `edge.py` melacak cincin proyek dan `more.py` membaca rekaman tambahan. Untuk kurva gunakan `node _research/scripts/d4-ease.mjs 256 64 "ms:x,ms:x,..."` dengan pasangan dari rekaman lipat.

## Keterbatasan blok ini

- Dua tangkapan melampaui 6. Lonceng terbuka dengan pointer bernilai 7,082 pada blok 216,24. Latar tombol di 216,30 adalah #1c1c1c pada acuan dan #262626 pada build. F05 bernilai 6,284 pada 480,384 di area teks notifikasi setelah pengguliran. Tidak ada yang melampaui 8.
- Merek Kova, Umi Farid, nama anggota, organisasi, ikon Lucide dan inisial menggantikan merek, nama contoh, ikon dan foto asli. Kotak merek 25,572 dan akun bawah 6,008. Lebar nama dipilih supaya Overview tetap pada x=469. Isi notifikasi dan jaraknya menyumbang selisih 6,592 pada panel. Kartu proyek dan aktivitas tidak berisi data layanan.
- Gradien New Chat 0,972, garis putus-putus 0,224 dan sakelar setelah klik 3,780 masih berbeda. Bingkai tombol saat disorot mencapai 2,011. Tooltip pegangan 2,178 dan tooltip notifikasi 8,811 dipengaruhi lebar huruf, bentuk panah dan posisi. Dialog pencarian 2,016 mencakup perbedaan tepi dan isian.
- Tangkapan dev dan build pertama di 1440×900 berbeda lebih dari 3 pada 12 piksel di sudut avatar, x=357–370 dan y=24–40. Saat diulang pada halaman baru dengan jeda 3500 ms, tersisa 14 piksel berbeda dan tidak ada di atas 3. Perubahan pada avatar juga memperlebar beberapa kotak keyboard tanpa memindahkan fokus.
- Jendela transisi terpanjang yang berbeda adalah penutupan menu halaman, selisih 166 ms. Fokus yang digambar sesudah menu hilang ikut dihitung. Untuk laci, selisih seluruh layar 66 dan 117 ms, sedangkan titik di permukaan berbeda 33 ms. Jumlah bingkai yang sempat digambar bervariasi. Durasi muat awal dan waktu setiap bagian individual tidak dapat dipastikan.

## Memakai AgentsConsole sebagai komponen

```tsx
import { AgentsConsole } from "@/blocks/app-shell-10"
import { demoConsole } from "@/blocks/app-shell-10/console-model"

<AgentsConsole data={{ ...demoConsole, brand: "Orbit" }}>
  <section className="rounded-xl border p-4">Aktivitas hari ini</section>
</AgentsConsole>
```

| Prop opsional | Kegunaan |
|---|---|
| `data` | Data awal bertipe `ConsoleData` untuk merek, akun, navigasi, proyek, anggaran, organisasi dan notifikasi. Bawaan `demoConsole`. |
| `children` | Isi halaman di bawah bilah atas. Bila kosong, komponen memakai `ConsolePlaceholders`. |

## Yang bisa dicoba

Sorot proyek di Active Projects, klik tiga titik dan coba tombol panah. Tekan Escape untuk kembali ke tombol. Lipat sidebar lalu klik ikon Tools untuk melihat ketiga pilihan.

Buka [demo](http://localhost:5173/?theme=system&bare=1#/app-shell-10). Tekan Ctrl+K untuk mencari dan Ctrl+B untuk melipat. Bandingkan menu akun saat sidebar terbuka dan terlipat. Buka lonceng dengan keyboard, tekan Escape untuk menutup tooltip jika muncul, Tab ke daftar lalu Spasi untuk menggulir. Persempit jendela dan buka laci.

## Berkas

[Komponen](../src/blocks/app-shell-10/index.tsx), [konteks](../src/blocks/app-shell-10/console-context.ts), [model](../src/blocks/app-shell-10/console-model.ts), [sidebar](../src/blocks/app-shell-10/console-sidebar.tsx), [bilah atas](../src/blocks/app-shell-10/console-topbar.tsx), [menu](../src/blocks/app-shell-10/console-menus.tsx), [ikon](../src/blocks/app-shell-10/console-icons.tsx), [tema](../src/blocks/app-shell-10/console.css), [tooltip](../src/components/ui/tooltip.tsx), [pilihan tema](../src/hooks/use-theme.ts) dan [registri](../src/gallery/registry.ts).
