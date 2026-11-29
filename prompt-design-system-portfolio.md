# Prompt: Design System + PRD untuk Website Portofolio

> Salin semua teks di bawah garis ini ke AI/tool pilihanmu. Ganti isi `[ ... ]` dengan datamu sendiri.

---

Kamu adalah senior product designer dan front-end engineer. Tugasmu adalah menyusun **PRD** dan **design system** untuk website portofolio pribadi saya. Hasilnya harus terasa dirancang oleh manusia yang punya selera dan alasan, bukan template AI generik.

## 1. Tentang saya
- Nama: [nama]
- Peran: [contoh: Full Stack Developer & UI/UX Designer]
- Audiens utama: [contoh: recruiter, klien freelance, startup lokal]
- Tujuan utama situs: [contoh: dapat 2 klien freelance per bulan / lolos screening recruiter]
- Bahasa konten: [Indonesia / Inggris / dua bahasa]
- Kata yang menggambarkan "rasa" yang saya mau (3 kata): [contoh: tenang, tegas, editorial]

## 2. Referensi (jadikan inspirasi, JANGAN dijiplak)
Referensi: https://portfolio-theta-liard-93.vercel.app/

Yang boleh diambil adalah **pola**, bukan tampilannya:
- Satu halaman dengan navigasi anchor: Home → About → Services → Projects → Contact, plus halaman detail `/projects/[slug]`.
- Pola header section: label kecil (eyebrow) → judul → subjudul.
- Hero punya satu elemen tipografi khas sebagai identitas visual.
- About berisi perkenalan singkat + timeline pengalaman.
- Services berupa kartu (judul + satu kalimat deskripsi).
- Daftar skill/tools, kartu proyek dengan tag teknologi, dan kontak berupa kartu link.

Aturan anti-jiplak:
- Jangan pakai teks, wordmark "CREATIVE PORTFOLIO", logo, warna, font, atau komposisi hero yang sama.
- Buat elemen khas sendiri yang berangkat dari identitas saya (nama, bidang, atau 3 kata rasa di atas). Jelaskan alasannya dalam 1–2 kalimat.
- Urutan dan jumlah section boleh berubah kalau ada alasan dari tujuan situs.
- Jangan ulangi kelemahan referensi: teks placeholder yang tertinggal, link `#` yang mati, durasi pengalaman yang tidak cocok dengan tanggal, dan section proyek yang cuma berisi satu item.

## 3. Aturan anti "AI slop"
Hindari:
- Gradien ungu-biru, glassmorphism, efek glow, blob abstrak, dan latar partikel.
- Emoji sebagai ikon, ikon dekoratif di setiap judul, atau badge "✨ New".
- Copy generik seperti "Passionate developer crafting digital experiences", "Let's build something amazing together", dan "I turn ideas into reality".
- Semua kartu punya radius, shadow, dan ukuran yang sama tanpa ada hierarki.
- Animasi di semua elemen (fade-up di setiap section).
- Statistik palsu ("100+ happy clients") dan testimoni karangan.
- Kalimat dengan pola "Not just X, but Y", serta tanda pisah panjang (em dash) di setiap kalimat.

Lakukan:
- Pilih satu arah visual yang jelas, lalu pegang konsisten.
- Maksimal 2 font: satu untuk display, satu untuk teks. Sebutkan nama font beserta alasannya.
- Palet kecil: 1 netral gelap, 1 netral terang, 1 aksen. Warna tambahan hanya untuk status.
- Hierarki dibangun dari ukuran, ketebalan, dan ruang kosong, bukan dari dekorasi.
- Gerakan dipakai seperlunya: hover, focus, dan satu momen di hero. Hormati `prefers-reduced-motion`.
- Copy ditulis spesifik dan konkret, lengkap dengan angka atau hasil nyata kalau ada. Kalau datanya belum ada, tulis `[TODO: ...]` dan jangan mengarang.

## 4. Konten harus mudah diubah tanpa menyentuh komponen
- Semua konten ada di **satu folder data**, misalnya `content/`:
  - `content/site.ts` (atau `.json`): nama, peran, bio, link sosial, email, dan SEO.
  - `content/experience.ts`: array `{ start, end | "present", role, org, summary }`. **Durasi dihitung otomatis** dari tanggal, jangan diketik manual.
  - `content/services.ts`: array `{ title, description }`.
  - `content/skills.ts`: dikelompokkan per kategori.
  - `content/projects/*.md(x)`: satu file per proyek, berisi frontmatter `{ title, slug, year, tags, cover, summary, role, links, featured }` dan isi studi kasusnya.
- Menambah proyek = menambah satu file. Tidak perlu edit kode lain.
- Section yang datanya kosong otomatis disembunyikan, jangan menampilkan placeholder.
- Link sosial yang kosong tidak dirender.
- Ada validasi skema (misalnya Zod) supaya data yang salah langsung error saat build, bukan rusak diam-diam.
- Sertakan README singkat berjudul "Cara mengubah konten" yang bisa diikuti orang non-developer.

## 5. Yang harus kamu hasilkan

### A. PRD
1. Ringkasan masalah & tujuan (maks 5 kalimat)
2. Persona audiens (maks 2) beserta apa yang mereka cari dalam 30 detik pertama
3. Metrik sukses yang bisa diukur
4. Ruang lingkup: wajib (MVP), nanti, dan tidak dikerjakan
5. User stories + acceptance criteria per section
6. Struktur halaman & sitemap
7. Model konten (skema data di poin 4)
8. Kebutuhan non-fungsional: performa (Lighthouse ≥ 90), aksesibilitas (WCAG 2.2 AA), SEO, responsif (360px – 1440px+), dan dark mode (ya/tidak, beri alasan)
9. Tech stack yang disarankan dan alasannya (default: Next.js + Tailwind + MDX, deploy di Vercel)
10. Risiko & asumsi

### B. Design system
1. **Prinsip desain**: 3–4 prinsip yang bisa dipakai untuk memutuskan sesuatu, bukan slogan.
2. **Design tokens** sebagai CSS variables + konfigurasi Tailwind:
   - Warna (hex, peran tiap warna, rasio kontras teks/latar)
   - Tipografi (font, skala ukuran berbasis rasio tertentu, line-height, letter-spacing, dan kapan memakai uppercase)
   - Spacing (skala 4/8), grid & breakpoint, lebar maksimum konten
   - Radius, border, shadow (sedikit saja), z-index, durasi & easing motion
3. **Komponen** (untuk tiap komponen: anatomi, varian, state hover/focus/active/disabled, dan catatan a11y):
   Navbar (desktop + mobile), Section Header (eyebrow/judul/subjudul), Hero, Button (primary/secondary/link), Tag/Chip, Service Card, Timeline Item, Project Card (featured + normal), Contact Link Card, Footer, dan Project Detail layout.
4. **Elemen khas**: satu elemen tanda tangan visual buatan sendiri, lengkap dengan aturan kapan dipakai dan kapan tidak.
5. **Do & Don't**: minimal 6 pasang yang konkret.

### C. Implementasi awal
- Struktur folder proyek.
- File token (`tokens.css` + `tailwind.config`).
- Contoh isi `content/` dengan data `[TODO]`, bukan lorem ipsum.
- Satu komponen contoh (Project Card) yang membaca data dari `content/`.

## 6. Cara kerja
- Sebelum mulai, ajukan maksimal 5 pertanyaan kalau ada info penting yang kurang. Kalau tidak ada, langsung kerjakan dan tulis asumsimu.
- Tulis dengan ringkas. Pakai tabel untuk token dan bullet untuk aturan.
- Akhiri dengan checklist self-review: cek setiap poin di bagian 3 dan 4, tandai lolos atau tidak lolos.
