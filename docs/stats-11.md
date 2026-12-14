# API Quota Usage

Kartu ini menampilkan pemakaian API, biaya, sisa panggilan gratis dan tanggal pembaruan kuota. Replika dibuat dari tangkapan dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/stats-11) serta kedua thumbnail publik. DOM hanya diukur pada replika.

## Hasil pengukuran

Rata-rata selisih luma seluruh layar dari (0,0) terhadap build produksi. Semakin kecil semakin dekat. Dev dan build menghasilkan 0 piksel berbeda pada ambang 0 maupun 3 untuk semua ukuran dan kedua tema.

| Ukuran | Gelap | Terang |
|---|---:|---:|
| 1920×900 | 0,0002 | 0,0001 |
| 1440×900 | 0,0003 | 0,0002 |
| 1024×900 | 0,0004 | 0,0003 |
| 768×900 | 0,0006 | 0,0003 |
| 700×900 | 0,0007 | 0,0004 |
| 640×900 | 0,0007 | 0,0004 |
| 639×900 | 0,0007 | 0,0004 |
| 480×900 | 0,0010 | 0,0005 |
| 390×900 | 0,0012 | 0,0007 |
| 320×900 | 0,0015 | 0,0008 |

| Bagian di 1440×900 | x,y,w,h | Gelap | Terang |
|---|---|---:|---:|
| Kartu | 496,80,448,228 | 0,004 | 0,002 |
| Judul | 517,105,100,24 | 0,000 | 0,000 |
| Tombol | 806,101,117,32 | 0,012 | 0,000 |
| Pemakaian | 517,157,120,24 | 0,005 | 0,003 |
| Biaya | 876,157,47,24 | 0,012 | 0,014 |
| Sisa | 517,205,133,20 | 0,000 | 0,000 |
| Batas | 793,205,130,20 | 0,002 | 0,002 |
| Pembaruan | 517,249,406,38 | 0,001 | 0,000 |
| Batang tanpa teks | 517,189,406,8 | 0,000 | 0,000 |
| Bingkai kiri | 496,100,5,188 | 0,000 | 0,000 |
| Sudut kiri atas | 496,80,14,14 | 0,394 | 0,214 |

Kartu berada di tengah secara horizontal. Pada lebar 768 px kartu dimulai di y=80, pada 700 px di y=40. Lebarnya 448 px pada layar 640 px, lalu 559 px pada 639 px dengan margin kiri dan kanan 40 px. Pada 320 px kotaknya (40,40,240,276). Teks judul, sisa kuota dan tanggal membungkus.

### Keadaan

Untuk tiap halaman, ambil perubahan luma absolut terhadap gambar diam dan batasi pada 24. Hitung rata-rata selisih absolut kedua perubahan per blok 24×24 lalu kurangi selisih diam yang juga dibatasi. Tidak ada blok yang melampaui 6 atau 8 pada 20 tangkapan per tema. Pasangan angka di bawah berurutan gelap / terang. Panel tombol termasuk fokus (803,98,123,38). Bingkai kiri tanpa huruf (803,98,10,38).

| Aksi | Maksimum per blok | Panel tombol | Bingkai kiri |
|---|---:|---:|---:|
| Sorot atau klik | 0,000 / 0,000 | 0,010 / 0,000 | 0,053 / 0,000 |
| Tekan 80 ms | 1,123 / 0,002 | 2,049 / 0,022 | 0,074 / 0,003 |
| Tekan 600 ms | 0,010 / 0,000 | 0,010 / 0,000 | 0,053 / 0,000 |
| Menjauh atau sorot batang | 0,000 / 0,000 | 0,009 / 0,000 | 0,047 / 0,000 |
| Fokus keyboard | 0,000 / 0,009 | 0,009 / 0,005 | 0,047 / 0,026 |

Pada ambang perubahan di atas 3, sorotan dan klik mengubah (807,102,115,30). Saat ditekan tombol turun 1 px dan kotak perubahan menjadi (806,101,117,33). Menjauh mengembalikan tampilan awal. Tidak terlihat halaman tujuan, dialog atau tooltip setelah klik ataupun saat batang disorot.

### Waktu transisi

Rentang dari bingkai pertama hingga terakhir yang berubah di seluruh layar, dalam ms. Rekaman juga mengikuti warna permukaan di (811,115), tepi di (850,101) dan fokus di (805,110). Fokus terang diukur ulang karena rekaman pertama terhenti sebelum cincin stabil.

| Aksi | Acuan gelap | Build gelap | Acuan terang | Build terang |
|---|---:|---:|---:|---:|
| Sorot | 134 | 117 | 100 | 83 |
| Tekan | 150 | 166 | 150 | 167 |
| Lepas | 166 | 167 | 166 | 150 |
| Menjauh | 134 | 116 | 117 | 133 |
| Fokus | 150 | 133 | 150 | 150 |

### Keyboard

Kotak fokus (803,98,123,38) pada kedua halaman dan tema sama untuk seluruh langkah bertanda F. Tanda – berarti tidak ada perubahan di atas 3 luma. Maksimum per blok untuk F adalah 0,000 gelap dan 0,009 terang. Untuk – keduanya 0,000.

| Jeda | Urutan tombol | Hasil per langkah |
|---|---|---|
| 220 ms | Tab, Tab, Tab | F, –, F |
| 220 ms | Tab, Enter, ↓, Spasi, Escape, Shift+Tab | F, F, F, F, F, – |
| 1000 ms | Tab, Enter, Spasi, Escape, Shift+Tab | F, F, F, F, – |

View API usage menjadi satu-satunya perhentian fokus di kartu. Enter dan Spasi mempertahankan fokus tanpa perubahan isi.

### Tipografi

Inter Variable pada build kedua tema.

| Teks | Ukuran px | Bobot | Tinggi baris px |
|---|---:|---:|---:|
| Judul, jumlah terpakai dan sisa | 14 | 600 | 20 |
| Label pemakaian dan pembaruan | 14 | 400 | 20 |
| Tombol | 12,8 | 500 | 18,2857 |
| Biaya | 16 | 600 | 24 |
| Batas bulanan | 12 | 400 | 16 |
| Tanggal | 14 | 500 | 20 |

### Model datanya

Dari 2000 panggilan yang dipakai dan batas 5000, terhitung 3000 tersisa dan batang terisi 40%. Sisa minimum nol. Persentase dibatasi pada 0–100 dan menjadi nol jika kuota nol. Biaya dan tanggal berupa teks masukan karena pratinjau tidak menunjukkan perhitungan tarif maupun kalender.

### Tema terang

Acuan langsung mengikuti tema sistem. Thumbnail publik 1080×720 menempatkan kartu di tengah vertikal, sedangkan pratinjau langsung menempatkannya di atas. Untuk mengisolasi posisi, pengukuran tambahan memusatkan kartu hanya pada halaman uji build sebelum pengecilan.

| Tema | Gambar utuh biasa | Utuh dipusatkan | Kartu dipusatkan (372,274,336,172) |
|---|---:|---:|---:|
| Terang | 1,479 | 0,098 | 1,268 |
| Gelap | 3,058 | 1,048 | 1,587 |

| Titik | Terang acuan / build | Gelap acuan / build |
|---|---|---|
| Thumbnail (0,0) | #ffffff / #ffffff | #111111 / #121212 |
| Thumbnail terpusat (399,283) | #ffffff / #ffffff | #161616 / #171717 |
| Langsung (510,150) | #ffffff / #ffffff | #171717 / #171717 |
| Batang (600,193) | #171717 / #171717 | #e5e5e5 / #e5e5e5 |
| Jalur (700,193) | #f5f5f5 / #f5f5f5 | #262626 / #262626 |

### Mengulang pengukuran

Jalankan di Git Bash setelah build dan kedua server aktif. Skrip lokal di `_research` tidak masuk Git. Emulasi tema sistem memakai opsi `scheme` pada helper CDP lokal. Setiap keadaan pointer memakai halaman baru melalui `openPage(url, {width:1440,height:900,scheme:theme,wait:2500})` untuk acuan. Tombol di (864,117), batang (614,193), titik jauh (80,420). Jeda sorot 450 ms, klik 700 ms. Rekaman memakai direktori kosong dan tanda waktu di `marks.txt`.

```bash
s=_research/scripts
k=$s/stats-11-assist
q=_research/qa/stats-11
r=_research/previews/stats-11
u=https://reui.io/preview/base/stats-11
b='http://localhost:4173/?theme=dark&bare=1#/stats-11'
actions='w:3500;m:864,117;w:550;d:864,117;w:700;u:864,117;w:700;m:80,420;w:550;k:Tab;w:500;k:Tab'
node $k-thumb.mjs
for t in dark light; do
  node $k-qa.mjs ref $t
  node $k-qa.mjs build $t
  node $k-qa.mjs dev $t sizes
  node tools/diff.mjs $r-$t/w1440.png $q/build-$t/w1440.png card=496,80,448,228 title=517,105,100,24 button=806,101,117,32 used=517,157,120,24 fee=876,157,47,24 bar=517,189,406,8 left=517,205,133,20 quota=793,205,130,20 date=517,249,406,38 frame=496,100,5,188 corner=496,80,14,14
  for f in $r-$t/w1440.png $q/build-$t/w1440.png; do node tools/png.mjs sample $f 510,150 600,193 700,193; done
  VP_SCHEME=$t D4_WARM=0 node $s/settings-4-film.mjs "$u" 1440x900 $r-$t-cast 0 "$actions" 1000
  VP_SCHEME=$t D4_WARM=0 node $s/settings-4-film.mjs "${b/dark/$t}" 1440x900 $q/$t-final 0 "$actions" 1200
  python $k-motion.py $r-$t-cast $q/$t-final
  curl -fsSL "https://reui.io/thumbnails/blocks/stats-11-$t.webp" -o "$r-$t.webp"
  node tools/read-image.mjs $r-$t.webp $r-$t-thumb.png
  node tools/shot.mjs "${b/dark/$t}" $q/$t-b2.png --size 1440x960 --scale 2 --wait 3500
  node tools/shrink.mjs $q/$t-b2.png $q/$t-thumb.png 1080x720
  node tools/shrink.mjs $q/$t-center2.png $q/$t-center.png 1080x720
  node tools/diff.mjs $r-$t-thumb.png $q/$t-thumb.png
  node tools/diff.mjs $r-$t-thumb.png $q/$t-center.png card=372,274,336,172
  for f in $r-$t-thumb.png $q/$t-center.png; do node tools/png.mjs sample $f 0,0 399,283; done
done
VP_SCHEME=light node $s/settings-4-film.mjs "${b/dark/light}" 1440x900 $q/light-tab 2000 'k:Tab;w:750;k:Tab;w:750;k:Tab' 1600
python $k-motion.py $q/light-tab
python $k-report.py
```

## Keterbatasan blok ini

- Sudut kiri atas berbeda 0,394 gelap dan 0,214 terang. Selisih terkonsentrasi di piksel lengkung bingkai. Teks biaya mencapai 0,014 pada tepi huruf.
- Pada tekanan 80 ms, tombol gelap masih bergerak. Skor panel 2,049 turun ke 0,010 pada 600 ms. Rentang transisi berbeda hingga 18 ms karena bingkai yang tertangkap tidak persis sama.
- Saat muat, pratinjau menampilkan indikator sementara sebelum kartu terlihat. Batang sudah terisi pada bingkai kartu pertama. Durasi masuk kartu secara terpisah tidak terukur. Thumbnail juga berbeda posisi dan kompresi.
- Acuan tidak memperlihatkan kuota nol, pemakaian berlebih atau halaman detail. Perilaku data batas merupakan pilihan implementasi.

## Memakai ApiQuota sebagai komponen

```tsx
import { ApiQuota } from "@/blocks/stats-11"

<ApiQuota used={2000} quota={5000} cost="$4.00" onViewUsage={openUsage} />
```

| Prop opsional | Fungsi |
|---|---|
| `title`, `actionLabel` | Teks judul dan tombol |
| `used`, `quota` | Jumlah panggilan terpakai dan batas bulanan |
| `cost`, `renewalDate` | Teks biaya dan tanggal |
| `onViewUsage` | Fungsi saat tombol diaktifkan |

## Yang bisa dicoba

Buka [tema terang](http://localhost:5173/?theme=light&bare=1#/stats-11) atau [tema gelap](http://localhost:5173/?theme=dark&bare=1#/stats-11). Tekan Tab, tahan tombol dengan mouse, lalu bandingkan lebar 639 dan 640 px.

## Berkas

[Komponen](../src/blocks/stats-11/index.tsx), [warna](../src/blocks/stats-11/quota.css), [registrasi](../src/gallery/registry.ts).
