# Workflow Editor (`navbar-5`)

Bilah editor alur kerja dengan sakelar status, riwayat, Test Run dan menu tindakan di atas enam kartu kosong. Replika ini dibuat dari tangkapan dan rekaman layar [pratinjau publik](https://reui.io/preview/base/navbar-5) saja. Semua perbandingan menggunakan build produksi.

## Hasil pengukuran

Selisih luma absolut rata-rata seluruh jendela dari (0,0). Nilai nol berarti piksel sama pada presisi yang ditampilkan. Kolom dev menghitung piksel yang berbeda dari build pada ambang >0 dan >3 luma.

| Ukuran | Gelap | Terang | Dev gelap >0 / >3 | Dev terang >0 / >3 |
|---|---:|---:|---:|---:|
| 1920×900 | 0,0022 | 0,0011 | 0 / 0 | 0 / 0 |
| 1440×900 | 0,0017 | 0,0012 | 0 / 0 | 0 / 0 |
| 1024×900 | 0,0013 | 0,0013 | 0 / 0 | 0 / 0 |
| 768×900 | 0,0013 | 0,0013 | 0 / 0 | 0 / 0 |
| 700×900 | 0,0027 | 0,0013 | 0 / 0 | 0 / 0 |
| 640×900 | 0,0022 | 0,0013 | 0 / 0 | 0 / 0 |
| 639×900 | 0,0026 | 0,0018 | 0 / 0 | 0 / 0 |
| 480×900 | 0,0021 | 0,0020 | 0 / 0 | 0 / 0 |
| 390×900 | 0,0026 | 0,0019 | 0 / 0 | 0 / 0 |
| 320×900 | 0,0028 | 0,0028 | 0 / 0 | 0 / 0 |

Wilayah pada 1440×900. Kotak ditulis sebagai x,y,lebar,tinggi dalam piksel.

| Wilayah | Kotak | Gelap | Terang |
|---|---|---:|---:|
| Bilah | 0,0,1440,48 | 0,000 | 0,000 |
| Kembali | 16,10,28,28 | 0,000 | 0,000 |
| Workflows | 48,14,72,20 | 0,003 | 0,005 |
| Active | 1148,14,46,20 | 0,000 | 0,000 |
| Sakelar | 1201,17,24,14 | 0,000 | 0,030 |
| History | 1242,8,32,32 | 0,000 | 0,000 |
| Test Run | 1282,8,102,32 | 0,000 | 0,000 |
| Ikon uji | 1294,16,16,16 | 0,000 | 0,000 |
| Teks uji | 1315,12,60,24 | 0,000 | 0,000 |
| Titik tiga | 1392,8,32,32 | 0,000 | 0,000 |
| Garis | 0,47,1440,1 | 0,000 | 0,000 |
| Halaman | 0,48,1440,852 | 0,002 | 0,001 |
| Kartu | 16,64,459,258 | 0,002 | 0,002 |
| Isi kartu | 30,80,300,200 | 0,000 | 0,000 |
| Menu | 1231,47,194,131 | 0,000 | 0,001 |
| Ikon menu | 1242,54,16,116 | 0,000 | 0,000 |
| Label biasa | 1264,53,136,82 | 0,000 | 0,000 |
| Label hapus | 1264,145,136,28 | 0,001 | 0,001 |

Bilah setinggi 48 px dengan garis bawah di y=47. Kartu pertama dimulai di (16,64). Jarak antarkartu 16 px. Pada lebar 700 px kartu tersusun satu kolom dan hanya ikon yang terlihat di tombol uji. Pada 768 px ada tiga kolom, teks Test Run dan label Active. Di 390 px pusat sakelar berada di (227,24), tombol riwayat (272,24), uji (315,24) dan menu (358,24).

### Keadaan

Selisih perubahan terhadap gambar diam dipotong pada 24 luma per piksel. Untuk setiap petak 24×24, selisih itu dikurangi selisih gambar diam yang dipotong pada batas yang sama. Kolom terakhir menghitung keadaan yang memiliki setidaknya satu petak melewati ambang, untuk kedua tema sekaligus.

| Kelompok | Per tema | Maks. gelap | Maks. terang | >6 | >8 |
|---|---:|---:|---:|---:|---:|
| Kembali dan judul | 10 | 0,016 | 0,000 | 0 | 0 |
| Status | 10 | 0,000 | 0,000 | 0 | 0 |
| History dan Test Run | 10 | 0,000 | 0,005 | 0 | 0 |
| Menu dan tindakan | 21 | 0,005 | 0,007 | 0 | 0 |
| Keyboard | 32 | 0,005 | 0,007 | 0 | 0 |
| Ponsel | 7 | 0,005 | 0,007 | 0 | 0 |
| Mouse lalu keyboard | 2 | 0,000 | 0,000 | 0 | 0 |

Seluruh 184 keadaan berada di bawah kedua ambang. Maksimum gelap 0,016 pada petak (24,24) ketika Back ditekan selama 80 ms. Maksimum terang 0,007.

Bingkai luar selebar 4 px tanpa teks. Nilai tertinggi dari sorot, tekan pendek dan lama, lepas serta pindah keluar.

| Kontrol | Kotak | Gelap | Terang |
|---|---|---:|---:|
| Kembali | 16,10,28,28 | 0,0208 | 0,0000 |
| Sakelar | 1201,17,24,14 | 0,0000 | 0,0833 |
| History | 1242,8,32,32 | 0,0000 | 0,0089 |
| Test Run | 1282,8,102,32 | 0,0000 | 0,0000 |
| Titik tiga | 1392,8,32,32 | 0,0000 | 0,0000 |

Menu desktop (1231,47,194,131) dan ponsel (181,47,194,131). Setiap sel memuat luma seluruh kotak, pita kiri 6 px dan pita atas 6 px.

| Keadaan menu | Gelap | Terang |
|---|---|---|
| Klik | 0,000 / 0,001 / 0,000 | 0,001 / 0,005 / 0,006 |
| Export JSON | 0,0003 / 0,0013 / 0,0000 | 0,0008 / 0,0051 / 0,0060 |
| Duplicate | 0,0003 / 0,0013 / 0,0000 | 0,0008 / 0,0051 / 0,0060 |
| Share | 0,0003 / 0,0013 / 0,0000 | 0,0008 / 0,0051 / 0,0060 |
| Delete workflow | 0,0002 / 0,0013 / 0,0000 | 0,0008 / 0,0051 / 0,0060 |
| Ponsel | 0,0003 / 0,0000 / 0,0000 | 0,0009 / 0,0051 / 0,0060 |
| Ponsel dengan panah | 0,0003 / 0,0000 / 0,0000 | 0,0009 / 0,0051 / 0,0060 |

Klik Active atau sakelar mengubah status menjadi Inactive. Klik berikutnya mengaktifkan kembali. Back, Workflows, History dan Test Run tidak mengubah tampilan setelah penunjuk dijauhkan. Memilih salah satu dari empat tindakan menutup menu. Tidak ada dialog atau pemberitahuan tambahan pada sampel yang diambil.

### Waktu transisi

Rentang antara bingkai pertama dan terakhir dengan perubahan luma pada seluruh layar 1440×900, dalam ms. Setiap kolom menyatakan acuan / build. Nilai 0 berarti satu bingkai berubah. Tanda - berarti tidak ada perubahan terekam. Waktu tunggu jaringan sebelum perubahan pertama tidak dihitung.

| Peristiwa | Gelap | Terang |
|---|---:|---:|
| Muat awal | 550 / - | 617 / - |
| Sorot Back | 150 / 117 | 117 / 117 |
| Tekan Back | 166 / 167 | 100 / 100 |
| Lepas Back | 150 / 150 | 117 / 117 |
| Pindah ke sakelar | 150 / 133 | 134 / 100 |
| Nonaktifkan | 184 / 166 | 150 / 167 |
| Aktifkan | 183 / 167 | 183 / 167 |
| Sorot History | 167 / 133 | 117 / 117 |
| Tekan History | 167 / 150 | 166 / 150 |
| Lepas History | 167 / 150 | 167 / 150 |
| Sorot Test Run | 150 / 133 | 116 / 116 |
| Tekan Test Run | 166 / 150 | 167 / 150 |
| Lepas Test Run | 167 / 150 | 167 / 150 |
| Sorot menu | 167 / 133 | 134 / 133 |
| Buka menu | 116 / 100 | 117 / 100 |
| Sorot Export JSON | 150 / 150 | 116 / 117 |
| Sorot Duplicate | 0 / 0 | 0 / 0 |
| Sorot Share | 0 / 0 | 0 / 0 |
| Sorot Delete workflow | 0 / 0 | 0 / 0 |
| Escape | 84 / 83 | 83 / 84 |
| Keluar | - / - | - / - |

Pada titik (1204,24), waktu dari perubahan luma pertama hingga stabil dalam 1 tingkat dari warna akhir saat dimatikan adalah 83 / 84 ms gelap dan 84 / 83 ms terang. Saat diaktifkan kembali hasilnya 83 / 83 ms gelap dan 100 / 100 ms terang. Skrip `python $k-edge.py` juga menaksir pusat tombol dari kontras baris y=24, x=1201–1224. Warna tombol dan latar berubah bersamaan, sehingga taksiran kurva gerak bergantung pada kontras. Di tema terang kurva terdekat dari kandidat yang diuji adalah cubic-bezier(0.4,0,0.2,1) dengan galat RMS 0,24 / 0,24 px saat mati dan 0,38 / 0,33 px saat aktif. Di tema gelap hasil saat mati tidak konsisten, dengan galat 0,49 / 0,51 px.

### Keyboard

Urutan Tab melewati Back, sakelar, History, Test Run dan menu. Langkah keenam tidak menampilkan cincin. Tiga langkah selanjutnya mengulang dari awal. Pada lintasan kedua, Space mematikan lalu menyalakan sakelar. Enter pada pemicu masih memperlihatkan cincin. ArrowDown menampilkan Export JSON yang disorot, ArrowDown berikutnya memilih Duplicate dan ArrowUp kembali ke Export JSON. Escape kembali ke pemicu. Shift+Tab menuju Test Run. Lintasan lambat juga mencapai Share.

Kotak perubahan terhadap posisi diam memakai ambang >35 luma. Tanda - berarti tidak ada piksel di atas ambang itu. Semua 64 langkah keyboard dan 4 langkah campuran memiliki kotak yang sama pada acuan dan replika. Pada lintasan mixed, Escape setelah sorotan mouse tidak memberi cincin. Shift+Tab berikutnya menyorot pemicu.

| Langkah | Tombol | Gelap | Terang |
|---|---|---|---|
| tab1 | Tab | 13,7,34,34 | 13,7,34,34 |
| tab2 | Tab | 1198,14,30,20 | 1198,14,30,20 |
| tab3 | Tab | 1239,5,38,38 | 1239,5,38,38 |
| tab4 | Tab | 1279,5,108,38 | 1279,5,108,38 |
| tab5 | Tab | 1389,5,38,38 | 1389,5,38,38 |
| tab6 | Tab | - | - |
| tab7 | Tab | 13,7,34,34 | 13,7,34,34 |
| tab8 | Tab | 1198,14,30,20 | 1198,14,30,20 |
| tab9 | Tab | 1239,5,38,38 | 1239,5,38,38 |
| keys1 | Tab | 13,7,34,34 | 13,7,34,34 |
| keys2 | Tab | 1198,14,30,20 | 1198,14,30,20 |
| keys3 | Space | 1141,14,87,20 | 1141,14,87,20 |
| keys4 | Space | 1198,14,30,20 | 1198,14,30,20 |
| keys5 | Tab | 1239,5,38,38 | 1239,5,38,38 |
| keys6 | Tab | 1279,5,108,38 | 1279,5,108,38 |
| keys7 | Tab | 1389,5,38,38 | 1389,5,38,38 |
| keys8 | Enter | 1389,5,38,38 | 1389,5,38,38 |
| keys9 | ArrowDown | 1242,59,129,107 | 1234,59,188,119 |
| keys10 | ArrowDown | 1242,59,129,107 | 1234,59,188,119 |
| keys11 | ArrowUp | 1242,59,129,107 | 1234,59,188,119 |
| keys12 | Escape | 1389,5,38,38 | 1389,5,38,38 |
| keys13 | Shift+Tab | 1279,5,108,38 | 1279,5,108,38 |
| slow1 | Tab | 13,7,34,34 | 13,7,34,34 |
| slow2 | Tab | 1198,14,30,20 | 1198,14,30,20 |
| slow3 | Tab | 1239,5,38,38 | 1239,5,38,38 |
| slow4 | Tab | 1279,5,108,38 | 1279,5,108,38 |
| slow5 | Tab | 1389,5,38,38 | 1389,5,38,38 |
| slow6 | Enter | 1389,5,38,38 | 1389,5,38,38 |
| slow7 | ArrowDown | 1242,59,129,107 | 1234,59,188,119 |
| slow8 | ArrowDown | 1242,59,129,107 | 1234,59,188,119 |
| slow9 | ArrowDown | 1242,59,129,107 | 1234,59,188,119 |
| slow10 | Escape | 1389,5,38,38 | 1389,5,38,38 |
| mixed1 | Escape | - | - |
| mixed2 | Shift+Tab | 1389,5,38,38 | 1389,5,38,38 |

### Tipografi

Inter Variable. Ukuran dan tinggi baris dalam px, diukur pada komponen lokal.

| Teks | Ukuran | Bobot | Tinggi baris |
|---|---:|---:|---:|
| Workflows | 14 | 400 | 20 |
| Active | 14 | 500 | 20 |
| Test Run | 14 | 500 | 20 |
| Export JSON | 14 | 400 | 20 |
| Duplicate | 14 | 400 | 20 |
| Share | 14 | 400 | 20 |
| Delete workflow | 14 | 400 | 20 |

### Tema terang

Tabel di atas membandingkan kedua tema langsung dengan halaman publik pada skema warna yang sama. Gambar mini hanya digunakan untuk pemeriksaan awal.

| Permukaan | Titik | Gelap | Terang |
|---|---|---|---|
| Bilah | 250,20 | #0a0a0a | #ffffff |
| Halaman | 200,50 | #121212 | #ffffff |
| Kartu | 200,170 | #161616 | #fdfdfd |
| Garis | 250,47 | #222323 | #e5e5e5 |
| Sorotan History | 1250,14 | #181818 | #f5f5f5 |
| Test Run | 1310,15 | #e5e5e5 | #171717 |
| Sakelar aktif | 1219,24 | #171717 | #ffffff |
| Sakelar nonaktif | 1206,24 | #fafafa | #ffffff |
| Menu | 1400,82 | #171717 | #ffffff |

### Mengulang pengukuran

Skrip bantu dan tangkapan di `_research` hanya tersedia di ruang kerja lokal. Jalankan dari akar repositori saat dev di 5173 dan pratinjau build di 4173 aktif. Ambil acuan dengan peristiwa mouse dan keyboard saja.

```bash
id=navbar-5
k=_research/scripts/$id-assist
q=_research/qa/$id
r=_research/previews/$id
for t in dark light; do
  node $k-sizes.mjs ref $t
  node $k-all.mjs ref $t
  node $k-mixed.mjs ref $t
  node $k-phone.mjs $t
done
bash $k-film.sh ref
python $k-time.py ref
bash $k-release.sh
cat $q/{measure,regions,times,extra,fonts}
for t in dark light; do
  a=$r-$t
  b=$q/prod-$t
  for w in 1920 1440 1024 768 700 640 639 480 390 320; do
    node tools/diff.mjs $a/w$w.png $b/w$w.png seluruh=0,0,$w,900
    for n in 0 3; do
      node _research/scripts/mm-countdiff.mjs $q/dev-$t/w$w.png $b/w$w.png $n
    done
  done
  node tools/diff.mjs $a/w1440.png $b/w1440.png top=0,0,1440,48 back=16,10,28,28 title=48,14,72,20 label=1148,14,46,20 toggle=1201,17,24,14 history=1242,8,32,32 test=1282,8,102,32 play=1294,16,16,16 text=1315,12,60,24 menu=1392,8,32,32 line=0,47,1440,1 page=0,48,1440,852 card=16,64,459,258 fill=30,80,300,200
  node tools/diff.mjs $a/menu4.png $b/menu4.png popup=1231,47,194,131 left=1231,47,6,131 upper=1231,47,194,6 icons=1242,54,16,116 items=1264,53,136,82 delete=1264,145,136,28
done
```

Contoh membuka menu dengan `openPage` dari `tools/cdp.mjs`.

```js
const p = await openPage("https://reui.io/preview/base/navbar-5", {
  width: 1440, height: 900, scheme: "light", wait: 1800
})
try {
  await p.click({ x: 1408, y: 24 })
  await p.wait(700)
  await p.screenshot("_research/qa/navbar-5/open.png")
} finally {
  await p.close()
}
```

- Pada y=24 gunakan x=30, 80, 1170, 1213, 1258, 1330 dan 1408. Ambil sorotan sesudah 450 ms, tahan selama 80 dan 600 ms, lepas lalu tunggu 700 ms. Pindahkan ke (500,300) dan tunggu 450 ms.
- Setelah menu terbuka 500 ms, sorot x=1300 pada y=66, 94, 122 atau 159 selama 350 ms. Klik, lalu ambil gambar pada 700, 4500 dan 6500 ms. Untuk jalur campuran sorot Delete workflow selama 550 ms, tekan Escape lalu Shift+Tab. Pada ponsel klik sakelar dua kali, riwayat, uji dan menu, lalu ArrowDown dan Escape.
- Gunakan urutan tabel keyboard dengan jeda 220 ms untuk tab dan keys, 1000 ms untuk slow. Skrip `-score.py` menghitung kotak dan perubahan per petak. Skrip `-extra.py` membaca bingkai, pita dan warna.
- Skrip `-film.sh` menggunakan `Page.screencastFrame` setiap bingkai. Pasangkan `marks.txt` dengan nama PNG. Skrip `-time.py` menulis `trace.txt` berisi waktu relatif, kotak perubahan, luma di (1204,24) dan posisi tepi pada y=24. Pengukuran font dengan `-font.mjs` hanya memeriksa DOM lokal.

## Keterbatasan blok ini

- Selisih seluruh layar terbesar 0,0028 pada 320×900 di kedua tema. Di 1440×900 perbedaan tersisa di tepi kartu putus-putus (0,002 pada kartu pertama), huruf Workflows (0,003 / 0,005), sakelar terang (0,030) dan tepi menu (hingga 0,0060 pada pita atas). Penyebab perbedaan kecil dalam pengecatan tepi belum dipastikan.
- Jeda pengambilan bingkai memengaruhi hasil saat tombol ditekan. Bingkai sakelar terang mencapai 0,0833. Selisih rentang gerak terbesar sesudah pemuatan adalah 34 ms, termasuk saat sorotan berpindah ke History dalam tema gelap. Pembukaan menu berbeda 16 ms gelap dan 17 ms terang, penutupan berbeda 1 ms pada masing-masing tema.
- Pemuatan awal acuan mencakup indikator situs selama rentang perubahan 550 ms gelap dan 617 ms terang. Rekaman build tidak menangkap perubahan sebelum aksi pertama. Durasi muat awal kedua halaman tidak dapat dibandingkan langsung.

- Tidak ada nama orang, logo atau foto yang perlu diganti. Ikon berasal dari Lucide. Kartu kosong mengikuti tampilan acuan.
- Pengujian hanya mengamati hasil visual. Tidak ada verifikasi unduhan, eksekusi alur, duplikasi, berbagi atau penghapusan pada layanan acuan. Aplikasi pemakai menentukan efek tindakan melalui `onAction`. Status lokal kembali ke nilai awal ketika komponen dipasang ulang.
- Durasi masuk aplikasi terpisah dari pemuatan situs, kurva CSS asli, perilaku menggulir dan semua kombinasi tombol di luar lintasan di atas belum diukur.

## Memakai WorkflowEditor sebagai komponen

```tsx
import { WorkflowEditor } from "@/blocks/navbar-5"

export function Editor() {
  return (
    <WorkflowEditor
      title="Workflows"
      defaultActive={false}
      onActiveChange={value => console.log(value)}
      onAction={action => console.log(action)}
    />
  )
}
```

Pasang `data-block="navbar-5"` pada elemen html dan kelas `dark` untuk tema gelap.

| Prop | Tipe | Fungsi |
|---|---|---|
| title | string | Judul di samping panah, bawaan Workflows |
| defaultActive | boolean | Status awal, bawaan true |
| onActiveChange | (active: boolean) => void | Menerima status baru |
| onAction | (action: WorkflowAction) => void | Menerima back, history, test, export, duplicate, share atau delete |
| children | ReactNode | Isi halaman pengganti kartu kosong |

## Yang bisa dicoba

- Klik teks Active, lalu gunakan Space pada sakelar.
- Buka menu titik tiga dan sorot setiap tindakan. Bandingkan Escape sesudah sorotan mouse dan sesudah navigasi panah.
- Ubah lebar jendela antara 700 dan 768 px.

## Berkas

- [Komponen dan tipe](../src/blocks/navbar-5/index.tsx)
- [Warna kedua tema](../src/blocks/navbar-5/workflow.css)
- [Registrasi galeri](../src/gallery/registry.ts)
