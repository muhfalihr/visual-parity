# General & Display

Workspace Preferences mengelompokkan pengaturan ruang kerja dalam General dan Display. Replika dibuat dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/settings-9) serta thumbnail publik. Pengukuran DOM hanya dilakukan pada replika.

## Hasil pengukuran

Rata-rata selisih luma absolut dari (0,0) hingga seluruh jendela. Semakin kecil semakin dekat. Dua kolom terakhir menghitung piksel dev dan build yang berbeda di atas 0 dan 3 luma.

| Jendela | Gelap | Terang | Dev gelap >0 / >3 | Dev terang >0 / >3 |
|---|---:|---:|---:|---:|
| 1920×900 | 0,0016 | 0,0008 | 7 / 0 | 0 / 0 |
| 1440×900 | 0,0021 | 0,0010 | 7 / 0 | 0 / 0 |
| 1024×900 | 0,0029 | 0,0015 | 7 / 0 | 0 / 0 |
| 768×900 | 0,0038 | 0,0017 | 7 / 0 | 0 / 0 |
| 700×900 | 0,0043 | 0,0022 | 7 / 0 | 0 / 0 |
| 640×900 | 0,0047 | 0,0024 | 7 / 0 | 0 / 0 |
| 639×1500 | 0,0028 | 0,0014 | 7 / 0 | 0 / 0 |
| 480×1500 | 0,0037 | 0,0016 | 7 / 0 | 0 / 0 |
| 390×1500 | 0,0046 | 0,0022 | 7 / 0 | 0 / 0 |
| 320×1500 | 0,0055 | 0,0025 | 8 / 0 | 0 / 0 |

Pada lebar 1440 px, kolom selebar 672 px dimulai di (384,48). Padding halaman 48 px pada lebar 768 px, 32 px pada 700 dan 640 px, lalu 16 px pada 639 px. Di 390 px pilihan Board menempati (196,172,160,32). Di 320 px pilihan tema turun ke bawah keterangan, sementara keterangan panjang pada baris lain dibatasi dua baris.

| Bagian di 1440×900 | Kotak x,y,w,h | Gelap | Terang |
|---|---|---:|---:|
| Judul | 384,48,672,28 | 0,001 | 0,000 |
| Pengantar | 384,78,672,20 | 0,002 | 0,002 |
| General | 384,118,672,374 | 0,006 | 0,003 |
| Kepala General | 384,118,672,37 | 0,001 | 0,001 |
| Display | 384,512,672,307 | 0,005 | 0,003 |
| Teks Default view | 402,165,310,48 | 0,001 | 0,001 |
| Pemicu Board | 878,173,160,32 | 0,075 | 0,006 |
| Recommended | 522,369,82,18 | 0,000 | 0,000 |
| Editor | 518,437,38,18 | 0,058 | 0,000 |
| Shared | 492,562,44,18 | 0,000 | 0,000 |
| Accessibility | 537,696,71,18 | 0,000 | 0,000 |
| Sakelar mati | 1006,709,32,18 | 0,023 | 0,056 |
| Sakelar aktif | 1006,382,32,18 | 0,000 | 0,038 |
| Garis pemisah | 400,222,630,1 | 0,000 | 0,000 |
| Sisi kiri | 384,167,6,312 | 0,051 | 0,060 |
| Permukaan | 729,158,100,58 | 0,000 | 0,000 |

### Keadaan

Tiap perubahan terhadap gambar diam dibatasi pada 24 tingkat luma per piksel. Dari rata-rata selisih absolut kedua perubahan per blok 24×24, kurangi selisih pasangan diam yang dibatasi dengan cara yang sama. Dua kolom terakhir menghitung tangkapan di atas ambang untuk kedua tema.

| Kelompok | Jumlah per tema | Maksimum gelap | Maksimum terang | >6 | >8 |
|---|---:|---:|---:|---:|---:|
| Pilihan | 36 | 0,054 | 0,023 | 0 | 0 |
| Sakelar dan label | 17 | 0,000 | 0,023 | 0 | 0 |
| Panel | 14 | 0,040 | 0,056 | 0 | 0 |
| Ponsel | 4 | 0,042 | 0,224 | 0 | 0 |
| Keyboard | 32 | 0,230 | 0,153 | 0 | 0 |

Klik judul atau panah melipat panel. Saat General dibuka kembali setelah memilih List, nilainya kembali ke Board. Klik pada tulisan Auto-save drafts tidak mengubah sakelar. Memilih Light mengganti nilai Color theme tanpa mengubah tema halaman. Reduce animations tidak menghentikan putaran panah Display.

| Kontrol | Kotak | Gelap | Terang |
|---|---|---:|---:|
| Fokus General | 384,118,672,38 | 0,010 | 0,009 |
| Fokus Display | 384,512,672,38 | 0,010 | 0,009 |
| Tepi kiri Board saat disorot | 878,173,6,32 | 0,115 | 0,052 |
| Auto-save sesudah klik | 1006,382,32,18 | 0,012 | 0,057 |
| General terlipat | 384,118,672,38 | 0,002 | 0,002 |
| Display terlipat | 384,512,672,38 | 0,002 | 0,002 |

Panel pilihan mula-mula menampilkan centang pada nilai aktif. Angka berpasangan di bawah berurutan gelap / terang. Tepi kiri dan atas masing-masing selebar 6 px.

| Panel | Kotak | Utuh | Kiri | Atas |
|---|---|---:|---:|---:|
| Default view | 878,170,162,122 | 0,030 / 0,026 | 0,138 / 0,153 | 0,177 / 0,155 |
| Date format | 878,237,162,94 | 0,032 / 0,030 | 0,152 / 0,149 | 0,177 / 0,155 |
| First day of week | 878,305,162,206 | 0,022 / 0,021 | 0,163 / 0,157 | 0,177 / 0,155 |
| Color theme | 878,564,162,94 | 0,035 / 0,030 | 0,152 / 0,152 | 0,177 / 0,155 |
| Sidebar position | 878,632,162,66 | 0,041 / 0,037 | 0,159 / 0,144 | 0,177 / 0,155 |
| Default view ponsel | 196,169,162,122 | 0,029 / 0,027 | 0,133 / 0,150 | 0,177 / 0,155 |

Pilihan berikutnya yang diuji adalah List, DD/MM/YYYY, Sunday, Light dan Right. Saat dibuka kembali, menu bergeser agar pilihan aktif berada di dekat pemicu. Pada layar 390×1500, pengujian mencakup membuka daftar, memilih List, mematikan Auto-save drafts dan menutup General.

### Waktu transisi

Rentang dari bingkai pertama hingga terakhir yang berubah pada seluruh halaman, dalam ms. Sepasang angka menyatakan acuan / build. Nol berarti satu bingkai berubah. Tanda – berarti tidak terlihat perubahan. Perpindahan isi panel terjadi pada bingkai pertama. Panah tetap berputar sesudahnya.

| Aksi | Gelap | Terang |
|---|---:|---:|
| Sorot Default view | 116 / 100 | – / – |
| Buka Default view | 150 / 134 | 0 / 0 |
| Sorot List, lalu pilih | 0 / 0 | 0 / 0 |
| Auto-save mati | 167 / 167 | 167 / 166 |
| Auto-save aktif | 167 / 150 | 167 / 166 |
| Tutup General | 150 / 167 | 150 / 167 |
| Buka General | 150 / 166 | 150 / 167 |
| Reduce animations aktif | 167 / 167 | 150 / 167 |
| Tutup Display | 167 / 150 | 149 / 166 |
| Buka Display | 167 / 150 | 167 / 166 |
| Show tooltips mati | 167 / 167 | 167 / 166 |
| Buka Color theme | 150 / 133 | 0 / 0 |
| Escape dari Color theme | 183 / 200 | 134 / 150 |

Untuk Color theme gelap, rekaman langsung setelah klik menghasilkan 317 / 67 ms termasuk jeda sebelum menu muncul. Pengukuran pada tabel memakai ulangan terpisah dengan penunjuk sudah berada di pemicu. Sesudah Escape, dua Tab berikutnya mengubah fokus selama 150 / 150 dan 150 / 166 ms.

### Keyboard

Kotak berikut mencakup piksel yang berubah lebih dari 35 luma terhadap posisi diam. Tanda – berarti tidak ada perubahan di atas ambang. Dua kolom angka menunjukkan selisih maksimum per blok. Tab biasa dan urutan kedua memakai jeda 220 dan 240 ms. Urutan lambat memakai jeda 1000 ms.

| Urutan | Tombol | Kotak gelap | Kotak terang | Gelap | Terang |
|---|---|---|---|---:|---:|
| tab01 | Tab | 384,118,672,38 | 384,118,672,38 | 0,212 | 0,118 |
| tab02 | Tab | 875,170,166,38 | 875,170,166,38 | 0,000 | 0,023 |
| tab03 | Tab | 875,237,166,38 | 875,237,166,38 | 0,000 | 0,023 |
| tab04 | Tab | 875,305,166,38 | 875,305,166,38 | 0,000 | 0,023 |
| tab05 | Tab | 1003,379,38,24 | 1003,379,38,24 | 0,003 | 0,023 |
| tab06 | Tab | 1003,446,38,24 | 1003,446,38,24 | 0,003 | 0,023 |
| tab07 | Tab | 384,512,672,38 | 384,512,672,38 | 0,230 | 0,153 |
| tab08 | Tab | 875,564,166,38 | 875,564,166,38 | 0,000 | 0,023 |
| tab09 | Tab | 875,632,166,38 | 875,632,166,38 | 0,000 | 0,023 |
| tab10 | Tab | 1003,706,38,24 | 1003,706,38,24 | 0,000 | 0,023 |
| tab11 | Tab | 1003,773,38,24 | 1003,773,38,24 | 0,003 | 0,023 |
| tab12 | Tab | - | - | 0,000 | 0,023 |
| walk01 | Tab | 384,118,672,38 | 384,118,672,38 | 0,212 | 0,118 |
| walk02 | Enter | 384,118,672,687 | 384,118,672,687 | 0,093 | 0,056 |
| walk03 | Enter | 384,118,672,38 | 384,118,672,38 | 0,212 | 0,108 |
| walk04 | Tab | 875,170,166,38 | 875,170,166,38 | 0,000 | 0,023 |
| walk05 | Spasi | 879,173,159,106 | 881,184,156,108 | 0,042 | 0,023 |
| walk06 | ↓ | 879,173,159,106 | 881,184,156,108 | 0,042 | 0,023 |
| walk07 | Enter | 875,170,166,38 | 875,170,166,38 | 0,000 | 0,023 |
| walk08 | Spasi | 879,155,159,108 | 881,156,156,108 | 0,054 | 0,023 |
| walk09 | Escape | 875,170,166,38 | 875,170,166,38 | 0,000 | 0,023 |
| walk10 | Tab | 875,183,166,92 | 875,183,166,92 | 0,000 | 0,023 |
| walk11 | Tab | 875,183,166,160 | 875,183,166,160 | 0,000 | 0,023 |
| walk12 | Tab | 891,183,150,220 | 891,183,150,220 | 0,003 | 0,023 |
| walk13 | Spasi | 891,183,150,220 | 891,183,150,220 | 0,003 | 0,030 |
| walk14 | Shift+Tab | 875,183,166,217 | 875,183,166,217 | 0,010 | 0,030 |
| slow01 | Tab | 384,118,672,38 | 384,118,672,38 | 0,212 | 0,118 |
| slow02 | Tab | 875,170,166,38 | 875,170,166,38 | 0,000 | 0,000 |
| slow03 | Enter | 879,173,159,106 | 881,184,156,108 | 0,042 | 0,009 |
| slow04 | ↓ | 879,173,159,106 | 881,184,156,108 | 0,042 | 0,009 |
| slow05 | Escape | 875,170,166,38 | 875,170,166,38 | 0,000 | 0,000 |
| slow06 | Shift+Tab | 384,118,672,38 | 384,118,672,38 | 0,212 | 0,118 |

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
| Gelap | 1,151 | 1,328 |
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
  for mode in ref build; do
    url=$u
    dest=$r-$t
    if [ "$mode" = build ]; then url=$b; dest=$q/build-$t; fi
    node $k-sizes.mjs $mode $t
    node $k-states.mjs $mode $t
    VP_SCHEME=$t node $s/as10-probe.mjs "$url" 1440x900 "$dest" click:958,189 wait:700 shot:board-open hover:958,217 wait:400 shot:board-item click:958,217 wait:700 shot:board-pick click:1023,137 wait:700 click:1023,137 wait:700 shot:board-restore click:1023,531 wait:700 click:1023,137 wait:700 shot:both
    bash $k-final.sh $mode $t
  done
  python $k-motion.py $r-$t-lastfilm $q/$t-lastfilm $r-$t-lastmotion $q/$t-lastmotion
  node tools/diff.mjs $r-$t/w1440.png $q/build-$t/w1440.png general=384,118,672,374 display=384,512,672,307
  node tools/diff.mjs $r-$t/board-open.png $q/build-$t/board-open.png menu=878,170,162,122 kiri=878,170,6,122 atas=878,170,162,6
  node tools/diff.mjs $r-$t/phone-menu.png $q/build-$t/phone-menu.png menu=196,169,162,122 kiri=196,169,6,122 atas=196,169,162,6
  curl -fsSL "https://reui.io/thumbnails/blocks/settings-9-$t.webp" -o "$r-$t.webp"
  node tools/read-image.mjs $r-$t.webp $r-$t-thumb.png
  node tools/shot.mjs "$b" $q/$t-2.png --size 1440x960 --scale 2 --wait 3500
  node tools/shrink.mjs $q/$t-2.png $q/$t-thumb.png 1080x720
  node tools/diff.mjs $r-$t-thumb.png $q/$t-thumb.png panel=288,88,504,281
done
extra='m:958,583;w:750;c:958,583;w:900;k:Escape;w:750;k:Tab;w:750;k:Tab'
VP_SCHEME=dark node $s/settings-4-film.mjs "$u" 1440x900 $r-dark-clean 2400 "$extra" 1300
VP_SCHEME=dark node $s/settings-4-film.mjs "${b/light/dark}" 1440x900 $q/dark-clean 2400 "$extra" 1300
python $k-motion.py $r-dark-clean $q/dark-clean
python $k-score.py build
bash $k-boxes.sh
node $k-type.mjs
```

## Keterbatasan blok ini

- Selisih perubahan terbesar pada tema gelap 0,230 berada di sudut fokus Display (1032,528). Pada tema terang 0,224 di (336,504) muncul saat membuka dan memilih pada ponsel. Tepi sakelar Rich text editing ikut tergambar ulang pada acuan sehingga kotak perubahan melebar ke bawah.
- Tepi atas menu mencapai 0,177. Perbedaan terkonsentrasi pada lengkung dan bayangan. Di 1440×900, tujuh piksel dev gelap yang berbeda berada di tepi Reduce animations dan selisih tertingginya satu tingkat luma. Tangkapan dev terang pertama di 320 px menampilkan halaman dua kali dan diganti dengan tangkapan baru.
- Rentang transisi pada tabel berbeda hingga 17 ms. Rekaman muat awal mencakup indikator pratinjau publik. Waktu masuk panel secara terpisah tidak dapat ditentukan.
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
