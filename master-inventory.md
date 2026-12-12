# Master Inventory: replika visual katalog berbayar ReUI

Dibuat 2026-12-12 dari daftar publik reui.io (nama, deskripsi, komponen penyusun) yang dibundel di skill `reui-complete`. Tidak ada kode berbayar yang dibaca: inventaris ini rencana untuk menulis halaman serupa dari nol dengan bagian gratis.

**711 baris:** 687 blok Pro + 24 template Ultimate. Ikon Motion (667) tidak direplika; diganti library gratis (Lucide).

| Prioritas | Isi | Jumlah | Kompleksitas |
| --- | --- | --- | --- |
| P1 | fondasi aplikasi: shell, navbar, dashboard, KPI, kartu, data grid dasar, daftar, auth, empty state | 180 | Low 98 · Med 40 · High 42 |
| P2 | alur kerja: form, settings, dialog, drawer, kanban, kalender, gantt, chart, data grid lanjutan | 208 | Low 21 · Med 64 · High 123 |
| P3 | domain: e-commerce, AI & agents, data grid advanced, flow, editor, whiteboard, solutions | 232 | Low 58 · Med 51 · High 123 |
| P4 | marketing: hero, pricing, FAQ, CTA, blog, contact | 67 | Low 42 · Med 23 · High 2 |
| P5 | template utuh (dirakit dari blok-blok di atas) | 24 | Low 0 · Med 0 · High 24 |

- **Kategori UI**: bentuk halamannya dalam istilah umum (Form, Table, Card, dan seterusnya).
- **Komponen dasar gratis**: pengganti setiap bagian di HTML/CSS/JS biasa dengan library gratis.
- **Kompleksitas**: estimasi untuk replika visual dengan interaksi dasar, dari jumlah bagian interaktif dan perilaku yang disebut di daftar (drag, async, editing, 3D).
- **Urutan**: tier dulu. Di dalam tier, kategori maju bersama dalam gelombang: dua blok tersederhana dari tiap kategori lebih dulu, lalu dua berikutnya, lalu sisanya. Jadi #1 sampai sekitar #20 adalah satu kerangka untuk tiap tipe halaman inti.

| # | Nama Blok/Produk | Kategori UI | Komponen Dasar Gratis yang Diperlukan | Estimasi Kompleksitas | Prioritas |
| ---: | --- | --- | --- | --- | --- |
| 1 | `app-shell-1` - Icon Rail Dashboard | Layout · Shell | aside + nav, avatar, badge, breadcrumb, button, menu popover + JS, baris item | Low | P1 · #1 |
| 2 | `app-shell-13` - Community Feed App | Layout · Shell | aside + nav, avatar, badge, button, kartu, menu popover + JS, input +1 | Med | P1 · #2 |
| 3 | `navbar-13` - Editor Action Bar | Navigation · Top bar | button, kartu, separator | Low | P1 · #3 |
| 4 | `navbar-12` - Marketing Mega Menu | Navigation · Top bar | button, baris item, menu navigasi + JS, separator | Low | P1 · #4 |
| 5 | `dashboard-4` - Voice Agent Calls | Dashboard | Chart.js / Recharts, dialog (konfirmasi), badge, button, menu popover + JS, panel bergaris, ubin ikon + Lucide +3 | High | P1 · #5 |
| 6 | `dashboard-5` - Edge Security Telemetry | Dashboard | Chart.js / Recharts, date picker, badge, breadcrumb, button, kartu, popover + JS | High | P1 · #6 |
| 7 | `stats-7` - Sales & Churn Metrics | Stats · KPI | badge, panel bergaris | Low | P1 · #7 |
| 8 | `stats-12` - Support Metrics | Stats · KPI | badge, panel bergaris, baris item | Low | P1 · #8 |
| 9 | `card-12` - Quick Link Tiles | Card · Item | panel bergaris | Low | P1 · #9 |
| 10 | `card-18` - Source Link Cards | Card · Item | panel bergaris | Low | P1 · #10 |
| 11 | `data-grid-base-7` - Project Modules | Table · Data grid | tabel + JS (sort, filter, halaman), badge, button, menu popover + JS, input + tombol | Med | P1 · #11 |
| 12 | `data-grid-base-6` - Team Members | Table · Data grid | tabel + JS (sort, filter, halaman), tab ARIA, avatar, badge, button, menu popover + JS, input + tombol +1 | High | P1 · #12 |
| 13 | `data-grid-filtering-1` - Billing Transactions | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), badge, button, menu popover + JS, panel bergaris +4 | High | P1 · #13 |
| 14 | `data-grid-filtering-4` - At-Risk Renewals | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, avatar, badge, button, kartu, menu popover + JS +9 | High | P1 · #14 |
| 15 | `data-grid-columns-1` - Access Permissions Matrix | Table · Data grid | tabel + JS (sort, filter, halaman), tab ARIA, avatar, button, grup tombol, menu popover + JS, panel bergaris +4 | High | P1 · #15 |
| 16 | `data-grid-columns-4` - Member Display Columns | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, avatar, badge, button, menu popover + JS, empty state +5 | High | P1 · #16 |
| 17 | `list-1` - Order KPI List | List | badge, button, panel bergaris, baris item, separator | Low | P1 · #17 |
| 18 | `list-8` - Integrations Directory | List | button, panel bergaris, separator | Low | P1 · #18 |
| 19 | `auth-7` - Magic Link Card | Form · Auth | button, label + input + pesan, input + tombol, baris item | Low | P1 · #19 |
| 20 | `auth-15` - Centered Magic Link | Form · Auth | button, label + input + pesan, input + tombol, baris item, separator | Low | P1 · #20 |
| 21 | `empty-state-7` - Invite First Member | Empty state | button, empty state | Low | P1 · #21 |
| 22 | `empty-state-4` - Reports Workspace | Empty state | button, kartu, empty state | Low | P1 · #22 |
| 23 | `app-shell-15` - Pinnable Favorites Nav | Layout · Shell | aside + nav, avatar, badge, button, kartu, menu popover + JS, baris item +1 | Med | P1 · #23 |
| 24 | `app-shell-2` - Floating Sidebar Admin | Layout · Shell | aside + nav, dialog, avatar, breadcrumb, button, menu popover + JS, input +3 | Med | P1 · #24 |
| 25 | `navbar-5` - Workflow Editor | Navigation · Top bar | button, menu popover + JS, label, separator, switch | Low | P1 · #25 |
| 26 | `navbar-9` - Repo Branch Picker | Navigation · Top bar | breadcrumb, button, menu popover + JS, baris item, separator | Low | P1 · #26 |
| 27 | `dashboard-6` - Workforce Coverage | Dashboard | Chart.js / Recharts, tabel HTML, date picker, avatar, badge, breadcrumb, button +5 | High | P1 · #27 |
| 28 | `dashboard-2` - Module Tracker | Dashboard | tabel + JS (sort, filter, halaman), dialog (konfirmasi), avatar, badge, breadcrumb, button, kartu +5 | High | P1 · #28 |
| 29 | `stats-15` - KPI Callouts | Stats · KPI | kartu | Low | P1 · #29 |
| 30 | `stats-5` - Wallet Balance | Stats · KPI | button, kartu | Low | P1 · #30 |
| 31 | `card-26` - Linked Metric Tiles | Card · Item | panel bergaris | Low | P1 · #31 |
| 32 | `card-35` - Deal Invoice Tiles | Card · Item | panel bergaris | Low | P1 · #32 |
| 33 | `data-grid-base-4` - Weekly Timesheet | Table · Data grid | tabel + JS (sort, filter, halaman), date picker, avatar, button, grup tombol, panel bergaris, popover + JS +3 | High | P1 · #33 |
| 34 | `data-grid-base-5` - Support Tickets | Table · Data grid | tabel + JS (sort, filter, halaman), dialog (konfirmasi), avatar, badge, button, kartu, checkbox +7 | High | P1 · #34 |
| 35 | `data-grid-filtering-2` - Automation Library | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), tab ARIA, avatar, badge, button +6 | High | P1 · #35 |
| 36 | `data-grid-filtering-3` - Renewal Reassignment | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), avatar, badge, button, kartu +10 | High | P1 · #36 |
| 37 | `data-grid-columns-2` - Course Catalog | Table · Data grid | tabel + JS (sort, filter, halaman), tab ARIA, avatar, badge, button, menu popover + JS, label + input + pesan +8 | High | P1 · #37 |
| 38 | `data-grid-columns-3` - Work Queue | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, tab ARIA, avatar, badge, button, kartu +11 | High | P1 · #38 |
| 39 | `list-9` - Capability Modules | List | button, panel bergaris, baris item, separator | Low | P1 · #39 |
| 40 | `list-5` - Crypto Activity Feed | List | tab ARIA, panel bergaris, baris item, separator | Low | P1 · #40 |
| 41 | `auth-16` - Work Email Continue | Form · Auth | button, label + input + pesan, input, baris item, separator | Low | P1 · #41 |
| 42 | `auth-3` - Magic Link Reviews | Form · Auth | avatar, button, label + input + pesan, input, baris item, separator | Low | P1 · #42 |
| 43 | `empty-state-5` - Empty Report Brief | Empty state | button, empty state, panel bergaris | Low | P1 · #43 |
| 44 | `empty-state-6` - Team Launch Steps | Empty state | button, empty state, baris item | Low | P1 · #44 |
| 45 | `app-shell-16` - Dual Sidebar Dashboard | Layout · Shell | aside + nav, dialog, avatar, badge, button, kartu, menu popover + JS +3 | Med | P1 · #45 |
| 46 | `app-shell-17` - Model Picker Chat | Layout · Shell | aside + nav, avatar, badge, button, kartu, menu popover + JS, label + input + pesan +3 | Med | P1 · #46 |
| 47 | `navbar-3` - Org & Environment Switcher | Navigation · Top bar | avatar, breadcrumb, button, menu popover + JS, separator | Low | P1 · #47 |
| 48 | `navbar-1` - Project Workspace | Navigation · Top bar | tab ARIA, avatar, badge, breadcrumb, button, menu popover + JS, popover + JS +1 | Med | P1 · #48 |
| 49 | `dashboard-7` - Retail Revenue | Dashboard | tabel + JS (sort, filter, halaman), Chart.js / Recharts, date picker, drawer, avatar, badge, button +5 | High | P1 · #49 |
| 50 | `dashboard-8` - Royalty Payouts | Dashboard | tabel + JS (sort, filter, halaman), Chart.js / Recharts, date picker, badge, breadcrumb, button, menu popover + JS +6 | High | P1 · #50 |
| 51 | `stats-8` - Analytics Overview | Stats · KPI | badge, panel bergaris, baris item | Low | P1 · #51 |
| 52 | `stats-9` - Task Progress | Stats · KPI | panel bergaris, progress bar, select / listbox | Low | P1 · #52 |
| 53 | `card-38` - Profile Stat Strip | Card · Item | panel bergaris | Low | P1 · #53 |
| 54 | `card-1` - Brand Logo Grid | Card · Item | panel bergaris, ubin ikon + Lucide | Low | P1 · #54 |
| 55 | `data-grid-base-3` - Deal Pipeline | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), avatar, badge, button, grup tombol +5 | High | P1 · #55 |
| 56 | `data-grid-base-8` - Cloud Rate Card | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog, dialog (konfirmasi), avatar, badge, button +14 | High | P1 · #56 |
| 57 | `data-grid-columns-5` - Company Attributes | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog, dialog (konfirmasi), drawer, cascader + JS, avatar +19 | High | P1 · #57 |
| 58 | `list-4` - Crypto Portfolio | List | tab ARIA, badge, button, panel bergaris, separator | Low | P1 · #58 |
| 59 | `list-6` - Wallet Transfers | List | tab ARIA, button, panel bergaris, baris item, separator | Low | P1 · #59 |
| 60 | `auth-8` - Photo Backdrop Login | Form · Auth | button, label + input + pesan, panel bergaris, input + tombol, baris item, separator | Low | P1 · #60 |
| 61 | `auth-13` - Photo Magic Link | Form · Auth | button, label + input + pesan, panel bergaris, input, baris item, separator | Low | P1 · #61 |
| 62 | `empty-state-10` - Blueprint Library | Empty state | button, kartu, empty state, tumpukan ikon | Low | P1 · #62 |
| 63 | `empty-state-11` - Section Add Prompt | Empty state | button, kartu, empty state, tumpukan ikon | Low | P1 · #63 |
| 64 | `app-shell-20` - Webmail Client | Layout · Shell | aside + nav, dialog, avatar, badge, button, kartu, menu popover + JS +7 | Med | P1 · #64 |
| 65 | `app-shell-31` - Folder Tab Workspace | Layout · Shell | drawer, tab ARIA, avatar, button, kartu, menu popover + JS, skeleton +1 | Med | P1 · #65 |
| 66 | `app-shell-23` - Team Project Switcher | Layout · Shell | aside + nav, drawer, avatar, badge, breadcrumb, button, grup tombol +8 | Med | P1 · #66 |
| 67 | `app-shell-28` - Section Tabs Admin | Layout · Shell | aside + nav, dialog, drawer, avatar, button, kartu, menu popover + JS +4 | Med | P1 · #67 |
| 68 | `app-shell-14` - View Toolbar Workspace | Layout · Shell | aside + nav, dialog, tab ARIA, avatar, badge, breadcrumb, button +5 | Med | P1 · #68 |
| 69 | `app-shell-12` - Apps Grid Header | Layout · Shell | aside + nav, dialog, avatar, badge, breadcrumb, button, grup tombol +9 | Med | P1 · #69 |
| 70 | `app-shell-22` - Fleet Operator Console | Layout · Shell | aside + nav, drawer, avatar, button, kartu, menu popover + JS, skeleton +2 | Med | P1 · #70 |
| 71 | `app-shell-29` - Section Tile Rail | Layout · Shell | drawer, tab ARIA, avatar, badge, button, kartu, collapse +6 | Med | P1 · #71 |
| 72 | `app-shell-25` - Mission Control | Layout · Shell | aside + nav, drawer, tab ARIA, avatar, badge, button, kartu +7 | Med | P1 · #72 |
| 73 | `app-shell-3` - Project Tracker Sidebar | Layout · Shell | aside + nav, dialog, avatar, badge, breadcrumb, button, grup tombol +11 | Med | P1 · #73 |
| 74 | `app-shell-4` - Mail Inbox | Layout · Shell | aside + nav, tab ARIA, avatar, badge, button, grup tombol, menu popover + JS +5 | Med | P1 · #74 |
| 75 | `app-shell-10` - AI Agents Console | Layout · Shell | aside + nav, dialog, avatar, badge, breadcrumb, button, grup tombol +13 | Med | P1 · #75 |
| 76 | `app-shell-19` - Scheduling Planner | Layout · Shell | aside + nav, date picker, avatar, badge, button, kartu, menu popover + JS +1 | Med | P1 · #76 |
| 77 | `app-shell-7` - Environment Switcher | Layout · Shell | aside + nav, dialog, avatar, badge, breadcrumb, button, menu popover + JS +5 | Med | P1 · #77 |
| 78 | `app-shell-18` - To-Do AI Assistant | Layout · Shell | aside + nav, dialog, drawer, avatar, badge, button, menu popover + JS +7 | Med | P1 · #78 |
| 79 | `app-shell-30` - Top Navbar Admin | Layout · Shell | dialog, drawer, tab ARIA, avatar, badge, button, grup tombol +9 | High | P1 · #79 |
| 80 | `app-shell-8` - Inventory Admin | Layout · Shell | aside + nav, dialog, drawer, avatar, badge, breadcrumb, button +12 | High | P1 · #80 |
| 81 | `app-shell-5` - Calendar Contacts Hub | Layout · Shell | aside + nav, date picker, dialog, avatar, badge, button, grup tombol +11 | High | P1 · #81 |
| 82 | `app-shell-34` - Invoice Matching | Layout · Shell | drawer, tab ARIA, avatar, badge, bubble chat, button, kartu +17 | High | P1 · #82 |
| 83 | `app-shell-36` - Observability Console | Layout · Shell | aside + nav, tree list, drawer, avatar, badge, breadcrumb, button +10 | High | P1 · #83 |
| 84 | `app-shell-9` - Team Presence Workspace | Layout · Shell | aside + nav, dialog, drawer, avatar, badge, breadcrumb, button +11 | High | P1 · #84 |
| 85 | `app-shell-33` - Fleet Center | Layout · Shell | aside + nav, drag-drop JS, drawer, avatar, badge, button, kartu +7 | High | P1 · #85 |
| 86 | `app-shell-24` - Ops Presence Console | Layout · Shell | aside + nav, dialog, drawer, drawer, avatar, badge, button +11 | High | P1 · #86 |
| 87 | `app-shell-27` - Route Search Sidebar | Layout · Shell | aside + nav, drag-drop JS, drawer, tab ARIA, avatar, badge, button +9 | High | P1 · #87 |
| 88 | `app-shell-21` - Resizable AI Chat | Layout · Shell | aside + nav, splitter + JS, dialog, drawer, tab ARIA, avatar, badge +11 | High | P1 · #88 |
| 89 | `app-shell-6` - Team Calendar Panel | Layout · Shell | aside + nav, date picker, dialog, drawer, avatar, badge, breadcrumb +15 | High | P1 · #89 |
| 90 | `app-shell-26` - Security Scope Console | Layout · Shell | aside + nav, drag-drop JS, dialog, drawer, tab ARIA, avatar, badge +14 | High | P1 · #90 |
| 91 | `app-shell-11` - Operations Workbench | Layout · Shell | aside + nav, date picker, splitter + JS, dialog, drawer, tab ARIA, avatar +17 | High | P1 · #91 |
| 92 | `app-shell-35` - Whiteboard Workspace | Layout · Shell | aside + nav, dialog (konfirmasi), drawer, drawer, tab ARIA, avatar, breadcrumb +5 | High | P1 · #92 |
| 93 | `app-shell-32` - Endpoint Protection | Layout · Shell | aside + nav, date picker, drag-drop JS, dialog, drawer, tab ARIA, avatar +23 | High | P1 · #93 |
| 94 | `navbar-10` - API Developer Portal | Navigation · Top bar | avatar, button, grup tombol, menu popover + JS, input + tombol, baris item, select / listbox +1 | Med | P1 · #94 |
| 95 | `navbar-11` - Design System Manager | Navigation · Top bar | tab ARIA, avatar, badge, button, menu popover + JS, baris item, separator | Med | P1 · #95 |
| 96 | `navbar-8` - Agent Marketplace | Navigation · Top bar | avatar, badge, button, grup tombol, menu popover + JS, baris item, popover + JS +5 | Med | P1 · #96 |
| 97 | `navbar-4` - Admin Command Search | Navigation · Top bar | dialog, avatar, badge, button, grup tombol, menu popover + JS, input +8 | Med | P1 · #97 |
| 98 | `navbar-2` - Team Presence | Navigation · Top bar | avatar, breadcrumb, button, menu popover + JS, input, popover + JS, separator | Med | P1 · #98 |
| 99 | `navbar-7` - CMS Publish Bar | Navigation · Top bar | avatar, button, grup tombol, menu popover + JS, separator | Med | P1 · #99 |
| 100 | `navbar-6` - Analytics Toolbar | Navigation · Top bar | date picker, dialog, avatar, breadcrumb, button, menu popover + JS, input +4 | High | P1 · #100 |
| 101 | `dashboard-1` - Fulfillment Exceptions | Dashboard | tabel + JS (sort, filter, halaman), Chart.js / Recharts, date picker, tab ARIA, avatar, badge, breadcrumb +12 | High | P1 · #101 |
| 102 | `dashboard-3` - Worklog Timesheet | Dashboard | tabel + JS (sort, filter, halaman), date picker, dialog, tab ARIA, avatar, badge, breadcrumb +14 | High | P1 · #102 |
| 103 | `stats-13` - Compliance Checks | Stats · KPI | button, menu popover + JS, panel bergaris | Low | P1 · #103 |
| 104 | `stats-14` - Adoption Rate | Stats · KPI | button, menu popover + JS, panel bergaris | Low | P1 · #104 |
| 105 | `stats-2` - KPI Scorecard | Stats · KPI | badge, button, kartu, menu popover + JS | Low | P1 · #105 |
| 106 | `stats-18` - Capacity Usage | Stats · KPI | button, menu popover + JS, panel bergaris, ubin ikon + Lucide | Low | P1 · #106 |
| 107 | `stats-1` - Stats Overview | Stats · KPI | badge, button, menu popover + JS, panel bergaris, separator | Low | P1 · #107 |
| 108 | `stats-3` - Subscription Renewals | Stats · KPI | badge, kartu, select / listbox, separator, tooltip | Low | P1 · #108 |
| 109 | `stats-4` - Leads Overview | Stats · KPI | badge, panel bergaris, progress bar, select / listbox, tooltip | Low | P1 · #109 |
| 110 | `stats-10` - Total Revenue | Stats · KPI | badge, button, menu popover + JS, panel bergaris, baris item | Low | P1 · #110 |
| 111 | `stats-11` - API Quota Usage | Stats · KPI | button, panel bergaris, progress bar | Low | P1 · #111 |
| 112 | `stats-17` - Portfolio Allocation | Stats · KPI | tab ARIA, avatar, badge, button, panel bergaris, tooltip | Low | P1 · #112 |
| 113 | `stats-6` - Rep Performance | Stats · KPI | badge, button, menu popover + JS, panel bergaris, progress bar, select / listbox, separator | Low | P1 · #113 |
| 114 | `card-2` - Feature Highlights | Card · Item | panel bergaris, ubin ikon + Lucide | Low | P1 · #114 |
| 115 | `card-20` - Help Center Guides | Card · Item | panel bergaris, baris item | Low | P1 · #115 |
| 116 | `card-39` - Resource Hub Cards | Card · Item | panel bergaris, baris item | Low | P1 · #116 |
| 117 | `card-6` - Numbered Setup Steps | Card · Item | panel bergaris | Low | P1 · #117 |
| 118 | `card-11` - Notice Cards | Card · Item | panel bergaris | Low | P1 · #118 |
| 119 | `card-31` - Audience Reach Stats | Card · Item | panel bergaris | Low | P1 · #119 |
| 120 | `card-37` - Company Snapshot | Card · Item | panel bergaris | Low | P1 · #120 |
| 121 | `card-40` - Fitness Stats | Card · Item | panel bergaris | Low | P1 · #121 |
| 122 | `card-8` - Service Status Tiles | Card · Item | panel bergaris, baris item | Low | P1 · #122 |
| 123 | `card-13` - Partner Showcase | Card · Item | panel bergaris, baris item | Low | P1 · #123 |
| 124 | `card-17` - Shortcut Launcher | Card · Item | panel bergaris, baris item | Low | P1 · #124 |
| 125 | `card-19` - Crypto Price Quote | Card · Item | button, panel bergaris | Low | P1 · #125 |
| 126 | `card-23` - Uptime Monitoring Promo | Card · Item | button, panel bergaris | Low | P1 · #126 |
| 127 | `card-25` - Account Balances | Card · Item | panel bergaris, baris item | Low | P1 · #127 |
| 128 | `card-28` - Shared KPI Panels | Card · Item | badge, panel bergaris | Low | P1 · #128 |
| 129 | `card-29` - KPI Area Charts | Card · Item | badge, panel bergaris | Low | P1 · #129 |
| 130 | `card-32` - Compliance Strip | Card · Item | avatar, panel bergaris | Low | P1 · #130 |
| 131 | `card-34` - Period Trend KPIs | Card · Item | badge, panel bergaris | Low | P1 · #131 |
| 132 | `card-41` - Topic Shortcuts | Card · Item | panel bergaris, baris item | Low | P1 · #132 |
| 133 | `card-4` - KPI Report Links | Card · Item | badge, panel bergaris, baris item | Low | P1 · #133 |
| 134 | `card-5` - Integration Connector | Card · Item | badge, panel bergaris, baris item | Low | P1 · #134 |
| 135 | `card-7` - Detail Fact Tiles | Card · Item | avatar, badge, panel bergaris | Low | P1 · #135 |
| 136 | `card-9` - Applicant Record | Card · Item | badge, button, panel bergaris | Low | P1 · #136 |
| 137 | `card-21` - Project Deadline Cards | Card · Item | button, panel bergaris, baris item | Low | P1 · #137 |
| 138 | `card-24` - Job Recommendation | Card · Item | button, panel bergaris, separator | Low | P1 · #138 |
| 139 | `card-27` - Application Summary | Card · Item | avatar, badge, panel bergaris | Low | P1 · #139 |
| 140 | `card-22` - Upsell Promo | Card · Item | rasio tetap, badge, button, panel bergaris | Low | P1 · #140 |
| 141 | `card-3` - Investor Profile | Card · Item | badge, button, panel bergaris, ubin ikon + Lucide, baris item, separator | Low | P1 · #141 |
| 142 | `card-10` - Report Updates | Card · Item | badge, button, menu popover + JS, panel bergaris, separator | Low | P1 · #142 |
| 143 | `card-30` - Logistics KPI Tiles | Card · Item | badge, button, menu popover + JS, panel bergaris, baris item | Low | P1 · #143 |
| 144 | `card-33` - Inventory Counters | Card · Item | button, menu popover + JS, panel bergaris, baris item | Low | P1 · #144 |
| 145 | `card-14` - Delivery Tracking | Card · Item | badge, button, menu popover + JS, panel bergaris, baris item | Low | P1 · #145 |
| 146 | `card-36` - Sales Outreach Counters | Card · Item | panel bergaris | Low | P1 · #146 |
| 147 | `card-15` - Meeting Agenda Cards | Card · Item | avatar, badge, button, menu popover + JS, panel bergaris, baris item | Low | P1 · #147 |
| 148 | `card-43` - Contributor Portfolio | Card · Item | avatar, button, panel bergaris, area scroll | Low | P1 · #148 |
| 149 | `card-16` - Installed Integration | Card · Item | avatar, badge, button, menu popover + JS, panel bergaris | Low | P1 · #149 |
| 150 | `card-42` - Customer Profile | Card · Item | avatar, button, panel bergaris, baris item, separator | Med | P1 · #150 |
| 151 | `data-grid-base-1` - Customer Balances | Table · Data grid | tabel + JS (sort, filter, halaman), dialog (konfirmasi), drawer, tab ARIA, cascader + JS, avatar, badge +15 | High | P1 · #151 |
| 152 | `data-grid-base-2` - Lead Scoring Contacts | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, avatar +17 | High | P1 · #152 |
| 153 | `data-grid-base-9` - API Request Logs | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, cascader + JS +21 | High | P1 · #153 |
| 154 | `list-7` - Spending Feed | List | tab ARIA, button, panel bergaris, baris item, separator | Low | P1 · #154 |
| 155 | `list-2` - Fund Leaderboard | List | panel bergaris, baris item, select / listbox, separator | Low | P1 · #155 |
| 156 | `list-3` - Capital Inflows | List | tab ARIA, panel bergaris, separator, tooltip | Low | P1 · #156 |
| 157 | `list-10` - Recent Investments | List | tabel HTML, panel bergaris, input + tombol, baris item, kbd | Low | P1 · #157 |
| 158 | `list-11` - Top Movers | List | tabel HTML, badge, panel bergaris, input + tombol, kbd | Low | P1 · #158 |
| 159 | `auth-19` - Invite-Only Sign-In | Form · Auth | button, kartu, label + input + pesan, input + tombol, baris item, separator | Low | P1 · #159 |
| 160 | `auth-4` - Framed Password Login | Form · Auth | button, label + input + pesan, panel bergaris, input, input + tombol, baris item, separator | Low | P1 · #160 |
| 161 | `auth-5` - Free Trial Signup | Form · Auth | button, label + input + pesan, panel bergaris, input, input + tombol, baris item, separator | Low | P1 · #161 |
| 162 | `auth-10` - Magic Link Logos | Form · Auth | avatar, button, label + input + pesan, panel bergaris, input, baris item, separator | Low | P1 · #162 |
| 163 | `auth-11` - Split Testimonial Login | Form · Auth | avatar, button, label + input + pesan, input, input + tombol, baris item, separator | Low | P1 · #163 |
| 164 | `auth-20` - Centered Password Login | Form · Auth | button, kartu, label + input + pesan, input, input + tombol, baris item, separator | Low | P1 · #164 |
| 165 | `auth-17` - Centered Method Picker | Form · Auth | alert, button, label + input + pesan, input, baris item | Med | P1 · #165 |
| 166 | `auth-6` - Founder Story Login | Form · Auth | button, label + input + pesan, input, input + tombol, baris item, separator | Med | P1 · #166 |
| 167 | `auth-9` - Rotating Quotes Login | Form · Auth | avatar, button, label + input + pesan, input, baris item, separator | Med | P1 · #167 |
| 168 | `auth-14` - Workspace Sign-In | Form · Auth | button, label + input + pesan, input, input + tombol, baris item, separator | Med | P1 · #168 |
| 169 | `auth-1` - Photo Split Login | Form · Auth | button, kartu, label + input + pesan, input, input + tombol, baris item, separator | Med | P1 · #169 |
| 170 | `auth-18` - Social Proof Login | Form · Auth | avatar, button, label + input + pesan, input, input + tombol, baris item, separator | Med | P1 · #170 |
| 171 | `auth-12` - Split Method Picker | Form · Auth | alert, avatar, button, label + input + pesan, input, baris item | Med | P1 · #171 |
| 172 | `auth-2` - Customer Quotes Login | Form · Auth | carousel + JS, avatar, button, kartu, label + input + pesan, input, input + tombol +2 | High | P1 · #172 |
| 173 | `empty-state-2` - No Search Results | Empty state | button, grup tombol, empty state | Low | P1 · #173 |
| 174 | `empty-state-14` - Enable Organizations | Empty state | button, empty state, panel bergaris, tumpukan ikon, separator, tooltip | Low | P1 · #174 |
| 175 | `empty-state-13` - Cloud Storage Connect | Empty state | empty state, panel bergaris, tumpukan ikon, separator | Low | P1 · #175 |
| 176 | `empty-state-8` - Settings Setup Tabs | Empty state | tab ARIA, button, empty state, tumpukan ikon, area scroll | Low | P1 · #176 |
| 177 | `empty-state-1` - Data Import Start | Empty state | button, empty state, baris item | Med | P1 · #177 |
| 178 | `empty-state-12` - Export Filters | Empty state | button, grup tombol, menu popover + JS, empty state, tumpukan ikon, separator | Med | P1 · #178 |
| 179 | `empty-state-9` - Invite Members Prompt | Empty state | button, empty state, tumpukan ikon | Med | P1 · #179 |
| 180 | `empty-state-3` - First Project | Empty state | button, empty state, baris item | Med | P1 · #180 |
| 181 | `form-2` - Checkout Setup | Form | badge, button, checkbox, label + input + pesan, panel bergaris, input + tombol, select / listbox +1 | Med | P2 · #181 |
| 182 | `form-4` - Auth Method Settings | Form | tab ARIA, alert, badge, button, kartu, checkbox, label + input + pesan +7 | Med | P2 · #182 |
| 183 | `settings-2` - Privacy Controls | Form · Settings | badge, button, panel bergaris, baris item, switch | Low | P2 · #183 |
| 184 | `settings-5` - Role Capabilities | Form · Settings | badge, button, panel bergaris, baris item, switch | Low | P2 · #184 |
| 185 | `dialog-7` - Support Hub | Dialog · Modal | dialog, avatar, badge, button, kartu, baris item, separator | Low | P2 · #185 |
| 186 | `dialog-6` - Connect App Picker | Dialog · Modal | dialog, button, checkbox, empty state, input + tombol, baris item, kbd +1 | Low | P2 · #186 |
| 187 | `sheet-2` - Help Center | Drawer · Sheet | drawer, badge, button, input + tombol, baris item, area scroll, tooltip | Low | P2 · #187 |
| 188 | `sheet-7` - Notifications Feed | Drawer · Sheet | drawer, avatar, badge, button, grup tombol, progress bar, rating bintang +3 | Low | P2 · #188 |
| 189 | `kanban-board-4` - Feature Roadmap Votes | Board · Kanban | papan + drag-drop JS, badge, button, panel bergaris, progress bar | High | P2 · #189 |
| 190 | `kanban-board-3` - Sales Pipeline | Board · Kanban | papan + drag-drop JS, avatar, badge, button, kartu, baris item, rating bintang | High | P2 · #190 |
| 191 | `event-calendar-6` - Lending Deal Calendar | Calendar | kalender grid + drag JS, date picker, dialog (konfirmasi), drawer, avatar, badge, button +13 | High | P2 · #191 |
| 192 | `event-calendar-1` - Personal Calendar | Calendar | kalender grid + drag JS, date picker, dialog, dialog (konfirmasi), drawer, avatar, badge +14 | High | P2 · #192 |
| 193 | `schedule-7` - Webinar RSVP | Schedule · Calendar | avatar, badge, button, collapse, panel bergaris, separator, switch | Low | P2 · #193 |
| 194 | `schedule-2` - Time Range Picker | Schedule · Calendar | avatar, button, menu popover + JS, panel bergaris, label, select / listbox, tooltip | Med | P2 · #194 |
| 195 | `gantt-2` - Technician Dispatch | Gantt · Timeline | timeline CSS grid + drag JS, dialog, dialog (konfirmasi), drawer, avatar, badge, button +9 | High | P2 · #195 |
| 196 | `gantt-3` - Agent Playbook | Gantt · Timeline | timeline CSS grid + drag JS, dialog (konfirmasi), drawer, tab ARIA, alert, avatar, badge +13 | High | P2 · #196 |
| 197 | `timeline-5` - Release Changelog | Timeline | timeline, badge | Low | P2 · #197 |
| 198 | `timeline-2` - Account Rollout | Timeline | timeline, badge, button, grup tombol, rating bintang | Low | P2 · #198 |
| 199 | `wizard-1` - Billing Setup | Wizard · Stepper | stepper, badge, button, kartu, label + input + pesan, input, input + tombol +3 | Med | P2 · #199 |
| 200 | `wizard-2` - Vendor Onboarding | Wizard · Stepper | stepper, badge, button, checkbox, label + input + pesan, panel bergaris, input +4 | High | P2 · #200 |
| 201 | `onboarding-3` - Split-Screen Signup | Onboarding · Wizard | stepper, avatar, button, checkbox, combobox + JS, label + input + pesan, tumpukan ikon +6 | Med | P2 · #201 |
| 202 | `onboarding-7` - Screenshot Carousel Setup | Onboarding · Wizard | stepper, badge, button, checkbox, combobox + JS, label + input + pesan, tumpukan ikon +6 | High | P2 · #202 |
| 203 | `profile-4` - Mailbox Accounts | Profile · Card | avatar, badge, button, kartu, menu popover + JS, label + input + pesan, baris item +2 | Med | P2 · #203 |
| 204 | `profile-8` - Billing Settings | Profile · Card | tabel HTML, alert, badge, button, kartu, label + input + pesan, baris item +1 | Med | P2 · #204 |
| 205 | `chart-11` - Distance Tracker | Chart · sparkline | tab ARIA, panel bergaris | Low | P2 · #205 |
| 206 | `chart-15` - KPI Trend Cards | Chart · sparkline | panel bergaris | Low | P2 · #206 |
| 207 | `chart-40` - Firewall Traffic | Chart · bar | badge, button, grup tombol, menu popover + JS, panel bergaris, spinner, tooltip | Med | P2 · #207 |
| 208 | `chart-54` - Cloud Spend | Chart · pie | badge, button, grup tombol, menu popover + JS, empty state, panel bergaris, baris item +3 | Med | P2 · #208 |
| 209 | `chart-49` - Trial Journey | Chart · Sankey | Chart.js / Recharts, badge, button, panel bergaris, segmented control | Med | P2 · #209 |
| 210 | `chart-8` - API Health | Chart · radial | badge, button, grup tombol, menu popover + JS, empty state, panel bergaris, select / listbox +4 | Med | P2 · #210 |
| 211 | `chart-13` - Inflows by Source | Chart · pie | Chart.js / Recharts, badge, button, menu popover + JS, empty state, panel bergaris, skeleton +2 | Med | P2 · #211 |
| 212 | `chart-38` - Release Lanes | Chart · Status tracker | dialog (konfirmasi), avatar, badge, button, collapse, menu popover + JS, panel bergaris +3 | Med | P2 · #212 |
| 213 | `chart-12` - Inflows Gauge | Chart · radial | dialog, badge, button, grup tombol, menu popover + JS, empty state, label + input + pesan +7 | High | P2 · #213 |
| 214 | `chart-21` - Cashflow Trend | Chart · Composed | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, panel bergaris, tooltip | High | P2 · #214 |
| 215 | `chart-6` - Metric Switcher | Chart · line | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, panel bergaris, ubin ikon + Lucide +2 | High | P2 · #215 |
| 216 | `chart-32` - Cron Runner Load | Chart · bar | Chart.js / Recharts, badge, button, grup tombol, combobox + JS, menu popover + JS, panel bergaris +2 | High | P2 · #216 |
| 217 | `chart-39` - Deploy History | Chart · Status tracker | dialog, badge, button, menu popover + JS, empty state, label + input + pesan, panel bergaris +8 | High | P2 · #217 |
| 218 | `chart-37` - Canary Rollback | Chart · Composed | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, panel bergaris, ubin ikon + Lucide +2 | High | P2 · #218 |
| 219 | `chart-18` - Orders Overview | Chart · area | Chart.js / Recharts, dialog, tab ARIA, button, grup tombol, menu popover + JS, panel bergaris +2 | High | P2 · #219 |
| 220 | `chart-17` - Campaign Impressions | Chart · area | Chart.js / Recharts, color picker bawaan, badge, button, grup tombol, menu popover + JS, panel bergaris +2 | High | P2 · #220 |
| 221 | `chart-4` - Balance Tracker | Chart · line | Chart.js / Recharts, color picker bawaan, badge, button, grup tombol, menu popover + JS, panel bergaris +5 | High | P2 · #221 |
| 222 | `chart-51` - Retention Crossover | Chart · Slope | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, panel bergaris, range | High | P2 · #222 |
| 223 | `chart-53` - Pipeline Leakage | Chart · Sankey | Chart.js / Recharts, badge, button, kartu, menu popover + JS, separator, segmented control | High | P2 · #223 |
| 224 | `chart-50` - Error Budget Runway | Chart · Slope | Chart.js / Recharts, badge, button, menu popover + JS, panel bergaris, progress bar, segmented control | High | P2 · #224 |
| 225 | `data-grid-editing-4` - Pricing Plan Editor | Table · Data grid | tabel + JS (sort, filter, halaman), dialog (konfirmasi), badge, button, menu popover + JS, panel bergaris, input +3 | High | P2 · #225 |
| 226 | `data-grid-editing-3` - Project Intake | Table · Data grid | tabel + JS (sort, filter, halaman), dialog (konfirmasi), badge, button, kartu, menu popover + JS, input +4 | High | P2 · #226 |
| 227 | `data-grid-grouping-1` - Roadmap by Stage | Table · Data grid | tabel + JS (sort, filter, halaman), avatar, badge, button, menu popover + JS, label + input + pesan, input + tombol +4 | High | P2 · #227 |
| 228 | `data-grid-grouping-2` - Revenue by Region | Table · Data grid | tabel + JS (sort, filter, halaman), avatar, badge, button, menu popover + JS, label + input + pesan, panel bergaris +4 | High | P2 · #228 |
| 229 | `data-grid-expansion-3` - Release Approvals | Table · Data grid | tabel + JS (sort, filter, halaman), avatar, badge, button, kartu, menu popover + JS, label + input + pesan +7 | High | P2 · #229 |
| 230 | `data-grid-expansion-2` - Cash Flow Waterfall | Table · Data grid | tabel + JS (sort, filter, halaman), date picker, tab ARIA, badge, button, grup tombol, kartu +6 | High | P2 · #230 |
| 231 | `data-grid-drag-drop-2` - Routing Rules | Table · Data grid | tabel + JS (sort, filter, halaman), badge, button, kartu, menu popover + JS, empty state, tumpukan ikon +2 | High | P2 · #231 |
| 232 | `data-grid-drag-drop-3` - Dispatch Layout Presets | Table · Data grid | tabel + JS (sort, filter, halaman), badge, button, panel bergaris, baris item | High | P2 · #232 |
| 233 | `data-grid-virtualization-1` - Card Payments Ledger | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, avatar, badge, button, menu popover + JS, label + input + pesan +6 | High | P2 · #233 |
| 234 | `data-grid-virtualization-2` - Shipment Exceptions | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, avatar, badge, button, menu popover + JS, label + input + pesan +6 | High | P2 · #234 |
| 235 | `form-10` - Customer Onboarding | Form | badge, button, kartu, combobox + JS, label + input + pesan, input + tombol, radio +5 | Med | P2 · #235 |
| 236 | `form-6` - Business Verification | Form | dialog, badge, button, label + input + pesan, panel bergaris, input, select / listbox +3 | Med | P2 · #236 |
| 237 | `settings-16` - Connected Apps | Form · Settings | badge, button, panel bergaris, baris item | Low | P2 · #237 |
| 238 | `settings-4` - App Connections | Form · Settings | badge, button, menu popover + JS, panel bergaris, baris item | Low | P2 · #238 |
| 239 | `dialog-14` - OAuth Consent | Dialog · Modal | dialog, button, label + input + pesan, baris item, radio | Low | P2 · #239 |
| 240 | `dialog-3` - Cancel Plan Survey | Dialog · Modal | dialog, alert, button, checkbox, label + input + pesan, textarea, tooltip | Med | P2 · #240 |
| 241 | `sheet-3` - Keyboard Shortcuts | Drawer · Sheet | drawer, button, empty state, input + tombol, kbd, area scroll | Med | P2 · #241 |
| 242 | `sheet-6` - View Customizer | Drawer · Sheet | drawer, button, label + input + pesan, radio, area scroll, switch, tooltip | Med | P2 · #242 |
| 243 | `kanban-board-1` - Bug Triage | Board · Kanban | papan + drag-drop JS, avatar, badge, button, kartu | High | P2 · #243 |
| 244 | `kanban-board-5` - Progress Ring Workflow | Board · Kanban | papan + drag-drop JS, avatar, badge, button, kartu, baris item | High | P2 · #244 |
| 245 | `event-calendar-2` - Mini Month Calendar | Calendar | kalender grid + drag JS, date picker, dialog, dialog (konfirmasi), drawer, avatar, badge +14 | High | P2 · #245 |
| 246 | `event-calendar-4` - Shift Roster | Calendar | kalender grid + drag JS, date picker, dialog, dialog (konfirmasi), drawer, alert, avatar +19 | High | P2 · #246 |
| 247 | `schedule-9` - Session Booking | Schedule · Calendar | date picker, button, panel bergaris, baris item, area scroll, select / listbox | Med | P2 · #247 |
| 248 | `schedule-1` - Appointment Planner | Schedule · Calendar | date picker, avatar, badge, button, panel bergaris, baris item, popover + JS +2 | Med | P2 · #248 |
| 249 | `gantt-4` - Resource Capacity | Gantt · Timeline | timeline CSS grid + drag JS, dialog (konfirmasi), drawer, alert, avatar, badge, button +13 | High | P2 · #249 |
| 250 | `gantt-1` - Project Timeline | Gantt · Timeline | timeline CSS grid + drag JS, date picker, dialog, dialog (konfirmasi), avatar, badge, button +12 | High | P2 · #250 |
| 251 | `timeline-1` - Customer Activation | Timeline | timeline, avatar, badge, collapse, panel bergaris, spinner | Low | P2 · #251 |
| 252 | `timeline-3` - Finance Activity | Timeline | timeline, avatar, badge, button, grup tombol, popover + JS | Low | P2 · #252 |
| 253 | `wizard-7` - Fund Transfer | Wizard · Stepper | stepper, alert, avatar, button, checkbox, combobox + JS, empty state +9 | High | P2 · #253 |
| 254 | `wizard-5` - Team Invitations | Wizard · Stepper | tabel HTML, stepper, alert, avatar, badge, button, label + input + pesan +7 | High | P2 · #254 |
| 255 | `onboarding-6` - Agent & API Setup | Onboarding · Wizard | stepper, avatar, button, checkbox, collapse, combobox + JS, label + input + pesan +9 | High | P2 · #255 |
| 256 | `onboarding-8` - CLI Agent Setup | Onboarding · Wizard | stepper, avatar, badge, button, checkbox, collapse, combobox + JS +10 | High | P2 · #256 |
| 257 | `profile-7` - Meeting Capture | Profile · Card | badge, button, kartu, checkbox, label + input + pesan, select / listbox, separator +3 | Med | P2 · #257 |
| 258 | `profile-5` - Notification Digest | Profile · Card | tabel HTML, badge, button, kartu, checkbox, label + input + pesan, baris item +4 | Med | P2 · #258 |
| 259 | `chart-3` - Wallet Balances | Chart · sparkline | Chart.js / Recharts, panel bergaris | Med | P2 · #259 |
| 260 | `chart-5` - Wealth Overview | Chart · sparkline | Chart.js / Recharts, badge, panel bergaris | Med | P2 · #260 |
| 261 | `chart-47` - Sync Run History | Chart · bar | Chart.js / Recharts, dialog (konfirmasi), badge, button, grup tombol, menu popover + JS, empty state +6 | High | P2 · #261 |
| 262 | `chart-34` - Cron Run History | Chart · Status tracker | badge, button, grup tombol, menu popover + JS, empty state, panel bergaris, hover card + JS +5 | High | P2 · #262 |
| 263 | `chart-9` - Yearly Fund Inflows | Chart · bar | badge, button, grup tombol, menu popover + JS, panel bergaris, ubin ikon + Lucide, spinner +3 | High | P2 · #263 |
| 264 | `chart-19` - Liquidity Flows | Chart · Composed | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, panel bergaris, ubin ikon + Lucide +3 | High | P2 · #264 |
| 265 | `chart-56` - Revenue Map | Chart · Composed | button, menu popover + JS, empty state, panel bergaris, baris item, select / listbox, skeleton | High | P2 · #265 |
| 266 | `chart-7` - Error Budgets | Chart · radial | Chart.js / Recharts, tabel HTML, badge, button, menu popover + JS, empty state, panel bergaris +5 | High | P2 · #266 |
| 267 | `chart-26` - Floor Monitor | Chart · line | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, empty state, label + input + pesan +8 | High | P2 · #267 |
| 268 | `chart-23` - Social Engagement | Chart · line | Chart.js / Recharts, tabel HTML, badge, button, grup tombol, menu popover + JS, empty state +9 | High | P2 · #268 |
| 269 | `chart-52` - Inbound Leads | Chart · area | Chart.js / Recharts, dialog, color picker bawaan, button, grup tombol, kartu, menu popover + JS +3 | High | P2 · #269 |
| 270 | `chart-48` - Revenue Flow | Chart · Sankey | Chart.js / Recharts, badge, button, menu popover + JS, panel bergaris, select / listbox, segmented control | High | P2 · #270 |
| 271 | `chart-27` - Browser Usage | Chart · pie | Chart.js / Recharts, tabel HTML, badge, button, grup tombol, menu popover + JS, empty state +7 | High | P2 · #271 |
| 272 | `chart-16` - Generation Mix | Chart · area | Chart.js / Recharts, dialog, button, grup tombol, menu popover + JS, panel bergaris, spinner +2 | High | P2 · #272 |
| 273 | `chart-55` - Working Agreements | Chart · Status tracker | tabel HTML, dialog, avatar, badge, button, grup tombol, menu popover + JS +9 | High | P2 · #273 |
| 274 | `data-grid-editing-2` - Product Inventory | Table · Data grid | tabel + JS (sort, filter, halaman), dialog (konfirmasi), badge, button, menu popover + JS, panel bergaris, input +4 | High | P2 · #274 |
| 275 | `data-grid-editing-1` - Label Manager | Table · Data grid | drag-drop JS, dialog (konfirmasi), button, empty state, label + input + pesan, tumpukan ikon, input +2 | High | P2 · #275 |
| 276 | `data-grid-grouping-4` - Bill of Materials | Table · Data grid | tabel + JS (sort, filter, halaman), badge, button, menu popover + JS, label + input + pesan, panel bergaris, ubin ikon + Lucide +5 | High | P2 · #276 |
| 277 | `data-grid-grouping-6` - Editorial Pipeline | Table · Data grid | tabel + JS (sort, filter, halaman), avatar, badge, button, menu popover + JS, label + input + pesan, panel bergaris +5 | High | P2 · #277 |
| 278 | `data-grid-expansion-1` - Sub-Task Tracker | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, tab ARIA, avatar, badge, button, checkbox +8 | High | P2 · #278 |
| 279 | `data-grid-drag-drop-1` - Sprint Backlog | Table · Data grid | tabel + JS (sort, filter, halaman), avatar, badge, button, menu popover + JS, empty state, panel bergaris +2 | High | P2 · #279 |
| 280 | `data-grid-drag-drop-4` - Shared Drive Folders | Table · Data grid | tabel + JS (sort, filter, halaman), avatar, badge, button, menu popover + JS, empty state, panel bergaris +1 | High | P2 · #280 |
| 281 | `form-11` - Deploy App Setup | Form | badge, button, kartu, label + input + pesan, input, input + tombol, baris item +4 | Med | P2 · #281 |
| 282 | `form-12` - New Product Form | Form | alert, badge, button, kartu, combobox + JS, label + input + pesan, input +9 | High | P2 · #282 |
| 283 | `settings-10` - Security Settings | Form · Settings | badge, panel bergaris, baris item, select / listbox, separator, switch | Low | P2 · #283 |
| 284 | `settings-13` - Integrations Gallery | Form · Settings | button, panel bergaris, baris item, switch | Low | P2 · #284 |
| 285 | `dialog-1` - Duration Picker | Dialog · Modal | dialog, button, label + input + pesan, baris item, select / listbox, segmented control, tooltip | Med | P2 · #285 |
| 286 | `dialog-5` - Template Library | Dialog · Modal | dialog, badge, button, empty state, input, baris item, label +3 | Med | P2 · #286 |
| 287 | `sheet-11` - Metric Detail Sheet | Drawer · Sheet | timeline, drawer, avatar, badge, button, progress bar, area scroll +1 | Med | P2 · #287 |
| 288 | `sheet-10` - Copilot Chat | Drawer · Sheet | drawer, button, menu popover + JS, label + input + pesan, input + tombol, area scroll, tooltip | Med | P2 · #288 |
| 289 | `kanban-board-6` - Support Escalations | Board · Kanban | papan + drag-drop JS, avatar, badge, button, kartu, baris item | High | P2 · #289 |
| 290 | `kanban-board-8` - Release Readiness | Board · Kanban | papan + drag-drop JS, avatar, badge, button, panel bergaris, baris item, progress bar | High | P2 · #290 |
| 291 | `event-calendar-3` - Hotel Front Desk | Calendar | kalender grid + drag JS, date picker, dialog, dialog (konfirmasi), drawer, avatar, badge +17 | High | P2 · #291 |
| 292 | `event-calendar-5` - Clinic Chair Board | Calendar | kalender grid + drag JS, date picker, dialog (konfirmasi), drawer, tab ARIA, avatar, badge +14 | High | P2 · #292 |
| 293 | `schedule-4` - Booking Page | Schedule · Calendar | date picker, avatar, button, panel bergaris, baris item, area scroll, select / listbox | Med | P2 · #293 |
| 294 | `schedule-10` - Due Date Picker | Schedule · Calendar | date picker, button, panel bergaris, baris item, area scroll, select / listbox, separator | Med | P2 · #294 |
| 295 | `timeline-6` - Approval Workflow | Timeline | timeline, avatar, badge, button, grup tombol, rating bintang | Med | P2 · #295 |
| 296 | `timeline-7` - Activity Dropdown | Timeline | timeline, badge, button, grup tombol, menu popover + JS, rating bintang, area scroll +1 | Med | P2 · #296 |
| 297 | `wizard-4` - Plan Upgrade | Wizard · Stepper | date picker, stepper, alert, badge, button, kartu, label + input + pesan +7 | High | P2 · #297 |
| 298 | `wizard-6` - Product Setup Wizard | Wizard · Stepper | tabel HTML, stepper, dialog, dialog (konfirmasi), accordion, alert, badge +14 | High | P2 · #298 |
| 299 | `onboarding-5` - Onboarding Dialog | Onboarding · Wizard | dialog, avatar, button, checkbox, combobox + JS, label + input + pesan, tumpukan ikon +6 | High | P2 · #299 |
| 300 | `onboarding-4` - Centered Setup Flow | Onboarding · Wizard | stepper, avatar, button, checkbox, combobox + JS, label + input + pesan, panel bergaris +7 | High | P2 · #300 |
| 301 | `profile-6` - Referral Rewards | Profile · Card | avatar, badge, button, kartu, label + input + pesan, input + tombol, baris item +3 | Med | P2 · #301 |
| 302 | `profile-9` - Account Settings Hub | Profile · Card | aside + nav, badge, button, kartu, checkbox, label + input + pesan, input +6 | Med | P2 · #302 |
| 303 | `chart-46` - Connection Health | Chart · sparkline | Chart.js / Recharts, panel bergaris | Med | P2 · #303 |
| 304 | `chart-2` - KPI Strip | Chart · sparkline | Chart.js / Recharts, badge, panel bergaris | Med | P2 · #304 |
| 305 | `chart-10` - Training Volume | Chart · bar | Chart.js / Recharts, dialog, button, grup tombol, kartu, menu popover + JS, spinner +2 | High | P2 · #305 |
| 306 | `chart-35` - Audit Log Volume | Chart · bar | Chart.js / Recharts, avatar, badge, button, grup tombol, menu popover + JS, panel bergaris +3 | High | P2 · #306 |
| 307 | `chart-36` - Operating Margin | Chart · Composed | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, empty state, panel bergaris +6 | High | P2 · #307 |
| 308 | `chart-20` - Sales vs Goal | Chart · Composed | Chart.js / Recharts, dialog, color picker bawaan, badge, button, grup tombol, kartu +3 | High | P2 · #308 |
| 309 | `chart-22` - Revenue Trend | Chart · line | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, empty state, panel bergaris +5 | High | P2 · #309 |
| 310 | `chart-24` - Sales vs Traffic | Chart · line | Chart.js / Recharts, dialog, color picker bawaan, badge, button, grup tombol, kartu +6 | High | P2 · #310 |
| 311 | `data-grid-editing-6` - Stock Reorder Plan | Table · Data grid | tabel + JS (sort, filter, halaman), cascader + JS, avatar, badge, button, menu popover + JS, empty state +7 | High | P2 · #311 |
| 312 | `data-grid-editing-5` - Task Spreadsheet | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, date picker, dialog, dialog (konfirmasi), drawer, cascader + JS +19 | High | P2 · #312 |
| 313 | `data-grid-grouping-5` - Reporting Hierarchy | Table · Data grid | tabel + JS (sort, filter, halaman), avatar, badge, button, checkbox, menu popover + JS, label + input + pesan +6 | High | P2 · #313 |
| 314 | `data-grid-grouping-7` - Studio Delivery Board | Table · Data grid | tabel + JS (sort, filter, halaman), avatar, badge, button, checkbox, menu popover + JS, empty state +6 | High | P2 · #314 |
| 315 | `form-9` - Role Permission Invite | Form | tree list, badge, button, kartu, checkbox, combobox + JS, empty state +8 | High | P2 · #315 |
| 316 | `form-8` - API Keys Manager | Form | dialog, alert, avatar, badge, button, grup tombol, checkbox +10 | High | P2 · #316 |
| 317 | `form-1` - Profile Settings | Form | date picker, avatar, badge, button, kartu, combobox + JS, label + input + pesan +8 | High | P2 · #317 |
| 318 | `form-7` - Ticket Properties | Form | date picker, avatar, badge, button, combobox + JS, label + input + pesan, panel bergaris +8 | High | P2 · #318 |
| 319 | `form-5` - Member Profile Admin | Form | tab ARIA, avatar, badge, button, kartu, combobox + JS, menu popover + JS +12 | High | P2 · #319 |
| 320 | `form-3` - Invoice Creator | Form | tabel HTML, date picker, badge, button, kartu, combobox + JS, label + input + pesan +7 | High | P2 · #320 |
| 321 | `settings-6` - Integration Events | Form · Settings | button, panel bergaris, baris item, switch | Low | P2 · #321 |
| 322 | `settings-15` - Workspace Preferences | Form · Settings | avatar, badge, button, panel bergaris, baris item, popover + JS, separator +1 | Low | P2 · #322 |
| 323 | `settings-8` - Webhook Endpoints | Form · Settings | badge, button, menu popover + JS, panel bergaris, baris item, separator, switch +1 | Low | P2 · #323 |
| 324 | `settings-3` - General Settings | Form · Settings | badge, button, label + input + pesan, panel bergaris, input, input + tombol, select / listbox +2 | Med | P2 · #324 |
| 325 | `settings-9` - General & Display | Form · Settings | badge, collapse, panel bergaris, baris item, select / listbox, separator, switch | Med | P2 · #325 |
| 326 | `settings-11` - Notification Channels | Form · Settings | tabel HTML, tab ARIA, checkbox | Med | P2 · #326 |
| 327 | `settings-12` - Notification Delivery | Form · Settings | badge, button, kartu, collapse, label + input + pesan, baris item, select / listbox +2 | Med | P2 · #327 |
| 328 | `settings-1` - Import Sources | Form · Settings | badge, button, kartu, checkbox, label + input + pesan, panel bergaris, baris item | Med | P2 · #328 |
| 329 | `settings-7` - Account Settings | Form · Settings | tab ARIA, alert, avatar, badge, button, kartu, label + input + pesan +6 | Med | P2 · #329 |
| 330 | `settings-14` - API Integrations | Form · Settings | tabel + JS (sort, filter, halaman), badge, button, panel bergaris, baris item, skeleton, switch +1 | Med | P2 · #330 |
| 331 | `dialog-16` - Duplicate Check | Dialog · Modal | dialog, avatar, badge, button, empty state, baris item, skeleton | Med | P2 · #331 |
| 332 | `dialog-11` - Finance Account Setup | Dialog · Modal | dialog, button, kartu, label + input + pesan, input, input + tombol | Med | P2 · #332 |
| 333 | `dialog-13` - Project Templates | Dialog · Modal | dialog, avatar, badge, button, checkbox, menu popover + JS, label + input + pesan +5 | Med | P2 · #333 |
| 334 | `dialog-2` - Bulk Email Invite | Dialog · Modal | dialog, badge, button, label + input + pesan, input, select / listbox | Med | P2 · #334 |
| 335 | `dialog-8` - Per-Person Invite | Dialog · Modal | dialog, button, label + input + pesan, input, select / listbox | Med | P2 · #335 |
| 336 | `dialog-4` - Launch Checklist | Dialog · Modal | dialog, accordion, badge, button, input + tombol, baris item, area scroll +1 | Med | P2 · #336 |
| 337 | `dialog-10` - Account Settings Modal | Dialog · Modal | dialog, tab ARIA, avatar, badge, button, label + input + pesan, input +6 | Med | P2 · #337 |
| 338 | `dialog-9` - Project With Cover | Dialog · Modal | dialog, alert, avatar, button, checkbox, combobox + JS, label + input + pesan +5 | High | P2 · #338 |
| 339 | `dialog-12` - Quick Create Entry | Dialog · Modal | date picker, dialog, tab ARIA, avatar, button, checkbox, combobox + JS +5 | High | P2 · #339 |
| 340 | `sheet-8` - Relay Settings | Drawer · Sheet | drawer, button, label + input + pesan, input, area scroll, select / listbox, switch +1 | Med | P2 · #340 |
| 341 | `sheet-4` - AI Model Chat | Drawer · Sheet | drawer, button, label + input + pesan, input + tombol, area scroll, select / listbox, tooltip | Med | P2 · #341 |
| 342 | `sheet-5` - Comment Thread | Drawer · Sheet | drawer, avatar, badge, button, menu popover + JS, label + input + pesan, input + tombol +3 | Med | P2 · #342 |
| 343 | `sheet-13` - New Cron Job | Drawer · Sheet | drawer, avatar, badge, button, label + input + pesan, input, input + tombol +3 | Med | P2 · #343 |
| 344 | `sheet-21` - New SLO | Drawer · Sheet | drawer, avatar, button, label + input + pesan, input, input angka + stepper, select / listbox +3 | Med | P2 · #344 |
| 345 | `sheet-23` - New Connection | Drawer · Sheet | stepper, drawer, avatar, badge, button, checkbox, empty state +11 | High | P2 · #345 |
| 346 | `sheet-19` - Firewall Request | Drawer · Sheet | bilah filter + popover, drawer, tab ARIA, blok kode (Shiki, gratis), alert, badge, button +3 | High | P2 · #346 |
| 347 | `sheet-14` - Audit Event Detail | Drawer · Sheet | timeline, drawer, tab ARIA, blok kode (Shiki, gratis), alert, avatar, badge +4 | High | P2 · #347 |
| 348 | `sheet-1` - Create Project | Drawer · Sheet | date picker, dialog, drawer, avatar, button, checkbox, combobox + JS +4 | High | P2 · #348 |
| 349 | `sheet-24` - Dataset Preview | Drawer · Sheet | tabel HTML, drawer, alert, badge, button, empty state, panel bergaris +8 | High | P2 · #349 |
| 350 | `sheet-17` - New Firewall Rule | Drawer · Sheet | bilah filter + popover, drawer, blok kode (Shiki, gratis), badge, button, label + input + pesan, panel bergaris +5 | High | P2 · #350 |
| 351 | `sheet-9` - Ticket Edit Sheet | Drawer · Sheet | date picker, drawer, avatar, badge, button, combobox + JS, label + input + pesan +8 | High | P2 · #351 |
| 352 | `sheet-18` - Edit Firewall Rule | Drawer · Sheet | bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, blok kode (Shiki, gratis), avatar, badge +9 | High | P2 · #352 |
| 353 | `sheet-12` - Cron Job Detail | Drawer · Sheet | Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, blok kode (Shiki, gratis), accordion, alert +18 | High | P2 · #353 |
| 354 | `sheet-16` - Failed Deploy | Drawer · Sheet | Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, blok kode (Shiki, gratis), alert, avatar +12 | High | P2 · #354 |
| 355 | `sheet-20` - SLO Error Budget | Drawer · Sheet | Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, alert, avatar, badge +15 | High | P2 · #355 |
| 356 | `sheet-22` - Data Connection | Drawer · Sheet | Chart.js / Recharts, tabel HTML, dialog, dialog (konfirmasi), drawer, tab ARIA, alert +19 | High | P2 · #356 |
| 357 | `sheet-15` - Canary Rollout | Drawer · Sheet | Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, blok kode (Shiki, gratis), alert, avatar +12 | High | P2 · #357 |
| 358 | `kanban-board-9` - Recruiting Pipeline | Board · Kanban | papan + drag-drop JS, avatar, badge, button, panel bergaris, baris item, progress bar | High | P2 · #358 |
| 359 | `kanban-board-10` - Access Review | Board · Kanban | papan + drag-drop JS, avatar, badge, button, kartu, baris item, rating bintang | High | P2 · #359 |
| 360 | `kanban-board-7` - Renewals Risk | Board · Kanban | papan + drag-drop JS, avatar, badge, button, kartu, empty state, tumpukan ikon +2 | High | P2 · #360 |
| 361 | `kanban-board-2` - Collapsible Columns | Board · Kanban | papan + drag-drop JS, avatar, badge, button, kartu, baris item | High | P2 · #361 |
| 362 | `schedule-3` - Meeting Scheduler | Schedule · Calendar | date picker, button, panel bergaris, input, label, area scroll, select / listbox +3 | Med | P2 · #362 |
| 363 | `schedule-8` - Team Agenda | Schedule · Calendar | date picker, avatar, button, panel bergaris, baris item, popover + JS, area scroll +2 | High | P2 · #363 |
| 364 | `schedule-6` - Create Schedule | Schedule · Calendar | date picker, alert, avatar, button, combobox + JS, label + input + pesan, panel bergaris +7 | High | P2 · #364 |
| 365 | `schedule-5` - Team Attendance | Schedule · Calendar | Chart.js / Recharts, date picker, avatar, badge, button, menu popover + JS, panel bergaris +4 | High | P2 · #365 |
| 366 | `timeline-4` - Team Activity Feed | Timeline | timeline, avatar, badge, button, grup tombol, menu popover + JS, popover + JS +2 | Med | P2 · #366 |
| 367 | `timeline-8` - Team Activity Sheet | Timeline | timeline, drawer, avatar, badge, button, grup tombol, menu popover + JS +3 | Med | P2 · #367 |
| 368 | `timeline-9` - Finance Activity Sheet | Timeline | timeline, drawer, avatar, badge, button, grup tombol, area scroll | Med | P2 · #368 |
| 369 | `wizard-3` - Send Invoice | Wizard · Stepper | tabel HTML, date picker, stepper, badge, button, kartu, combobox + JS +9 | High | P2 · #369 |
| 370 | `onboarding-9` - Marketing Hero Signup | Onboarding · Wizard | stepper, avatar, button, kartu, checkbox, combobox + JS, label + input + pesan +7 | High | P2 · #370 |
| 371 | `onboarding-1` - Live Preview Wizard | Onboarding · Wizard | stepper, avatar, button, kartu, checkbox, combobox + JS, label + input + pesan +7 | High | P2 · #371 |
| 372 | `onboarding-2` - Sidebar Stepper Wizard | Onboarding · Wizard | stepper, avatar, button, checkbox, combobox + JS, label + input + pesan, panel bergaris +7 | High | P2 · #372 |
| 373 | `profile-3` - Personal Profile | Profile · Card | alert, avatar, badge, button, kartu, combobox + JS, label + input + pesan +6 | High | P2 · #373 |
| 374 | `profile-10` - Developer API Keys | Profile · Card | tabel HTML, dialog, dialog (konfirmasi), tab ARIA, blok kode (Shiki, gratis), avatar, badge +10 | High | P2 · #374 |
| 375 | `profile-1` - Account & Team Settings | Profile · Card | tabel + JS (sort, filter, halaman), dialog (konfirmasi), tab ARIA, alert, avatar, badge, button +15 | High | P2 · #375 |
| 376 | `profile-2` - Admin Permissions | Profile · Card | tabel + JS (sort, filter, halaman), tabel HTML, dialog (konfirmasi), tab ARIA, alert, avatar, badge +17 | High | P2 · #376 |
| 377 | `chart-25` - Order Metrics | Chart · sparkline | Chart.js / Recharts, badge, panel bergaris, separator | Med | P2 · #377 |
| 378 | `chart-31` - Cron Job Health | Chart · sparkline | Chart.js / Recharts, badge, panel bergaris, ubin ikon + Lucide, progress bar, spinner | Med | P2 · #378 |
| 379 | `chart-1` - Inventory Health | Chart · sparkline | Chart.js / Recharts, tab ARIA, badge, button, panel bergaris | Med | P2 · #379 |
| 380 | `chart-41` - SLO Fleet Health | Chart · sparkline | Chart.js / Recharts, badge, panel bergaris, ubin ikon + Lucide | Med | P2 · #380 |
| 381 | `chart-44` - SLO Budgets | Chart · sparkline | dialog, badge, button, menu popover + JS, empty state, label + input + pesan, panel bergaris +7 | High | P2 · #381 |
| 382 | `chart-45` - Data Sync Activity | Chart · bar | Chart.js / Recharts, badge, button, grup tombol, menu popover + JS, empty state, panel bergaris +4 | High | P2 · #382 |
| 383 | `chart-29` - Inventory Velocity | Chart · bar | Chart.js / Recharts, color picker bawaan, badge, button, grup tombol, menu popover + JS, panel bergaris +3 | High | P2 · #383 |
| 384 | `chart-42` - Error Budget Burn | Chart · bar | Chart.js / Recharts, dialog (konfirmasi), badge, button, grup tombol, menu popover + JS, panel bergaris +3 | High | P2 · #384 |
| 385 | `chart-30` - Transit vs Target | Chart · bar | Chart.js / Recharts, dialog, badge, button, grup tombol, menu popover + JS, panel bergaris +4 | High | P2 · #385 |
| 386 | `chart-33` - Cron Run Durations | Chart · bar | Chart.js / Recharts, dialog (konfirmasi), drawer, blok kode (Shiki, gratis), color picker bawaan, badge, button +6 | High | P2 · #386 |
| 387 | `chart-43` - SLO Burn Rate | Chart · bar | Chart.js / Recharts, dialog (konfirmasi), badge, button, menu popover + JS, panel bergaris, ubin ikon + Lucide +2 | High | P2 · #387 |
| 388 | `data-grid-grouping-3` - Patient Access Cohorts | Table · Data grid | tabel + JS (sort, filter, halaman), tab ARIA, badge, button, label + input + pesan, panel bergaris, hover card + JS +5 | High | P2 · #388 |
| 389 | `shop-hero-4` - Category Shop Hero | Hero · Shop | baris item | Low | P3 · #389 |
| 390 | `shop-hero-8` - Collection Quilt | Hero · Shop | (statis) | Low | P3 · #390 |
| 391 | `review-4` - Pull-Quote Reviews | List · Review | avatar, button, rating bintang | Low | P3 · #391 |
| 392 | `coupon-5` - Free Shipping Bar | Card · Form | button | Low | P3 · #392 |
| 393 | `coupon-6` - Flash Sale Bar | Card · Form | button | Low | P3 · #393 |
| 394 | `comparison-5` - Alternatives Switcher | Table · Comparison | badge, button | Low | P3 · #394 |
| 395 | `category-card-1` - Category Browse Grid | Card · Category | badge, breadcrumb, button | Low | P3 · #395 |
| 396 | `category-card-5` - Collection Guides | Card · Category | badge, breadcrumb, button | Low | P3 · #396 |
| 397 | `comparison-3` - Buying Guide Picks | Table · Comparison | badge, button, baris item | Low | P3 · #397 |
| 398 | `filter-sidebar-2` - Apply Bar Filters | Sidebar · Filter | button, checkbox, panel bergaris, label, separator, range | Low | P3 · #398 |
| 399 | `product-card-1` - Apparel Wishlist Grid | Card · Product | badge, breadcrumb, button | Low | P3 · #399 |
| 400 | `product-grid-2` - Stacked Panel Grid | Grid · Product | badge, button, panel bergaris | Low | P3 · #400 |
| 401 | `receipt-3` - Till Slip Receipt | Document · Receipt | button, kartu, baris item | Low | P3 · #401 |
| 402 | `product-card-9` - Four-Column Catalog | Card · Product | badge, breadcrumb, button, rating bintang | Low | P3 · #402 |
| 403 | `product-grid-1` - Swatch Swap Grid | Grid · Product | badge, button, kartu, baris item | Low | P3 · #403 |
| 404 | `review-2` - Topic Filter Reviews | List · Review | avatar, badge, button, rating bintang | Low | P3 · #404 |
| 405 | `wishlist-6` - Collection Rail Wishlist | Grid · List | breadcrumb, button, empty state, baris item | Low | P3 · #405 |
| 406 | `receipt-1` - Order Confirmation | Document · Receipt | badge, button, kartu, baris item, separator | Low | P3 · #406 |
| 407 | `wishlist-5` - Priority Wishlist | Grid · List | badge, button, empty state, baris item, tooltip | Low | P3 · #407 |
| 408 | `filter-sidebar-1` - Core Facets Filter | Sidebar · Filter | button, kartu, checkbox, label, separator, range | Low | P3 · #408 |
| 409 | `shopping-cart-3` - Data Table Cart | Cart · Table | badge, button, grup tombol, empty state, baris item, separator, tooltip | Low | P3 · #409 |
| 410 | `shopping-cart-7` - Add-to-Cart Drawer | Cart · Table | drawer, badge, button, grup tombol, empty state, baris item, progress bar +1 | Low | P3 · #410 |
| 411 | `checkout-6` - One-Page Checkout | Form · Checkout | badge, button, kartu, checkbox, label + input + pesan, input, baris item +3 | Med | P3 · #411 |
| 412 | `checkout-4` - Express Checkout | Form · Checkout | badge, button, kartu, label + input + pesan, input + tombol, baris item, separator | Med | P3 · #412 |
| 413 | `product-detail-3` - Spec Table Detail | Detail page | tabel HTML, avatar, badge, breadcrumb, button, grup tombol, kartu +6 | Med | P3 · #413 |
| 414 | `product-detail-6` - Single-Column Detail | Detail page | carousel + JS, avatar, badge, breadcrumb, button, grup tombol, baris item +1 | Med | P3 · #414 |
| 415 | `agent-activity-1` - Approval Run Console | Feed · Timeline | badge, button, menu popover + JS, panel bergaris, input + tombol, penanda / ikon, progress bar +2 | Med | P3 · #415 |
| 416 | `ai-chat-12` - Docs Support Assistant | Chat | aside + nav, bubble chat, button, collapse, menu popover + JS, empty state, label + input + pesan +9 | Med | P3 · #416 |
| 417 | `agent-activity-5` - Run Outcome Report | Feed · Timeline | badge, button, grup tombol, menu popover + JS, panel bergaris, baris item, skeleton +2 | Med | P3 · #417 |
| 418 | `ai-chat-8` - Voice Assistant Panel | Chat | aside + nav, alert, lampiran file, avatar, badge, bubble chat, button +15 | Med | P3 · #418 |
| 419 | `ai-usage-2` - Spend Map | Stats · Chart | drawer, avatar, badge, button, menu popover + JS, panel bergaris, ubin ikon + Lucide +7 | Med | P3 · #419 |
| 420 | `ai-usage-1` - Usage Planner | Stats · Chart | drawer, avatar, badge, button, menu popover + JS, label + input + pesan, panel bergaris +6 | High | P3 · #420 |
| 421 | `data-grid-advanced-7` - Fourplex Pro Forma | Table · Data grid | tabel + JS (sort, filter, halaman), dialog (konfirmasi), drawer, button, menu popover + JS, label + input + pesan, panel bergaris +4 | High | P3 · #421 |
| 422 | `data-grid-advanced-13` - HR Scorecard | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, avatar, button, grup tombol +14 | High | P3 · #422 |
| 423 | `flow-2` - AI Agent Builder | Diagram · Flow | dialog (konfirmasi), drawer, avatar, badge, breadcrumb, button, kartu +11 | High | P3 · #423 |
| 424 | `flow-1` - Automation Builder | Diagram · Flow | dialog (konfirmasi), drawer, alert, avatar, badge, breadcrumb, button +15 | High | P3 · #424 |
| 425 | `rich-text-editor-1` - Document Editor | Editor | dialog (konfirmasi), avatar, badge, button, grup tombol, checkbox, menu popover + JS +9 | High | P3 · #425 |
| 426 | `rich-text-editor-3` - Contract Redlines | Editor | dialog (konfirmasi), drawer, avatar, badge, button, grup tombol, kartu +14 | High | P3 · #426 |
| 427 | `whiteboard-1` - Design Review Board | Canvas · Whiteboard | dialog, dialog (konfirmasi), drawer, tab ARIA, avatar, badge, button +18 | High | P3 · #427 |
| 428 | `whiteboard-2` - Sprint Planning Board | Canvas · Whiteboard | dialog, dialog (konfirmasi), drawer, tab ARIA, avatar, badge, button +15 | High | P3 · #428 |
| 429 | `solution-inventory-9` - Shipment Tracking | Screen · Inventory | timeline, drawer, badge, button, panel bergaris, area scroll | Med | P3 · #429 |
| 430 | `solution-inventory-11` - Order Details | Screen · Inventory | timeline, drawer, badge, button, panel bergaris, input + tombol, baris item +3 | Med | P3 · #430 |
| 431 | `solution-billing-10` - Tenant Billing | Screen · Billing | alert, badge, button, empty state, panel bergaris, baris item, progress bar +4 | Med | P3 · #431 |
| 432 | `solution-crm-5` - Activity Timeline | Screen · CRM | timeline, avatar, badge, button, collapse, empty state, panel bergaris +3 | Med | P3 · #432 |
| 433 | `solution-ai-ops-2` - Provider Connections | Screen · AI Ops | dialog, badge, button, grup tombol, menu popover + JS, panel bergaris, baris item +2 | Med | P3 · #433 |
| 434 | `solution-agents-10` - Agent Run Settings | Screen · Agents | badge, button, label + input + pesan, panel bergaris, ubin ikon + Lucide, input + tombol, baris item +3 | Med | P3 · #434 |
| 435 | `solution-bookings-3` - Appointment Detail | Screen · Bookings | timeline, drawer, avatar, badge, button, baris item, progress bar +3 | Med | P3 · #435 |
| 436 | `solution-users-7` - SSO & SCIM | Screen · Users | alert, badge, button, menu popover + JS, label + input + pesan, panel bergaris, input + tombol +5 | Med | P3 · #436 |
| 437 | `solution-crm-4` - Deal Sheet | Screen · CRM | timeline, drawer, avatar, badge, button, progress bar, area scroll +2 | Med | P3 · #437 |
| 438 | `solution-analytics-9` - Alert Rules | Screen · Analytics | tab ARIA, alert, badge, button, kartu, label + input + pesan, select / listbox +2 | Med | P3 · #438 |
| 439 | `solution-billing-8` - Plan Change | Screen · Billing | stepper, alert, avatar, badge, button, kartu, label + input + pesan +2 | Med | P3 · #439 |
| 440 | `solution-users-6` - Access Audit Log | Screen · Users | timeline, tab ARIA, avatar, badge, button, collapse, empty state +2 | Med | P3 · #440 |
| 441 | `solution-bookings-2` - Appointment Calendar | Screen · Bookings | date picker, alert, avatar, badge, button, kartu, empty state +5 | Med | P3 · #441 |
| 442 | `solution-ai-ops-5` - Model Routing Policy | Screen · AI Ops | dialog, badge, button, menu popover + JS, label + input + pesan, panel bergaris, baris item +4 | High | P3 · #442 |
| 443 | `solution-analytics-8` - Metric Deep Dive | Screen · Analytics | Chart.js / Recharts, timeline, avatar, badge, breadcrumb, button, menu popover + JS +5 | High | P3 · #443 |
| 444 | `solution-agents-6` - Playbook Builder | Screen · Agents | stepper, dialog (konfirmasi), alert, avatar, badge, button, kartu +8 | High | P3 · #444 |
| 445 | `solution-digital-twin-1` - Stadium Seats | Screen · 3D scene | dialog, badge, button, grup tombol, panel bergaris, progress bar, range +2 | High | P3 · #445 |
| 446 | `solution-digital-twin-2` - Kart Live Timing | Screen · 3D scene | drawer, tab ARIA, badge, button, grup tombol, panel bergaris, spinner +1 | High | P3 · #446 |
| 447 | `solution-travel-1` - Travel Operator Home | Screen · Travel | tabel + JS (sort, filter, halaman), stepper, dialog (konfirmasi), drawer, tab ARIA, alert, avatar +15 | High | P3 · #447 |
| 448 | `solution-travel-2` - Itinerary Builder | Screen · Travel | drag-drop JS, stepper, dialog (konfirmasi), drawer, tab ARIA, alert, avatar +13 | High | P3 · #448 |
| 449 | `solution-files-1` - Drive Explorer | Screen · Files | tabel + JS (sort, filter, halaman), tree list, timeline, dialog, dialog (konfirmasi), drawer, tab ARIA +23 | High | P3 · #449 |
| 450 | `solution-dev-ops-1` - Cron Jobs | Screen · DevOps | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, blok kode (Shiki, gratis) +25 | High | P3 · #450 |
| 451 | `solution-dev-ops-5` - SLO Error Budgets | Screen · DevOps | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, alert +21 | High | P3 · #451 |
| 452 | `solution-map-1` - Dispatch Map | Screen · Map | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, palet perintah + JS, tabel HTML, timeline, dialog +33 | High | P3 · #452 |
| 453 | `shop-hero-2` - Bento Shop Hero | Hero · Shop | badge, button, baris item | Low | P3 · #453 |
| 454 | `shop-hero-5` - Dual Collection Hero | Hero · Shop | badge, button, baris item | Low | P3 · #454 |
| 455 | `category-card-6` - Seasonal Categories | Card · Category | badge, breadcrumb, button | Low | P3 · #455 |
| 456 | `category-card-4` - Featured Department | Card · Category | badge, breadcrumb, button, area scroll | Low | P3 · #456 |
| 457 | `coupon-1` - Promo Code Hero | Card · Form | badge, button, kartu, baris item | Low | P3 · #457 |
| 458 | `coupon-3` - Member Early Access | Card · Form | badge, button, panel bergaris, baris item | Low | P3 · #458 |
| 459 | `product-card-10` - Fashion Lookbook Grid | Card · Product | badge, breadcrumb, button, kartu | Low | P3 · #459 |
| 460 | `product-grid-3` - Add-to-Cart Grid | Grid · Product | badge, button, baris item, rating bintang | Low | P3 · #460 |
| 461 | `receipt-5` - Statement Receipt | Document · Receipt | badge, button, kartu, baris item, separator | Low | P3 · #461 |
| 462 | `wishlist-1` - Bulk Action Wishlist | Grid · List | badge, breadcrumb, button, checkbox, empty state, baris item | Low | P3 · #462 |
| 463 | `comparison-2` - Two-Product Compare | Table · Comparison | badge, button, select / listbox, tooltip | Low | P3 · #463 |
| 464 | `product-grid-6` - Shop-the-Look Grid | Grid · Product | badge, button, baris item, popover + JS | Low | P3 · #464 |
| 465 | `filter-sidebar-3` - Department Facet Filter | Sidebar · Filter | button, kartu, checkbox, label, radio, rating bintang, separator +2 | Low | P3 · #465 |
| 466 | `filter-sidebar-4` - Full Facet Panel | Sidebar · Filter | button, checkbox, panel bergaris, label, radio, rating bintang, separator +2 | Low | P3 · #466 |
| 467 | `receipt-4` - Delivered Order Receipt | Document · Receipt | badge, button, kartu, menu popover + JS, baris item, rating bintang, separator | Low | P3 · #467 |
| 468 | `comparison-6` - Compare Builder | Table · Comparison | badge, button | Low | P3 · #468 |
| 469 | `wishlist-2` - Restock Alert Wishlist | Grid · List | tab ARIA, badge, breadcrumb, button, empty state, baris item | Low | P3 · #469 |
| 470 | `product-card-5` - Featured Product | Card · Product | badge, button, kartu, checkbox, label + input + pesan, rating bintang, tooltip | Low | P3 · #470 |
| 471 | `shopping-cart-1` - Save-for-Later Cart | Cart · Table | badge, button, grup tombol, empty state, label + input + pesan, input + tombol, baris item +3 | Low | P3 · #471 |
| 472 | `shopping-cart-2` - Delivery Summary Cart | Cart · Table | badge, button, grup tombol, empty state, label + input + pesan, panel bergaris, input + tombol +3 | Low | P3 · #472 |
| 473 | `review-3` - Rating Summary Reviews | List · Review | avatar, badge, button, kartu, progress bar, rating bintang, select / listbox | Med | P3 · #473 |
| 474 | `review-5` - Testimonial Carousel | List · Review | carousel + JS, avatar, kartu, rating bintang | Med | P3 · #474 |
| 475 | `product-detail-2` - Story Product Page | Detail page | carousel + JS, avatar, badge, breadcrumb, button, kartu, baris item +2 | Med | P3 · #475 |
| 476 | `product-detail-4` - Ebook Detail Page | Detail page | carousel + JS, avatar, badge, breadcrumb, button, kartu, baris item +2 | Med | P3 · #476 |
| 477 | `checkout-3` - AI Credit Checkout | Form · Checkout | stepper, alert, badge, button, checkbox, label + input + pesan, panel bergaris +5 | Med | P3 · #477 |
| 478 | `checkout-5` - Order Review Checkout | Form · Checkout | stepper, alert, badge, button, checkbox, combobox + JS, label + input + pesan +6 | High | P3 · #478 |
| 479 | `agent-activity-2` - Live Run Feed | Feed · Timeline | avatar, badge, button, kartu, menu popover + JS, penanda / ikon, spinner +1 | Med | P3 · #479 |
| 480 | `agent-activity-3` - Research Timeline | Feed · Timeline | timeline, badge, button, kartu, baris item, penanda / ikon, skeleton +2 | Med | P3 · #480 |
| 481 | `ai-chat-11` - Answer Receipts | Chat | badge, bubble chat, button, menu popover + JS, empty state, label + input + pesan, panel bergaris +9 | Med | P3 · #481 |
| 482 | `ai-chat-4` - Quote Reply Sidebar | Chat | aside + nav, lampiran file, avatar, badge, bubble chat, button, kartu +12 | Med | P3 · #482 |
| 483 | `ai-usage-4` - Local Models | Stats · Chart | dialog (konfirmasi), alert, avatar, badge, button, grup tombol, menu popover + JS +12 | High | P3 · #483 |
| 484 | `ai-usage-3` - Edge Nodes | Stats · Chart | Chart.js / Recharts, dialog, dialog (konfirmasi), drawer, tab ARIA, alert, badge +18 | High | P3 · #484 |
| 485 | `data-grid-advanced-6` - Stock Mix | Table · Data grid | tabel + JS (sort, filter, halaman), tabel HTML, dialog (konfirmasi), drawer, tab ARIA, badge, button +11 | High | P3 · #485 |
| 486 | `data-grid-advanced-10` - Technician Capacity | Table · Data grid | tabel + JS (sort, filter, halaman), tabel HTML, dialog (konfirmasi), drawer, tab ARIA, alert, avatar +19 | High | P3 · #486 |
| 487 | `flow-3` - Pipeline Run Monitor | Diagram · Flow | dialog (konfirmasi), drawer, tab ARIA, alert, avatar, badge, breadcrumb +18 | High | P3 · #487 |
| 488 | `flow-4` - Growth Impact Map | Diagram · Flow | dialog (konfirmasi), drawer, tab ARIA, avatar, badge, breadcrumb, button +15 | High | P3 · #488 |
| 489 | `rich-text-editor-5` - AI Writing Assistant | Editor | avatar, badge, button, grup tombol, checkbox, menu popover + JS, label + input + pesan +13 | High | P3 · #489 |
| 490 | `rich-text-editor-4` - Collaborative Editor | Editor | dialog (konfirmasi), drawer, avatar, badge, button, grup tombol, kartu +14 | High | P3 · #490 |
| 491 | `solution-billing-2` - Plan Catalog | Screen · Billing | dialog, tab ARIA, alert, avatar, badge, button, label + input + pesan +4 | Med | P3 · #491 |
| 492 | `solution-inventory-10` - Shipping Label | Screen · Inventory | timeline, dialog, tab ARIA, button, checkbox, label + input + pesan, panel bergaris +7 | Med | P3 · #492 |
| 493 | `solution-billing-9` - Coupon Manager | Screen · Billing | dialog, tab ARIA, avatar, badge, button, collapse, label + input + pesan +6 | Med | P3 · #493 |
| 494 | `solution-users-2` - Member Detail | Screen · Users | timeline, dialog (konfirmasi), tab ARIA, avatar, badge, button, label + input + pesan +5 | High | P3 · #494 |
| 495 | `solution-analytics-7` - Experiment Report | Screen · Analytics | tabel + JS (sort, filter, halaman), tab ARIA, avatar, badge, button, kartu, menu popover + JS +2 | High | P3 · #495 |
| 496 | `solution-inventory-8` - Reorder Rules | Screen · Inventory | drawer, tab ARIA, badge, button, checkbox, label + input + pesan, panel bergaris +8 | High | P3 · #496 |
| 497 | `solution-crm-2` - Deal Board | Screen · CRM | papan + drag-drop JS, avatar, badge, button, kartu, empty state, tumpukan ikon +2 | High | P3 · #497 |
| 498 | `solution-agents-4` - Tool Access Matrix | Screen · Agents | tabel + JS (sort, filter, halaman), bilah filter + popover, badge, button, checkbox, panel bergaris, input +5 | High | P3 · #498 |
| 499 | `solution-crm-1` - Pipeline Dashboard | Screen · CRM | tabel + JS (sort, filter, halaman), avatar, badge, breadcrumb, button, kartu, menu popover + JS +5 | High | P3 · #499 |
| 500 | `solution-ai-ops-4` - Prompt Editor | Screen · AI Ops | timeline, tab ARIA, alert, avatar, badge, button, kartu +13 | High | P3 · #500 |
| 501 | `solution-agents-9` - Agent Memory | Screen · Agents | tabel + JS (sort, filter, halaman), bilah filter + popover, avatar, badge, button, grup tombol, menu popover + JS +8 | High | P3 · #501 |
| 502 | `solution-users-5` - Access Requests | Screen · Users | tabel + JS (sort, filter, halaman), drawer, avatar, badge, button, kartu, checkbox +8 | High | P3 · #502 |
| 503 | `solution-ai-ops-9` - Spend vs Budget | Screen · AI Ops | tabel + JS (sort, filter, halaman), Chart.js / Recharts, tab ARIA, badge, button, kartu, menu popover + JS +2 | High | P3 · #503 |
| 504 | `solution-analytics-4` - Cohort Retention | Screen · Analytics | tabel + JS (sort, filter, halaman), Chart.js / Recharts, tab ARIA, avatar, badge, button, menu popover + JS +6 | High | P3 · #504 |
| 505 | `solution-bookings-1` - Salon Front Desk | Screen · Bookings | tabel + JS (sort, filter, halaman), timeline, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, alert +23 | High | P3 · #505 |
| 506 | `solution-dev-ops-6` - Data Connections | Screen · DevOps | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, tabel HTML, stepper, dialog, dialog (konfirmasi) +26 | High | P3 · #506 |
| 507 | `solution-dev-ops-4` - Firewall Rules | Screen · DevOps | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog, dialog (konfirmasi), drawer, tab ARIA, blok kode (Shiki, gratis) +22 | High | P3 · #507 |
| 508 | `solution-bookings-4` - Room Board | Screen · Bookings | tabel + JS (sort, filter, halaman), bilah filter + popover, timeline CSS grid + drag JS, Chart.js / Recharts, date picker, timeline, dialog +30 | High | P3 · #508 |
| 509 | `shop-hero-6` - Seasonal Lookbook Hero | Hero · Shop | badge, button, kartu | Low | P3 · #509 |
| 510 | `coupon-4` - Offer Terms Card | Card · Form | badge, button, kartu, baris item | Low | P3 · #510 |
| 511 | `filter-sidebar-6` - Accordion Filters | Sidebar · Filter | accordion, button, kartu, checkbox, label, radio, rating bintang +3 | Low | P3 · #511 |
| 512 | `shop-hero-3` - Countdown Deal Hero | Hero · Shop | badge, button, baris item | Low | P3 · #512 |
| 513 | `filter-sidebar-7` - Multi-Open Filters | Sidebar · Filter | accordion, badge, button, checkbox, panel bergaris, label, radio +4 | Low | P3 · #513 |
| 514 | `product-grid-5` - Quick Size Grid | Grid · Product | badge, button, checkbox, label + input + pesan, baris item | Low | P3 · #514 |
| 515 | `receipt-2` - Order Tracking Timeline | Document · Receipt | timeline, badge, button, kartu, baris item, separator | Low | P3 · #515 |
| 516 | `coupon-2` - Filterable Coupons | Card · Form | badge, button, panel bergaris | Low | P3 · #516 |
| 517 | `comparison-1` - Spec Comparison Table | Table · Comparison | badge, button, area scroll, tooltip | Low | P3 · #517 |
| 518 | `product-grid-4` - Numbered Story Grid | Grid · Product | badge, button, baris item | Low | P3 · #518 |
| 519 | `shopping-cart-5` - Payment Method Cart | Cart · Table | button, grup tombol, kartu, empty state, label + input + pesan, input + tombol, baris item +3 | Low | P3 · #519 |
| 520 | `receipt-6` - Post-Purchase Actions | Document · Receipt | badge, button, kartu, baris item, separator | Low | P3 · #520 |
| 521 | `shopping-cart-4` - Pickup Option Cart | Cart · Table | badge, breadcrumb, button, grup tombol, kartu, empty state, label + input + pesan +5 | Low | P3 · #521 |
| 522 | `wishlist-4` - Wishlist Boards | Grid · List | tab ARIA, badge, button, empty state, baris item | Low | P3 · #522 |
| 523 | `comparison-4` - Ranked Scorecards | Table · Comparison | carousel + JS, badge, button | Med | P3 · #523 |
| 524 | `category-card-3` - Category Carousel | Card · Category | carousel + JS, badge, button, kartu | Med | P3 · #524 |
| 525 | `product-card-4` - Related Products | Card · Product | carousel + JS, badge, button, kartu | Med | P3 · #525 |
| 526 | `product-card-7` - New Arrivals Carousel | Card · Product | carousel + JS, badge, button, kartu | Med | P3 · #526 |
| 527 | `wishlist-3` - Move-to-Cart Wishlist | Grid · List | tab ARIA, badge, button, empty state, baris item | Med | P3 · #527 |
| 528 | `category-card-2` - Filterable Collections | Card · Category | badge, breadcrumb, button, empty state, label + input + pesan, input + tombol, navigasi halaman +4 | Med | P3 · #528 |
| 529 | `review-1` - Avatar Review Carousel | List · Review | carousel + JS, avatar, badge, button, rating bintang | Med | P3 · #529 |
| 530 | `product-detail-5` - Compact Buy Box | Detail page | carousel + JS, avatar, badge, button, grup tombol, baris item, progress bar +2 | Med | P3 · #530 |
| 531 | `review-6` - Star-Led Reviews | List · Review | carousel + JS, avatar, kartu, rating bintang, separator | Med | P3 · #531 |
| 532 | `checkout-7` - Social Sign-In Checkout | Form · Checkout | stepper, alert, badge, button, checkbox, label + input + pesan, input +5 | High | P3 · #532 |
| 533 | `product-detail-1` - Size Picker Detail | Detail page | tabel HTML, carousel + JS, tab ARIA, avatar, badge, breadcrumb, button +7 | High | P3 · #533 |
| 534 | `checkout-2` - Trust Strip Checkout | Form · Checkout | stepper, alert, badge, button, kartu, checkbox, combobox + JS +7 | High | P3 · #534 |
| 535 | `agent-activity-4` - MCP Call Audit | Feed · Timeline | tabel HTML, badge, button, empty state, skeleton, spinner, segmented control | Med | P3 · #535 |
| 536 | `ai-chat-5` - Connected Apps Chat | Chat | lampiran file, button, combobox + JS, menu popover + JS, empty state, label + input + pesan, panel bergaris +7 | Med | P3 · #536 |
| 537 | `ai-chat-2` - Docked Assistant | Chat | drawer, blok kode (Shiki, gratis), avatar, badge, bubble chat, button, menu popover + JS +13 | High | P3 · #537 |
| 538 | `data-grid-advanced-4` - SLO Reliability Index | Table · Data grid | tabel + JS (sort, filter, halaman), Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, alert, avatar +18 | High | P3 · #538 |
| 539 | `data-grid-advanced-16` - Store KPI Board | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, avatar +13 | High | P3 · #539 |
| 540 | `rich-text-editor-2` - Wiki Page Editor | Editor | palet perintah + JS, dialog (konfirmasi), avatar, badge, button, grup tombol, kartu +11 | High | P3 · #540 |
| 541 | `solution-billing-4` - Billing Account Detail | Screen · Billing | tabel HTML, timeline, tab ARIA, badge, button, kartu, menu popover + JS +5 | High | P3 · #541 |
| 542 | `solution-inventory-7` - Product Stock Planner | Screen · Inventory | Chart.js / Recharts, tabel HTML, drawer, badge, button, panel bergaris, rating bintang +2 | High | P3 · #542 |
| 543 | `solution-crm-6` - CSV Import | Screen · CRM | tabel HTML, stepper, alert, badge, button, label + input + pesan, panel bergaris +5 | High | P3 · #543 |
| 544 | `solution-inventory-5` - Shop Activity | Screen · Inventory | tabel + JS (sort, filter, halaman), Chart.js / Recharts, tab ARIA, badge, button, menu popover + JS, panel bergaris +2 | High | P3 · #544 |
| 545 | `solution-users-3` - Permission Matrix | Screen · Users | tabel + JS (sort, filter, halaman), dialog, tab ARIA, alert, badge, button, menu popover + JS +6 | High | P3 · #545 |
| 546 | `solution-agents-2` - Agent Run Queue | Screen · Agents | tabel + JS (sort, filter, halaman), avatar, badge, button, menu popover + JS, label + input + pesan, input + tombol +4 | High | P3 · #546 |
| 547 | `solution-agents-3` - Run Step Trace | Screen · Agents | timeline, alert, avatar, badge, button, collapse, combobox + JS +10 | High | P3 · #547 |
| 548 | `solution-billing-3` - Subscription Lifecycle | Screen · Billing | tabel + JS (sort, filter, halaman), tab ARIA, avatar, badge, button, menu popover + JS, label + input + pesan +10 | High | P3 · #548 |
| 549 | `solution-users-4` - Invitations | Screen · Users | tabel + JS (sort, filter, halaman), dialog, dialog (konfirmasi), avatar, badge, button, kartu +8 | High | P3 · #549 |
| 550 | `solution-analytics-1` - Product Signals | Screen · Analytics | tabel + JS (sort, filter, halaman), Chart.js / Recharts, avatar, badge, breadcrumb, button, menu popover + JS +6 | High | P3 · #550 |
| 551 | `solution-ai-ops-7` - Safety Policy Builder | Screen · AI Ops | tabel HTML, stepper, dialog, dialog (konfirmasi), alert, badge, button +10 | High | P3 · #551 |
| 552 | `solution-crm-9` - Deal Desk | Screen · CRM | tabel HTML, stepper, dialog, dialog (konfirmasi), drawer, tab ARIA, avatar +17 | High | P3 · #552 |
| 553 | `solution-analytics-6` - Segment Validation | Screen · Analytics | tabel + JS (sort, filter, halaman), date picker, tab ARIA, avatar, badge, breadcrumb, button +8 | High | P3 · #553 |
| 554 | `solution-ai-ops-3` - Prompt Review Queue | Screen · AI Ops | tabel + JS (sort, filter, halaman), bilah filter + popover, tab ARIA, avatar, badge, button, kartu +11 | High | P3 · #554 |
| 555 | `solution-dev-ops-3` - Deployments | Screen · DevOps | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, dialog, dialog (konfirmasi), drawer, tab ARIA +25 | High | P3 · #555 |
| 556 | `solution-dev-ops-2` - Infra Audit Log | Screen · DevOps | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, timeline, dialog, dialog (konfirmasi), drawer +21 | High | P3 · #556 |
| 557 | `shop-hero-1` - Live Cart Hero | Hero · Shop | avatar, badge, button, baris item | Low | P3 · #557 |
| 558 | `filter-sidebar-5` - Slide-Out Filters | Sidebar · Filter | drawer, badge, button, checkbox, label, radio, rating bintang +4 | Low | P3 · #558 |
| 559 | `shop-hero-7` - Collection Switcher | Hero · Shop | tab ARIA, button, baris item | Med | P3 · #559 |
| 560 | `product-card-2` - Colorway Catalog | Card · Product | badge, breadcrumb, button, kartu, label + input + pesan, popover + JS, select / listbox +1 | Med | P3 · #560 |
| 561 | `product-card-3` - Quick Buy Card | Card · Product | carousel + JS, badge, button, kartu, checkbox, label + input + pesan, tooltip | Med | P3 · #561 |
| 562 | `product-card-6` - Masonry Gallery | Card · Product | badge, breadcrumb, button, label + input + pesan, popover + JS, select / listbox, switch | Med | P3 · #562 |
| 563 | `shopping-cart-6` - Cart Dropdown | Cart · Table | badge, button, grup tombol, menu popover + JS, empty state, baris item, area scroll | Med | P3 · #563 |
| 564 | `product-card-8` - Rated Product Grid | Card · Product | badge, breadcrumb, button, label + input + pesan, popover + JS, rating bintang, select / listbox +1 | Med | P3 · #564 |
| 565 | `checkout-1` - Sign-In Checkout | Form · Checkout | stepper, alert, badge, button, checkbox, combobox + JS, label + input + pesan +5 | High | P3 · #565 |
| 566 | `ai-chat-3` - Prompt Starter Welcome | Chat | blok kode (Shiki, gratis), lampiran file, badge, bubble chat, button, kartu, collapse +13 | High | P3 · #566 |
| 567 | `ai-chat-9` - Branching Thread | Chat | tab ARIA, blok kode (Shiki, gratis), lampiran file, badge, bubble chat, button, collapse +12 | High | P3 · #567 |
| 568 | `ai-chat-1` - Copilot Shell | Chat | tab ARIA, blok kode (Shiki, gratis), alert, lampiran file, avatar, badge, bubble chat +15 | High | P3 · #568 |
| 569 | `ai-chat-6` - Agentic Task Panel | Chat | aside + nav, blok kode (Shiki, gratis), lampiran file, avatar, badge, bubble chat, button +17 | High | P3 · #569 |
| 570 | `ai-chat-10` - Structured Answers | Chat | tabel HTML, tab ARIA, blok kode (Shiki, gratis), lampiran file, badge, bubble chat, button +14 | High | P3 · #570 |
| 571 | `ai-chat-7` - Model Comparison | Chat | tabel HTML, splitter + JS, tab ARIA, blok kode (Shiki, gratis), alert, lampiran file, badge +16 | High | P3 · #571 |
| 572 | `ai-chat-13` - Corner Chat Popup | Chat | tabel HTML, dialog (konfirmasi), tab ARIA, blok kode (Shiki, gratis), alert, lampiran file, avatar +17 | High | P3 · #572 |
| 573 | `data-grid-advanced-18` - Supplier Quality Board | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, avatar +13 | High | P3 · #573 |
| 574 | `data-grid-advanced-21` - Sales to Target | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, avatar +15 | High | P3 · #574 |
| 575 | `data-grid-advanced-22` - Job Schedule | Table · Data grid | tabel + JS (sort, filter, halaman), date picker, dialog, dialog (konfirmasi), drawer, tab ARIA, alert +20 | High | P3 · #575 |
| 576 | `data-grid-advanced-24` - Category Margin | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, avatar +15 | High | P3 · #576 |
| 577 | `data-grid-advanced-20` - Scale-up Index | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, badge +15 | High | P3 · #577 |
| 578 | `data-grid-advanced-25` - Brand Scorecard | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, avatar +15 | High | P3 · #578 |
| 579 | `data-grid-advanced-14` - Strategy Scorecard | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, dialog (konfirmasi), drawer, tab ARIA, avatar +17 | High | P3 · #579 |
| 580 | `data-grid-advanced-3` - Campaign Target Review | Table · Data grid | tabel + JS (sort, filter, halaman), dialog (konfirmasi), drawer, tab ARIA, cascader + JS, blok kode (Shiki, gratis), alert +21 | High | P3 · #580 |
| 581 | `data-grid-advanced-9` - Service Visit Planner | Table · Data grid | tabel + JS (sort, filter, halaman), tabel HTML, date picker, dialog (konfirmasi), drawer, tab ARIA, avatar +20 | High | P3 · #581 |
| 582 | `data-grid-advanced-17` - Support Scorecard | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, tabel HTML, dialog (konfirmasi), drawer, tab ARIA, cascader + JS +18 | High | P3 · #582 |
| 583 | `data-grid-advanced-28` - Invoice Manager | Table · Data grid | tabel + JS (sort, filter, halaman), Chart.js / Recharts, date picker, dialog (konfirmasi), drawer, avatar, badge +19 | High | P3 · #583 |
| 584 | `data-grid-advanced-27` - Project Budget | Table · Data grid | tabel + JS (sort, filter, halaman), Chart.js / Recharts, date picker, dialog (konfirmasi), drawer, tab ARIA, alert +19 | High | P3 · #584 |
| 585 | `data-grid-advanced-12` - Freight & Cargo Services | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, tabel HTML, timeline, dialog, dialog (konfirmasi), drawer +21 | High | P3 · #585 |
| 586 | `data-grid-advanced-15` - Retail P&L Outlook | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, avatar, badge +21 | High | P3 · #586 |
| 587 | `data-grid-advanced-29` - Family Budget | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog, dialog (konfirmasi), drawer, tab ARIA, cascader + JS +18 | High | P3 · #587 |
| 588 | `data-grid-advanced-8` - Product KPI Grid | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, tabel HTML, dialog (konfirmasi), drawer, tab ARIA, cascader + JS +22 | High | P3 · #588 |
| 589 | `data-grid-advanced-30` - Inventory Manager | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, button +18 | High | P3 · #589 |
| 590 | `data-grid-advanced-1` - Ad Campaign Performance | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, tabel HTML, dialog (konfirmasi), drawer, tab ARIA +17 | High | P3 · #590 |
| 591 | `data-grid-advanced-19` - Category Forecast | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, tab ARIA, cascader + JS, avatar +14 | High | P3 · #591 |
| 592 | `data-grid-advanced-23` - Prospect Database | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, timeline, dialog, dialog (konfirmasi), drawer +22 | High | P3 · #592 |
| 593 | `data-grid-advanced-5` - Wholesale Onboarding | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, tabel HTML, date picker, dialog (konfirmasi), drawer, tab ARIA +18 | High | P3 · #593 |
| 594 | `data-grid-advanced-31` - Vendor SLA Scorecard | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, tabel HTML, timeline, dialog, dialog (konfirmasi) +24 | High | P3 · #594 |
| 595 | `data-grid-advanced-2` - Regional Store P&L | Table · Data grid | tabel + JS (sort, filter, halaman), Chart.js / Recharts, tabel HTML, date picker, dialog (konfirmasi), drawer, tab ARIA +24 | High | P3 · #595 |
| 596 | `data-grid-advanced-11` - Factory Scorecard | Table · Data grid | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, tabel HTML, date picker, timeline, dialog (konfirmasi) +23 | High | P3 · #596 |
| 597 | `solution-inventory-2` - Stock Ledger | Screen · Inventory | tabel + JS (sort, filter, halaman), timeline, drawer, avatar, badge, button, menu popover + JS +6 | High | P3 · #597 |
| 598 | `solution-users-8` - Team Access | Screen · Users | tabel HTML, dialog, dialog (konfirmasi), tab ARIA, avatar, badge, button +13 | High | P3 · #598 |
| 599 | `solution-inventory-3` - Stock Reorder | Screen · Inventory | tabel + JS (sort, filter, halaman), drawer, badge, button, menu popover + JS, panel bergaris, input + tombol +4 | High | P3 · #599 |
| 600 | `solution-inventory-6` - Stock Health | Screen · Inventory | tabel + JS (sort, filter, halaman), date picker, badge, button, kartu, menu popover + JS, panel bergaris +5 | High | P3 · #600 |
| 601 | `solution-inventory-1` - Inventory Dashboard | Screen · Inventory | tabel + JS (sort, filter, halaman), Chart.js / Recharts, tab ARIA, badge, breadcrumb, button, menu popover + JS +3 | High | P3 · #601 |
| 602 | `solution-billing-6` - Dunning Queue | Screen · Billing | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog, avatar, badge, button, menu popover + JS +7 | High | P3 · #602 |
| 603 | `solution-users-1` - Member Directory | Screen · Users | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, avatar, badge, button +7 | High | P3 · #603 |
| 604 | `solution-agents-1` - Agent Fleet Overview | Screen · Agents | tabel + JS (sort, filter, halaman), Chart.js / Recharts, timeline, badge, button, menu popover + JS, panel bergaris +5 | High | P3 · #604 |
| 605 | `solution-crm-3` - Contacts Directory | Screen · CRM | tabel + JS (sort, filter, halaman), bilah filter + popover, dialog (konfirmasi), drawer, avatar, badge, button +8 | High | P3 · #605 |
| 606 | `solution-agents-5` - Action Approval Inbox | Screen · Agents | tabel + JS (sort, filter, halaman), timeline, dialog (konfirmasi), drawer, alert, avatar, badge +13 | High | P3 · #606 |
| 607 | `solution-billing-1` - Invoice Ledger | Screen · Billing | tabel + JS (sort, filter, halaman), bilah filter + popover, timeline, dialog (konfirmasi), drawer, alert, avatar +11 | High | P3 · #607 |
| 608 | `solution-inventory-4` - PO Receiving | Screen · Inventory | tabel HTML, date picker, timeline, dialog (konfirmasi), badge, button, kartu +9 | High | P3 · #608 |
| 609 | `solution-analytics-2` - Feature Adoption Report | Screen · Analytics | tabel + JS (sort, filter, halaman), Chart.js / Recharts, avatar, badge, breadcrumb, button, menu popover + JS +8 | High | P3 · #609 |
| 610 | `solution-agents-7` - Failed Run Triage | Screen · Agents | tabel + JS (sort, filter, halaman), timeline, drawer, tab ARIA, alert, avatar, badge +14 | High | P3 · #610 |
| 611 | `solution-ai-ops-1` - AI Ops Dashboard | Screen · AI Ops | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, timeline, avatar, badge, button +9 | High | P3 · #611 |
| 612 | `solution-ai-ops-8` - Token Spend Ledger | Screen · AI Ops | tabel + JS (sort, filter, halaman), bilah filter + popover, drawer, badge, button, menu popover + JS, label + input + pesan +9 | High | P3 · #612 |
| 613 | `solution-billing-5` - Invoice Builder | Screen · Billing | tabel HTML, date picker, stepper, alert, avatar, badge, button +9 | High | P3 · #613 |
| 614 | `solution-analytics-5` - Event Catalog | Screen · Analytics | tabel + JS (sort, filter, halaman), Chart.js / Recharts, dialog (konfirmasi), drawer, avatar, badge, breadcrumb +12 | High | P3 · #614 |
| 615 | `solution-analytics-3` - Activation Funnel | Screen · Analytics | tabel + JS (sort, filter, halaman), Chart.js / Recharts, date picker, tab ARIA, avatar, badge, breadcrumb +6 | High | P3 · #615 |
| 616 | `solution-agents-8` - Agent Eval Report | Screen · Agents | tabel + JS (sort, filter, halaman), bilah filter + popover, Chart.js / Recharts, date picker, alert, badge, button +8 | High | P3 · #616 |
| 617 | `solution-billing-7` - Usage Event Ledger | Screen · Billing | tabel + JS (sort, filter, halaman), bilah filter + popover, date picker, tree list, dialog, avatar, badge +13 | High | P3 · #617 |
| 618 | `solution-ai-ops-6` - AI Feature Flags | Screen · AI Ops | tabel + JS (sort, filter, halaman), bilah filter + popover, papan + drag-drop JS, dialog (konfirmasi), drawer, tab ARIA, avatar +12 | High | P3 · #618 |
| 619 | `solution-crm-8` - Forecast Call | Screen · CRM | tabel + JS (sort, filter, halaman), bilah filter + popover, papan + drag-drop JS, date picker, dialog (konfirmasi), drawer, tab ARIA +27 | High | P3 · #619 |
| 620 | `solution-crm-7` - Pipeline Workspace | Screen · CRM | tabel + JS (sort, filter, halaman), bilah filter + popover, papan + drag-drop JS, timeline CSS grid + drag JS, kalender grid + drag JS, date picker, dialog (konfirmasi) +30 | High | P3 · #620 |
| 621 | `faq-4` - Single-Column FAQ | Accordion · FAQ | accordion | Low | P4 · #621 |
| 622 | `cta-5` - Headline Only CTA | CTA section | button, kartu | Low | P4 · #622 |
| 623 | `cta-15` - Outcome Checklist CTA | CTA section | button, kartu | Low | P4 · #623 |
| 624 | `faq-3` - Open Answers FAQ | Accordion · FAQ | button, baris item | Low | P4 · #624 |
| 625 | `blog-1` - Blog Index Grid | Card grid · Blog | avatar, kartu | Low | P4 · #625 |
| 626 | `blog-2` - Cover Story Cards | Card grid · Blog | badge, kartu | Low | P4 · #626 |
| 627 | `contact-4` - Global Offices | Form · Contact | button, separator | Low | P4 · #627 |
| 628 | `contact-1` - Single Email Contact | Form · Contact | button, panel bergaris, baris item | Low | P4 · #628 |
| 629 | `hero-15` - Linked Features Hero | Hero | badge, button, ubin ikon + Lucide | Low | P4 · #629 |
| 630 | `compare-2` - Feature Matrix | Table · Comparison | badge, kartu, ubin ikon + Lucide, tooltip | Low | P4 · #630 |
| 631 | `compare-3` - Tool vs Manual | Table · Comparison | badge, kartu, ubin ikon + Lucide, tooltip | Low | P4 · #631 |
| 632 | `hero-13` - Creator Cloud Hero | Hero | avatar, badge, button, rating bintang | Low | P4 · #632 |
| 633 | `how-it-works-3` - Setup Guide Cards | Steps · Feature | badge, button, kartu, ubin ikon + Lucide, baris item | Low | P4 · #633 |
| 634 | `pricing-4` - Customer Logo Pricing | Pricing | tab ARIA, badge, button, kartu, separator | Low | P4 · #634 |
| 635 | `pricing-6` - Agency Pricing | Pricing | tab ARIA, badge, button, kartu, separator | Low | P4 · #635 |
| 636 | `how-it-works-1` - Three-Step Explainer | Steps · Feature | badge, button, kartu, ubin ikon + Lucide, baris item | Low | P4 · #636 |
| 637 | `cta-16` - Sales Contact CTA | CTA section | button, kartu | Low | P4 · #637 |
| 638 | `cta-11` - Customer Logos CTA | CTA section | button, kartu, separator | Low | P4 · #638 |
| 639 | `faq-5` - Support Sidecard FAQ | Accordion · FAQ | accordion, badge, button, kartu | Low | P4 · #639 |
| 640 | `faq-6` - Support Footer FAQ | Accordion · FAQ | accordion, button, panel bergaris, baris item | Low | P4 · #640 |
| 641 | `blog-4` - News & Insights | Card grid · Blog | avatar, panel bergaris | Low | P4 · #641 |
| 642 | `contact-6` - Support Channels | Form · Contact | button, kartu, panel bergaris, baris item | Low | P4 · #642 |
| 643 | `blog-5` - Article Detail | Card grid · Blog | rasio tetap, avatar, badge, kartu, baris item | Low | P4 · #643 |
| 644 | `compare-1` - Old vs New | Table · Comparison | badge, button, kartu, ubin ikon + Lucide, baris item | Low | P4 · #644 |
| 645 | `hero-14` - Split Header Hero | Hero | avatar, badge, button, kartu, ubin ikon + Lucide, baris item, kbd +1 | Low | P4 · #645 |
| 646 | `contact-5` - Project Inquiry | Form · Contact | button, kartu, label + input + pesan, input, textarea | Low | P4 · #646 |
| 647 | `pricing-5` - Pricing FAQ Links | Pricing | tab ARIA, badge, button, kartu, ubin ikon + Lucide, baris item, separator | Low | P4 · #647 |
| 648 | `hero-9` - Tabbed Console Hero | Hero | tab ARIA, badge, button, kartu, ubin ikon + Lucide, baris item, kbd +2 | Low | P4 · #648 |
| 649 | `pricing-2` - Plan Comparison | Pricing | tabel HTML, button, kartu, ubin ikon + Lucide, popover + JS, segmented control | Med | P4 · #649 |
| 650 | `how-it-works-4` - Product Tour Tabs | Steps · Feature | tab ARIA, badge, kartu, ubin ikon + Lucide, baris item, kbd, progress bar | Med | P4 · #650 |
| 651 | `how-it-works-5` - Vertical Demo Tabs | Steps · Feature | tabel HTML, tab ARIA, avatar, badge, kartu, ubin ikon + Lucide, baris item +2 | Med | P4 · #651 |
| 652 | `cta-1` - Newsletter CTA | CTA section | avatar, badge, button, input + tombol | Low | P4 · #652 |
| 653 | `cta-2` - Feature Strip CTA | CTA section | badge, button, kartu, baris item | Low | P4 · #653 |
| 654 | `faq-2` - Two-Column FAQ | Accordion · FAQ | accordion, badge, button, panel bergaris | Low | P4 · #654 |
| 655 | `blog-6` - Read Next Post | Card grid · Blog | avatar, badge, breadcrumb, kartu, baris item, separator | Low | P4 · #655 |
| 656 | `faq-1` - Category Tabs FAQ | Accordion · FAQ | tab ARIA, accordion, badge, button, kartu | Low | P4 · #656 |
| 657 | `contact-3` - Topic Contact Form | Form · Contact | badge, button, kartu, label + input + pesan, input, baris item, select / listbox +1 | Low | P4 · #657 |
| 658 | `hero-6` - Security Console Hero | Hero | avatar, badge, button, kartu, ubin ikon + Lucide, baris item, kbd +1 | Low | P4 · #658 |
| 659 | `hero-12` - Brand Cloud Hero | Hero | avatar, badge, button, kartu, ubin ikon + Lucide, baris item, kbd +1 | Low | P4 · #659 |
| 660 | `contact-2` - Project Brief Form | Form · Contact | badge, button, kartu, label + input + pesan, input, input + tombol, baris item +2 | Med | P4 · #660 |
| 661 | `blog-3` - Article Slider | Card grid · Blog | carousel + JS, rasio tetap, badge, kartu, progress bar | Med | P4 · #661 |
| 662 | `pricing-7` - Upgrade Plan Dialog | Pricing | dialog, tab ARIA, badge, button, empty state, ubin ikon + Lucide, baris item +4 | Med | P4 · #662 |
| 663 | `pricing-1` - Seat Stepper Pricing | Pricing | tab ARIA, badge, button, kartu, input angka + stepper, tooltip | Med | P4 · #663 |
| 664 | `how-it-works-2` - Onboarding Step Cards | Steps · Feature | badge, button, kartu, ubin ikon + Lucide, baris item | Med | P4 · #664 |
| 665 | `cta-4` - Proof Grid CTA | CTA section | badge, button, panel bergaris, baris item | Low | P4 · #665 |
| 666 | `cta-9` - Space Launch CTA | CTA section | button, kartu | Low | P4 · #666 |
| 667 | `cta-10` - Tool Handoff CTA | CTA section | avatar, badge, button | Low | P4 · #667 |
| 668 | `cta-17` - Review Rating CTA | CTA section | button, kartu, ubin ikon + Lucide, rating bintang | Low | P4 · #668 |
| 669 | `cta-3` - Work Email CTA | CTA section | badge, button, panel bergaris, input | Low | P4 · #669 |
| 670 | `cta-6` - Final Conversion CTA | CTA section | button, kartu | Low | P4 · #670 |
| 671 | `hero-10` - Code Editor Hero | Hero | avatar, badge, menu popover + JS, input + tombol, rating bintang, separator | Med | P4 · #671 |
| 672 | `cta-7` - Agency Booking CTA | CTA section | tabel HTML, avatar, badge, button, kartu, ubin ikon + Lucide, baris item +3 | Med | P4 · #672 |
| 673 | `hero-4` - People Console Hero | Hero | avatar, badge, button | Med | P4 · #673 |
| 674 | `pricing-3` - Per-Seat Pricing | Pricing | tabel HTML, tab ARIA, avatar, badge, button, kartu, separator +1 | Med | P4 · #674 |
| 675 | `cta-8` - Footer Docs CTA | CTA section | button, kartu | Med | P4 · #675 |
| 676 | `hero-11` - Feature Swap Hero | Hero | tabel HTML, avatar, badge, button, kartu, ubin ikon + Lucide, baris item +2 | Med | P4 · #676 |
| 677 | `hero-16` - Built-to-Ship Hero | Hero | carousel + JS, badge, button, kartu, ubin ikon + Lucide, baris item, kbd | Med | P4 · #677 |
| 678 | `hero-2` - Revenue Console Hero | Hero | tabel HTML, avatar, badge, button, kartu, ubin ikon + Lucide, baris item +4 | Med | P4 · #678 |
| 679 | `hero-8` - Waitlist Hero | Hero | tabel HTML, avatar, badge, button, kartu, ubin ikon + Lucide, input + tombol +4 | Med | P4 · #679 |
| 680 | `hero-1` - MCP Usage Hero | Hero | badge, button, ubin ikon + Lucide, separator | Med | P4 · #680 |
| 681 | `pricing-8` - Usage Limit Upgrade | Pricing | tabel HTML, dialog, tab ARIA, badge, button, empty state, panel bergaris +6 | Med | P4 · #681 |
| 682 | `cta-12` - Proof Points CTA | CTA section | button, kartu, separator | Med | P4 · #682 |
| 683 | `cta-13` - MCP Integrations CTA | CTA section | button, kartu, separator | Med | P4 · #683 |
| 684 | `cta-14` - Release Updates Signup | CTA section | button, kartu, input + tombol | Med | P4 · #684 |
| 685 | `hero-5` - Integrations Hero | Hero | badge, button, separator | Med | P4 · #685 |
| 686 | `hero-7` - Console-First Waitlist | Hero | avatar, badge, button, kartu, ubin ikon + Lucide, input + tombol, baris item +2 | High | P4 · #686 |
| 687 | `hero-3` - Capability Chips Hero | Hero | tab ARIA, avatar, badge, button, grup tombol, kartu, menu popover + JS +7 | High | P4 · #687 |
| 688 | `atlas-admin`  | Template · Dashboard | stack Base UI, Next.js, React, Recharts, Tailwind CSS + blok P1-P4 | High | P5 · #688 |
| 689 | `cohort-hr`  | Template · SaaS | stack Base UI, Inertia.js, Laravel, Pest, React + blok P1-P4 | High | P5 · #689 |
| 690 | `echo-chat`  | Template · SaaS | stack Base UI, Next.js, React, React Hook Form, Shiki + blok P1-P4 | High | P5 · #690 |
| 691 | `flux-agentops`  | Template · Dashboard | stack Base UI, Next.js, React, React Hook Form, Recharts + blok P1-P4 | High | P5 · #691 |
| 692 | `golf-robot-fleet`  | Template · Dashboard | stack Base UI, Hugeicons, Next.js, React, Tailwind CSS + blok P1-P4 | High | P5 · #692 |
| 693 | `limelight-landing`  | Template · Landing | stack Base UI, Motion, Next.js, React, Tailwind CSS + blok P1-P4 | High | P5 · #693 |
| 694 | `lucent-devops`  | Template · Dashboard | stack Base UI, Heroicons, React, Recharts, Tailwind CSS + blok P1-P4 | High | P5 · #694 |
| 695 | `manifest-commerce`  | Template · E-commerce | stack Base UI, Inertia.js, Laravel, Pest, React + blok P1-P4 | High | P5 · #695 |
| 696 | `margin-finance`  | Template · Dashboard | stack Base UI, Next.js, React, React Hook Form, Recharts + blok P1-P4 | High | P5 · #696 |
| 697 | `merchant-retail`  | Template · Dashboard | stack Base UI, React, Recharts, Tailwind CSS, TanStack Router + blok P1-P4 | High | P5 · #697 |
| 698 | `miro-clinic`  | Template · SaaS | stack Base UI, React, React Hook Form, React Router, Recharts + blok P1-P4 | High | P5 · #698 |
| 699 | `pulse-helpdesk`  | Template · SaaS | stack Base UI, Motion, React, Recharts, Tailwind CSS + blok P1-P4 | High | P5 · #699 |
| 700 | `roster-hr`  | Template · SaaS | stack Base UI, React, React Router, Recharts, Tailwind CSS + blok P1-P4 | High | P5 · #700 |
| 701 | `signal-analytics`  | Template · Dashboard | stack Base UI, React, React Flow, React Hook Form, Recharts + blok P1-P4 | High | P5 · #701 |
| 702 | `strata-observability`  | Template · Dashboard | stack Base UI, Motion, Next.js, React, React Hook Form + blok P1-P4 | High | P5 · #702 |
| 703 | `surge-commerce`  | Template · E-commerce | stack Base UI, React, Recharts, Tailwind CSS, TanStack Query + blok P1-P4 | High | P5 · #703 |
| 704 | `tempo-tasks`  | Template · Dashboard | stack Base UI, React, React Hook Form, Recharts, Tailwind CSS + blok P1-P4 | High | P5 · #704 |
| 705 | `overture-waitlist`  | Template · Landing | stack Motion, Next.js, Radix UI, React, Tailwind CSS + blok P1-P4 | High | P5 · #705 |
| 706 | `filebox-drive`  | Template · SaaS | stack Base UI, Inertia.js, Laravel, Pest, React + blok P1-P4 | High | P5 · #706 |
| 707 | `filespace-drive`  | Template · SaaS | stack Base UI, Next.js, React, Tailwind CSS, TanStack Table + blok P1-P4 | High | P5 · #707 |
| 708 | `flowly-app`  | Template · Dashboard | stack Base UI, Motion, Next.js, React, React Flow + blok P1-P4 | High | P5 · #708 |
| 709 | `verve-crm`  | Template · SaaS | stack Base UI, Next.js, React, Recharts, Tailwind CSS + blok P1-P4 | High | P5 · #709 |
| 710 | `mesh-whiteboard`  | Template · SaaS | stack Base UI, Excalidraw, Motion, React, Recharts + blok P1-P4 | High | P5 · #710 |
| 711 | `robot-fleet`  | Template · Dashboard | stack Base UI, Hugeicons, MapLibre GL, Next.js, PMTiles + blok P1-P4 | High | P5 · #711 |

## Ringkasan per kategori

| Prioritas | Kategori | Jumlah | Kompleksitas |
| --- | --- | ---: | --- |
| P1 | application/app-shell | 36 | Low 1 · Med 20 · High 15 |
| P1 | application/navbar | 13 | Low 5 · Med 7 · High 1 |
| P1 | application/dashboard | 8 | Low 0 · Med 0 · High 8 |
| P1 | application/stats | 17 | Low 17 · Med 0 · High 0 |
| P1 | application/card | 43 | Low 42 · Med 1 · High 0 |
| P1 | data-grid/base | 9 | Low 0 · Med 1 · High 8 |
| P1 | data-grid/filtering | 4 | Low 0 · Med 0 · High 4 |
| P1 | data-grid/columns | 5 | Low 0 · Med 0 · High 5 |
| P1 | application/list | 11 | Low 11 · Med 0 · High 0 |
| P1 | application/auth | 20 | Low 12 · Med 7 · High 1 |
| P1 | application/empty-state | 14 | Low 10 · Med 4 · High 0 |
| P2 | application/form | 12 | Low 0 · Med 5 · High 7 |
| P2 | application/settings | 16 | Low 9 · Med 7 · High 0 |
| P2 | application/dialog | 15 | Low 3 · Med 10 · High 2 |
| P2 | application/sheet | 24 | Low 2 · Med 9 · High 13 |
| P2 | application/kanban-board | 10 | Low 0 · Med 0 · High 10 |
| P2 | application/event-calendar | 6 | Low 0 · Med 0 · High 6 |
| P2 | application/schedule | 10 | Low 1 · Med 6 · High 3 |
| P2 | application/gantt | 4 | Low 0 · Med 0 · High 4 |
| P2 | application/timeline | 9 | Low 4 · Med 5 · High 0 |
| P2 | application/wizard | 7 | Low 0 · Med 1 · High 6 |
| P2 | application/onboarding | 9 | Low 0 · Med 1 · High 8 |
| P2 | application/profile | 10 | Low 0 · Med 6 · High 4 |
| P2 | chart/sparkline | 11 | Low 2 · Med 8 · High 1 |
| P2 | chart/bar-chart | 12 | Low 0 · Med 1 · High 11 |
| P2 | chart/pie-chart | 3 | Low 0 · Med 2 · High 1 |
| P2 | chart/sankey-chart | 3 | Low 0 · Med 1 · High 2 |
| P2 | chart/radial-chart | 3 | Low 0 · Med 1 · High 2 |
| P2 | chart/status-tracker | 4 | Low 0 · Med 1 · High 3 |
| P2 | chart/composed-chart | 6 | Low 0 · Med 0 · High 6 |
| P2 | chart/line-chart | 6 | Low 0 · Med 0 · High 6 |
| P2 | chart/area-chart | 4 | Low 0 · Med 0 · High 4 |
| P2 | chart/slope-chart | 2 | Low 0 · Med 0 · High 2 |
| P2 | data-grid/editing | 6 | Low 0 · Med 0 · High 6 |
| P2 | data-grid/grouping | 7 | Low 0 · Med 0 · High 7 |
| P2 | data-grid/expansion | 3 | Low 0 · Med 0 · High 3 |
| P2 | data-grid/drag-drop | 4 | Low 0 · Med 0 · High 4 |
| P2 | data-grid/virtualization | 2 | Low 0 · Med 0 · High 2 |
| P3 | ecommerce/shop-hero | 8 | Low 7 · Med 1 · High 0 |
| P3 | ecommerce/review | 6 | Low 2 · Med 4 · High 0 |
| P3 | ecommerce/coupon | 6 | Low 6 · Med 0 · High 0 |
| P3 | ecommerce/comparison | 6 | Low 5 · Med 1 · High 0 |
| P3 | ecommerce/category-card | 6 | Low 4 · Med 2 · High 0 |
| P3 | ecommerce/filter-sidebar | 7 | Low 7 · Med 0 · High 0 |
| P3 | ecommerce/product-card | 10 | Low 4 · Med 6 · High 0 |
| P3 | ecommerce/product-grid | 6 | Low 6 · Med 0 · High 0 |
| P3 | ecommerce/receipt | 6 | Low 6 · Med 0 · High 0 |
| P3 | ecommerce/wishlist | 6 | Low 5 · Med 1 · High 0 |
| P3 | ecommerce/shopping-cart | 7 | Low 6 · Med 1 · High 0 |
| P3 | ecommerce/checkout | 7 | Low 0 · Med 3 · High 4 |
| P3 | ecommerce/product-detail | 6 | Low 0 · Med 5 · High 1 |
| P3 | ai-agents/agent-activity | 5 | Low 0 · Med 5 · High 0 |
| P3 | ai-agents/ai-chat | 13 | Low 0 · Med 5 · High 8 |
| P3 | ai-agents/ai-usage | 4 | Low 0 · Med 1 · High 3 |
| P3 | data-grid/advanced | 30 | Low 0 · Med 0 · High 30 |
| P3 | application/flow | 4 | Low 0 · Med 0 · High 4 |
| P3 | application/rich-text-editor | 5 | Low 0 · Med 0 · High 5 |
| P3 | application/whiteboard | 2 | Low 0 · Med 0 · High 2 |
| P3 | solutions/inventory | 11 | Low 0 · Med 3 · High 8 |
| P3 | solutions/billing | 10 | Low 0 · Med 4 · High 6 |
| P3 | solutions/crm | 9 | Low 0 · Med 2 · High 7 |
| P3 | solutions/ai-ops | 9 | Low 0 · Med 1 · High 8 |
| P3 | solutions/agents | 10 | Low 0 · Med 1 · High 9 |
| P3 | solutions/bookings | 4 | Low 0 · Med 2 · High 2 |
| P3 | solutions/users | 8 | Low 0 · Med 2 · High 6 |
| P3 | solutions/analytics | 9 | Low 0 · Med 1 · High 8 |
| P3 | solutions/digital-twin | 2 | Low 0 · Med 0 · High 2 |
| P3 | solutions/travel | 2 | Low 0 · Med 0 · High 2 |
| P3 | solutions/files | 1 | Low 0 · Med 0 · High 1 |
| P3 | solutions/dev-ops | 6 | Low 0 · Med 0 · High 6 |
| P3 | solutions/map | 1 | Low 0 · Med 0 · High 1 |
| P4 | marketing/faq | 6 | Low 6 · Med 0 · High 0 |
| P4 | marketing/cta | 17 | Low 12 · Med 5 · High 0 |
| P4 | marketing/blog | 6 | Low 5 · Med 1 · High 0 |
| P4 | marketing/contact | 6 | Low 5 · Med 1 · High 0 |
| P4 | marketing/hero | 16 | Low 6 · Med 8 · High 2 |
| P4 | marketing/compare | 3 | Low 3 · Med 0 · High 0 |
| P4 | marketing/how-it-works | 5 | Low 2 · Med 3 · High 0 |
| P4 | marketing/pricing | 8 | Low 3 · Med 5 · High 0 |
| P5 | template | 24 | Low 0 · Med 0 · High 24 |
