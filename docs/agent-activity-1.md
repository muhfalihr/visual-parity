Approval Run Console menampilkan riwayat agen yang berhenti untuk meminta jawaban dan keputusan. Replika ini dibuat hanya dari tangkapan layar [pratinjau publik](https://reui.io/preview/base/agent-activity-1), termasuk bingkai rekaman interaksi. Semua pengukuran replika memakai build produksi.

## Hasil pengukuran

Diukur langsung terhadap pratinjau publik, pada hasil build, di kedua tema. Angka adalah selisih luma rata-rata (0 = identik). Halaman diam diambil saat agen menunggu jawaban, sekitar 8,5 detik sesudah halaman dimuat.

| Jendela | Gelap | Terang |
| --- | ---: | ---: |
| 1920×900 | 0.029 | 0.031 |
| 1440×900 | 0.039 | 0.041 |
| 1024×900 | 0.055 | 0.058 |
| 768×900 | 0.073 | 0.077 |
| 700×900 | 0.080 | 0.085 |
| 640×900 | 0.087 | 0.093 |
| 639×900 | 0.089 | 0.099 |
| 390×900 | 0.144 | 0.153 |

Wilayah pada 1440×900, halaman diam:

| Wilayah | Kotak x,y,lebar,tinggi | Gelap | Terang |
| --- | --- | ---: | ---: |
| Seluruh kartu | 431,63,578,500 | 0.174 | 0.185 |
| Judul | 449,77,188,20 | 1.098 | 1.808 |
| Lencana Needs you | 640,75,76,24 | 0.071 | 0.676 |
| Baris 1 | 473,118,260,20 | 0.008 | 0.004 |
| Baris 2, judul | 473,154,110,20 | 0.000 | 0.000 |
| Lencana Check | 588,153,50,22 | 0.121 | 0.024 |
| Catatan baris 2 | 473,176,280,20 | 0.000 | 0.000 |
| Baris 3 | 473,212,300,20 | 0.000 | 0.000 |
| Baris 4 | 473,248,290,20 | 0.001 | 0.000 |
| Durasi | 955,115,50,160 | 0.013 | 0.012 |
| Needs your answer | 473,287,300,20 | 0.033 | 0.016 |
| Pertanyaan | 473,309,465,20 | 0.003 | 0.003 |
| Isian | 473,341,518,32 | 0.161 | 0.173 |
| Tombol Send saja | 935,340,52,34 | 1.507 | 1.622 |
| Baris antrean 1 | 473,392,340,20 | 0.000 | 0.001 |
| Baris antrean 2, sesudah label | 505,428,240,20 | 0.000 | 0.000 |
| Lencana High impact | 905,426,90,24 | 0.721 | 1.624 |
| Baris antrean 3, sesudah label | 505,464,200,20 | 0.003 | 0.002 |
| Kaki | 445,534,160,20 | 0.000 | 0.000 |
| Kolom ikon | 447,115,20,360 | 0.048 | 0.049 |
| Sudut kartu | 431,63,16,16 | 0.052 | 0.043 |
| Garis atas panel, garis langkah aktif, sisi kiri | 450,109,540,1 · 450,276,540,1 · 431,80,1,460 | 0.000 | 0.000 |
| Label layanan yang diganti | 473,428,32,20 | 21.570 | 19.542 |

Kartu mulai di (432,64), lebarnya 576. Kepala setinggi 44 dan kaki 32. Baris biasa setinggi 36 dan baris bercatatan 58. Di bawah 640px, detail pindah ke bawah judul langkah. Di bawah 768px, tombol salin dan buka selalu terlihat.

### Keadaan

Pada 1440×900, 32 keadaan pointer dan klik serta 16 langkah Tab per tema dinilai sebagai perubahan terhadap halaman diam, per kotak 24px. Tidak ada yang melewati batas 8.

| Keadaan | Kotak terburuk, gelap / terang |
| --- | ---: |
| Menu disorot, terbuka, dan pilihannya disorot | 0.4 / 0.0 |
| File Paths dimatikan, baris disorot, tooltip, klik buka | 0.2 / 0.5 |
| Catatan, kerapatan, langkah dilipat | 1.6 / 1.5 |
| Pilihan menu diklik, menu tetap terbuka | 7.1 / 3.5 |
| Send disorot, jawaban diketik, Send kosong diklik, pertanyaan diklik | 2.6 / 2.1 |
| Persetujuan, sorot dan tekan keputusan, isian revisi, batal | 3.0 / 1.2 |
| Percobaan ulang, selesai, ditolak, direvisi | 2.5 / 2.6 |
| Dijeda, Resume disorot | 1.9 / 2.4 |
| Tab | 3.0 / 0.6 |

Angka 7.1 ada di tombol menu. Sesudah satu pilihan diklik, referensi menggambar tombolnya berlatar abu-abu; replika membiarkannya kosong. Bila pointer hanya dipindahkan ke pilihan, keduanya kosong dan sama.

| Isi yang muncul | Kotak | Gelap | Terang |
| --- | --- | ---: | ---: |
| Menu | 766,108,226,300 | 0.001 | 0.001 |
| Menu dengan Copied | 766,108,226,300 | 0.001 | 0.001 |
| Tooltip salin | 696,176,90,34 | 0.290 | 0.152 |
| Tooltip buka | 722,176,90,34 | 0.297 | 0.142 |
| Notifikasi buka | 542,24,356,37 | 0.000 | 0.001 |
| Persetujuan | 432,370,576,106 | 0.429 | 0.318 |
| Approve | 473,435,74,28 | 0.000 | 0.000 |
| Revise | 555,435,62,28 | 0.466 | 0.718 |
| Deny | 625,435,54,28 | 0.000 | 0.000 |
| Isian revisi, kosong | 470,430,524,40 | 0.548 | 0.635 |
| Isian revisi, terisi | 470,430,524,40 | 0.720 | 0.811 |
| Run complete | 432,536,576,60 | 0.003 | 0.006 |
| Daftar dengan catatan | 465,115,542,180 | 0.003 | 0.002 |
| Baris langkah yang dilipat | 432,112,576,44 | 0.078 | 0.100 |

### Waktu transisi

Gerak notifikasi direkam di kedua halaman, dari klik buka sampai hilang. Posisi dan kepekatannya sama di tiap frame, paling jauh beda 1px:

- masuk dari atas selama 400ms, berhenti 24px dari tepi jendela;
- bertahan sampai 4 detik sejak muncul;
- naik lagi, dan hilang 200ms sesudah mulai naik.

Tiap langkah simulasi berlangsung 2,6 detik. Angka itu, putaran indikator, dan kilau teks aktif tidak diubah dan tidak direkam ulang. Sorot tombol dan buka-tutup menu memakai transisi bawaan komponennya.

### Keyboard

Saat pertanyaan muncul, isian mendapat fokus. Tab menuju Send, keluar dari kartu, lalu kembali ke menu, tombol salin dan buka tiap baris dari atas ke bawah, isian, dan Send lagi. Saat persetujuan muncul, Tab berjalan ke Approve, Revise, lalu Deny (kotak 465,428,230,42: 0.084 gelap, paling tinggi 0.135 terang).

Klik di mana pun di dalam kotak isian, juga di Send yang belum aktif, memindahkan fokus ke isian. Send yang belum aktif tidak mengirim jawaban.

### Tipografi

Teksnya Inter dan detailnya huruf mono bawaan sistem (Consolas di mesin pengukur). Notifikasi memakai huruf antarmuka sistem (Segoe UI). Versi pertama blok ini memakai Geist dan Geist Mono dengan ukuran pecahan, dan kotak teksnya berhenti di 8–18.

| Bagian | Ukuran px | Bobot | Tinggi baris px |
| --- | ---: | ---: | ---: |
| Judul | 14 | 600 | 20 |
| Lencana | 12 | 400 | 20 |
| Langkah selesai dan antrean | 13 | 400 | 20 |
| Langkah aktif, Run complete, Finished | 13 | 500 | 20 |
| Catatan, ringkasan | 12 | 400 | 20 |
| Detail dan label layanan | 12 mono | 400 | 16 |
| Pertanyaan, isian, Send | 14 | 400 | 20 |
| Tombol keputusan, Pause | 12,8 | 500 | bawaan |
| Durasi, kaki, ringkasan, hitungan | 12, angka selebar sama | 400 | 20, kaki 16 |
| Pilihan menu | 14 | bawaan | 20 |
| Notifikasi | 14 sistem | 500 | 19 |

Di bawah 640px isian memakai 16px dan langkah antrean setinggi 19,5px.

### Model datanya

Durasi diambil dari baris yang tampak saat pertanyaan, persetujuan dan hasil akhir. Langkah awal tercatat 8, 3, 6 dan 12 detik sehingga pertanyaan menunjukkan 0:29. Penyuntingan menambah 9 detik. Approve diikuti kegagalan 30 detik, pemulihan 6 detik dan pembuatan tiket 2 detik. Hasilnya 10 langkah dalam 1:16. Deny dan revisi yang dikirim melewati perubahan kapasitas sehingga hasilnya 9 langkah dalam 0:40. Penghitung waktu tidak memasukkan waktu berpikir pengguna. Tidak ada operasi terhadap layanan produksi.

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya. Angkanya ada di tabel-tabel di atas. Isi lencana di tema terang berbeda satu tingkat warna dari referensi.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori. Ambil sendiri dari `reui.io/preview/base/agent-activity-1`, 8,5 detik setelah halaman dimuat. Untuk tema, ikuti [langkah 7 QA visual](../README.md#qa-visual). Lalu nilai dengan kotak dari tabel:

```bash
node tools/diff.mjs referensi.png replika.png judul=449,77,188,20 baris1=473,118,260,20 tanya=473,309,465,20 isian=473,341,518,32 kaki=445,534,160,20 menu=766,108,226,300
```

```js
import { openPage } from "./tools/cdp.mjs"
const page = await openPage("https://reui.io/preview/base/agent-activity-1", { width: 1440, height: 900, wait: 8500 })
await page.click({ x: 700, y: 357 })
await page.send("Input.insertText", { text: "Both" })
await page.click({ x: 963, y: 357 })   // Send
await page.wait(2400)
await page.screenshot("referensi-persetujuan.png")
await page.close()
```

- Titik kontrol: Menu (977,87); pilihannya di x=835 dengan y=151, 179, 207, 268, 296, 357, 386. Approve (510,449), Revise (586,449), Deny (652,449). Kirim revisi (963,451), batal (900,451). Pause dan Resume (952,459) selama langkah ketiga.
- Baris ketiga (545,223), salin (738,223), buka (764,223). Tunggu 450 ms untuk sorot dan 700 ms untuk klik.
- Hasil akhir sesudah Approve: tunggu 11,5 detik. Sesudah Deny atau revisi: 3,5 detik.
- Gambar jeda harus diambil pada persen yang sama di kedua halaman.
- Sebagian tangkapan memuat kartu dua kali. Pastikan bagian bawahnya hanya berisi latar, dan ulangi bila tidak.

## Keterbatasan blok ini

- **Langkahnya masih contoh.** Daftar langkah, durasi, dan hasilnya ada di `model.ts`, dan pengatur waktunya ada di dalam komponen. Dari luar hanya judul dan sebagian teks contoh yang bisa diganti. Pause, Resume, dan Restart tidak memberi tahu kode pemakainya.
- **Isi yang diganti.** Label layanan menjadi `ops` dan `issues`, dan tiket menjadi `LAB-482`.
- **Judul (1.098 / 1.808), Send (1.507 / 1.622), dan lencana High impact (0.721 / 1.624)** masih berbeda tipis di tepi hurufnya.
- **Tombol menu** tetap kosong sesudah satu pilihan diklik, sedangkan di referensi berlatar abu-abu.
- Keadaan, keyboard, dan gerak diukur pada 1440×900 saja. Enter, Space, dan panah tidak diuji ulang setelah hurufnya diganti.
- Isi papan klip dan tujuan tautan di referensi tidak diperiksa. Tombol buka hanya menampilkan notifikasi.

## Memakai ApprovalRunConsole sebagai komponen

```tsx
import { ApprovalRunConsole } from "@/blocks/agent-activity-1"

export function Demo() {
  return (
    <ApprovalRunConsole
      title="Review webhook retries"
      data={{ service: "billing-worker", issue: "LAB-620" }}
      onDecision={(decision, answer, revision) => {
        console.log({ decision, answer, revision })
      }}
    />
  )
}
```

Pasang `data-block="agent-activity-1"` di elemen html, lalu kelas `dark` untuk tema gelap. Galeri melakukannya saat rute dibuka.

| Prop opsional | Fungsi |
| --- | --- |
| `title` | Judul kartu dan ringkasan yang disalin. |
| `data` | Mengganti sebagian isi contoh melalui event, link, test, file, question, impact, service atau issue. |
| `onDecision` | Menerima keputusan approve, revise atau deny, jawaban awal dan teks revisi. Teks revisi kosong untuk approve dan deny. |

## Yang bisa dicoba

- Tekan Pause lalu Resume. Saat pertanyaan muncul, ketik Both dan pilih Send.
- Pilih Approve untuk melihat kegagalan dan pemulihan. Ulangi lewat Restart Run, pilih Revise lalu Cancel atau kirim revisi. Coba Deny untuk melihat langkah yang dilewati.
- Aktifkan Step Notes, sembunyikan File Paths, lipat langkah selesai, ubah kerapatan dan salin ringkasan.

## Berkas

- [Komponen dan alur interaksi](../src/blocks/agent-activity-1/index.tsx)
- [Model simulasi](../src/blocks/agent-activity-1/model.ts)
- [Menu dan aksi baris](../src/blocks/agent-activity-1/actions.tsx)
- [Warna, notifikasi, dan animasi](../src/blocks/agent-activity-1/console.css)
- [Registrasi galeri](../src/gallery/registry.ts)
