# PRD: Portofolio Samuel Supardjo

## 1. Masalah & tujuan
Pengalaman Samuel tersebar di tiga dunia: software, pendidikan, dan marketing/organisasi. LinkedIn menampilkannya sebagai daftar panjang 15+ peran, sehingga benang merahnya hilang. Situs ini harus menunjukkan dalam 30 detik bahwa Samuel adalah **developer yang juga mengajar dan berkomunikasi**, dilengkapi bukti nyata dan satu cara yang jelas untuk menghubunginya.

## 2. Persona
| Persona | Yang dicari dalam 30 detik |
|---|---|
| **Recruiter / hiring manager** (SWE, EdTech) | Peran, stack, satu proyek nyata, dan apakah dia bisa dihubungi |
| **Organisasi pendidikan / klien freelance** | Apa yang pernah dibuat, apakah dia paham dunia pendidikan, dan cara menghubunginya |

## 3. Metrik sukses
- ≥ 30% pengunjung menggulir sampai Selected work (diukur dengan Vercel Analytics, fase berikutnya).
- Minimal 1 kontak masuk per bulan lewat email dari situs.
- Lighthouse ≥ 90 di empat kategori, untuk mobile dan desktop.

## 4. Ruang lingkup
- **MVP:** home satu halaman (hero, proof strip, work, experience, approach, toolkit, stage, contact), `/projects`, `/projects/[slug]`, 404, SEO dasar, dan semua konten di `content/`.
- **Nanti:** versi Bahasa Indonesia, foto profil, screenshot proyek, Vercel Analytics, dan unduh CV (PDF).
- **Tidak dikerjakan:** blog, CMS, form kontak dengan backend, dan dark mode.

## 5. User stories & acceptance criteria
| Section | Story | Diterima jika |
|---|---|---|
| Hero | Sebagai recruiter, saya langsung tahu siapa Samuel dan apa perannya | Nama, peran, kalimat utama, lokasi, ketersediaan, dan 2 CTA (lihat karya, email) terlihat di layar 360px |
| Proof strip | Saya melihat bukti singkat | Maksimal 4 angka, semuanya punya sumber di `content/stats.ts` |
| Work | Saya melihat proyek terbaik | Hanya proyek `featured`, diurutkan berdasarkan `order`. Kartu membuka halaman detail. Tidak ada placeholder |
| Experience | Saya melihat riwayat kerja yang ringkas | Terbaru di atas, durasi dihitung otomatis, dan peran organisasi yang singkat digabung menjadi highlights |
| Approach | Saya paham kombinasi skill-nya | 3 kolom (Build / Teach / Communicate), masing-masing ada buktinya |
| Toolkit | Saya bisa cek stack | Skill dikelompokkan, ditambah data pendidikan |
| Stage | Saya melihat pengalaman tampil di depan publik | Event diurutkan dari yang terbaru. Section hilang kalau datanya kosong |
| Contact | Saya bisa menghubungi | Ada `mailto:` dan link sosial, hanya yang terisi yang tampil |
| Project detail | Saya membaca studi kasus | Judul, peran, tag, link yang tersedia, dan isi Markdown. Komentar `<!-- TODO -->` tidak terlihat |

## 6. Sitemap
`/` · `/projects` · `/projects/[slug]` · 404 · `sitemap.xml` · `robots.txt`

## 7. Model konten
Semua konten divalidasi dengan Zod di `lib/content.ts`. Cara mengubahnya dijelaskan di `README.md`.
- `site.ts`: identitas, sosial, pendidikan, dan teks tiap section
- `stats.ts`, `focus.ts`, `skills.ts`, `events.ts`: daftar sederhana
- `experience.ts`: `{ start, end | "present", role, org, summary, highlights? }`
- `projects/*.md`: frontmatter `{ title, year?, role, summary, tags, cover, featured, order, draft, links }` + isi

## 8. Non-fungsional
- Statis (SSG), dengan revalidasi tiap 24 jam supaya durasi "present" ikut terbarui.
- WCAG 2.2 AA: kontras ≥ 4.5:1, fokus terlihat, skip link, dan `prefers-reduced-motion`.
- SEO: metadata per halaman, Open Graph, sitemap, dan robots.
- Responsif dari 360px sampai 1440px+.
- **Tanpa dark mode.** Identitasnya adalah "kertas, tinta, dan pena merah". Satu palet yang dirancang matang lebih kuat daripada dua palet setengah jadi.

## 9. Stack
Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Zod + gray-matter/marked, deploy di Vercel. Markdown biasa dipilih alih-alih MDX karena studi kasus cukup berupa teks dan tidak butuh komponen.

## 10. Risiko & asumsi
- Proyek belum punya screenshot atau angka hasil, sehingga kartu tampil tanpa gambar. Bagian ini ditandai `<!-- TODO -->`.
- Repo Concepta diasumsikan publik di `github.com/SamuelSupardjo1/Concepta`. Cek sebelum deploy.
- Domain `samuelsupardjo.vercel.app` diasumsikan masih tersedia. Ganti `site.url` kalau berbeda.
