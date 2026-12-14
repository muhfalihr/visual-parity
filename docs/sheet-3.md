# Keyboard Shortcuts (`sheet-3`)

Panel pintasan di sisi kanan dengan pencarian, kelompok perintah dan daftar yang dapat digulir. Replika ini dibuat hanya dari tangkapan dan rekaman layar [pratinjau publik](https://reui.io/preview/base/sheet-3). Semua pengukuran lokal di bawah memakai build produksi.

## Hasil pengukuran

Rata-rata selisih luma absolut pada seluruh jendela dari (0,0). Nol berarti sama pada presisi yang ditampilkan. Kolom dev menghitung piksel yang berbeda dari build pada ambang >0 dan >3 luma.

| Jendela | Gelap | Terang | Dev gelap >0 / >3 | Dev terang >0 / >3 |
|---|---:|---:|---:|---:|
| 1920×900 | 0,0040 | 0,0029 | 0 / 0 | 0 / 0 |
| 1440×900 | 0,0053 | 0,0038 | 0 / 0 | 0 / 0 |
| 1024×900 | 0,0075 | 0,0054 | 0 / 0 | 0 / 0 |
| 768×900 | 0,0099 | 0,0071 | 0 / 0 | 0 / 0 |
| 700×900 | 0,0109 | 0,0078 | 0 / 0 | 0 / 0 |
| 640×900 | 0,0119 | 0,0086 | 0 / 0 | 0 / 0 |
| 639×900 | 0,0119 | 0,0086 | 0 / 0 | 0 / 0 |
| 480×900 | 0,0159 | 0,0114 | 0 / 0 | 0 / 0 |
| 390×900 | 0,0196 | 0,0141 | 0 / 0 | 0 / 0 |
| 320×900 | 0,0261 | 0,0196 | 0 / 0 | 0 / 0 |

Kotak pada 1440×900 ditulis sebagai x,y,lebar,tinggi dalam piksel.

| Wilayah | Kotak | Gelap | Terang |
|---|---|---:|---:|
| Latar | 0,0,960,900 | 0,000 | 0,000 |
| Tombol buram | 600,420,240,60 | 0,001 | 0,000 |
| Panel | 976,16,448,868 | 0,018 | 0,013 |
| Judul | 993,32,164,24 | 0,000 | 0,000 |
| Tutup | 1386,26,28,28 | 0,000 | 0,000 |
| Pencarian | 993,72,415,32 | 0,001 | 0,001 |
| Ikon | 1002,80,16,16 | 0,000 | 0,000 |
| Petunjuk | 1024,76,168,24 | 0,002 | 0,002 |
| Workspace | 997,128,100,16 | 0,000 | 0,000 |
| Perintah pertama | 997,152,170,32 | 0,004 | 0,000 |
| Cmd K | 1345,158,59,20 | 0,000 | 0,000 |
| O then W | 1327,222,77,20 | 0,000 | 0,000 |
| Bilah gulir | 1414,116,10,744 | 0,000 | 0,000 |
| Triage | 997,536,407,184 | 0,020 | 0,014 |
| Isi panel | 998,56,364,14 | 0,000 | 0,000 |
| Tepi kiri | 976,50,1,760 | 0,000 | 0,000 |

Panel menempati (976,16,448,868) di desktop dan (16,16,358,868) di 390×900. Jarak atas, kanan dan bawah 16 px. Pada lebar 480 px panel sudah mencapai lebar maksimum 448 px. Kolom pencarian di (993,72,415,32) tetap terlihat ketika daftar digulir. Area gulir lokal dimulai pada y=116 dengan tinggi 744 px dan isi 996 px. Selisih posisi baris Go to dashboard dari y=372 ke y=120 di kedua halaman menunjukkan jarak gulir 252 px.

### Keadaan

Untuk setiap petak 24×24, hitung perubahan luma absolut dari keadaan diam pada kedua halaman dan batasi setiap piksel sampai 24. Ambil rata-rata selisih absolut kedua perubahan itu, lalu kurangi selisih kedua gambar diam dengan batas yang sama. Dua kolom terakhir menghitung keadaan dengan sedikitnya satu petak di atas ambang, untuk kedua tema digabungkan.

| Kelompok | Per tema | Maks. gelap | Maks. terang | >6 | >8 |
|---|---:|---:|---:|---:|---:|
| Panel dan tombol | 12 | 0,667 | 0,010 | 0 | 0 |
| Baris dan gulir | 7 | 0,207 | 0,382 | 0 | 0 |
| Pencarian | 17 | 0,324 | 0,667 | 0 | 0 |
| Keyboard | 24 | 0,667 | 1,113 | 0 | 0 |
| Ponsel | 6 | 0,209 | 0,377 | 0 | 0 |

Seluruh 132 keadaan berada di bawah ambang 6 dan 8. Nilai tertinggi 1,113 pada petak (792,456) di tema terang, 220 ms setelah Escape pada langkah keys6.

Bingkai luar 3 px tanpa huruf, nilai tertinggi untuk tiap kontrol.

| Kontrol | Kotak | Gelap | Terang |
|---|---|---:|---:|
| Tutup | 1386,26,28,28 | 0,0000 | 0,0000 |
| Buka | 624,432,192,36 | 0,0000 | 0,0000 |
| Pencarian | 993,72,415,32 | 0,0000 | 0,0000 |

Konten yang muncul. Setiap sel memuat selisih rata-rata seluruh kotak, pita kiri 6 px dan pita atas 6 px.

| Tampilan | Kotak | Gelap | Terang |
|---|---|---|---|
| Pembuka (close5) | 624,432,192,36 | 0,0046 / 0,0000 / 0,0000 | 0,0026 / 0,0000 / 0,0000 |
| Gulir penuh (scroll1) | 977,116,447,744 | 0,0395 / 0,0000 / 0,0000 | 0,0296 / 0,0000 / 0,0000 |
| Cari open | 977,116,447,744 | 0,0047 / 0,0000 / 0,0000 | 0,0034 / 0,0000 / 0,0000 |
| Cari cmd | 977,116,447,744 | 0,0076 / 0,0000 / 0,0000 | 0,0057 / 0,0000 / 0,0000 |
| Cari board | 977,116,447,744 | 0,0093 / 0,0000 / 0,0000 | 0,0073 / 0,0000 / 0,0000 |
| Cari zzzz | 977,116,447,744 | 0,0001 / 0,0000 / 0,0000 | 0,0001 / 0,0000 / 0,0000 |
| Cari then | 977,116,447,744 | 0,0001 / 0,0000 / 0,0000 | 0,0001 / 0,0000 / 0,0000 |
| Cari cmd k | 977,116,447,744 | 0,0001 / 0,0000 / 0,0000 | 0,0001 / 0,0000 / 0,0000 |
| Buka kembali | 976,16,448,868 | 0,0177 / 0,0000 / 0,0000 | 0,0127 / 0,0008 / 0,0019 |
| Buka kembali dengan openz | 976,16,448,868 | 0,0001 / 0,0000 / 0,0000 | 0,0001 / 0,0008 / 0,0019 |
| Pesan kosong | 1050,212,300,118 | 0,0010 / 0,0000 / 0,0000 | 0,0006 / 0,0000 / 0,0000 |
| Messages | 997,680,407,168 | 0,1039 / 0,0000 / 0,0000 | 0,0787 / 0,0000 / 0,0000 |
| Ponsel setelah gulir | 16,16,358,868 | 0,0423 / 0,0000 / 0,0000 | 0,0317 / 0,0008 / 0,0023 |
| Ponsel dibuka kembali | 16,16,358,868 | 0,0221 / 0,0000 / 0,0000 | 0,0159 / 0,0008 / 0,0023 |

Pencarian `open` menampilkan lima perintah di Workspace, Navigation dan Messages. `cmd` menampilkan Open command menu dan Send update. `board` memunculkan Go to dashboard serta kelima baris Board. `cmd k`, `then`, `openz` dan `zzzz` menghasilkan No shortcuts found. Escape menutup panel. Setelah dibuka lagi, `openz` dan pesan kosong tetap ada. Klik baris tidak menjalankan perintah.

### Waktu transisi

Rentang waktu antara bingkai pertama dan terakhir dengan perubahan luma di seluruh halaman, dalam ms. Tiap kolom menyatakan acuan / build. Perubahan yang hanya berupa kedipan kursor teks dilewati. Nilai 0 menyatakan satu bingkai dan tanda - menyatakan tidak ada perubahan lain yang terekam.

| Peristiwa | Gelap | Terang |
|---|---:|---:|
| Muat awal | 700 / 100 | 650 / 150 |
| Sorot tutup | 100 / 150 | 117 / 100 |
| Tekan tutup | 217 / 200 | 183 / 183 |
| Lepas dan tutup | 200 / 200 | 217 / 166 |
| Sorot pembuka | 150 / 133 | 100 / 84 |
| Tekan pembuka | - / - | - / - |
| Buka panel | 250 / 200 | 234 / 200 |
| Gulir turun | 33 / 33 | 34 / 33 |
| Gulir naik | 34 / 34 | 33 / 34 |
| Klik pencarian | - / - | - / - |
| Ketik open | 0 / 0 | 0 / 0 |
| Tambah z | 0 / 0 | 0 / 0 |
| Escape | 367 / 350 | 350 / 350 |
| Buka lagi | 284 / 250 | 250 / 250 |
| Klik luar | 216 / 216 | 234 / 183 |
| Pindah penunjuk | - / - | - / - |

Saat tombol pembuka dilepas, gradien terbesar pada y=350 di x=964–1019 mencapai posisi akhir setelah 200 ms di kedua halaman dan tema. Waktu dihitung sejak bingkai pertama yang berubah. Posisi pertama yang terbaca hingga posisi akhir adalah x=1006 ke 976 pada acuan gelap dan x=998 ke 976 pada build. Di tema terang angkanya 1008 ke 977 dan 999 ke 977. Perubahan lanjutan pada acuan berasal dari pengecatan huruf tombol pintasan. Latar di (230,220) mencapai warna akhir dengan toleransi 1 luma dalam 33 / 50 ms gelap dan 150 / 100 ms terang.

Skrip `python $k-motion.py` menguji kurva pada empat posisi terukur, dengan asumsi perpindahan awal 40 px. Galat RMS minimum acuan / build adalah 0,15 / 0,11 px gelap dan 0,12 / 0,11 px terang. Kurva terbaik berbeda antarsampel. Empat posisi belum cukup untuk memastikan kurva asli.

### Keyboard

Panel dibuka dengan fokus pada pencarian. Tab pertama berpindah ke daftar, berikutnya ke tombol tutup dan selanjutnya kembali ke pencarian. Shift+Tab membalik urutan. ArrowDown menggulir daftar 40 px. Space sesudahnya tidak menggeser daftar lagi. Escape menutup panel. Lintasan tab dan keys diberi jeda 220 ms per langkah, slow 1000 ms.

Kotak perubahan di atas 35 luma terhadap gambar diam. Satu kotak jika sama, acuan / build bila berbeda. Dari 48 langkah, 47 menghasilkan kotak yang sama persis. Pada keys6 gelap, tepi kiri di build berada 1 px lebih ke kiri dan lebar bertambah 1 px. Cincin di sekitar tombol pembuka masih berubah ketika sampel diambil. Pada slow5 dan slow6 tombol pembuka tetap terlihat, termasuk setelah pengiriman Enter melalui alat uji.

| Langkah | Tombol | Gelap | Terang |
|---|---|---|---|
| tab1 | Tab | 977,113,447,750 | 977,113,447,750 |
| tab2 | Tab | 1383,23,34,34 | 1383,23,34,34 |
| tab3 | Tab | 990,69,421,38 | 990,69,421,38 |
| tab4 | Tab | 977,113,447,750 | 977,113,447,750 |
| tab5 | Tab | 1383,23,34,34 | 1383,23,34,34 |
| tab6 | Shift+Tab | 977,113,447,750 | 977,113,447,750 |
| tab7 | Escape | 621,35,787,815 | 624,35,799,858 |
| tab8 | Tab | 636,35,772,815 | 627,35,796,858 |
| tab9 | Enter | 636,35,772,815 | 627,35,796,858 |
| tab10 | Space | 636,35,772,815 | 627,35,796,858 |
| keys1 | Tab | 977,113,447,750 | 977,113,447,750 |
| keys2 | ArrowDown | 977,113,447,750 | 977,113,447,750 |
| keys3 | Space | 977,113,447,750 | 977,113,447,750 |
| keys4 | Shift+Tab | 990,69,421,781 | 990,69,421,780 |
| keys5 | Enter | 990,69,421,781 | 990,69,421,780 |
| keys6 | Escape | 622,35,786,815 / 621,35,787,815 | 624,35,799,858 |
| keys7 | Shift+Tab | 636,35,772,815 | 627,35,796,858 |
| keys8 | Space | 636,35,772,815 | 627,35,796,858 |
| slow1 | Tab | 977,113,447,750 | 977,113,447,750 |
| slow2 | Tab | 1383,23,34,34 | 1383,23,34,34 |
| slow3 | Tab | 990,69,421,38 | 990,69,421,38 |
| slow4 | Shift+Tab | 1383,23,34,34 | 1383,23,34,34 |
| slow5 | Escape | 621,35,787,815 | 624,35,799,858 |
| slow6 | Enter | 621,35,787,815 | 624,35,799,858 |

### Tipografi

Inter Variable pada panel dan tombol pintasan. Ukuran dan tinggi baris dalam px. Nilai dibaca dari elemen lokal setelah dibandingkan dengan piksel acuan.

| Teks | Ukuran | Bobot | Tinggi baris |
|---|---:|---:|---:|
| Judul | 16 | 500 | 24 |
| Pencarian desktop | 14 | 400 | 20 |
| Judul kelompok | 12 | 500 | 16 |
| Nama perintah | 14 | 400 | 20 |
| Tombol pintasan | 12 | 500 | 16 |
| then | 12 | 400 | 16 |

### Tema terang

Kedua tema diukur langsung dari pratinjau dengan skema warna peramban yang sesuai. Tabel ukuran, keadaan dan keyboard menyandingkan hasilnya. Gambar mini tidak dipakai untuk membaca warna.

| Permukaan | Titik | Gelap | Terang |
|---|---|---|---|
| Latar redup | 20,20 | #101010 | #e5e5e5 |
| Panel | 1100,60 | #171717 | #ffffff |
| Kolom pencarian | 1270,80 | #212121 | #ffffff |
| Tombol C | 1390,190 | #262626 | #f5f5f5 |
| Bilah gulir | 1419,280 | #2d2e2e | #e5e5e5 |
| Tepi panel | 976,250 | #262727 | #e5e5e5 |
| Tombol buka | 630,450 | #1c1c1c | #ffffff |

### Mengulang pengukuran

Skrip bantu dan gambar di `_research` hanya ada di ruang kerja lokal. Gunakan dev di 5173 dan pratinjau produksi di 4173.

```bash
id=sheet-3
k=_research/scripts/$id-assist
q=_research/qa/$id
r=_research/previews/$id
for t in dark light; do
  node $k-sizes.mjs ref $t
  node $k-states.mjs ref $t pair joined search shortcut group blank row scroll close out tab keys slow phone
done
bash $k-film.sh ref
bash $k-release.sh prod
node $k-font.mjs
python $k-detail.py prod
python $k-time.py ref
python $k-time.py prod
cat $q/prod-results
for t in dark light; do
  a=$r-$t
  b=$q/prod-$t
  for w in 1920 1440 1024 768 700 640 639 480 390 320; do
    node tools/diff.mjs $a/w$w.png $b/w$w.png seluruh=0,0,$w,900
    for n in 0 3; do
      node _research/scripts/mm-countdiff.mjs $q/dev-$t/w$w.png $b/w$w.png $n
    done
  done
  node tools/diff.mjs $a/w1440.png $b/w1440.png shade=0,0,960,900 button=600,420,240,60 panel=976,16,448,868 title=993,32,164,24 close=1386,26,28,28 search=993,72,415,32 icon=1002,80,16,16 placeholder=1024,76,168,24 group=997,128,100,16 text=997,152,170,32 keys=1345,158,59,20 then=1327,222,77,20 scroll=1414,116,10,744 triage=997,536,407,184 fill=998,56,364,14 edge=976,50,1,760
  node tools/diff.mjs $a/close10.png $b/close10.png panel=976,16,448,868 kiri=976,16,6,868 atas=976,16,448,6
  node tools/diff.mjs $a/blank2.png $b/blank2.png kosong=1050,212,300,118
done
```

Contoh dengan `openPage` dari `tools/cdp.mjs` untuk satu keadaan.

```js
const p = await openPage("https://reui.io/preview/base/sheet-3", {
  width: 1440, height: 900, scheme: "light", wait: 2100
})
try {
  await p.click({ x: 1100, y: 88 })
  await p.wait(700)
  await p.send("Input.insertText", { text: "cmd" })
  await p.wait(700)
  await p.screenshot("_research/qa/sheet-3/cmd.png")
} finally {
  await p.close()
}
```

- Titik uji meliputi tutup (1400,40), buka (720,450), pencarian (1100,88), baris pertama (1100,168), luar panel (500,200) dan roda gulir (1300,500) dengan deltaY 1000 lalu -1000. Pada 390 px gunakan (350,40) dan (195,450) untuk menutup dan membuka.
- Sorot selama 450 ms, tahan selama 80 dan 600 ms, lepas lalu tunggu 700 ms. Pindahkan ke (5,5) selama 450 ms. Urutan tombol ada di tabel Keyboard. Untuk memeriksa penyimpanan kueri, masukkan open lalu z, tekan Escape, pindahkan penunjuk dan buka kembali.
- Skrip `-score.py` mengukur perubahan dan kotak fokus. Skrip `-detail.py` mengukur bingkai dan pita. Untuk animasi, pasangkan waktu PNG dari `Page.screencastFrame` dengan `marks.txt`. Skrip `-time.py` menyimpan kotak perubahan, warna dan tepi setiap bingkai di `trace.txt`.

## Keterbatasan blok ini

- Selisih seluruh layar terbesar di 320×900, yaitu 0,0261 gelap dan 0,0196 terang. Perbedaan tersisa terutama pada huruf di baris dan tombol pintasan. Pada 1440×900 setelah gulir penuh, wilayah Messages (997,680,407,168) mencapai 0,1039 dan 0,0787. Penyebab perbedaan kecil pada pengecatan huruf belum dipastikan.
- Pada tema terang pita atas panel ponsel berbeda 0,0023 luma. Kedipan kursor dan fase transisi fokus memengaruhi sampel sesaat, termasuk selisih 1 px pada keys6 gelap.
- Selisih rentang perubahan setelah pemuatan mencapai 51 ms pada penutupan tema terang. Tepi panel hanya terbaca pada sebagian bingkai. Muat awal meliputi indikator situs acuan, dengan rentang perubahan 700 / 100 ms gelap dan 650 / 150 ms terang. Durasi muat komponen secara terpisah belum terukur.

- Kueri diuji dengan contoh di atas. Karakter non-Latin, semua kombinasi tombol, sentuhan layar dan pembaca layar belum diukur. Daftar menampilkan petunjuk dan tidak memasang pengendali global untuk perintah contoh.
- Semua nama perintah bersifat umum. Ikon pencarian dan tutup memakai Lucide. Tidak ada logo, nama pribadi atau foto yang perlu diganti.

## Memakai KeyboardShortcuts sebagai komponen

```tsx
import { KeyboardShortcuts } from "@/blocks/sheet-3"

export function Help() {
  return (
    <KeyboardShortcuts
      defaultOpen={false}
      title="Pintasan"
      trigger="Lihat pintasan"
      groups={[{
        title: "Navigasi",
        shortcuts: [{ label: "Buka kalender", keys: ["G", "then", "C"] }]
      }]}
    />
  )
}
```

Pasang `data-block="sheet-3"` pada elemen html dan kelas `dark` untuk tema gelap.

| Prop | Tipe | Fungsi |
|---|---|---|
| title | string | Judul panel |
| trigger | string | Teks tombol pembuka |
| defaultOpen | boolean | Terbuka saat dipasang, bawaan true |
| groups | ShortcutGroup[] | Kelompok, perintah dan urutan tombol. Gunakan then untuk langkah berurutan. |
| onOpenChange | (open: boolean) => void | Menerima perubahan status panel |

## Yang bisa dicoba

- Cari cmd, board atau open dan bandingkan kelompok yang tersisa.
- Masukkan zzzz, tutup dengan Escape, lalu buka kembali.
- Kosongkan pencarian, tekan Tab dan gulir hingga Messages.

## Berkas

- [Komponen](../src/blocks/sheet-3/index.tsx)
- [Daftar pintasan](../src/blocks/sheet-3/commands.ts)
- [Tema dan huruf](../src/blocks/sheet-3/shortcuts.css)
- [Galeri](../src/gallery/registry.ts)
