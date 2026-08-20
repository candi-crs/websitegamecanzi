# 🚀 Panduan Deploy — GameCanzi

GameCanzi adalah aplikasi **statis** (React + Vite). Hasil build-nya hanyalah file
HTML, CSS, dan JavaScript biasa — bisa ditaruh di hosting statis mana pun.

Karena routing memakai **hash** (`#/game/2048`), kamu **tidak perlu** mengatur
redirect/rewrite (SPA fallback, `.htaccess`, `_redirects`, dll.) di hosting mana pun.

---

## 0. Build untuk produksi

```bash
npm install
npm run build
```

Hasilnya ada di folder **`dist/`**. Isi folder inilah yang di-deploy (bukan foldernya —
isinya). Coba dulu secara lokal:

```bash
npm run build
npx serve dist        # atau: npx http-server dist
```

---

## 1. Netlify (paling gampang, ±2 menit)

### Cara A — drag & drop (tanpa akun Git)

1. Buka [app.netlify.com/drop](https://app.netlify.com/drop).
2. Seret folder `dist/` ke halaman itu.
3. Selesai! Situs langsung online dengan URL `nama-acak.netlify.app`.
4. (Opsional) **Site settings → Change site name** untuk URL cantik, mis.
   `gamecanzi.netlify.app`.

### Cara B — lewat Git (auto-deploy tiap push)

1. Push proyek ke GitHub/GitLab/Bitbucket.
2. Di Netlify: **Add new site → Import an existing project**.
3. Pilih repo, lalu isi:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Klik **Deploy**. Setiap push ke branch utama akan ter-deploy otomatis.

### Cara C — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --dir=dist --prod
```

---

## 2. Vercel

### Lewat dashboard

1. Push proyek ke GitHub.
2. Buka [vercel.com/new](https://vercel.com/new) → import repo.
3. Vercel otomatis mendeteksi **Vite**:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Klik **Deploy**.

### Lewat CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

Ikuti promptnya (framework: Vite, output: `dist`).

---

## 3. Cloudflare Pages

1. Push proyek ke GitHub.
2. Dashboard Cloudflare → **Workers & Pages → Create → Pages → Connect to Git**.
3. Pilih repo, isi:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Save and Deploy**. Gratis, plus CDN global otomatis.

---

## 4. GitHub Pages

> ⚠️ Catatan: build memakai base path `/`. Ini **langsung cocok** untuk *user site*
> (`username.github.io`) atau *custom domain*. Untuk *project page*
> (`username.github.io/nama-repo`), gunakan trik branch `gh-pages` di bawah — file
> akan tersaji dari root subpath sehingga tetap berjalan.

1. Build proyek:
   ```bash
   npm run build
   ```
2. Pasang gh-pages dan terbitkan isi `dist/`:
   ```bash
   npm install -D gh-pages
   npx gh-pages -d dist
   ```
3. Di GitHub: **Settings → Pages → Branch: gh-pages → root → Save**.
4. Situs online di `https://username.github.io/nama-repo/`.

Untuk deploy ulang setelah ada perubahan, cukup jalankan lagi `npm run build` lalu
`npx gh-pages -d dist`.

---

## 5. Shared hosting / cPanel

1. Jalankan `npm run build` di komputer lokal.
2. Masuk **cPanel → File Manager** (atau pakai FTP via FileZilla).
3. Buka folder `public_html/`.
4. **Unggah seluruh isi folder `dist/`** (index.html, folder assets/, dst.) ke
   `public_html/` — bukan folder `dist`-nya sendiri.
5. Buka domainmu — selesai. Tidak perlu `.htaccess` karena routing memakai hash.

---

## 6. Opsi cepat lain

| Layanan | Perintah / langkah |
| --- | --- |
| **Surge** | `npx surge dist gamecanzi.surge.sh` |
| **Firebase Hosting** | `firebase init hosting` (public: `dist`, SPA: tidak perlu) lalu `firebase deploy` |
| **Render** | Static site → build `npm run build`, publish `dist` |

---

## ✅ Checklist sebelum deploy

- [ ] `npm run build` berjalan tanpa error
- [ ] Coba `npx serve dist` → semua halaman berfungsi (beranda, halaman game, favorit)
- [ ] Judul tab browser: **GameCanzi — Main Game Online Gratis**
- [ ] (Opsional) Ganti favicon di `index.html` bila punya logo sendiri
- [ ] (Opsional) Hubungkan domain custom di pengaturan hosting

## 🎮 Catatan tentang game

Game dimuat lewat `<iframe>` dari situs pengembangnya. Sebagian kecil situs mungkin
mengirim header `X-Frame-Options` yang memblokir iframe di masa depan — aplikasi
sudah menyiapkan tombol **"buka di tab baru"** di halaman pemutar sebagai cadangan,
jadi pengalaman pengguna tetap aman.
