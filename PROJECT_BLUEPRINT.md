# Project Blueprint — Website Portofolio Video Editor (2026)

> **Status Proyek:** `Fase 4 Berjalan — 6 Curated Reels R2 + Seksi Views/Performance Bento (Ellips Haircare 24.5M+ Views) Live`  
> **Terakhir Diperbarui:** 23 Desember 2026  
> **Lokasi Workspace:** `d:\01_PROJECTS\PORTOFOLIO 2026`  
> **Catatan:** Dokumen ini adalah *single source of truth* yang merangkum seluruh konteks, strategi positioning, daftar brand, keputusan desain, arsitektur teknis, daftar skill Antigravity, serta peta jalan (roadmap) pengerjaan proyek.

---

## 1. Latar Belakang & Tujuan Proyek

### Profil Pemilik Portofolio
* **Latar Belakang:** Video editor berpengalaman yang akan resign dari agency di akhir tahun 2026 setelah memproduksi ratusan hingga ribuan video untuk brand-brand besar nasional & multinasional.
* **Spesialisasi Utama:** **99% Video Vertikal (9:16)** — Reels, TikTok, Shorts, Brand Campaign, Motion Graphics Reels, dan Product/Social Ads.
* **Kapasitas & Ritme Kerja:** Terbiasa dengan *high-velocity production* skala agency (~8 video/hari) sambil menjaga kualitas visual dan konsistensi brand.
* **Latar Belakang Teknis:** Non-coder (sudah memiliki akun GitHub dan pernah mencoba deploy repo website dummy; pengelolaan proyek dibantu penuh via Antigravity).

### Target Karier & Bisnis
* **Fokus Utama:**
  1. **Freelance / Retainer** dengan klien internasional maupun klien lokal berbayar tinggi (*high-ticket*).
  2. **Pekerjaan Remote Full WFH** (agency, brand in-house, creative studio internasional/lokal).
* **Strategi Positioning:**
  * Memposisikan diri bukan sebagai *"CapCut editor biasa"*, melainkan sebagai **Agency-Tested High-Velocity Vertical Video Specialist (9:16)** yang menggabungkan kecepatan produksi harian dengan kualitas finishing komersial.
  * **Framing Tools secara Profesional:** `Adobe Premiere Pro · After Effects · Photoshop · CapCut Pro`
    * *CapCut Pro:* High-velocity daily social editing & pacing cepat.
    * *Adobe After Effects:* Custom motion graphics & animasi brand.
    * *Adobe Premiere Pro:* Color grading & finishing.
    * *Adobe Photoshop:* Manipulasi foto, key visual, poster, dan aset desain.

---

## 2. Daftar Brand & Pemetaan Industri

Total **15+ grup/brand ternama** yang pernah dikerjakan di agency (aset kredibilitas utama di *Selected Brands Wall*):

| Kategori Industri (Standar Agency) | Nama Brand / Sub-Brand | Catatan Khusus |
| :--- | :--- | :--- |
| **Beauty & Haircare** | **Ellips Haircare**, **Moist Diane**, **Batiste**, **Mutouch**, **Kosé** *(via EVI)* | Tampilkan nama sub-brand populer agar langsung dikenali |
| **Food & Beverage (F&B)** | **Anlene**, **Anmum**, **Boneeto**, **Anchor** *(Fonterra Indonesia)*, **Sosro Indonesia**, **Rumah Teh Indonesia**, **Seiruma**, **i-meal** | *i-meal*: banyak mengerjakan proyek **Motion Graphics Reels** |
| **Consumer Care & Family (FMCG)** | **Sweety**, **Sleek Baby** *(Mother & Baby Care)*, **Plossa** *(Health & Wellness)* | Istilah industri yang lebih menjual dibanding sekadar "Lifestyle" |
| **Automotive & Tech** | **TotalEnergies**, **Astra Otoparts**, **Dahua CCTV**, **ELECOM** | Brand otomotif & elektronik/tech berskala besar |
| **Lifestyle & Media** | **OLAH Media** | Media & konten lifestyle |

---

## 3. Arah Visual & Struktur Konten

### Konsep Estetika: *"Light Editorial Cinema"*
Perpaduan dua referensi visual yang dipilih:
1. **DNA Layout dari `SERIN. L`:**
   * Header ultra-minimalis, ruang kosong (*whitespace*) lega dan percaya diri.
   * Pernyataan posisi (*positioning statement*) singkat & tajam di bagian atas.
   * **Horizontal Filmstrip kartu vertikal (9:16)** di bagian bawah Hero — sangat cocok untuk karya 99% vertikal karena terlihat seperti pameran galeri film, bukan *feed* media sosial biasa.
2. **DNA Tipografi & Nuansa Terang dari `RUSHES`:**
   * Tema **Terang Saja (Light Mode)** untuk versi pertama *(Dark Mode disiapkan sebagai rencana pengembangan nanti)*.
   * Kanvas *warm off-white / gallery paper* (`#F7F7F4`), teks hitam pekat (`#111111`), abu-abu teknis (`#666666`), dan garis pemisah tipis (*hairline borders* `#E2E2DD`).
   * Tipografi judul tegas (*bold grotesque/geometric*) + label metadata bergaya teknis (*monospace*), misal `01 / MOTION GRAPHICS · 9:16 · 0:32`.
   * Latar terang membuat warna cerah dari video FMCG, Beauty, dan F&B tampil jauh lebih kontras dan berbeda dari mayoritas portofolio editor lain yang serba gelap.

### Struktur Halaman Utama
1. **Minimal Top Navbar:**
   * Kiri: Nama Profesional + spesialisasi singkat (`VERTICAL VIDEO EDITOR`).
   * Kanan: Navigasi (`WORKS`, `SERVICES`, `ABOUT`, `CONTACT`) + switcher bahasa **`EN | ID`**.
2. **Hero Section + Vertical Filmstrip (9:16):**
   * *Positioning statement* tajam (spesialis 9:16, ratusan video brand, ex-agency).
   * Indikator status kerja (*"Available for Remote & Retainer · UTC+7"*).
   * **Slot Showreel 2026 (Hidden by Default):** Disiapkan di konfigurasi (`showreel.enabled: false`), siap diaktifkan kapan saja begitu Showreel selesai diedit tanpa ubah layout.
   * **Horizontal Filmstrip:** Menampilkan 6–8 video unggulan; saat di-hover memutar preview halus (*muted*), saat diklik membuka **Vertical Cinema Lightbox Player (9:16)**.
3. **Selected Brands Wall:**
   * Menampilkan deretan 15+ brand terkemuka secara monokrom/editorial untuk *instant trust*.
4. **Curated Works (Target v1: 8–12 Karya Terkuat):**
   * Grid vertikal 9:16 yang responsif di desktop maupun mobile.
   * **Filter Berdasarkan Tipe Karya** *(fleksibel untuk disesuaikan nanti)*:
     * `All`
     * `Brand Reels`
     * `Motion Graphics`
     * `Product & Ads`
   * Tiap kartu menampilkan nama brand, tipe karya, dan durasi. Klik kartu membuka **Lightbox 9:16** lengkap dengan detail: *Client, Industry, Deliverable Type, Role, Tools, dan Ringkasan Singkat*.
5. **Services & Remote Workflow:**
   * Menjelaskan opsi kolaborasi: *Monthly Retainer*, *Project-Based*, dan *Full-Time Remote WFH*.
   * Menekankan keunggulan *agency-tested*: *fast turnaround*, komunikasi *async-friendly*, dan kombinasi *high-velocity editing* + *Adobe Suite finishing*.
6. **About & Contact:**
   * Profil singkat, daftar tools utama (`Premiere Pro, After Effects, Photoshop, CapCut Pro`), slot opsional *Download CV*, serta tautan kontak langsung:
     * **Email**
     * **LinkedIn**
     * **WhatsApp**

### Bahasa Website (Bilingual)
* **Bahasa Utama (Default):** **English (`/`)** — standar profesional untuk klien internasional & remote WFH.
* **Bahasa Kedua:** **Bahasa Indonesia (`/id/`)** — dapat diganti kapan saja lewat tombol `EN | ID` di navbar, dan bisa dibagikan langsung lewat link terpisah.

---

## 4. Daftar Skill Antigravity yang Terinstal di Proyek

Berikut **4 skill utama** dari 3 repositori prioritas yang sudah berhasil diinstal ke `.agents/skills/` (terverifikasi via `npx skills list`):

| No | Nama Skill | Sumber Repo | Status | Fungsi Utama |
| :-: | :--- | :--- | :---: | :--- |
| 1 | **`design-taste-frontend`** | `Leonxlnx/taste-skill` | **Terinstal** | *Anti-slop frontend design*: standar visual & copy setara figma.com / x.ai, satu sistem desain konsisten, komposisi seimbang, dan micro-interactions halus. |
| 2 | **`hallmark`** | `Nutlope/hallmark` | **Terinstal** | Desain halaman baru agar terlihat benar-benar dirancang (*designed, not generated*). |
| 3 | **`awwwards`** | `juliobsz/skills` | **Terinstal** | Standar kualitas setara *Awwwards Site of the Day*: art direction, tipografi, koreografi motion, SEO, aksesibilitas, dan performa (mendukung Astro). |
| 4 | **`jury`** | `juliobsz/skills` | **Terinstal** | Penilaian & audit kualitas website ala juri Awwwards (Design, Usability, Creativity, Content, SEO, performa, dan daftar perbaikan terurut). |

*(Catatan: 5 skill dari draf awal seperti `frontend-design`, `ui-design`, `web-design-guidelines`, `copywriting`, `seo-audit` belum diinstal karena fokus dialihkan ke 3 repositori prioritas di atas. Bisa ditambahkan kapan saja jika diperlukan karena kendala SSL Git sudah teratasi).*

---

## 5. Penjelasan Teknis Keseluruhan (Arsitektur Proyek)

### A. Tech Stack
* **Framework:** **Astro (Static Site Generation / `output: 'static'`)**
  * Dipilih karena menghasilkan file HTML/CSS statis yang sangat cepat dibuka, ramah SEO, dan tidak membawa beban JavaScript besar.
* **Styling:** **Tailwind CSS** + *Design Tokens* CSS (variabel warna, font editorial, dan *spacing*).
* **Interaktivitas:** **Vanilla TypeScript** ringan (tanpa React/Vue overhead) untuk:
  * *Custom 9:16 HTML5 Video Lightbox* (play/pause, mute/unmute, timeline scrubber, tombol prev/next, dukungan tombol `Esc`).
  * *Lazy-load Hover Preview* (hanya memuat gambar thumbnail saat awal dibuka; video baru dimuat saat kursor mengarah ke kartu atau diklik).
  * *Instant Filter* kategori tipe karya.
* **Hosting & CI/CD:** **GitHub Pages** (gratis via `https://<username>.github.io/<nama-repo>/`) + deployment otomatis via `.github/workflows/deploy.yml` setiap kali ada `git push` ke branch `main`.

### B. Struktur Folder Proyek (Direncanakan)
```text
d:\01_PROJECTS\PORTOFOLIO 2026\
├── PROJECT_BLUEPRINT.md          # Dokumen strategi, teknis & progress ini
├── astro.config.mjs              # Konfigurasi static export, i18n, site & base path GitHub Pages
├── package.json                  # Daftar dependensi Astro & Tailwind
├── .github/
│   └── workflows/
│       └── deploy.yml            # Auto-deploy ke GitHub Pages
├── public/
│   ├── og-image.jpg              # Preview gambar saat link dishare di WhatsApp/LinkedIn
│   ├── favicon.svg               # Ikon tab browser
│   └── thumbnails/               # Thumbnail ringan (.webp/.jpg) untuk loading super cepat
└── src/
    ├── data/                     # <-- AREA UPDATE KONTEN (Ramah Non-Coder)
    │   ├── site.ts               # Identitas, kontak, tools, flag Showreel, teks EN & ID
    │   ├── brands.ts             # Daftar 15+ brand & kategorinya
    │   └── projects.ts           # Daftar 8–12 proyek video (judul, brand, tipe, URL R2)
    ├── layouts/
    │   └── BaseLayout.astro      # Kerangka HTML, font, SEO meta tags & OpenGraph
    ├── components/
    │   ├── Navbar.astro          # Header minimalis + toggle bahasa EN | ID
    │   ├── HeroFilmstrip.astro   # Positioning statement + strip horizontal kartu 9:16
    │   ├── BrandWall.astro       # Deretan brand ternama bergaya editorial
    │   ├── WorksGrid.astro       # Grid karya 9:16 + tombol filter tipe karya
    │   ├── VideoLightbox.astro   # Pemutar video 9:16 layar penuh tanpa watermark
    │   ├── Services.astro        # Paket layanan & workflow remote WFH
    │   └── AboutContact.astro    # Profil, tools, Email, LinkedIn, WhatsApp
    ├── pages/
    │   ├── index.astro           # Halaman utama (English - Default)
    │   └── id/
    │       └── index.astro       # Halaman Bahasa Indonesia
    └── styles/
        └── global.css            # Design tokens Light Editorial Cinema & tipografi
```

### C. Arsitektur Hosting Video — Cloudflare R2 Pipeline
* **Mengapa Cloudflare R2:**
  * Paket gratis hingga **10 GB penyimpanan** dan **bandwidth tak terbatas ($0 egress fee)**.
  * Jaringan CDN global Cloudflare memastikan video terbuka sangat cepat bagi klien di AS, Eropa, Singapura, maupun Indonesia.
  * Memungkinkan pemakaian **Custom HTML5 Video Player** (100% bersih tanpa logo YouTube/Vimeo, tanpa iklan, tanpa saran video lain, dan mendukung *hover autoplay*).
  * Aktivasi akun R2 gratis ($0) diverifikasi menggunakan kartu debit Bank Jago (Visa).
* **Alur Persiapan Aset Video (Nanti di Fase 4):**
  1. Export 8–12 video pilihan ke format `MP4 (H.264)`, rasio `9:16` (`1080×1920` atau `720×1280`), target ukuran `5–15 MB` per video, dengan optimasi *faststart* (agar video langsung mulai dalam <1 detik).
  2. Export 1 thumbnail tajam `.webp`/`.jpg` (`<150 KB`) untuk setiap video.
  3. Upload seluruh file `.mp4` ke bucket Cloudflare R2, aktifkan *Public URL* + *CORS* untuk domain GitHub Pages.
  4. Masukkan URL masing-masing video ke `src/data/projects.ts`.

### D. Alur Update bagi Non-Coder
Untuk menambah proyek baru, mengubah teks, atau mengaktifkan Showreel di masa depan:
1. Cukup buka folder proyek ini di **Antigravity**.
2. Beri instruksi dalam bahasa sehari-hari (contoh: *"Tambah video baru untuk brand Sosro kategori Brand Reels, link R2-nya ini..."*).
3. Antigravity memperbarui file di `src/data/`, memverifikasi tampilan, lalu melakukan `git push` agar GitHub Pages otomatis ter-update dalam ~1 menit.

---

## 6. Peta Jalan & Pelacakan Progress (Roadmap)

- [x] **Fase 0 — Discovery, Analisis & Blueprint**
  - [x] Pemetaan profil, target karier (Freelance High-Ticket & Remote WFH), dan strategi positioning tools.
  - [x] Pengumpulan & klasifikasi 15+ brand besar.
  - [x] Penguncian konsep visual (*Light Editorial Cinema*: RUSHES + SERIN. L).
  - [x] Keputusan arsitektur (Astro Static + Tailwind + Cloudflare R2 + Bilingual EN/ID + GitHub Pages).
  - [x] Penyusunan dokumen `PROJECT_BLUEPRINT.md`.
- [x] **Fase 1 — Setup Lingkungan & Instalasi Skills**
  - [x] Cek versi Node.js (`v24.16.0`), npm (`11.13.0`), dan Git (`2.54.0`).
  - [x] Troubleshoot & perbaiki kendala Git SSL (`schannel: SEC_E_UNTRUSTED_ROOT`) dengan beralih ke backend OpenSSL resmi (`git config --global http.sslBackend openssl`, verifikasi TLS tetap aktif).
  - [x] Instal 4 skill prioritas: `design-taste-frontend`, `hallmark`, `awwwards`, dan `jury` di `.agents/skills/`.
  - [x] Inisialisasi proyek **Astro 7.5 + Tailwind CSS v4 + TypeScript** beserta workflow auto-deploy `.github/workflows/deploy.yml`.
- [x] **Fase 2 — Pembangunan & Upgrade Desain Level Award (v2 — *Vertical Cutting Room*)**
  - [x] Dokumen arsitektur desain & Concept Card lengkap di `DESIGN.md`.
  - [x] Self-hosted WOFF2 fonts (`Archivo` + `Switzer` + `JetBrains Mono` di `public/fonts/`) + token warna *Hallmark Floor* (`src/styles/tokens.css`, `src/styles/global.css`).
  - [x] Mesin motion satu-clock (`src/engine/` + `src/motion/setup.ts`): GSAP + SplitText + Lenis smooth scroll + Astro `ClientRouter` shutter page transitions + Film Leader loader + 24fps SMPTE timecode driver + floating 9:16 client preview + pointer-side button flood fills.
  - [x] 10 gambar still komersial 9:16 beresolusi 720×1280 WebP teroptimasi (total hanya ~758 KB) + raster `public/og.png` + `sitemap-index.xml` + `robots.txt` + JSON-LD `Person`.
  - [x] Total **23 halaman statis**: `/` (EN), `/id/` (ID), 10 halaman case study EN (`/work/[slug]/`), 10 halaman case study ID (`/id/work/[slug]/`), dan halaman `404.astro` bertema *Cutting Room*.
  - [x] Verifikasi penuh lintas 4 skill (`astro check` 0 error, `audit.mjs` **0 FAIL / 0 WARN** lintas 22 halaman, Playwright **0 axe violations, 0 small tap targets, 0 overflow, 0 noHoverChange, 144 FPS**, skor blind `/jury`: **6.74 critic / ~7.8 Jury Estimate — Site of the Day range** meski masih memakai data placeholder).
- [x] **Fase 3A — Eksekusi Seluruh Revisi FigJam (`Portfolio 2026 - Figma Notes`)**
  - [x] Fix bug tombol switch bahasa `EN ↔ ID` (`src/utils/paths.ts` memastikan `withBase('')` mengembalikan root `/`, terverifikasi `EN → ID → EN`).
  - [x] Ganti identitas menjadi **Jauhar Zahron — Short-Form Video Editor Specialist** (header, footer wordmark, SEO, `public/og.png`).
  - [x] Ganti SMPTE counter hero menjadi **jam lokal otomatis perangkat pengunjung** (`[data-visitor-clock]`).
  - [x] Ganti baris *"Available for..."* menjadi **`500+ brand reels`**, hapus rel vertikal kiri `VERTICAL / 9:16`, serta hapus label/panah di atas carousel hero.
  - [x] Ubah carousel Hero menjadi **Infinite Conveyor Belt** murni tanpa teks kartu (melambat mulus saat di-hover, kartu naik ter-highlight, klik langsung membuka Lightbox Details).
  - [x] Ganti seksi Brands menjadi **Visual Brand Logo Wall (21 logo asli)** dari folder `brand logo` teroptimasi di `public/logos/` (tampil *full-color* dalam grid 7×3 rapi dengan animasi *scale* halus saat di-hover, termasuk perbaikan kontras *Seiruma* & auto-trim *i-meal*/*Rumah Teh Indonesia*).
- [ ] **Fase 3B — Finalisasi Kontak Asli (Email, LinkedIn, WhatsApp) & Cek Review Final**
  - [x] Review langsung & perbaikan teknis di browser lokal + live GitHub Pages.
  - [x] Nama Profesional sudah di-set (`Jauhar Zahron`).
  - [ ] Ganti placeholder Email, LinkedIn, dan WhatsApp di `src/data/site.ts` dengan kontak asli.
- [ ] **Fase 4 — Setup Cloudflare R2 & Migrasi Video Asli (Dual-Video Pipeline)**
  - [x] Pembuatan bucket Cloudflare R2 gratis ($0 tier, verifikasi Google Pay + Bank Jago) dengan Public URL `https://pub-71c779c5d6e3491281194d39fc5ba506.r2.dev` & CORS untuk GitHub Pages + localhost.
  - [x] Encode batch pertama **6 curated reels** dari `curated reels/` menggunakan FFmpeg menjadi 12 file MP4 siap upload di `r2-upload/` (~90.7 MB total: 6× 6-detik silent hook `*-preview.mp4` 243–932 KB + 6× full 1080p audio `*-full.mp4` 4.2–29.6 MB) + 6 thumbnail WebP asli di `public/thumbnails/`.
  - [x] Upgrade Hero Conveyor Belt (smooth full stop `timeScale: 0` saat hover tanpa stuttering + GPU compositing) dan Behance-inspired **Tight 9:16 Mosaic Grid** (`gap-1`, 0px corners, viewport-aware silent hook autoplay via `IntersectionObserver`, klik membuka Full Audio Lightbox).
  - [x] Hubungkan seluruh URL R2 ke `src/data/projects.ts` (6 proyek asli: *i-meal ×2, Raditya Dika, OLAH Media, Dayagro, Project Orca*).
  - [x] Bangun seksi **Campaign Reach & Views** (`src/components/PerformanceProof.astro` + `src/data/performance.ts`) bergaya Asymmetric 50/50 Bento ala Behance (`1 hero 2×2 + 2×2 sub-grid`) dengan framing transparan **Paid Campaign · TikTok Spark Ads** untuk 5 video iklan **Ellips Haircare** (`24.5M+` total views: `11.5M`, `5.3M`, `3.2M`, `3.1M`, `1.4M`).
  - [x] Ekstrak 5 frame cover HD 1080p asli dari MP4 Ellips Haircare (`performance/ellips/`) dengan **top-down `#f45197` brand gradient + white-text luminance protection (*Blend If*)** ke `public/thumbnails/performance/*.webp`.
  - [ ] Drag & drop 12 file MP4 dari `r2-upload/` ke Cloudflare R2 bucket (`Objects → Upload`).
  - [ ] *(Opsional)* Tambahkan batch video kurasi berikutnya (target 8–12 karya terkuat) kapan saja.
- [x] **Fase 5 — Audit SEO/Performa & Deploy ke GitHub Pages**
  - [x] Konfigurasi auto-deploy `.github/workflows/deploy.yml` (Node 24 + Actions v5/v7) & koneksi ke repo `https://github.com/ronsebastien02/portfolio-2026`.
  - [x] Deploy live ke `https://ronsebastien02.github.io/portfolio-2026/`.
- [ ] **Fase 6 — Pengembangan Lanjutan *(Opsional / Pasca-Rilis)***
  - [ ] Aktivasi **Showreel 2026** setelah selesai diedit.
  - [ ] Penambahan **Dark Mode Toggle** (versi gelap ala SERIN. L).
  - [ ] Upgrade ke **Custom Domain** (misal `namakamu.com`) jika dibutuhkan.

---

## 7. Data yang Masih Perlu Dilengkapi Nanti (Saat Fase 3–4)

* [x] **Nama Profesional** untuk header & metadata website (`Jauhar Zahron`).
* [x] **Username GitHub & Nama Repository** target deployment (`ronsebastien02/portfolio-2026`).
* [ ] **Detail Kontak:** Alamat Email profesional, URL LinkedIn, dan nomor WhatsApp bisnis di `src/data/site.ts`.
* [ ] **Upload 12 file MP4** dari `r2-upload/` ke Cloudflare R2 + *(opsional)* tambahkan batch video ke-7 s/d ke-12.
* [ ] *(Opsional)* File **CV/Resume PDF** untuk pelamaran kerja remote WFH.
