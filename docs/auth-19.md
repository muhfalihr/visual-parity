# Auth — Invite-Only Sign-In (`auth-19`)

Replika #5, blok pertama dari [antrean proyek dashboard](../README.md#antrean): halaman masuk workspace berbasis undangan. Di atas: logo, nama merek, dan tautan minta undangan. Di tengah: kartu berisi judul, dua tombol penyedia login, pemisah bertuliskan `or`, kolom email kerja, dan tombol kirim tautan masuk. Di bawah kartu: catatan persetujuan syarat.

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur langsung terhadap pratinjau publik, pada hasil build, di kedua tema. Angka adalah selisih luma rata-rata (0 = identik).

| Ukuran | Gelap | Terang | Tanpa isi yang diganti, kedua tema |
| --- | ---: | ---: | ---: |
| 1920×1200 | 0.140 | 0.126 | 0.000 |
| 1440×900 | 0.248 | 0.223 | 0.000 |
| 1024×768 | 0.409 | 0.368 | 0.000 |
| 768×1024 | 0.409 | 0.368 | 0.000 |
| 767×900 | 0.457 | 0.411 | 0.000 |
| 640×900 | 0.558 | 0.502 | 0.000 |
| 639×900 | 0.549 | 0.493 | 0.000 |
| 390×844 | 0.977 | 0.879 | 0.000 |

Isi yang diganti adalah logo, nama merek, dua logo penyedia, dan baris catatan kaki, yang memuat nama itu. Di luar kotak-kotak itu halamannya 0.000 di semua ukuran.

| Wilayah, 1440×900 | Gelap | Terang |
| --- | ---: | ---: |
| Pertanyaan di header | 0.004 | 0.003 |
| `Request invite` | 0.000 | 0.000 |
| Judul `Welcome back` | 0.000 | 0.000 |
| Deskripsi | 0.003 | 0.001 |
| Bingkai kedua tombol penyedia | 0.000 | 0.000 |
| Label kedua tombol penyedia | 0.000 | 0.000 |
| Pemisah dengan kata `or` | 0.004 | 0.001 |
| Label `Work email` | 0.000 | 0.000 |
| Kolom email (bingkai, ikon, teksnya) | 0.000 | 0.000 |
| Tombol `Continue with email` | 0.000 | 0.000 |
| Ring kartu, atas | 0.000 | 0.002 |
| Ring kartu, kiri | 0.000 | 0.000 |
| Nama merek, dengan huruf aslinya | 0.000 | 0.000 |
| Catatan kaki, dengan huruf aslinya | 0.079 | 0.064 |

Dua baris terakhir hanya menguji hurufnya: nama di referensi dipasang sementara di halaman uji lewat skrip, tidak di kode. Dengan nama fiktif `Acme` kalimat catatan kaki lebih lebar, jadi kata-katanya bergeser 2–3px ke kedua sisi.

Header setinggi 80px (72px di bawah 640px) dengan jarak tepi 40px mulai 1024px, 32px mulai 640px, dan 20px di bawahnya; petak logo 32px beradius 10px. Kartu 416px lebar dan 435px tinggi (350×423 di 390px), beradius 14px dengan ring 1px, berisi 36px kiri-kanan mulai 640px dan 28px di bawahnya. Di dalamnya dari atas: judul (kotak baris 32px), deskripsi dua baris (20px per baris), 44px, dua tombol 344×32px dengan jarak 12px, 31px, pemisah 1px dengan `or` di tengahnya, 32px, label (kotak baris 14px), 8px, kolom email 32px, 20px, tombol primer 32px. Catatan kaki 24px di bawah kartu, rata tengah. Di layar 360px dan 320px kalimatnya menjadi dua baris dan `Privacy Policy` tidak terpecah, sama seperti di referensi.

### Keadaan

Keadaan ditangkap pada 1440×900 di kedua tema dan dinilai sebagai perubahan terhadap halaman diam, per kotak 24px. Empat belas keadaan pointer dan klik serta lima langkah `Tab` pertama dibandingkan. Kotak terburuknya 0.1, jauh di bawah batas 8.

Yang dibandingkan: pointer di atas tiap kontrol, dua tombol ditahan, klik pada label, kolom, tombol penyedia, dan tombol kirim, kolom yang terisi, dan kolom terisi yang dikirim.

Dua tautan di catatan kaki dinilai terpisah, dengan huruf aslinya di halaman uji, sebagai selisih seluruh baris catatan:

| Keadaan | Gelap | Terang |
| --- | ---: | ---: |
| Diam | 0.079 | 0.064 |
| Pointer di `Terms` | 0.079 | 0.064 |
| Pointer di `Privacy Policy` | 0.079 | 0.064 |
| Tab 6: `Terms` | 0.173 | 0.064 |
| Tab 7: `Privacy Policy` | 0.262 | 0.078 |

- **Disentuh**, isi tombol penyedia dan tombol primer berubah, `Request invite` mendapat garis bawah, dan dua tautan di catatan kaki meredup ke warna primer.
- **Ditahan**, label tombol turun 1px.
- **Fokus keyboard**: tombol dan kolom email mendapat ring 3px setengah tembus dengan garis 1px berwarna ring. `Terms` dan `Privacy Policy` mendapat *outline* 2px yang menggantikan garis bawahnya.
- **Urutan `Tab`**: `Request invite`, tombol penyedia pertama, kedua, kolom email, tombol kirim, `Terms`, `Privacy Policy`.
- **Mengirim kolom kosong** memunculkan peringatan bawaan peramban (`Please fill out this field.`) di keduanya. Dengan kolom terisi tidak muncul apa pun selain isi tombol yang berubah seperti saat disentuh.

Gerak warnanya direkam di tema gelap: pointer ke tombol penyedia, ke tombol kirim, ke `Request invite`, lalu pergi. Jumlah piksel yang berubah sama di setiap frame kedua rekaman. Itu transisi 150ms bawaan `Button`; garis bawah `Request invite` muncul tanpa transisi.

### Tipografi

Semua teks memakai Inter. Versi pertama blok ini memakai Geist dengan ukuran pecahan (24.6px, 14.66px, 14.25px, 12.625px, 12.375px), dan kotak teksnya waktu itu berhenti di 3–11.

| Teks | Ukuran | Bobot | Lain-lain |
| --- | --- | --- | --- |
| Judul | 24px | 600 | jarak huruf −0.025em, tinggi baris 32px |
| Deskripsi, pertanyaan di header | 14px | 400 | tinggi baris 20px |
| `Request invite`, label tombol | 14px | 500 | tinggi baris 20px |
| Label `Work email` | 14px | 500 | tinggi baris 14px |
| Teks dan placeholder kolom email | 14px (16px di bawah 768px) | 400 | |
| `or` | 12px | 400 | tinggi baris 16px, setengah piksel di bawah tengah garis |
| Catatan kaki | 12px | 400 | tinggi baris 20px; tautannya warna teks, garis bawah berjarak 4px |
| Nama merek | 15px | 500 | namanya diganti |

### Tema terang

Pratinjau publik ikut skema warna sistem, jadi tema terang diukur langsung terhadapnya. Angkanya ada di tabel-tabel di atas. Kedua tema memakai warna netral bawaan shadcn/ui.

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari `reui.io/preview/base/auth-19` pada ukuran-ukuran di atas. Untuk tema, ikuti [langkah 7 QA visual](../README.md#qa-visual) dan tunggu 3,5 detik.

```bash
node tools/diff.mjs referensi-1440x900.png replika-1440x900.png tanya=1100,28,190,26 invite=1290,28,110,26 judul=540,286,200,34 deskripsi=540,322,360,44 penyedia1=546,404,88,40 penyedia1-label=656,404,240,40 penyedia2=546,448,88,40 penyedia2-label=656,448,240,40 pemisah=546,502,346,24 label=546,542,120,22 kolom=546,566,346,38 kirim=546,620,346,34 ring-atas=500,246,440,6 ring-kiri=508,300,4,120
```

Kolom "tanpa isi yang diganti" meninggalkan kotak-kotak berikut, ditulis `x,y,lebar,tinggi`. Pada 1440×900: `0,0,140,72` (logo dan nama), `630,406,24,78` (logo penyedia), `0,707,1440,26` (catatan kaki). Mulai lebar 640px dua kotak terakhir bergeser mengikuti tengah jendela, dan lebar kotak pertama adalah jarak tepi header ditambah 100px. Pada 390×844: `0,0,120,72`, `108,370,24,80`, `0,669,390,26`.

Keadaan ditangkap dengan mengirim event yang sama ke kedua halaman:

```js
import { openPage } from "./tools/cdp.mjs";
const page = await openPage("https://reui.io/preview/base/auth-19", { width: 1440, height: 900, wait: 2500 });
await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 719, y: 423 });   // pointer di atas tombol penyedia pertama
await page.wait(450);
await page.screenshot("referensi-hover-penyedia1.png");
await page.close();   // ulangi dengan type: "mousePressed" untuk ditahan, page.key("Tab") untuk fokus keyboard,
                      // page.click({ x: 719, y: 586 }) lalu page.send("Input.insertText", { text: "…" }) untuk kolom terisi
```

Pusat kontrol pada 1440×900: `Request invite` (1351, 41), tombol penyedia (719, 423) dan (719, 467), kolom email (719, 586), tombol kirim (719, 637), `Terms` (764, 721), `Privacy Policy` (850, 721).

## Keterbatasan blok ini

- **Ada isi yang sengaja diganti.** Petak logo memakai `BoltIcon` dan nama fiktif `Acme`; logo Google dan GitHub diganti ikon netral Lucide (`Globe`, `CodeXml`) di kotak 16px yang sama. Seluruh sisa selisih halaman berasal dari situ.
- **Catatan kaki tidak sampai 0.000** walau memakai huruf aslinya: 0.06–0.08 saat diam, paling tinggi 0.262 saat `Privacy Policy` terfokus di tema gelap.
- **Catatan kaki boleh 4px lebih lebar dari kartu di tiap sisi.** Tanpa itu kalimat dengan nama `Acme` patah menjadi dua baris di 390px, sedangkan di referensi satu baris.
- **Tidak ada keadaan setelah mengirim.** Pratinjau tidak menunjukkan perubahan setelah alamat dikirim, jadi replika hanya melaporkan lewat `onSignIn`.
- **`Request invite` dibuat tombol, bukan jangkar**, karena di pratinjau tidak terlihat ke mana ia menuju; dua tautan di catatan kaki adalah jangkar dengan `href` (bawaan `#terms` dan `#privacy`) yang kliknya dicegah dan dilaporkan lewat `onSignIn`.
- **Fokus keyboard dan keadaan pointer hanya diukur pada 1440×900.**

## Memakai halaman sebagai komponen

```tsx
import { WorkspaceSignIn } from "@/blocks/auth-19"

<WorkspaceSignIn
  brand="Acme"
  providers={[
    { id: "google", label: "Continue with Google", icon: GlobeIcon },
  ]}
  onSignIn={(target) => {
    if (target.kind === "email") sendSignInLink(target.email)
    else if (target.kind === "provider") redirectToProvider(target.provider)
  }}
/>
```

| Prop | Kegunaan |
| --- | --- |
| `brand` | nama di samping petak logo di header dan di dalam kalimat catatan kaki (bawaan `Acme`) |
| `title`, `description` | judul kartu dan kalimat di bawahnya |
| `providers` | tombol penyedia dari atas ke bawah: `id`, `label` utuh, dan `icon` (Lucide) sebelum labelnya |
| `emailLabel`, `emailPlaceholder`, `submitLabel` | label kolom, placeholder-nya, dan tulisan tombol kirim |
| `dividerLabel` | kata di tengah pemisah |
| `invitePrompt`, `inviteAction` | pertanyaan dan tautan di kanan header; pertanyaannya tersembunyi di bawah 640px |
| `termsLabel`, `privacyLabel` | tulisan kedua tautan di catatan kaki |
| `termsHref`, `privacyHref` | `href` kedua jangkar itu; kliknya tetap dilaporkan lewat `onSignIn` dan tidak menavigasi |
| `onSignIn` | dipanggil dengan `{ kind: "provider", provider }`, `{ kind: "email", email }`, atau `{ kind: "invite" | "terms" | "privacy" }` |

Isi kolom email disimpan komponen sendiri; kolomnya wajib diisi dan bertipe `email`, jadi peramban memeriksa alamatnya sebelum `onSignIn` terpanggil. Tidak ada yang ditulis ke `localStorage`.

Token warnanya ada di [`sign-in.css`](../src/blocks/auth-19/sign-in.css), terbatas pada `html[data-block="auth-19"]`.

## Yang bisa dicoba

- Tekan `Tab` tujuh kali: ring fokus pindah dari `Request invite` ke `Privacy Policy`; di `Terms` garis bawahnya digantikan garis luar.
- Arahkan kursor ke `Request invite`: garis bawah muncul. Ke `Terms`: tulisannya meredup. Ke tombol: latarnya berubah dalam 150ms, dan saat ditahan labelnya turun 1px.
- Tekan `Continue with email` saat kolomnya kosong: peramban meminta kolom itu diisi.
- Ketik alamat di kolom email lalu tekan `Enter`: tidak ada yang berubah di halaman, seperti di pratinjau; pasang `onSignIn` untuk menerima alamatnya.
- Perkecil jendela: di bawah 1024px tepi header 32px, di bawah 768px teks kolom email lebih besar, di bawah 640px pertanyaan di header hilang dan kartu memakai tepi halaman dengan isi 28px.
- Buka `?theme=light#/auth-19` untuk tema terang.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/auth-19/index.tsx) | `WorkspaceSignIn`: header, kartu dengan tombol penyedia, pemisah, formulir email, catatan kaki |
| [`sign-in.css`](../src/blocks/auth-19/sign-in.css) | token blok untuk kedua tema, terbatas pada `html[data-block="auth-19"]` |
