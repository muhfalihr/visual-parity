# App Connections

Daftar integrasi per kategori dengan status dan tindakan untuk setiap aplikasi. Replika ini dibuat hanya dari tangkapan layar dan rekaman piksel [pratinjau publik](https://reui.io/preview/base/settings-4) serta dua thumbnail publik. Interaksi acuan dilakukan dengan pointer dan keyboard.

## Hasil pengukuran

Rata-rata selisih luma absolut pada build produksi tema gelap. Kolom terakhir mengeluarkan sembilan ikon pengganti dan satu nama fiktif untuk memisahkan pengaruhnya. Kolom seluruh gambar tetap menghitung semuanya.

| Gambar (px) | Seluruh gambar | Di luar pengganti |
|---|---:|---:|
| 1920×1080 | 0,085 | 0,00153 |
| 1440×1080 | 0,113 | 0,00204 |
| 1024×1080 | 0,158 | 0,00290 |
| 768×1080 | 0,211 | 0,00383 |
| 700×1080 | 0,232 | 0,00419 |
| 640×1080 | 0,253 | 0,00459 |
| 639×1080 | 0,254 | 0,00463 |
| 390×1300 | 0,345 | 0,00613 |

Pada kedelapan ukuran, dev dan build berbeda di 9 piksel pada ambang 0, dan 0 piksel pada ambang 3. Pada 1440×1080 selisih terbesar 1 tingkat di sudut lencana. Kotak di bawah memakai urutan x,y,lebar,tinggi pada 1440×1080.

| Bagian | Kotak | Selisih |
|---|---|---:|
| Kartu | 336,48,768,940 | 0,243 |
| Judul | 356,60,150,20 | 0,000 |
| Keterangan halaman | 356,80,370,20 | 0,003 |
| New Connection | 923,65,161,32 | 0,000 |
| Judul dan keterangan Communication | 357,129,360,40 | 0,003 |
| Slack | 407,189,150,20 | 0,015 |
| Keterangan Slack | 407,212,300,22 | 0,002 |
| Needs review | 951,201,100,20 | 0,095 |
| Connected | 966,270,85,20 | 0,091 |
| Nama fiktif SkillPath | 407,619,85,20 | 39,549 |

| Tanpa huruf | Kotak | Selisih |
|---|---|---:|
| Latar | 0,0,335,1080 | 0,000 |
| Kepala kartu | 730,55,166,50 | 0,000 |
| Isi panel | 720,128,205,107 | 0,000 |
| Sudut kartu | 336,48,16,16 | 0,052 |
| Sudut panel | 340,112,16,16 | 0,039 |
| Garis putus-putus | 357,245,726,1 | 0,000 |
| Sela panel | 365,401,710,3 | 0,000 |
| Tepi atas wadah ikon | 357,191,40,10 | 0,017 |
| Pengganti logo Slack | 369,203,16,16 | 39,827 |
| Titik kuning | 957,208,6,6 | 0,000 |
| Tombol menu | 1059,199,24,24 | 0,085 |

Kartu mencapai lebar 768 px. Pada lebar 768, 700, 640, 639 dan 390 px tepi kiri berada di x=48, 32, 32, 16 dan 16. Panel desktop mulai di y=112, 404 dan 696. Pada 390 px ketiganya mulai di y=120, 495 dan 850, dengan tepi bawah kartu di y=1204. Keterangan aplikasi dibatasi dua baris. Di desktop tinggi baris pertama termasuk garis adalah 69,25 px. Wadah ikon 40×40 dan tombol menu 24×24 tetap mengapit teks.

### Keadaan

Untuk setiap piksel, ukur perubahan absolut dari gambar diam masing-masing halaman, batasi pada 24, lalu ambil selisih absolut kedua perubahan. Dari rata-rata setiap blok 24×24 kurangi rata-rata selisih gambar diam yang juga dibatasi pada 24. Angka berikut adalah maksimum sesudah pengurangan. Tidak ada dari 50 tangkapan pointer dan 45 langkah keyboard yang melampaui 6 maupun 8.

| Keadaan pointer | Jumlah | Maksimum |
|---|---:|---:|
| New Connection, termasuk tekan 80 dan 600 ms, lepas, keluar dan Escape | 6 | 0,34 |
| Dua pemicu menu, urutan yang sama | 12 | 0,05 |
| Sorotan pada tujuh pilihan | 7 | 0,05 |
| Sesudah memilih, pada 700, 4500 dan 6500 ms | 21 | 0,00 |
| Baris, klik baris, pointer pergi | 3 | 0,00 |
| Menu terakhir | 1 | 0,05 |

Tepi New Connection (935,67,130,5) bernilai 0,000. Seluruh tombol (923,65,161,33) bernilai 0,005 saat disorot, ditekan lama dan dilepas. Pada 80 ms nilainya 0,950 karena tombol masih bergerak. Strip kiri pemicu (1059,y,6,24 dengan y=199 atau 268) bernilai 0,125 saat disorot dan 0,111 setelah pointer pergi. Seluruh pemicu saat disorot bernilai 0,123.

| Menu termasuk teks | Kotak | Utuh | Kiri 6 px | Atas 6 px |
|---|---|---:|---:|---:|
| Needs review, juga tiap pilihan disorot | 907,227,176,101 | 0,008 | 0,043 | 0,023 |
| Connected, juga tiap pilihan disorot | 907,296,176,129 | 0,003 | 0,034 | 0,023 |
| Baris terakhir | 907,949,176,101 | 0,008 | 0,041 | 0,023 |

Pilihan menu menutup daftar tindakan. Pada ketiga waktu pemeriksaan tidak terlihat notifikasi atau perubahan status. New Connection memberi umpan balik visual tanpa membuka panel baru.

### Waktu transisi

Rekaman 1406×1050 memakai setiap bingkai yang dilukis Edge. Durasi dalam ms dari perubahan pertama sampai terakhir pada area yang bergerak. Untuk titik warna, hitung dari perubahan pertama sampai menetap dalam satu tingkat dari nilai akhir.

| Perubahan | Acuan | Build |
|---|---:|---:|
| Label dan ikon masuk, lalu kembali | 300 / 316 | 316 / 317 |
| Latar tombol masuk dan keluar (915,76) | 117 / 117 | 117 / 116 |
| Ikon tambah muncul (1048,81) | 250 | 250 |
| Ikon menghilang saat keluar | bingkai pertama | bingkai pertama |
| Tekan dan lepas, tepi (930,66) | 100 / 117 | 100 / 117 |
| Pemicu review masuk dan keluar | 134 / 167 | 116 / 133 |
| Pemicu connected masuk dan keluar | 133 / 150 | 133 / 133 |
| Buka dan tutup review | 100 / 83 | 83 / 83 |
| Buka dan tutup connected | 84 / 83 | 100 / 83 |
| Pindah sorotan setiap pilihan | 1 bingkai | 1 bingkai |

Tepi huruf pertama di y=74–87 bergeser dari x=933 ke 925 saat stabil. Pendekatan terbaik pada sampel sampai 240 ms ialah quart-out 300 ms dengan RMS 0,63 px di kedua rekaman. Saat menu pertama terbuka, tepi kiri area berubah dari x=895 ke 885 di kedua halaman. Selisih waktu keluar pemicu pertama 34 ms mencakup perubahan kecil pada ikon. Seusai Escape, rekaman build masih menggambar fokus selama 150 ms. Rekaman acuan berhenti melukis setelah menu hilang, sehingga durasi fokus acuan tidak terukur.

Saat dimuat, pratinjau menampilkan indikator pemuatan di tengah, kemudian kartu muncul utuh pada 361 ms. Build lokal sudah menampilkan kartu pada bingkai pertama (9 ms). Perubahan kecil pada sembilan pemicu terakhir terlihat pada 661 dan 175 ms. Ini waktu dari awal masing-masing rekaman, dipengaruhi pemuatan laman.

### Keyboard

Kotak perubahan berisi piksel dengan selisih luma di atas 35 terhadap keadaan diam. Posisi dan dimensi sama di kedua halaman pada 45 langkah, termasuk langkah tanpa perubahan. Berikut singkatan kotak untuk membaca urutan.

| Kode | Kotak |
|---|---|
| N | 920,62,167,38 |
| P1–P9 | 1056,y,30,30 dengan y berturut-turut 196, 265, 335, 488, 557, 626, 780, 849, 918 |
| R1, R2, R3 | 918,239,154,78 untuk dua pertama, tinggi 79 untuk ketiga |
| C1, C2, C3, C4 | 918,308,154,106 untuk dua pertama, lalu 917,308,155,106 dan 918,308,154,107 |

R berurutan Review setup, Reconnect, Remove connection. C berurutan Manage connection, Sync now, Disconnect, Remove connection.

| Uji | Tombol dalam urutan penekanan | Hasil per langkah | Maksimum |
|---|---|---|---:|
| Tab, 220 ms | Tab berulang | N, P1, P2, P3, P4, P5, P6, P7, P8, P9, luar, N | 0,01 |
| Navigasi, 220 ms | Tab, Enter, Tab, Enter, ↓, ↓, ↑, Esc, Tab, Spasi, ↓, ↓, ↓, ↓, Spasi, Shift+Tab | N, N, P1, P1, R1, R2, R1, P1, P2, C1, C2, C3, C4, C1, P2, P1 | 0,05 |
| Lambat, 1000 ms | Tab, Tab, Spasi, ↓, ↓, ↓, Esc, Shift+Tab | N, P1, R1, R2, R3, R1, P1, N | 0,05 |
| Aktivasi, 450 ms | Tab, Enter, Spasi, Tab, Enter, ↓, Enter, Spasi, Esc | N, N, N, P1, R1, R2, P1, R1, P1 | 0,05 |

Pada navigasi awal helper mengirim Enter tanpa karakter. Uji aktivasi memakai `text` pada `keyDown`. Enter di P1 membuka Review setup, panah turun memindahkan fokus ke Reconnect, lalu Enter memilihnya dan mengembalikan fokus ke P1. Panah berputar dari akhir ke awal menu.

### Tipografi

Inter Variable pada build. Ukuran dan tinggi baris dalam px.

| Teks | Ukuran | Bobot | Tinggi baris |
|---|---:|---:|---:|
| Judul dan kategori | 14 | 600 | 20 |
| Deskripsi halaman dan kategori, item menu | 14 | 400 | 20 |
| New Connection | 14 | 500 | 20 |
| Nama aplikasi | 14 | 500 | 19,25 |
| Deskripsi aplikasi | 14 | 400 | 21 |
| Status | 12 | 500 | 16 |

### Tema terang

Thumbnail publik dibandingkan dengan build 1440×960 pada skala 2 yang diperkecil ke 1080×720. Tema gelap menjadi kontrol.

| Tema | Seluruh | Kartu 252,36,576,684 | Panel 255,84,570,217 |
|---|---:|---:|---:|
| Terang | 0,638 | 1,245 | 1,060 |
| Gelap | 1,206 | 1,404 | 1,239 |

| Titik | Terang acuan / build | Gelap acuan / build |
|---|---|---|
| Latar 15,15 | #ffffff / #ffffff | #111111 / #121212 |
| Kartu 260,50 | #fafafa / #fafafa | #1b1b1b / #1c1c1c |
| Panel 500,150 | #ffffff / #ffffff | #171717 / #171717 |
| Tombol 698,61 | #171717 / #171717 | #e7e7e7 / #e5e5e5 |
| Wadah ikon 278,150 | #f9f9f9 / #fafafa | #1f1f1f / #202020 |

### Mengulang pengukuran

Jalankan dari akar repo. Skrip khusus dan tangkapan ada di `_research/` lokal yang diabaikan Git. Gunakan direktori kosong untuk rekaman baru agar bingkai lama tidak tercampur. Server dev dan preview build sudah berjalan.

```bash
npm run build
s=_research/scripts
k=$s/settings-4
q=_research/qa/settings-4
r=_research/previews/settings-4
u=https://reui.io/preview/base/settings-4
b='http://localhost:4173/?theme=dark&bare=1#/settings-4'
d='http://localhost:5173/?theme=dark&bare=1#/settings-4'
node $k-sizes.mjs "$u" "$r"
node $k-sizes.mjs "$b" "$q/check"
node $k-sizes.mjs "$d" "$q/dev"
node $k-layout.mjs "$b"
for side in ref build; do
  url=$u
  out=$r
  if [ "$side" = build ]; then url=$b; out=$q/check; fi
  bash $k-states.sh "$url" "$out"
  bash $k-walk.sh "$url" "$out"
  node $k-enter.mjs "$url" "$out"
  bash $k-record.sh "$url" "$out"
  python $k-frames.py "$out" > "$q/$side-frames.txt"
done
python $k-score.py "$r" "$q/check" states tab nav slow enter
python $k-residual.py
bash $k-check.sh
node $s/mm-countdiff.mjs $q/check-1440x1080.png $q/dev-1440x1080.png 0
node tools/diff.mjs $r-1440x1080.png $q/check-1440x1080.png seluruh=0,0,1440,1080 kartu=336,48,768,940 judul=356,60,150,20 deskripsi=356,80,370,20 baru=923,65,161,32 bagian=357,129,360,40 nama=407,189,150,20 uraian=407,212,300,22 badge=951,201,100,20 aktif=966,270,85,20 pemicu=1059,199,24,24
node tools/diff.mjs $r-states/review.png $q/check-states/review.png menu=907,227,176,101 kiri=907,227,6,101 atas=907,227,176,6
python $k-timing.py $q/{ref,build}-frames.txt
for f in $q/{ref,build}-frames.txt; do
  node $s/d4-ease.mjs 933 925 "$(awk '$1=="button" && $2>0 && $2<240 {print $2":"$6}' "$f" | paste -sd,)"
done
for theme in light dark; do
  curl -fsSL "https://reui.io/thumbnails/blocks/settings-4-$theme.webp" -o "$r-$theme.webp"
  node tools/read-image.mjs "$r-$theme.webp" "$r-$theme-thumb.png"
done
bash $k-thumb.sh
```

`check.sh` memanggil `regions.sh` untuk kotak di tabel, lalu membandingkan dev dengan build pada toleransi 0 dan 3. `residual.py` melewati kotak ikon 16×16 dan nama 85×20 di baris keenam. `frames.py` mencatat kotak perubahan seluruh layar dan sampel per bingkai. Gunakan waktu pertama dan terakhir kotak yang terkait aksi di `marks.txt`. Untuk pembukaan menu sertakan bingkai awal sebelum 520 ms bila ada, misalnya 519–602 dan 518–618 ms di build. Untuk titik warna gunakan selisih lebih dari 0 lalu toleransi 1.

Contoh dari direktori skrip untuk satu pilihan menu.

```js
import { openPage } from "../../tools/cdp.mjs"
const page = await openPage(process.argv[2], {width: 1440, height: 1080, wait: 2000})
try {
  await page.click({x: 1071, y: 211})
  await page.wait(500)
  await page.send("Input.dispatchMouseEvent", {type: "mouseMoved", x: 990, y: 245})
  await page.wait(350)
  await page.screenshot(process.argv[3])
} finally {
  await page.close()
}
```

Pusat tombol baru (1004,81), pemicu (1071,211), (1071,280) dan (1071,933). Sorot 450 ms, tekan dan amati pada 80 serta 600 ms, lepas lalu tunggu 700 ms. Pilihan menu pada x=990 dan y=245,273,310 atau 314,342,379,407. Uji baris memakai (511,211). Untuk keyboard ikuti tabel di atas. Periksa sorotan pada x=916 dengan y yang sama seperti pilihan.

## Keterbatasan blok ini

- Logo layanan diganti ikon Lucide dan satu nama contoh diganti SkillPath. Contoh selisihnya 39,827 dan 39,549. Posisi kontrol tidak bergeser. Di luar pengganti, rata-rata tertinggi 0,00613 pada layar sempit.
- Kotak Slack masih 0,015. Selisih lokal terbesar di luar pengganti 33,5 tingkat pada (443,203) di ujung huruf. Penyebab tepatnya belum dipastikan. Bentuk sudut dan tepi antialias lencana serta pemicu menyisakan 0,085–0,125, bergantung kotak dan keadaan.
- Perbedaan waktu pengambilan bingkai terlihat saat menekan tombol (0,34 per blok) dan saat pointer meninggalkan pemicu pertama (selisih 34 ms). Waktu fokus setelah Escape di acuan tidak tersedia. Indikator pemuatan situs tidak disalin.
- Tema terang hanya bisa diuji lewat thumbnail terkompresi. Selisih warna pada lima titik hingga 2 tingkat di kontrol gelap. Interaksi terang tidak terukur pada acuan. Tidak ada koneksi ke layanan nyata.

## Memakai AppConnections sebagai komponen

```tsx
import { Video } from "lucide-react"
import { AppConnections } from "@/blocks/settings-4"

<AppConnections
  groups={[{
    title: "Meetings",
    description: "Manage video calls.",
    apps: [{ name: "Orbit", description: "Schedule calls.", icon: Video }],
  }]}
  onNewConnection={() => console.log("Add")}
  onAction={(action, app) => console.log(action, app.name)}
/>
```

| Prop opsional | Kegunaan |
|---|---|
| `title`, `description` | Judul dan keterangan halaman |
| `groups` | Daftar kategori berisi judul, keterangan dan aplikasi. Setiap aplikasi punya nama, keterangan, ikon, serta opsi warna dan `needsReview`. |
| `onNewConnection` | Dipanggil ketika tombol utama diaktifkan |
| `onAction` | Menerima aksi setup, reconnect, manage, sync, disconnect atau remove dan objek aplikasi |

## Yang bisa dicoba

Buka [demo gelap](http://localhost:5173/?theme=dark&bare=1#/settings-4) atau [demo terang](http://localhost:5173/?theme=light&bare=1#/settings-4). Sorot New Connection, bandingkan kedua jenis menu lalu coba panah, Enter dan Escape. Persempit jendela untuk melihat pemotongan teks.

## Berkas

[Komponen dan tipe](../src/blocks/settings-4/index.tsx), [tema](../src/blocks/settings-4/connections.css), [registri](../src/gallery/registry.ts).
