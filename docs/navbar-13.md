# Navbar — Editor Action Bar (`navbar-13`)

Replika Prioritas #3: bilah aksi editor. Dari kiri: tombol tutup, pemisah tegak, judul dokumen; di ujung kanan `Send feedback`, `Collapse preview`, dan `Submit invoice`; di bawahnya area isi dengan ring tipis.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur langsung terhadap pratinjau publik, pada hasil build, di kedua tema. Angka adalah selisih luma rata-rata (0 = identik).

Seluruh gambar bernilai **0.000 di delapan ukuran dan kedua tema**: 1920×1200, 1440×900, 1024×768, 768×1024, 767×900, 640×900, 639×900, dan 390×844.

| Wilayah, 1440×900 | Gelap | Terang |
| --- | ---: | ---: |
| Bar (48px, dengan garis bawahnya) | 0.001 | 0.000 |
| Tombol tutup | 0.000 | 0.000 |
| Pemisah tegak | 0.000 | 0.000 |
| Judul | 0.000 | 0.000 |
| `Send feedback` | 0.007 | 0.002 |
| `Collapse preview` | 0.014 | 0.000 |
| `Submit invoice` | 0.000 | 0.000 |
| Kartu isi dengan ring dan sudutnya | 0.000 | 0.000 |
| Teks contoh `Content area` | 0.000 | 0.000 |

Tata letak yang terukur: bar 48px dengan garis bawah 1px, jarak 8px di kiri dan 16px di kanan; tombol setinggi 32px dengan jarak 8px antar aksi; tombol bertuliskan beradius 10px, tombol tutup yang persegi beradius 8px; kartu isi 16px dari tepi, beradius 14px, dengan ring 1px di luarnya. `Collapse preview` baru muncul pada lebar 640px dan `Send feedback` pada 768px.

### Keadaan

Dua puluh keadaan per tema dibandingkan pada 1440×900, dan bar-nya bernilai paling tinggi 0.001 di semuanya: pointer di atas keempat tombol, keempatnya ditahan, keempatnya diklik, `Show preview` dan `Sent for review` sesudah pointer pergi, `Collapse preview` yang dikembalikan, dan lima langkah `Tab`.

- Tombol yang ditahan turun 1px.
- `Collapse preview` berganti menjadi `Show preview` dan kembali lagi bila diklik dua kali. `Submit invoice` menjadi `Sent for review` dan nonaktif, tetapi tetap merespons pointer.
- `Tab` berjalan dari tombol tutup ke `Submit invoice`. Di tema gelap garis `Collapse preview` tidak berubah saat mendapat fokus, hanya dikelilingi ring.

Warna tombol berganti dalam empat sampai lima frame di keduanya, direkam di tema gelap.

### Tipografi

Semua teks memakai Inter, tinggi baris 20px. Versi pertama blok ini memakai Geist dengan ukuran pecahan (14.28px, 16.5px, 14.19px); kotak teksnya waktu itu berhenti di 1.1–3.7.

| Teks | Ukuran | Bobot |
| --- | --- | --- |
| Ketiga label aksi | 14px | 500 |
| Judul dokumen | 16px | 500 |
| Teks contoh di area isi | 14px | 400 |

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya. Angkanya ada di tabel di atas. Warnanya warna netral bawaan shadcn/ui, kecuali tinta ikon tutup dan dua tombol di tengah: hitam penuh di tema terang dan putih penuh di tema gelap, satu tingkat lebih kuat daripada judul.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari `reui.io/preview/base/navbar-13` pada ukuran-ukuran di atas. Untuk tema, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 3,5 detik.

```bash
node tools/diff.mjs referensi-1440x900.png replika-1440x900.png bar=0,0,1440,48 tutup=8,8,32,32 pemisah=44,8,9,32 judul=60,8,120,32 send=1006,8,146,32 lipat=1159,8,138,32 kirim=1304,8,121,32 kartu=15,63,1410,822 contoh=640,444,160,30
```

Keadaan ditangkap dengan mengirim event yang sama ke kedua halaman:

```js
import { openPage } from "./tools/cdp.mjs";
const page = await openPage("https://reui.io/preview/base/navbar-13", { width: 1440, height: 900, wait: 2500 });
await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1079, y: 24 });   // pointer di atas Send feedback
await page.wait(450);
await page.screenshot("referensi-hover-send.png");
await page.close();   // ulangi dengan click({ x, y }) untuk ditekan dan page.key("Tab") untuk fokus keyboard
```

Pusat keempat tombol pada 1440×900: (24, 24), (1079, 24), (1227, 24), (1364, 24). Semua keadaan dinilai dengan wilayah `bar`.

## Keterbatasan blok ini

- **`Collapse preview` bernilai 0.014 di tema gelap**, sisa beberapa tingkat luma di tepi tombolnya. Garis dan latarnya lapisan tembus pandang; cat pekat lebih jauh dari referensi.
- **Keadaan tanpa referensi**: apa yang terjadi setelah tombol tutup, `Send feedback`, dan `Submit invoice` ditekan tidak kelihatan di pratinjau, jadi ketiganya hanya melaporkan lewat `onClose`, `onSendFeedback`, dan `onSubmit`.
- **Nama tombol tutup untuk pembaca layar (`Close`) adalah pilihan sendiri**: tombol itu hanya berikon.

## Memakai bar sebagai komponen

```tsx
import { EditorActionBar } from "@/blocks/navbar-13"

<EditorActionBar title="Invoice draft" onTogglePreview={(hidden) => setPreviewHidden(hidden)}>
  {/* isi halaman editor, misalnya pratinjau dokumen */}
</EditorActionBar>
```

Tanpa `children`, area isinya menampilkan teks contoh `Content area` seperti di referensi.

| Prop | Kegunaan |
| --- | --- |
| `title` | judul dokumen setelah tombol tutup; dipotong dengan elipsis bila tidak muat |
| `children` | isi area di bawah bar |
| `labels` | mengganti sebagian atau seluruh kata bar (`close`, `feedback`, `collapse`, `show`, `submit`, `sent`) |
| `previewHidden`, `onTogglePreview` | keadaan terbuka pratinjau; tanpa `previewHidden` bar menyimpannya sendiri, dan tombolnya berbalik antara `Collapse preview` dan `Show preview` |
| `sent`, `onSubmit` | keadaan terkirim; tanpa `sent` bar menyimpannya sendiri, dan tombolnya berubah menjadi `Sent for review` yang nonaktif |
| `onSendFeedback`, `onClose` | dipanggil saat tombolnya ditekan |

Token warnanya ada di [`action-bar.css`](../src/blocks/navbar-13/action-bar.css), terbatas pada `html[data-block="navbar-13"]`.

## Yang bisa dicoba

- Arahkan kursor ke keempat tombol, lalu tekan `Tab` empat kali: ring fokus keyboard pindah dari tombol tutup ke `Submit invoice`.
- Klik `Collapse preview`: labelnya berubah menjadi `Show preview`. Klik `Submit invoice`: labelnya berubah menjadi `Sent for review` dan tombol itu tidak bisa ditekan lagi, tetapi tetap menyala saat disentuh.
- Perkecil jendela: di bawah 768px `Send feedback` hilang, di bawah 640px `Collapse preview` juga, dan tinggal `Submit invoice`.
- Buka `?theme=light#/navbar-13` untuk tema terang, dan beri `title` yang panjang untuk melihat elipsisnya.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/navbar-13/index.tsx) | `EditorActionBar`: bar, keempat tombol, area isi |
| [`action-bar.css`](../src/blocks/navbar-13/action-bar.css) | token blok untuk kedua tema, terbatas pada `html[data-block="navbar-13"]` |
