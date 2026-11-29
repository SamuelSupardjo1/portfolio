# Design System: "Lesson Plan"

Identitas Samuel adalah *education × technology*. Metafora visualnya adalah **rencana pelajaran**: ada kolom margin seperti buku catatan, dan sesekali ada coretan pena merah seperti guru yang sedang mengoreksi.

## 1. Prinsip
1. **Bukti dulu, kata sifat belakangan.** Kalimat yang tidak bisa dibuktikan dengan proyek atau angka dihapus.
2. **Satu ide per layar.** Ruang kosong adalah struktur, bukan sisa.
3. **Pena merah itu langka.** Aksen hanya dipakai untuk hal yang harus dilihat: satu frasa di hero, catatan margin, dan link yang di-hover.
4. **Mudah diikuti.** Urutan dan pola heading selalu sama.

## 2. Tokens
Sumber token ada di `app/globals.css` (`@theme`) dan dipakai sebagai kelas Tailwind (`bg-paper`, `text-ink`, `text-pen`, …).

### Warna
| Token | Hex | Peran | Kontras di `paper` |
|---|---|---|---|
| `paper` | `#F5F1E8` | Latar utama (kertas) | — |
| `paper-2` | `#ECE6D8` | Permukaan sekunder (proof strip, hover kartu) | — |
| `line` | `#D3CBB8` | Garis & border | dekoratif |
| `ink` | `#1E2B33` | Teks utama, tombol primer | ≈ 13:1 |
| `ink-2` | `#4A5862` | Teks sekunder, meta | ≈ 6.5:1 |
| `pen` | `#B23A1E` | Aksen "pena merah" | ≈ 7.9:1 |

### Tipografi
- **Display:** Space Grotesk, sans dengan karakter teknis yang khas. Dipakai untuk judul dan nama. (Dipilih dengan skill ui-ux-pro-max.)
- **Teks:** DM Sans, ramah dan mudah dibaca.
- **Tulisan tangan:** Caveat, hanya untuk catatan pena merah, seperti coretan guru.
- Skala rasio 1.25: `sm 0.875` · `base 1` · `lg 1.25` · `xl 1.563` · `2xl 1.953` · `3xl 2.441` (rem). Hero memakai `clamp(2.4rem, 5.5vw, 4.5rem)`.
- Line-height 1.6 untuk teks dan 1.1 untuk display. Tracking display `-0.02em`.
- **Uppercase hanya untuk eyebrow** ("MODULE 02"): ukuran 0.75rem, tracking `0.14em`, dan tabular-nums.

### Ruang, grid, bentuk
- Spacing kelipatan 4px (skala Tailwind). Jarak antar section `py-24` di desktop dan `py-16` di mobile.
- Lebar konten maksimal `72rem`, dan teks maksimal `65ch`.
- Grid desktop (≥ 1024px): 12 kolom, terdiri dari **margin 3 kolom** (eyebrow, judul, catatan) dan konten 9 kolom. Di mobile, margin ditumpuk di atas konten.
- Radius `0` untuk kartu (kertas tidak bersudut bulat) dan `999px` untuk tag.
- Border 1px warna `line`. **Tidak ada shadow.**
- Motion: hero masuk bertahap (naik + fade, foto "jatuh" seperti ditempel), garis pena tergambar, setiap section muncul saat di-scroll (`data-reveal`) dan isi daftar muncul berurutan (`data-stagger`), kartu terangkat saat hover dengan gambar zoom, catatan pena "bergoyang" sekali, dan progress bar baca berwarna pen di atas. Easing `cubic-bezier(.2,.7,.2,1)`, 700ms untuk reveal. Semua gerakan mati saat `prefers-reduced-motion`, dan konten tidak pernah tersembunyi tanpa JavaScript.

## 3. Komponen
| Komponen | Anatomi | Varian / state | A11y |
|---|---|---|---|
| **Navbar** | Nama (link ke `/`), link anchor, link email | Di mobile, link bisa digulir horizontal (tanpa hamburger, semuanya langsung terlihat) | `<nav aria-label>`, skip link ke `#main` |
| **SectionHeader** | eyebrow → judul → subjudul → catatan pena (opsional) | Catatan tidak dirender kalau `note` kosong | Judul memakai `h2` |
| **Hero** | peran, headline dengan frasa bergaris pena, intro, lokasi + ketersediaan, 2 tombol | Foto opsional | Headline memakai `h1` |
| **ProofStrip** | Maksimal 4 sel berisi angka + label (saat ini dikosongkan di `stats.ts`) | — | `<dl>` |
| **Button** | teks + panah | `primary` (ink terisi), `ghost` (bergaris bawah). Hover: warna pen. Focus: outline pen 2px | Tinggi minimal 44px |
| **Tag** | teks kecil, border `line`, sudut bulat penuh | — | — |
| **ProjectCard** | nomor urut, judul, peran, ringkasan, tag, "Read case study" | Hover: latar `paper-2`, judul berwarna pen | Seluruh kartu adalah satu `<a>` |
| **TimelineItem** | rentang tanggal + durasi, peran, organisasi, ringkasan, highlights | Highlights berupa daftar kecil | `<ol>` |
| **SkillGroup** | nama grup + daftar | — | `<ul>` |
| **EventItem** | tanggal, judul, detail | — | — |
| **ContactLinks** | email besar + daftar sosial | Link kosong tidak dirender | Link eksternal memakai `rel="noreferrer"` |
| **ProjectDetail** | link kembali, judul, meta, tag, link, isi prose | Cover dirender kalau ada | Heading isi dimulai dari `h2` |

## 4. Elemen khas: kolom margin + pena merah
- **Dipakai:** judul setiap section di home ada di kolom margin. Catatan pena (Fraunces italic, warna `pen`) maksimal **satu per section** dan maksimal 5 kata. Satu frasa di hero diberi garis pena.
- **Tidak dipakai:** di dalam kartu, di halaman detail proyek (kecuali garis pena pada link), dan untuk pesan peringatan atau error.

## 5. Do & Don't
| Do | Don't |
|---|---|
| "Designed the PostgreSQL schema for…" | "Passionate about crafting solutions" |
| Pakai angka yang ada sumbernya di `stats.ts` | Mengarang "100+ happy clients" |
| Satu catatan pena per section | Catatan pena di setiap judul |
| Peran 1 bulan digabung menjadi highlights | 10 baris timeline untuk event 1 bulan |
| Kosongkan field supaya bagian itu hilang | Membiarkan link `#` atau "Lorem ipsum" |
| Hierarki dibangun dari ukuran dan ruang | Menambah shadow, gradien, atau ikon supaya "lebih cantik" |
| Reveal halus saat scroll, offset kecil, dengan stagger | Animasi yang menghalangi membaca atau loop terus-menerus |
