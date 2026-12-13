# Live Run Feed (`agent-activity-2`)

**Draf.** [Pratinjau langsung](https://reui.io/preview/base/agent-activity-2) belum berhasil ditangkap. Acuan yang tersedia hanya thumbnail publik [gelap](https://reui.io/thumbnails/blocks/agent-activity-2-dark.webp) dan [terang](https://reui.io/thumbnails/blocks/agent-activity-2-light.webp) saat selesai.

## Pemeriksaan warna

Sampel satu piksel pada thumbnail dibandingkan dengan nilai token dari CSS produksi. Kolom warna memuat nilai yang sama di kedua sumber. Pemeriksaan ini tidak mengukur hasil komposisi peramban atau selisih luma gambar.

| Bidang | x,y,w,h thumbnail | Token | Gelap | Terang |
| --- | --- | --- | --- | --- |
| Halaman | 100,100,1,1 | `--background` | #111111 | #ffffff |
| Log | 620,140,1,1 | `--card` | #171717 | #ffffff |
| Kaki | 560,369,1,1 | `--feed-footer` | #1e1e1e | #fafafa |

Unduh kedua thumbnail dengan nama aslinya, lalu jalankan dari akar proyek.

```bash
npm run build
for theme in dark light; do
  node tools/read-image.mjs agent-activity-2-$theme.webp $theme.png
  node tools/png.mjs sample $theme.png 100,100 620,140 560,369
done
grep -oE 'html(\.dark)?\[data-block=agent-activity-2\]\{[^}]+\}' dist/assets/*.css
```

## Memakai komponen

```tsx
import { LiveRunFeed } from "@/blocks/agent-activity-2"

<LiveRunFeed title="Check queue" author="Mira Lin" started="09:15" />
```

[`LiveRunFeedProps`](../src/blocks/agent-activity-2/index.tsx) juga menerima `steps` dan `summary`. Tiap langkah memuat ikon Lucide, label, detail, durasi milidetik dan tag opsional. Ringkasan berkas dan alat dipasok terpisah. Durasi total dijumlahkan dari langkah selesai.

## Keterbatasan

Nama dan avatar diganti nama fiktif dan inisial. Contoh berkas, kode tiket dan tag integrasi diganti. Pengaruhnya pada lebar teks belum diukur. Menu, pemutaran ulang menurut durasi langkah dan pembatalan merupakan simulasi lokal. Perintah dalam log hanya teks.

Belum tersedia skor halaman lintas ukuran, header, log, footer, area tanpa teks, perubahan pointer dan keyboard, lintasan animasi atau perbandingan build dengan server pengembangan. Tipografi, ikon, radius dan tata letak sempit masih perkiraan. Ikuti [QA visual](../README.md#qa-visual) setelah tangkapan langsung tersedia.
