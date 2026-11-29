# Portofolio Samuel Supardjo

Next.js 16 + Tailwind CSS 4. Semua isi situs ada di folder `content/`, jadi kamu tidak perlu menyentuh kode untuk mengganti teks.

- Situs live: https://samuelsupardjo.vercel.app
- Repo: https://github.com/SamuelSupardjo1/portfolio (private). Setiap push ke `main` otomatis di-deploy ulang oleh Vercel.

- Desain dan aturannya: [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md)
- Kebutuhan produk: [docs/PRD.md](docs/PRD.md)
- Langkah deploy: [prompt-portofolio-samuel.md](prompt-portofolio-samuel.md), Bagian B

## Menjalankan di komputer

```powershell
npm install
```
```powershell
npm run dev
```
Buka http://localhost:3000. Setiap file yang kamu simpan langsung terlihat perubahannya.

Sebelum push, pastikan tiga perintah ini lolos:
```powershell
npm run build
```
```powershell
npm run lint
```
```powershell
npm test
```

## Cara mengubah konten

Kalau ada isian yang salah format (misalnya tanggal ditulis `08-2026`), `npm run build` akan gagal dan memberi tahu file serta field yang salah.

| Mau mengubah… | Edit file |
|---|---|
| Nama, kalimat hero, bio, email, link sosial, pendidikan, judul tiap section | `content/site.ts` |
| Angka di strip bukti (maksimal 4) | `content/stats.ts` |
| Pengalaman kerja | `content/experience.ts` |
| Build / Teach / Communicate | `content/focus.ts` |
| Daftar skill | `content/skills.ts` |
| Event & MC | `content/events.ts` |
| Proyek | `content/projects/*.md` |

**Aturan umum:** isi `""` (string kosong) untuk menyembunyikan sesuatu. Contohnya link Instagram kosong tidak akan tampil, dan section tanpa data akan hilang sendiri.

### Menambah proyek
1. Salin `content/projects/concepta.md`, lalu ganti nama filenya (misalnya `aplikasi-kasir.md`). Nama file otomatis menjadi URL: `/projects/aplikasi-kasir`.
2. Ubah bagian atas file (frontmatter):
   ```yaml
   title: Aplikasi Kasir
   year: 2027            # boleh dihapus
   role: Solo · full-stack
   summary: Satu-dua kalimat tentang apa yang dibuat dan untuk siapa.
   tags: [React, Node.js]
   cover: /projects/aplikasi-kasir.png   # taruh gambarnya di public/projects/, atau ""
   featured: true        # true = tampil di halaman utama
   order: 4              # urutan, kecil = lebih atas
   draft: false          # true = disembunyikan
   links:
     live: https://...
     repo: https://github.com/...
     figma: https://...
     paper: https://...
   ```
3. Tulis studi kasusnya di bawah garis `---` memakai Markdown (`## Judul`, `- poin`, `**tebal**`).
4. Catatan pribadi bisa ditulis sebagai `<!-- TODO: ... -->`. Catatan ini tidak akan tampil di situs.

### Menambah pengalaman
Tambahkan satu objek di `content/experience.ts`:
```ts
{ start: "2027-02", end: "present", slug: "se-intern", role: "Software Engineer Intern", org: "Nama Perusahaan", summary: "Apa yang kamu kerjakan, dalam satu-dua kalimat." },
```
Durasi ("1 yr 2 mos") dan urutannya dihitung otomatis.

Setiap pengalaman punya halaman sendiri di `/experience/<slug>` (tombol "Read more" di timeline). Cerita lengkap dan fotonya ditulis di `content/experience/<slug>.md` memakai Markdown, sama seperti proyek. Foto taruh di `public/experience/<slug>/`. Kalau beberapa gambar ditulis di baris yang berurutan (tanpa baris kosong), gambar-gambar itu tampil berdampingan sebagai galeri.

### Menambah foto profil
Simpan foto di `public/photo.jpg` (rasio 4:5, minimal 800×1000), lalu isi `photo: "/photo.jpg"` di `content/site.ts`.

### Menandai frasa di hero
Di `headline`, apit frasa dengan bintang, misalnya `"I build *software for learning*."` Frasa itu akan diberi garis bawah pena merah.

## Update situs yang sudah online
```powershell
git add .
```
```powershell
git commit -m "Update konten"
```
```powershell
git push
```
Vercel otomatis deploy ulang dalam 1–2 menit.
