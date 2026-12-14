# Dashboard — Voice Agent Calls (`dashboard-4`)

Replika #5 dari antrean yang lama: dasbor panggilan agen suara. Dari atas: judul `Overview` dengan pil `Active Calls 294`; bilah alat dengan tiga pilihan (`Last 7 days`, `Daily`, `All agents`), tombol `Add Filter`, `+ Add`, dan `Configure`; panel enam angka yang sekaligus menjadi tab (`Calls` 482,032 sampai `Avg. LLM cost` $0.096) dengan grafik garis berarsir di bawahnya dan tombol `View more`; lalu dua kartu, `Most Called Agents` (tujuh baris dengan bilah bagian dan pilihan `Calls`/`Share`) dan `Integrations` (lima koneksi dengan lencana dan tombol tindakannya).

Dibangun hanya dari tangkapan layar pratinjau publik, di dalam [batas pengerjaan](../README.md#batas-pengerjaan-clean-room). Yang berlaku untuk semua replika (cara mengukur, keterbatasan umum) ada di [README](../README.md); berkas ini hanya yang khusus untuk blok ini.

## Hasil pengukuran

Diukur langsung terhadap pratinjau publik, pada hasil build, di kedua tema. Angka adalah selisih luma rata-rata (0 = identik). Halaman diam diambil 4,5 detik sesudah dibuka, setelah arsiran grafiknya selesai disapu.

| Jendela | Gelap | Terang |
| --- | ---: | ---: |
| 1920×1140 | 0.076 | 0.082 |
| 1440×1140 | 0.101 | 0.109 |
| 1024×1140 | 0.147 | 0.157 |
| 768×1700 | 0.140 | 0.153 |
| 640×1700 | 0.142 | 0.152 |
| 639×2000 | 0.138 | 0.148 |
| 390×2000 | 0.210 | 0.220 |

Hampir semua sisanya adalah logo koneksi yang sengaja diganti. Wilayah pada 1440×1140:

| Wilayah | Kotak x,y,lebar,tinggi | Gelap | Terang |
| --- | --- | ---: | ---: |
| Judul dan `Active Calls` | 144,14,1152,44 | 0.002 | 0.000 |
| Bilah alat | 144,62,1152,44 | 0.032 | 0.006 |
| Keenam tab | 144,112,1152,75 | 0.005 | 0.001 |
| Grafik dengan label dan tombolnya | 144,187,1152,518 | 0.008 | 0.010 |
| Bidang grafik saja | 165,269,1111,350 | 0.008 | 0.011 |
| Label tanggal | 150,620,1140,30 | 0.000 | 0.000 |
| `Min` dan `Max` | 1120,208,160,26 | 0.000 | 0.000 |
| Kartu `Most Called Agents` | 144,718,576,395 | 0.034 | 0.059 |
| Kartu `Integrations` tanpa kolom logo | 776,718,520,395 | 0.066 | 0.062 |
| Kolom logo, sengaja diganti | 734,790,36,310 | 12.286 | 13.066 |
| Kotak ikon `Voice Gateway` | 735,925,40,36 | 0.042 | 0.160 |
| Kolom lencana | 1115,795,70,290 | 0.187 | 0.171 |
| Kolom tombol koneksi | 1185,795,95,290 | 0.127 | 0.127 |
| Ikon kalender | 154,75,17,18 | 0.824 | 0.925 |
| Ikon `Manage` | 1250,742,16,16 | 0.957 | 0.516 |
| Garis bawah panel | 144,704,1152,1 | 0.013 | 0.002 |
| Sudut kiri bawah panel | 143,690,22,16 | 0.304 | 0.134 |

Pada 390×2000 judulnya bernilai 0.005 / 0.000 (gelap / terang), bilah alatnya 0.033 / 0.006, panel angka dan grafiknya 0.007 / 0.005, dan kedua kartunya 0.574 / 0.613 karena logonya.

Pada 1440×1140 isi halaman 1152px lebar (kolom 144–1296). Bilah alat setinggi 32px mulai di baris 68, dengan tiga pilihan selebar 160px yang berjarak 10px. Panel mulai di baris 112 dan beradius 14px; keenam tabnya setinggi 72px. Grafiknya setinggi 444px dengan bidang 350px (baris 269–619), dan satu hari sepanjang 183,67px. Di bawahnya ada dua kartu setinggi 396px dengan celah 4px. Kartu agen tetap setinggi itu walaupun daftarnya hanya empat baris. Baris agen berjarak 44px, baris koneksi 66,25px.

Di bawah 1024px tabnya menjadi tiga kolom dan kedua kartu bertumpuk. Di bawah 640px tabnya bertumpuk satu kolom dan tombol bilah alat turun ke baris sendiri. Label tanggal yang berdesakan dibuang, tetapi yang pertama dan yang terakhir selalu tampil.

### Keadaan

Pada 1440×1140, 59 keadaan pointer dan klik serta 54 langkah keyboard per tema dinilai sebagai perubahan terhadap halaman diam, per kotak 24px. Batasnya 8 tingkat luma.

| Keadaan | Banyak | Kotak terburuk, gelap / terang |
| --- | ---: | ---: |
| Pointer di atas kontrol, tab, dan tombol | 12 | 0.0 / 0.1 |
| Ditekan: `Last 7 days`, `+ Add`, `Disconnect` | 3 | 4.9 / 4.8 |
| Keempat kotak pilihan terbuka, opsi disorot | 6 | 4.9 / 3.2 |
| Rentang 14 dan 28 hari, `Hourly` | 3 | 3.1 / 2.9 |
| `Support`, `Sales`, `Share` | 3 | 1.8 / 1.6 |
| Menu `Add Filter` dan `Configure` terbuka, item disorot | 4 | 4.9 / 3.2 |
| Filter dipasang: satu, dua, menu ditutup, pemicunya disorot | 7 | 4.9 / 3.7 |
| `Min and Max`, `Area Fill`, `Smooth Line` dimatikan | 3 | 10.7 / 10.9 |
| Tab ke-2 sampai ke-6 | 5 | 2.0 / 1.8 |
| Tooltip grafik: hari ke-1, 2, 4, 7, dan hari ke-2 di tab ke-3 | 5 | 1.3 / 1.1 |
| Toast: `+ Add`, `View more`, `Manage`, `Reconnect`, `Undo` disorot | 5 | 0.2 / 0.1 |
| Dialog terbuka, `Cancel` dan tombol merahnya disorot | 3 | 1.9 / 0.2 |
| `Tab` 22 kali dari awal halaman | 22 | 3.1 / 3.0 |
| Jalan keyboard kedua | 32 | 4.9 / 3.4 |

Yang melewati batas hanya dua macam:

- **`Min and Max` dimatikan** (10.7 / 10.9, dua kotak di kedua tema). Baris `Min` dan `Max` hilang sehingga kartu di bawahnya naik, dan logo yang sengaja diganti ikut bergeser.
- **Menu `Configure` sesudah sebuah pilihan diklik, hanya di tema terang** (8.8, empat kotak di tombolnya). Di referensi tombol itu putih selama menunya baru dibuka, lalu menjadi abu-abu `#f5f5f5` sesudah sebuah pilihan diklik. Replika memakai putih di keduanya. Tombol `Add Filter` sama: berbeda 7.3 bila `All Hours` atau `All Days` diklik saat tidak ada filter yang tersisa.

Nilai 3–5 yang berulang pada keadaan dengan kotak pilihan atau menu berasal dari nama agen: selama ada yang terbuka, referensi menggambar nama itu tanpa pinggiran warna. Bentuk dan letaknya sama.

Isi yang muncul dinilai sekali lagi sebagai satu kotak utuh dengan teksnya:

| Kotak | x,y,lebar,tinggi | Gelap | Terang |
| --- | --- | ---: | ---: |
| Kotak pilihan `Last 7 days` | 143,103,162,94 | 0.003 | 0.003 |
| Kotak pilihan `Daily` | 313,103,162,94 | 0.000 | 0.001 |
| Kotak pilihan `All agents` | 483,103,162,94 | 0.003 | 0.002 |
| Kotak pilihan `Calls` | 535,763,162,66 | 0.004 | 0.017 |
| Menu `Add Filter` | 653,103,173,235 | 0.013 | 0.012 |
| Menu `Configure` | 1142,103,155,121 | 0.003 | 0.001 |
| Dialog | 556,464,328,196 | 0.064 | 0.015 |
| Toast `View more` | 540,20,360,56 | 0.006 | 0.002 |
| Toast `Reconnect` dengan `Undo` | 540,20,360,56 | 0.063 | 0.005 |
| Tooltip hari ke-2 | 356,457,184,72 | 0.013 | 0.012 |
| Tooltip hari ke-7, berbalik ke kiri | 1088,457,190,72 | 0.011 | 0.011 |

**Waktu animasinya** dibaca dari *frame* yang dilukis peramban, tema gelap, untuk referensi dan build replika. Waktu dihitung dari aksinya. Halaman referensi menjawab dari jauh, maka yang dibandingkan adalah lama dan lintasannya.

| Animasi | Referensi | Replika |
| --- | --- | --- |
| Kotak pilihan dibuka | warnanya berubah dari +96ms sampai +196ms, lewat enam nilai | enam nilai yang sama, +70ms sampai +170ms |
| Kotak pilihan ditutup (`Escape`) | 84ms | 84ms, nilai yang sama |
| Menu `Configure` dibuka | 116ms | 100ms, nilai yang sama |
| Dialog dibuka | sampai warna akhirnya 150ms (tiga rekaman) | 100–133ms |
| Dialog ditutup (`Escape`) | 83–100ms | 100ms |
| Toast masuk dan keluar | masuk 400ms `ease` dari setinggi dirinya di atas tempatnya, keluar lewat jalan yang sama dan dibuang sesudah 200ms | baris teks dan tepinya sama di tiap *frame*, paling jauh berselisih 1px |
| Arsiran grafik saat tab lain diklik | disapu dari kiri; *frame* terakhir yang berubah +1248ms | +1249ms; cocok dengan `ease` 1500ms dengan selisih rata-rata 0,5px |
| Tooltip pindah dari hari ke-2 ke hari ke-3 | tepi kirinya bergerak dari kolom 360 ke 544 selama 367ms | kolom yang sama di tiap *frame*, paling jauh berselisih 1px |

Lintasan arsiran referensi lebih sulit dibaca karena beberapa *frame*-nya hilang: kurva yang paling cocok juga `ease`, dengan selisih rata-rata 12,5px.

**Keyboard.** Urutan `Tab`: tiga pilihan, `Add Filter`, `+ Add`, `Configure`, enam tab (masing-masing perhentian sendiri), grafik, `View more`, pilihan `Calls`, `Manage`, empat `Disconnect`, lalu `Reconnect`: 21 perhentian, sama dengan referensi. Saat grafik mendapat fokus, tooltip-nya muncul di hari pertama.

Jalan kedua membuka pilihan pertama dengan `Enter` dan memilih `Last 14 days` dengan panah, membuka `Add Filter` dan mencentang `Business Hours`, melewati semua kontrol sampai `Disconnect` pertama, membuka dialognya, menutupnya dengan `Escape`, lalu mundur dengan `Shift+Tab`.

### Tipografi

Blok ini semula memakai Geist dengan ukuran pecahan (11.5 sampai 14.5px). Ternyata referensinya memakai Inter pada ukuran biasa.

| Teks | Ukuran | Bobot | Tinggi baris |
| --- | --- | --- | --- |
| Judul `Overview` | 24px, jarak huruf −0.025em | 600 | 32px |
| `Active Calls` dan jumlahnya | 12px | 500 | 20px |
| Ketiga pilihan, pilihan `Calls`, opsi dan item menu | 14px | 400 | 20px |
| `Add Filter`, `+ Add`, `Configure`, `View more`, tombol dialog | 14px | 500 | 20px |
| `Manage`, `Disconnect`, `Reconnect` | 12.8px | 500 | |
| Label tab / angka tab | 12px / 14px | 400 / 600 | 16px / 20px |
| `Min` dan `Max` / angkanya | 12px | 400 / 500 | 24px |
| Label tanggal di bawah grafik | 12px, `#666666` | 400 | |
| Judul kartu | 14px | 600 | 20px |
| `Call volume by agent` / `Connections for voice ops` | 12px / 14px | 400 | 16px / 20px |
| Nama agen / angkanya | 12px | 500 / 600 | 20px untuk angkanya |
| Nama koneksi / keterangannya | 14px / 12px | 500 / 400 | 20px / 16px |
| Lencana | 12px | 500 | |
| Tooltip: hari dan angka / nama ukurannya | 12px | 500 dan 600 / 400 | 20px |
| Dialog: judul / keterangan | 16px / 14px | 500 / 400 | 24px / 20px |
| Toast: judul / keterangan / `Undo` | 14px / 12px / 12px, huruf sistem | 600 / 400 / 500 | 20px / 18px |

Semua angka memakai lebar digit yang sama (`tabular-nums`).

### Model datanya

Angka di halaman berasal dari model kecil di [`dashboard-model.ts`](../src/blocks/dashboard-4/dashboard-model.ts): enam ukuran dengan deretnya, tujuh agen, dan aturan yang menghitung tiap tampilan dari pilihan bilah alat dan menunya. Deret tujuh hari dibaca dari tooltip referensi, sedangkan deret per jam dan deret dua rentang yang lebih panjang ditelusuri dari garisnya. Skalanya mengikuti referensi: seperlima rentang deret dibiarkan kosong di atas titik tertinggi dan di bawah titik terendah.

Tampilan berikut sama angkanya dengan referensi:

- 7 hari: 482,032 / 2:55 / 207,732 / 0.43 / $46,342 / $0.096;
- 14 hari 949,558 dan 28 hari 1,863,847, beserta ketujuh angka agennya;
- `After Hours` 112,557 beserta ketujuh angka agennya, yang urutannya ikut berubah menurut jumlahnya;
- `Weekdays` 386,758 dan `Weekends` 95,274 untuk keenam angka di atas grafik;
- tim `Support`, dengan keempat agennya.

Tampilan lain dihitung dari pangsa dan sedikit berbeda:

| Tampilan | Referensi | Replika |
| --- | --- | --- |
| 14 hari dengan `Business Hours`: biaya, biaya LLM, agen pertama | 312,530 / $69,732 / 282,183 | 312,520 / $69,728 / 282,186 |
| `Business Hours` dan `Weekdays` sekaligus: panggilan, agen pertama | 296,446 / 115,482 | 296,543 / 115,830 |
| `Weekdays`, agen pertama | 152,323 | 152,779 |
| `Weekends`, agen pertama | 37,918 | 37,462 |

**Semua ini data contoh.** Tanpa `onFiltersChange`, blok ini menghitung sendiri angka tiap pilihan dan filter dari data itu. Untuk data asli, lihat [Memakai data sendiri](#memakai-data-sendiri).

### Tema terang

Tema terang diukur dengan cara yang sama, terhadap pratinjau publik dengan skema warna terang. Angkanya ada di kolom Terang pada tabel di atas.

| Bagian | Gelap | Terang |
| --- | --- | --- |
| Halaman / kartu | `#0a0a0a` / `#171717` | `#ffffff` / `#fafafa` |
| Garis grafik | `#155dfc` | `#155dfc` |
| Ikon `Active Calls` | `#50a2ff` | `#155dfc` |
| Lencana `Live`: isi, garis, teks | `#132f26`, `#0e523b`, `#00bc7d` | `#e5f8f1`, `#c3efe0`, `#004f3b` |
| Lencana `Syncing` | `#281f3a`, `#412b6d`, `#8e51ff` | `#f3edff`, `#e4d6ff`, `#4d179a` |
| Lencana `Expired` | `#372e13`, `#654e0e`, `#f0b100` | `#fdf7e5`, `#fbedc3`, `#733e0a` |
| Tombol `1 Filter`, diam atau menunya terbuka / disorot | `#262626` / `#2f2f2f` | `#f5f5f5` / `#e7e7e7` |

### Mengulang pengukuran

Tangkapan layar referensi tidak disertakan di repositori (lihat [Batas pengerjaan](../README.md#batas-pengerjaan-clean-room)). Ambil sendiri dari pratinjau publik `reui.io/preview/base/dashboard-4` pada ukuran-ukuran di atas. Pratinjaunya ikut skema warna sistem, jadi tiru skemanya di kedua halaman:

```js
import { openPage } from "./tools/cdp.mjs";
const page = await openPage("https://reui.io/preview/base/dashboard-4", { width: 1440, height: 1140, wait: 800 });   // replika: http://localhost:4173/?theme=system&bare=1#/dashboard-4
await page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "dark" }] });
await page.wait(4500);                                                                 // arsiran grafik disapu masuk selama 1,5 detik
await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 433, y: 150 });   // pointer di atas tab kedua
await page.wait(450);
await page.screenshot("referensi-tab2.png");
await page.close();
```

```bash
node tools/diff.mjs referensi-1440x1140.png replika-1440x1140.png judul=144,14,1152,44 toolbar=144,62,1152,44 tabs=144,112,1152,75 panel=144,187,1152,518
```

Setiap wilayah ditulis `x,y,lebar,tinggi`; kotaknya ada di tabel-tabel di atas.

Pusat kontrol pada 1440×1140: tiga pilihan (223, 84), (393, 84), (563, 84); `Add Filter` (707, 84), `+ Add` (1140, 84), `Configure` (1240, 84); keenam tab (243, 150), (433, 150), (624, 150), (814, 150), (1005, 150), (1196, 150); hari ke-*n* di grafik pada (165 + 183,67·(*n* − 1), 450); `View more` (1217, 672); pilihan `Calls` (641, 746); `Manage` (1231, 749); `Disconnect` pertama (1232, 811); `Reconnect` (1232, 1076); di dalam dialog `Cancel` (647, 621) dan tombol merahnya (797, 621); item menu `Configure` (1220, 146), (1220, 174), (1220, 202); item menu `Add Filter` (735, 146), (735, 174), (735, 202), (735, 263), (735, 291), (735, 320). Tunggu 2,2 detik sesudah mengganti tab, rentang, atau filter, supaya arsirannya selesai bergerak.

Jalan keyboard kedua, dengan satu tangkapan sesudah tiap tombol: `Tab; Enter; ArrowDown; ArrowDown; Enter; Tab; Tab; Tab; Enter; ArrowDown; ArrowDown; Enter; Tab; Tab; Space; Escape; Tab×11; Enter; Tab; Tab; Escape; Shift+Tab`.

Waktu animasi dibaca dari *frame* `Page.screencastFrame`: satu event dikirim, lalu warna satu titik atau letak satu tepi diikuti dari *frame* ke *frame*. Kotak pilihan dibaca di (250, 190), menu di (1200, 215), dialog di (300, 900) dan (620, 600), toast di kolom 800, dan tepi kiri tooltip di baris 505.

## Keterbatasan blok ini

- **Logo koneksi diganti.** OpenAI, Slack, Google Meet, dan Zoom digambar dengan ikon Lucide (`Sparkles`, `Hash`, `Video`, `MonitorPlay`). Kolom logonya karena itu bernilai 12.286 / 13.066.
- **Fokus kembali ke tombol `1 Filter` sesudah menunya ditutup dengan `Escape`**, lengkap dengan cincinnya. Di referensi cincin itu tidak muncul. Perbedaan ini dibiarkan, sebab pemakai keyboard jadi tahu posisinya.
- **Ikon kalender dan ikon `Manage` belum persis** (0.824 / 0.925 dan 0.957 / 0.516): letak dan ukurannya sama, goresannya sedikit berbeda.
- **Beberapa tampilan dihitung dari pangsa** dan angkanya sedikit berbeda (lihat [Model datanya](#model-datanya)). Kombinasi tim dengan filter tidak dibandingkan.
- **`Weekly` dimatikan**, seperti di referensi. Tiap kelompok di menu `Add Filter` hanya punya satu pilihan: memilih `After Hours` menggantikan `Business Hours`, dan `All Hours` mengosongkan kelompok jam saja. Menunya tetap terbuka sesudah sebuah item dipilih.
- **Yang tidak terukur:** nama untuk pembaca layar dan keadaan `aria` (pratinjau hanya dibaca sebagai piksel), lebar di atas 1920px, gerak di tema terang, dan `Connect` pada koneksi yang statusnya `Off`.

## Memakai dasbor sebagai komponen

```tsx
import { BotIcon } from "lucide-react"
import { VoiceCallsDashboard } from "@/blocks/dashboard-4"
import { type AgentVolume, type Integration, type KpiTab } from "@/blocks/dashboard-4/dashboard-model"

const kpis: KpiTab[] = [{ label: "Calls", value: "482,032", format: (value) => Math.round(value).toString(), series: [...] }]
const agents: AgentVolume[] = [{ name: "Docs Support Agent", calls: 190241, business: 144232, fortnight: 372201, month: 732188, tone: "blue", scope: "support" }]
const integrations: Integration[] = [{ name: "OpenAI", description: "Transcripts and response traces", status: "live", icon: BotIcon }]

<VoiceCallsDashboard kpis={kpis} agents={agents} integrations={integrations} />
```

Tanpa prop, isinya seperti di referensi. Tanpa `onFiltersChange`, prop ini hanya mengisi tampilan awal; pilihan dan filter menghitung sisanya dari data contoh. `series` tiap angka adalah deret titik grafiknya (`label`, `value`, dan untuk grafik per jam `tick`: nama hari yang ditulis di bawahnya).

| Prop | Kegunaan |
| --- | --- |
| `kpis` | enam angka di atas grafik beserta deretnya; yang pertama terpilih (bawaan `VOICE_CALLS_KPIS`) |
| `agents` | baris `Most Called Agents`: `calls` seminggu, `business` yang jatuh di jam kerja, `fortnight` empat belas hari, `month` dua puluh delapan hari, `tone` warna bilahnya, `scope` timnya (bawaan `VOICE_CALLS_AGENTS`) |
| `integrations` | koneksi di kartu kanan: `name`, `description`, `status` (`live`, `syncing`, `expired`, `off`), `icon`, dan `framed` bila ikonnya berdiri di dalam kotak bergaris (bawaan `VOICE_CALLS_INTEGRATIONS`) |
| `header` | judul halaman dan jumlah panggilan aktif di pilnya (bawaan `VOICE_CALLS_HEADER`) |
| `onFiltersChange` | dipanggil dengan `CallFilters` saat rentang, interval, tim, atau filter diganti; sejak itu `kpis` dan `agents` digambar apa adanya |
| `onIntegrationStatusChange` | dipanggil dengan koneksi dan status barunya (`off` atau `live`) saat koneksi diputus atau disambungkan, dan dengan status lamanya saat `Undo`; sejak itu status dibaca dari `integrations` |

### Memakai data sendiri

Pasang kedua callback, simpan datanya di kode Anda, lalu isi propnya lagi sesudah data baru datang:

```tsx
const [data, setData] = useState(firstView)   // { kpis, agents } untuk DEFAULT_FILTERS
const [items, setItems] = useState(connections)

<VoiceCallsDashboard
  kpis={data.kpis}
  agents={data.agents}
  integrations={items}
  onFiltersChange={async (filters) => setData(await loadCalls(filters))}
  onIntegrationStatusChange={(integration, status) =>
    setItems((current) => current.map((entry) => (entry.name === integration.name ? { ...entry, status } : entry)))
  }
/>
```

- **Dengan `onFiltersChange`, data contoh tidak dipakai lagi.** Blok ini hanya memberi tahu pilihan barunya dan terus menampilkan data lama sampai prop diganti. Callback tidak dipanggil untuk tampilan awal, yang memakai `DEFAULT_FILTERS`. Bila pemakai mengganti pilihan dengan cepat, abaikan jawaban dari permintaan yang lebih lama.
- **Agen cukup berisi `name`, `calls`, dan `tone`** (`AgentRow`), dan urutannya mengikuti urutan dari kode Anda.
- **`filters.active`** berisi paling banyak satu filter jam (`business` atau `after`) dan satu filter hari (`weekdays` atau `weekends`). `All Hours` dan `All Days` berarti tanpa batasan dan tidak masuk ke daftar ini.
- **Dengan `onIntegrationStatusChange`, status baru tampil sesudah `integrations` diganti.** Bila permintaan Anda gagal, biarkan propnya: koneksinya tetap seperti semula. Toast-nya tetap muncul seketika, jadi kegagalan perlu Anda beri tahu sendiri.
- **Deret yang kosong boleh**: grafiknya kosong dan `Min`/`Max` hilang.
- **`+ Add`, `View more`, dan `Manage` belum punya callback**; ketiganya hanya menampilkan toast.

Model di [`dashboard-model.ts`](../src/blocks/dashboard-4/dashboard-model.ts) juga diekspor: `callView(kpis, agents, filters)` menghitung angka, grafik, dan agen untuk satu set pilihan (`DEFAULT_FILTERS`, `RANGE_OPTIONS`, `INTERVAL_OPTIONS`, `AGENT_OPTIONS`, `FILTER_GROUPS`). Token warnanya ada di [`dashboard.css`](../src/blocks/dashboard-4/dashboard.css), terbatas pada `html[data-block="dashboard-4"]`.

## Yang bisa dicoba

- Arahkan kursor ke grafik: tooltip mengikuti dengan meluncur, dan berbalik ke kiri di hari-hari terakhir. Tekan `Tab` tiga belas kali: tooltip muncul di hari pertama, dan `ArrowRight` memindahkannya.
- Klik tab keenam angka yang lain: garisnya berpindah sekaligus, arsirannya disapu masuk dari kiri selama satu setengah detik. Ganti `Daily` menjadi `Hourly`: garisnya berpindah sekaligus, arsirannya berubah bentuk dari yang lama menjadi yang baru.
- Pilih `Last 14 days` atau `Last 28 days`, `Hourly`, tim `Support` atau `Sales`: angka, grafik, dan bilah agen mengikuti.
- Buka `Add Filter`, centang `Business Hours` dan `Weekdays`: pemicunya berubah menjadi `2 Filters` dan grafik mengecil.
- Buka `Configure` dan matikan `Min and Max`, `Area Fill`, atau `Smooth Line`.
- Klik `Disconnect` pada koneksi: dialognya membuka, dan mengeklik halaman di belakangnya tidak menutupnya. Tombol merahnya mematikan koneksi dan menampilkan toast dengan `Undo`.
- Klik `+ Add`, `View more`, atau `Manage`: toast muncul di atas, tetap empat detik, lalu pergi ke atas.
- Perkecil jendela: di bawah 1024px keenam tab berbaris dalam tiga kolom dua baris dan kedua kartu bertumpuk; di bawah 640px tab bertumpuk satu kolom.
- Buka `?theme=light#/dashboard-4` untuk tema terang.

## Berkas

| Berkas | Isi |
| --- | --- |
| [`index.tsx`](../src/blocks/dashboard-4/index.tsx) | `VoiceCallsDashboard`: kepala halaman, bilah alat, panel angka dan grafiknya, dua kartu, dialog, toast |
| [`dashboard-model.ts`](../src/blocks/dashboard-4/dashboard-model.ts) | data bawaan dan `callView`, yang menghitung tiap tampilan |
| [`calls-chart.tsx`](../src/blocks/dashboard-4/calls-chart.tsx) | `CallsChart`: skala, label sumbu, garis yang berdiri diam, arsiran beranimasi, dan tooltip Recharts |
| [`dashboard.css`](../src/blocks/dashboard-4/dashboard.css) | token blok untuk kedua tema, terbatas pada `html[data-block="dashboard-4"]` |
