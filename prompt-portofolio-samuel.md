# Prompt Portofolio Samuel Supardjo + Flow Sampai Deploy

File ini punya dua bagian:
- **Bagian A** berisi prompt yang tinggal disalin ke AI (Claude Code, Cursor, v0, dan sejenisnya).
- **Bagian B** berisi langkah dari folder kosong sampai situs online di Vercel.

Prompt di bagian A mengikuti aturan dari `prompt-design-system-portfolio.md`, dengan data yang sudah diisi dari profil LinkedIn (PDF).

Isian yang masih `[TODO]` sebaiknya dilengkapi sendiri: link GitHub, foto, screenshot proyek, dan angka hasil yang belum ada di LinkedIn.

---

## Bagian A — Prompt

> Salin semua teks di antara garis `=====` di bawah ini.

=====

Kamu adalah senior product designer dan front-end engineer. Bangun website portofolio pribadi saya, dimulai dari PRD dan design system, lalu implementasi lengkap yang siap di-deploy ke Vercel. Hasilnya harus terasa dirancang oleh manusia yang punya selera dan alasan, bukan template AI generik.

### 1. Tentang saya (sumber: profil LinkedIn saya)

- **Nama:** Samuel Supardjo
- **Lokasi:** Jakarta Barat, Indonesia
- **Status:** Mahasiswa Teknik Informatika, Universitas Tarumanagara (2023–2027)
- **Posisi sekarang:** Teacher Trainer & Programming Teacher di Timedoor Academy, serta Chief Marketing Officer di Alleyway Muse
- **Benang merah saya:** menjembatani **pendidikan dan teknologi**. Saya bisa membangun software (full-stack), mengajarkannya (programming teacher dan trainer guru), sekaligus memasarkannya (CMO, PR, sponsorship).
- **Audiens utama:**
  1. Recruiter atau hiring manager untuk posisi software engineer atau EdTech product.
  2. Organisasi atau startup pendidikan yang butuh orang yang paham teknologi dan cara mengajarkannya.
  3. Calon kolaborator atau klien freelance (web app, UI/UX).
- **Tujuan situs:** dalam 30 detik, pengunjung paham bahwa saya developer yang juga pendidik dan komunikator, lalu melihat bukti nyata (proyek dan angka) dan tahu cara menghubungi saya.
- **Bahasa konten:** Inggris sebagai bahasa utama. Struktur data harus siap kalau nanti ditambah Bahasa Indonesia, tapi i18n belum perlu dibuat sekarang.
- **Rasa yang diinginkan (3 kata):** **jelas, hangat, terstruktur.** Seperti guru yang baik: rapi, mudah diikuti, dan tidak dingin.

**Angka nyata yang boleh dipakai (jangan menambah angka lain):**
- 110% target sponsorship & donasi Desa Binaan 2025 (Head of Sponsorship, BEM FTI UNTAR)
- 135% target penjualan di Advance Indonesia (PRJ)
- Juara 2 nasional, RECURSSION 1.0 UI/UX Design Competition (tim)
- Mengajar di 3 cabang Timedoor (PIK, Cengkareng, Tanjung Duren), untuk murid dari SD sampai dewasa
- Game Night BEM FTI: lebih dari 30 peserta

**Pengalaman** (tampilkan sebagai timeline; gabungkan peran-peran singkat di organisasi menjadi "highlights", jangan dijadikan 10 baris terpisah):

| Mulai | Selesai | Peran | Organisasi | Inti |
|---|---|---|---|---|
| 2026-08 | present | Teacher Trainer | Timedoor Academy | Mengevaluasi demo mengajar, tugas, dan ujian guru, lalu memberi feedback teknis dan pedagogis |
| 2026-01 | 2026-07 | Curriculum Assistant & Product Development Intern | Timedoor Academy | Merevisi modul pemrograman, serta merancang alur dan database PostgreSQL untuk Timedoor Attendance System dan membangunnya (React, Tailwind, Node/Express, PostgreSQL, Bruno, Git) |
| 2025-03 | present | Programming Teacher | Timedoor Academy | Mengajar coding untuk murid SD sampai dewasa, kelas trial, laporan progres, dan PTM dengan orang tua |
| 2025-03 | present | Chief Marketing Officer | Alleyway Muse | Strategi marketing, brand, kalender konten, KPI, dan memimpin tim marketing |
| 2025-05 | 2025-08 | Marketing Team | Universitas Tarumanagara | Promosi program studi dan outreach ke calon mahasiswa |
| 2024-07 | 2025-07 | Head of Public Relations | BEM FTI UNTAR | Strategi PR dan citra organisasi. Highlights: Head of Sponsorship Desa Binaan 2025 (110% target), Chief Executive dua studi banding (Gunadarma, UEU), Chief Executive Game Night, Head of Event FTI Welcoming Party 2024 dan Company Visit CTI Group, Vice Coordinator Partnership I/O Festival 2024 |
| 2023-11 | 2026-01 | Student Tutor | Study Lounge | Les privat dan kelompok dengan metode yang disesuaikan per murid |
| 2023-05 | 2023-07 | Salesperson | Advance Indonesia | 135% target penjualan |
| 2026-08 | 2026-08 | Master of Ceremony | YCWC DKI Jakarta Local Exhibition 2026 | Taruh di bagian "Speaking & Events", bukan di timeline kerja |

**Proyek** (satu file per proyek; yang ditandai ★ jadi featured):
- ★ **Timedoor Attendance System:** sistem absensi internal. Peran saya: analisis kebutuhan, desain database, dan full-stack. Stack: React, Tailwind, Node.js, Express, PostgreSQL. `[TODO: masalah sebelumnya, hasil/angka, screenshot, link repo kalau publik]`
- ★ **Concepta:** asisten belajar berbasis RAG untuk materi pelajaran (retrieval, reranking, LLM lokal via Ollama). `[TODO: tujuan, hasil evaluasi, screenshot, repo]`
- ★ **Publikasi:** *Pembangkit Pertanyaan Otomatis Berbasis Paragraf untuk Bidang Sains dengan Model T5.* `[TODO: jurnal/konferensi, tahun, link]`
- **RECURSSION 1.0 UI/UX:** Juara 2 nasional. `[TODO: nama produk, link Figma/Behance, peran saya di tim]`
- `[TODO: proyek lain]`

**Skills** (dikelompokkan):
- Engineering: React.js, Node.js, Express.js, PostgreSQL, Tailwind CSS, Git/GitHub, Bruno (API docs), Python (RAG/NLP)
- Education: desain kurikulum, evaluasi guru, mengajar programming
- Communication & business: strategi marketing, brand, PR, sponsorship & negosiasi, public speaking/MC, manajemen event

**Kontak:** email samuelsupardjo@gmail.com · LinkedIn linkedin.com/in/samuelsupardjo · GitHub `[TODO]` · Instagram `[TODO / kosongkan]`

### 2. Referensi (jadikan inspirasi, JANGAN dijiplak)

Referensi: https://portfolio-theta-liard-93.vercel.app/

Yang boleh diambil hanya **pola**:
- Satu halaman dengan navigasi anchor, plus halaman detail `/projects/[slug]`.
- Pola header section: label kecil (eyebrow) → judul → subjudul.
- Hero dengan satu elemen tipografi khas.
- Timeline pengalaman, kartu layanan atau keahlian, kartu proyek dengan tag teknologi, dan kartu link kontak.

Aturan anti-jiplak:
- Jangan pakai teks, wordmark "CREATIVE PORTFOLIO", logo, warna, font, atau komposisi hero yang sama.
- Elemen khas harus lahir dari identitas saya, yaitu **"education × technology"**. Contoh arah (pilih satu atau usulkan yang lebih baik): metafora "kurikulum/lesson plan" (section diberi nomor seperti modul: 01 Intro, 02 Experience …), anotasi seperti coretan guru di margin, atau penanda yang meniru baris kode. Jelaskan alasannya dalam 1–2 kalimat dan pakai secara konsisten tapi hemat.
- Jangan ulangi kelemahan referensi: teks placeholder yang tertinggal, link `#` yang mati, durasi pengalaman yang tidak cocok dengan tanggal, dan section proyek yang cuma berisi satu item.

Usulan urutan section (boleh diubah kalau ada alasan): Hero → Proof strip (3–4 angka nyata di atas) → Featured Projects → Experience (timeline) → What I do (Build / Teach / Communicate) → Skills → Speaking & Events → Contact.

### 3. Aturan anti "AI slop"

Hindari:
- Gradien ungu-biru, glassmorphism, efek glow, blob abstrak, dan latar partikel.
- Emoji sebagai ikon, ikon dekoratif di setiap judul, dan badge "✨".
- Copy generik seperti "Passionate developer crafting digital experiences", "Let's build something amazing together", dan "I turn ideas into reality".
- Menyalin mentah kalimat LinkedIn yang panjang dan formal ("This role strengthened my skills in…"). **Tulis ulang** menjadi kalimat pendek, aktif, dan spesifik.
- Semua kartu identik tanpa hierarki, dan animasi fade-up di setiap section.
- Statistik palsu dan testimoni karangan.
- Pola kalimat "Not just X, but Y", serta em dash di setiap kalimat.

Lakukan:
- Pilih satu arah visual yang jelas dan pegang secara konsisten.
- Maksimal 2 font (display + teks, dari Google Fonts via `next/font`). Sebutkan alasan pemilihannya.
- Palet kecil: 1 netral gelap, 1 netral terang, 1 aksen, dengan kontras teks minimal AA.
- Hierarki dibangun dari ukuran, ketebalan, dan ruang kosong.
- Gerakan seperlunya: hover, focus, dan satu momen di hero. Hormati `prefers-reduced-motion`.
- Data yang belum ada ditulis sebagai `[TODO: ...]` di file konten dan **tidak dirender** di situs.

### 4. Konten harus mudah diubah tanpa menyentuh komponen

- Semua konten ada di folder `content/`:
  - `content/site.ts`: nama, peran, tagline, bio singkat, lokasi, link sosial, email, dan SEO (title, description, og image).
  - `content/stats.ts`: array `{ value, label, source }` untuk proof strip.
  - `content/experience.ts`: array `{ start: "YYYY-MM", end: "YYYY-MM" | "present", role, org, summary, highlights?: string[] }`. **Durasi dihitung otomatis** dan diurutkan dari yang terbaru.
  - `content/skills.ts`: dikelompokkan per kategori.
  - `content/events.ts`: kegiatan speaking atau MC.
  - `content/projects/*.mdx`: frontmatter `{ title, slug, year, role, tags, cover, summary, links: { live?, repo?, figma? }, featured, order }` dan isi studi kasus (Masalah → Peran saya → Proses → Hasil).
- Menambah proyek = menambah satu file `.mdx`. Tidak perlu edit kode lain.
- Section atau link yang datanya kosong tidak dirender.
- Validasi skema dengan Zod, sehingga build gagal dengan pesan yang jelas kalau data salah.
- Tambahkan `README.md` dengan bagian "Cara mengubah konten" yang bisa diikuti non-developer (contoh: menambah proyek, mengganti foto, menambah pengalaman).

### 5. Yang harus kamu hasilkan (berurutan)

**A. PRD** (simpan di `docs/PRD.md`): masalah & tujuan, persona (maks 2), metrik sukses, ruang lingkup (MVP / nanti / tidak dikerjakan), user stories + acceptance criteria per section, sitemap, model konten, non-fungsional (Lighthouse ≥ 90 untuk semua kategori, WCAG 2.2 AA, SEO + Open Graph, responsif 360–1440px+, dark mode ya/tidak beserta alasannya), stack, serta risiko & asumsi.

**B. Design system** (simpan di `docs/DESIGN-SYSTEM.md`):
1. Prinsip desain (3–4 prinsip yang bisa dipakai untuk memutuskan sesuatu)
2. Tokens sebagai CSS variables + Tailwind: warna (hex, peran, rasio kontras), tipografi (skala dengan rasio tertentu, line-height, tracking, kapan memakai uppercase), spacing 4/8, grid & breakpoint, lebar maksimum konten, radius, border, shadow, serta durasi dan easing motion
3. Komponen beserta anatomi, varian, state, dan catatan a11y: Navbar (desktop + mobile), Section Header, Hero, Proof Strip, Button, Tag, Project Card (featured/normal), Timeline Item (+ highlights), Skill Group, Event Item, Contact Link, Footer, dan layout Project Detail
4. Elemen khas beserta aturan kapan dipakai dan kapan tidak
5. Minimal 6 pasang Do & Don't yang konkret

**C. Implementasi:**
- Stack: Next.js (App Router) + TypeScript + Tailwind CSS + MDX + Zod, serta `next/image` dan `next/font`
- Halaman: `/`, `/projects`, `/projects/[slug]`, dan `not-found`
- `sitemap.xml`, `robots.txt`, metadata Open Graph per halaman, dan favicon
- Tidak perlu backend. Kontak cukup `mailto:` dan link sosial.
- `npm run build` dan `npm run lint` harus lolos tanpa error

### 6. Cara kerja

- Kalau ada info penting yang kurang, ajukan maksimal 5 pertanyaan dulu. Kalau tidak ada, langsung kerjakan dan tulis asumsimu.
- Kerjakan berurutan: PRD → design system → kode. Tunjukkan ringkasan tiap tahap sebelum lanjut.
- Akhiri dengan checklist self-review untuk bagian 3 dan 4 (tandai lolos atau tidak lolos), serta daftar `[TODO]` yang masih harus saya isi.

=====

---

## Bagian B — Flow sampai deploy

### 0. Siapkan sekali saja
- Install **Node.js LTS** (cek dengan `node -v`, minimal v20) dan **Git** (`git -v`).
- Siapkan akun **GitHub** dan akun **Vercel** (daftar di vercel.com pakai akun GitHub).
- Siapkan aset di folder `D:\Project\portofolio\assets-mentah\`: 1 foto profil (rasio 4:5, minimal 1200px), screenshot tiap proyek, dan logo atau inisial kalau ada.

### 1. Generate proyek dengan prompt
1. Buka folder `D:\Project\portofolio` di Claude Code (atau editor AI pilihanmu).
2. Tempel prompt dari Bagian A.
3. Jawab pertanyaan AI, lalu review **PRD** dan **design system** dulu sebelum AI menulis kode. Di tahap ini mengubah arah masih murah.
4. Setelah kode jadi, isi semua `[TODO]` di folder `content/` dan pindahkan foto/screenshot ke `public/`.

### 2. Cek di lokal
```powershell
npm install
```
```powershell
npm run dev
```
Buka http://localhost:3000 dan cek:
- [ ] Tampilan di lebar mobile (360px) dan desktop
- [ ] Semua link bisa diklik, tidak ada `#` mati, dan tidak ada teks `[TODO]` yang tampil
- [ ] Menambah satu file proyek baru di `content/projects/` langsung muncul di situs
- [ ] Navigasi dengan keyboard (Tab) jelas fokusnya

Lalu pastikan build produksi lolos:
```powershell
npm run build
```
```powershell
npm run lint
```

### 3. Push ke GitHub
Buat repo kosong baru di github.com (misalnya `portfolio`, tanpa README). Lalu jalankan:
```powershell
git init
```
```powershell
git add .
```
```powershell
git commit -m "Initial portfolio"
```
```powershell
git branch -M main
```
```powershell
git remote add origin https://github.com/USERNAME/portfolio.git
```
```powershell
git push -u origin main
```
Ganti `USERNAME` dengan username GitHub-mu. Pastikan `.gitignore` berisi `node_modules`, `.next`, dan `.env*`.

### 4. Deploy ke Vercel
1. Buka vercel.com → **Add New → Project** → pilih repo `portfolio` → **Import**.
2. Framework akan terdeteksi otomatis sebagai Next.js. Biarkan setting default, lalu klik **Deploy**.
3. Sekitar 1–2 menit kemudian situsmu online di `portfolio-xxx.vercel.app`.
4. Ganti nama domainnya di **Settings → Domains**, misalnya `samuelsupardjo.vercel.app` kalau masih tersedia.

### 5. (Opsional) Domain sendiri
- Beli domain (misalnya `samuelsupardjo.com` atau `.dev`) di registrar mana saja.
- Di Vercel buka **Settings → Domains → Add**, lalu ikuti instruksi DNS yang muncul (record A atau CNAME).
- HTTPS dari Vercel aktif otomatis.

### 6. Cek setelah online
- [ ] Jalankan Lighthouse (Chrome DevTools → Lighthouse) dan pastikan semua skor ≥ 90
- [ ] Preview link di WhatsApp/LinkedIn menampilkan judul, deskripsi, dan gambar OG
- [ ] Daftarkan situs di Google Search Console dan submit `sitemap.xml`
- [ ] Pasang link situs di LinkedIn (bagian *Contact info* dan *Featured*)

### 7. Cara update konten ke depannya
1. Edit file di `content/` (atau tambah `.mdx` proyek baru).
2. Jalankan `npm run dev`, lalu cek tampilannya.
3. Jalankan tiga perintah ini:
```powershell
git add .
```
```powershell
git commit -m "Update konten"
```
```powershell
git push
```
4. Vercel otomatis deploy ulang. Setiap branch atau PR juga mendapat link preview sendiri sebelum masuk ke `main`.
