# General & Display

Workspace Preferences mengelompokkan pengaturan ruang kerja dalam General dan Display. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/settings-9) serta thumbnail publik. Pengukuran DOM hanya dilakukan pada replika.

## Hasil pengukuran

Rata-rata selisih luma absolut dari (0,0) hingga seluruh jendela. Semakin kecil semakin dekat. Dua kolom terakhir menghitung piksel dev dan build yang berbeda di atas 0 dan 3 luma.

| Jendela | Gelap | Terang | Dev gelap >0 / >3 | Dev terang >0 / >3 |
|---|---:|---:|---:|---:|
| 1920×900 | 0,0002 | 0,0003 | 0 / 0 | 0 / 0 |
| 1440×900 | 0,0002 | 0,0004 | 2 / 1 | 0 / 0 |
| 1024×900 | 0,0003 | 0,0006 | 0 / 0 | 0 / 0 |
| 768×900 | 0,0004 | 0,0006 | 0 / 0 | 0 / 0 |
| 700×900 | 0,0004 | 0,0009 | 0 / 0 | 0 / 0 |
| 640×900 | 0,0005 | 0,0010 | 0 / 0 | 0 / 0 |
| 639×1500 | 0,0003 | 0,0006 | 0 / 0 | 0 / 0 |
| 480×1500 | 0,0004 | 0,0005 | 0 / 0 | 0 / 0 |
| 390×1500 | 0,0005 | 0,0008 | 0 / 0 | 0 / 0 |
| 320×1500 | 0,0005 | 0,0008 | 0 / 0 | 0 / 0 |

Pada lebar 1440 px, kolom selebar 672 px dimulai di (384,48). Padding halaman 48 px pada lebar 768 px, 32 px pada 700 dan 640 px, lalu 16 px pada 639 px. Di 390 px pilihan Board menempati (196,172,160,32). Di 320 px pilihan tema turun ke bawah keterangan, sementara keterangan panjang pada baris lain dibatasi dua baris.

| Bagian di 1440×900 | Kotak x,y,w,h | Gelap | Terang |
|---|---|---:|---:|
| Judul | 384,48,672,28 | 0,001 | 0,000 |
| Pengantar | 384,78,672,20 | 0,002 | 0,002 |
| General | 384,118,672,374 | 0,000 | 0,001 |
| Kepala General | 384,118,672,37 | 0,001 | 0,000 |
| Display | 384,512,672,307 | 0,001 | 0,001 |
| Teks Default view | 402,165,310,48 | 0,001 | 0,001 |
| Pemicu Board | 878,173,160,32 | 0,000 | 0,011 |
| Recommended | 522,369,82,18 | 0,000 | 0,000 |
| Editor | 518,437,38,18 | 0,000 | 0,029 |
| Shared | 492,562,44,18 | 0,000 | 0,000 |
| Accessibility | 537,696,71,18 | 0,000 | 0,000 |
| Sakelar mati | 1006,709,32,18 | 0,010 | 0,073 |
| Sakelar aktif | 1006,382,32,18 | 0,000 | 0,038 |
| Garis pemisah | 385,222,670,1 | 0,000 | 0,000 |
| Sisi kiri | 384,167,6,312 | 0,000 | 0,001 |
| Permukaan | 729,158,100,58 | 0,000 | 0,000 |

### Keadaan

Tiap perubahan terhadap gambar diam dibatasi pada 24 tingkat luma per piksel. Dari rata-rata selisih absolut kedua perubahan per blok 24×24, kurangi selisih pasangan diam yang dibatasi dengan cara yang sama. Dua kolom terakhir menghitung tangkapan di atas ambang untuk kedua tema.

| Kelompok | Jumlah per tema | Maksimum gelap | Maksimum terang | >6 | >8 |
|---|---:|---:|---:|---:|---:|
| Pilihan | 36 | 0,049 | 0,009 | 0 | 0 |
| Sakelar dan label | 17 | 0,007 | 0,012 | 0 | 0 |
| Panel | 14 | 0,050 | 0,023 | 0 | 0 |
| Ponsel | 4 | 0,050 | 0,224 | 0 | 0 |
| Keyboard | 32 | 0,070 | 0,043 | 0 | 0 |

Klik judul atau panah melipat panel. Saat General dibuka kembali setelah memilih List, nilainya kembali ke Board. Klik pada tulisan Auto-save drafts tidak mengubah sakelar. Memilih Light mengganti nilai Color theme tanpa mengubah tema halaman. Reduce animations tidak menghentikan putaran panah Display.

| Kontrol | Kotak | Gelap | Terang |
|---|---|---:|---:|
| Fokus General | 384,118,672,38 | 0,002 | 0,001 |
| Fokus Display | 384,512,672,38 | 0,002 | 0,001 |
| Tepi kiri Board saat disorot | 878,173,6,32 | 0,000 | 0,094 |
| Auto-save sesudah klik | 1006,382,32,18 | 0,000 | 0,057 |
| General terlipat | 384,118,672,38 | 0,002 | 0,000 |
| Display terlipat | 384,512,672,38 | 0,002 | 0,000 |

Panel pilihan mula-mula menampilkan centang pada nilai aktif. Angka berpasangan di bawah berurutan gelap / terang. Tepi kiri dan atas masing-masing selebar 6 px.

| Panel | Kotak | Utuh | Kiri | Atas |
|---|---|---:|---:|---:|
| Default view | 878,170,162,122 | 0,003 / 0,002 | 0,007 / 0,012 | 0,000 / 0,007 |
| Date format | 878,237,162,94 | 0,000 / 0,001 | 0,009 / 0,014 | 0,000 / 0,007 |
| First day of week | 878,305,162,206 | 0,001 / 0,001 | 0,004 / 0,005 | 0,000 / 0,007 |
| Color theme | 878,564,162,94 | 0,003 / 0,002 | 0,009 / 0,018 | 0,000 / 0,007 |
| Sidebar position | 878,632,162,66 | 0,000 / 0,002 | 0,013 / 0,023 | 0,000 / 0,007 |
| Default view ponsel | 196,169,162,122 | 0,004 / 0,002 | 0,029 / 0,010 | 0,000 / 0,007 |

Pilihan berikutnya yang diuji adalah List, DD/MM/YYYY, Sunday, Light dan Right. Saat dibuka kembali, menu bergeser agar pilihan aktif berada di dekat pemicu. Pada layar 390×1500, pengujian mencakup membuka daftar, memilih List, mematikan Auto-save drafts dan menutup General.

### Waktu transisi

Rentang dari bingkai pertama hingga terakhir yang berubah pada seluruh halaman, dalam ms. Sepasang angka menyatakan acuan / build. Nol berarti satu bingkai berubah. Tanda – berarti tidak terlihat perubahan. Perpindahan isi panel terjadi pada bingkai pertama. Panah tetap berputar sesudahnya.

| Aksi | Gelap | Terang |
|---|---:|---:|
| Sorot Default view | 116 / 83 | – / – |
| Buka Default view | 150 / 100 | 0 / 0 |
| Sorot List, lalu pilih | 0 / 0 | 0 / 0 |
| Auto-save mati | 167 / 167 | 167 / 166 |
| Auto-save aktif | 167 / 167 | 167 / 167 |
| Tutup General | 150 / 167 | 150 / 150 |
| Buka General | 150 / 167 | 150 / 167 |
| Reduce animations aktif | 167 / 166 | 150 / 167 |
| Tutup Display | 167 / 166 | 149 / 167 |
| Buka Display | 167 / 166 | 167 / 167 |
| Show tooltips mati | 167 / 167 | 167 / 167 |
| Buka Color theme | 150 / 150 | 0 / 0 |
| Escape dari Color theme | 183 / 183 | 134 / 183 |

Untuk Color theme gelap, rekaman langsung setelah klik menghasilkan 317 / 83 ms termasuk jeda sebelum menu muncul. Pengukuran pada tabel memakai ulangan terpisah dengan penunjuk sudah berada di pemicu. Sesudah Escape, dua Tab berikutnya mengubah fokus selama 150 / 150 dan 150 / 167 ms. Pada ulangan terpisah, sorotan Default view gelap memerlukan 83 / 84 ms dan pembukaan 150 / 100 ms. Bingkai terakhir acuan hanya mengubah satu piksel sebesar satu tingkat RGB. Perubahan di atas satu tingkat berakhir setelah 67 / 67 ms. Escape pada tema terang menghasilkan 134 / 150 ms saat diulang.

### Keyboard

Kotak berikut mencakup piksel yang berubah lebih dari 35 luma terhadap posisi diam. Tanda – berarti tidak ada perubahan di atas ambang. Dua kolom angka menunjukkan selisih maksimum per blok. Tab biasa dan urutan kedua memakai jeda 220 dan 240 ms. Urutan lambat memakai jeda 1000 ms.

| Urutan | Tombol | Kotak gelap | Kotak terang | Gelap | Terang |
|---|---|---|---|---:|---:|
| tab01 | Tab | 384,118,672,38 | 384,118,672,38 | 0,057 | 0,036 |
| tab02 | Tab | 875,170,166,38 | 875,170,166,38 | 0,005 | 0,012 |
| tab03 | Tab | 875,237,166,38 | 875,237,166,38 | 0,005 | 0,012 |
| tab04 | Tab | 875,305,166,38 | 875,305,166,38 | 0,000 | 0,012 |
| tab05 | Tab | 1003,379,38,24 | 1003,379,38,24 | 0,003 | 0,012 |
| tab06 | Tab | 1003,446,38,24 | 1003,446,38,24 | 0,003 | 0,012 |
| tab07 | Tab | 384,512,672,38 | 384,512,672,38 | 0,057 | 0,043 |
| tab08 | Tab | 875,564,166,38 | 875,564,166,38 | 0,045 | 0,023 |
| tab09 | Tab | 875,632,166,38 | 875,632,166,38 | 0,045 | 0,023 |
| tab10 | Tab | 1003,706,38,24 | 1003,706,38,24 | 0,045 | 0,023 |
| tab11 | Tab | 1003,773,38,24 | 1003,773,38,24 | 0,045 | 0,023 |
| tab12 | Tab | - | - | 0,045 | 0,023 |
| walk01 | Tab | 384,118,672,38 | 384,118,672,38 | 0,057 | 0,036 |
| walk02 | Enter | 384,118,672,687 | 384,118,672,687 | 0,050 | 0,023 |
| walk03 | Enter | 384,118,672,38 | 384,118,672,38 | 0,057 | 0,036 |
| walk04 | Tab | 875,170,166,38 | 875,170,166,38 | 0,005 | 0,003 |
| walk05 | Spasi | 879,173,159,106 | 881,184,156,108 | 0,049 | 0,007 |
| walk06 | ↓ | 879,173,159,106 | 881,184,156,108 | 0,049 | 0,007 |
| walk07 | Enter | 875,170,166,38 | 875,170,166,38 | 0,005 | 0,003 |
| walk08 | Spasi | 879,155,159,108 | 881,156,156,108 | 0,045 | 0,007 |
| walk09 | Escape | 875,170,166,38 | 875,170,166,38 | 0,005 | 0,003 |
| walk10 | Tab | 875,183,166,92 | 875,183,166,92 | 0,005 | 0,003 |
| walk11 | Tab | 875,183,166,160 | 875,183,166,160 | 0,000 | 0,003 |
| walk12 | Tab | 891,183,150,220 | 891,183,150,220 | 0,003 | 0,012 |
| walk13 | Spasi | 891,183,150,220 | 891,183,150,220 | 0,003 | 0,012 |
| walk14 | Shift+Tab | 875,183,166,217 | 875,183,166,217 | 0,010 | 0,012 |
| slow01 | Tab | 384,118,672,38 | 384,118,672,38 | 0,057 | 0,036 |
| slow02 | Tab | 875,170,166,38 | 875,170,166,38 | 0,005 | 0,012 |
| slow03 | Enter | 879,173,159,106 | 881,184,156,108 | 0,049 | 0,012 |
| slow04 | ↓ | 879,173,159,106 | 881,184,156,108 | 0,049 | 0,012 |
| slow05 | Escape | 875,170,166,38 | 875,170,166,38 | 0,005 | 0,012 |
| slow06 | Shift+Tab | 384,118,672,38 | 384,118,672,38 | 0,070 | 0,040 |

Tab melewati General, Default view, Date format, First day of week, Auto-save drafts, Rich text editing, Display, Color theme, Sidebar position, Reduce animations dan Show tooltips lalu keluar. Enter melipat dan membuka bagian. Spasi membuka pilihan atau mengubah sakelar. Panah bawah lalu Enter memilih List. Escape menutup pilihan dan Shift+Tab mengembalikan fokus ke kontrol sebelumnya. Kotak setelah memilih List juga mencakup perubahan teks.

### Tipografi

Inter Variable pada kedua tema, dari computed style build.

| Teks | Ukuran px | Bobot | Tinggi baris px |
|---|---:|---:|---:|
| Workspace Preferences | 20 | 600 | 28 |
| Pengantar, pilihan dan isi menu | 14 | 400 | 20 |
| General dan Display | 14 | 600 | 20 |
| Label kontrol | 14 | 500 | 19,25 |
| Keterangan | 14 | 400 | 21 |
| Lencana | 10 | 500 | 14 |

### Tema terang

Acuan langsung mengikuti tema sistem. Gambar berikut dibandingkan dengan thumbnail publik setelah build diambil pada ukuran 1440×960 skala 2 lalu diperkecil ke 1080×720.

| Tema | Seluruh gambar | General (288,88,504,281) |
|---|---:|---:|
| Gelap | 1,150 | 1,327 |
| Terang | 0,418 | 1,133 |

| Titik | Gelap acuan / build | Terang acuan / build |
|---|---|---|
| Latar (0,0) | #111111 / #121212 | #ffffff / #ffffff |
| Kepala (520,99) | #1c1c1c / #1c1c1c | #fafafa / #fafafa |
| Panel (520,140) | #171717 / #171717 | #ffffff / #ffffff |

### Mengulang pengukuran

Skrip dan gambar di `_research` lokal dan tidak masuk Git. Helper CDP lokal mendukung preferensi sistem lewat opsi `scheme`. Buka halaman baru per kontrol dengan `openPage(url, { width: 1440, height: 900, wait: 2200, scheme: theme })` pada acuan. Tunggu 450 ms setelah sorotan, 80 dan 600 ms setelah menekan, 700 ms setelah klik, 400 ms setelah menyorot pilihan kedua. Ulangi pengambilan rekaman di direktori kosong.

Pusat pilihan berada di x=958 pada y=189,256,324,583,650. Pusat sakelar dan panah berada di x=1023 pada y=391,458,718,785 dan y=137,531. Judul General di (430,137) dan label Auto-save di (445,378). Titik kosong di (80,400). Untuk ponsel gunakan (276,188), (269,216), (339,442) dan (341,125).

```bash
s=_research/scripts
k=$s/settings-9-assist
q=_research/qa/settings-9
r=_research/previews/settings-9
u=https://reui.io/preview/base/settings-9
for t in dark light; do
  b="http://localhost:4173/?theme=$t&bare=1#/settings-9"
  node $k-sizes.mjs dev $t
  for mode in ref verified; do
    url=$u
    dest=$r-$t
    if [ "$mode" = verified ]; then url=$b; dest=$q/verified-$t; fi
    node $k-sizes.mjs $mode $t
    node $k-states.mjs $mode $t
    VP_SCHEME=$t node $s/as10-probe.mjs "$url" 1440x900 "$dest" click:958,189 wait:700 shot:board-open hover:958,217 wait:400 shot:board-item click:958,217 wait:700 shot:board-pick click:1023,137 wait:700 click:1023,137 wait:700 shot:board-restore click:1023,531 wait:700 click:1023,137 wait:700 shot:both
    if [ "$mode" = ref ]; then bash $k-final.sh ref $t; else bash $k-verified-film.sh build $t; fi
  done
  python $k-motion.py $r-$t-lastfilm $q/$t-verifiedfilm $r-$t-lastmotion $q/$t-verifiedmotion
  node tools/diff.mjs $r-$t/w1440.png $q/verified-$t/w1440.png general=384,118,672,374 display=384,512,672,307
  node tools/diff.mjs $r-$t/board-open.png $q/verified-$t/board-open.png menu=878,170,162,122 kiri=878,170,6,122 atas=878,170,162,6
  node tools/diff.mjs $r-$t/phone-menu.png $q/verified-$t/phone-menu.png menu=196,169,162,122 kiri=196,169,6,122 atas=196,169,162,6
  curl -fsSL "https://reui.io/thumbnails/blocks/settings-9-$t.webp" -o "$r-$t.webp"
  node tools/read-image.mjs $r-$t.webp $r-$t-thumb.png
  node tools/shot.mjs "$b" $q/$t-2.png --size 1440x960 --scale 2 --wait 3500
  node tools/shrink.mjs $q/$t-2.png $q/$t-thumb.png 1080x720
  node tools/diff.mjs $r-$t-thumb.png $q/$t-thumb.png panel=288,88,504,281
done
extra='m:958,583;w:750;c:958,583;w:900;k:Escape;w:750;k:Tab;w:750;k:Tab'
VP_SCHEME=dark node $s/settings-4-film.mjs "$u" 1440x900 $r-dark-clean 2400 "$extra" 1300
VP_SCHEME=dark node $s/settings-4-film.mjs "${b/light/dark}" 1440x900 $q/dark-verifiedclean 2400 "$extra" 1300
python $k-motion.py $r-dark-clean $q/dark-verifiedclean
python $k-score.py verified
bash $k-verified-boxes.sh
node $k-type.mjs
node $k-refined-type-light.mjs
python $k-verified-rest.py
VP_SCHEME=dark D4_WARM=0 node $s/settings-4-film.mjs "$u" 1440x900 $r-dark-verifiedrepeat 3200 'm:958,189;w:550;c:958,189' 1200
source $k-repeat.sh
python $k-motion.py $r-dark-verifiedrepeat
python $k-visible2.py
for i in 1 2; do
  for m in dev build; do
    url="${b/light/dark}"
    if [ "$m" = dev ]; then url="${url/4173/5173}"; fi
    VP_SCHEME=dark node tools/shot.mjs "$url" $q/$m-again$i.png --size 1440x900 --wait 2500
  done
  node $s/mm-countdiff.mjs $q/dev-again$i.png $q/build-again$i.png 3
done
node $s/d4x-pairbox.mjs $q/dev-dark/w1440.png $q/verified-dark/w1440.png 3
```

## Keterbatasan blok ini

- Setelah Shift+Tab lambat, sudut kiri bawah fokus General (384,144) berbeda 0,070 pada tema gelap. Saat menu ponsel terang dibuka dan List dipilih, acuan menggambar ulang tepi sakelar Rich text editing di (336,504). Selisih 0,224 memperluas kotak perubahan acuan sampai y=517. Seluruh kotak keyboard sama pada kedua tema.
- Pada 1440×900, selisih luma muncul di 176 piksel gelap dan 472 piksel terang. Puncaknya ada di teks Color theme, 14,304 di (924,585) dan 8 di (906,586). Selisih tersisa juga tampak di lengkung sakelar dan tepi pemicu Board saat disorot, hingga 0,094 pada strip kiri terang. Pada dev gelap 1440×900, satu piksel tepi Reduce animations di x=1010 melewati ambang 3. Dua ulangan terpisah menghasilkan 0 dan 1 piksel di atas ambang itu. Penyebab variasi belum dipastikan.
- Selisih durasi mencapai 50 ms di ujung animasi menu gelap dan 49 ms pada Escape terang sebelum ulangan. Indikator muat pratinjau menghalangi pengukuran waktu masuk panel secara terpisah.
- Pilihan tersimpan di kontrol selama bagian terbuka. Tidak ada layanan penyimpanan atau perubahan tema global. Nilai awal dan label generik dipertahankan. Tidak ada foto, merek atau nama contoh yang perlu diganti.

## Memakai WorkspacePreferences sebagai komponen

```tsx
import { WorkspacePreferences } from "@/blocks/settings-9"

<WorkspacePreferences
  title="Preferensi ruang kerja"
  description="Sesuaikan tampilan awal."
  onChange={(id, value) => console.log(id, value)}
/>
```

| Prop opsional | Kegunaan |
|---|---|
| `title`, `description` | Judul dan pengantar |
| `sections` | Daftar bagian dengan judul unik dan `fields`. Setiap baris memiliki `id`, `label`, `description`, `initial` dan lencana opsional. Isi `options` untuk pilihan, atau gunakan nilai boolean untuk sakelar. |
| `onChange` | Menerima ID dan nilai baru saat pengguna memilih atau mengubah sakelar. |

## Yang bisa dicoba

Bandingkan [gelap](http://localhost:5173/?theme=dark&bare=1#/settings-9) dan [terang](http://localhost:5173/?theme=light&bare=1#/settings-9). Ubah hari pertama, lipat Display lalu buka kembali. Coba memilih dengan keyboard dan persempit jendela.

## Berkas

[Komponen](../src/blocks/settings-9/index.tsx), [warna](../src/blocks/settings-9/preferences.css), [registrasi](../src/gallery/registry.ts).
