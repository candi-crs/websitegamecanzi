# 🎮 GameCanzi

Portal game online gratis bergaya Poki versi Indonesia. Buka, klik, dan langsung main —
tanpa unduh, tanpa instal, tanpa daftar.

## ✨ Fitur

- **23 game yang benar-benar bisa dimainkan** langsung di browser lewat iframe
  (2048, Tetris, T-Rex Runner, Pac-Man, Snake, Floppy Bird, Hextris, HexGL,
  Space Invaders, Catur Lichess, dan lainnya) — **termasuk 8 game dari Yandex Games**
  (BlockCraft, Friday Night Funkin', Obby with Friends, Supermarket Simulator, dll.)
  dengan thumbnail resmi dari CDN Yandex dan penanda sumber di kartu.
- **Billboard game unggulan** yang berganti otomatis + navigasi panah & titik indikator.
- **Pencarian cepat** (tekan `/` untuk fokus) dengan hasil live.
- **Tombol Acak 🎲** — biar dadu yang memilihkan game.
- **Favorit & riwayat "Baru Dimainkan"** — tersimpan otomatis di `localStorage`.
- **Halaman kategori**: Puzzle, Aksi, Balapan, Retro, Strategi, Simulasi.
- **Blog gaming** — 7 artikel panjang berbahasa Indonesia (tips, panduan, kisah, rekomendasi)
  dengan penulis, tanggal, estimasi baca, internal link ke game terkait, dan navigasi
  artikel sebelum/berikutnya.
- **Halaman wajib lengkap**: Tentang Kami, Kebijakan Privasi, Syarat & Ketentuan,
  Disclaimer, dan Kontak (form + email) — siap untuk tinjauan AdSense.
- **SEO dasar**: meta description, Open Graph, `robots.txt`, dan `sitemap.xml`
  yang memuat seluruh rute game, kategori, artikel, dan halaman legal.
- **Header pintar** — menghilang saat scroll ke bawah, muncul lagi saat scroll ke atas.
- Routing berbasis hash (`#/game/2048`) → tombol back browser berfungsi, dan **tidak perlu
  konfigurasi rewrite/redirect** di hosting mana pun.
- Responsif penuh, thumbnail SVG custom per game, animasi & micro-interactions.

## 🛠 Teknologi

| Lapisan | Alat |
| --- | --- |
| UI | React 18 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 |
| Font | Fredoka (display) + Nunito (body) |

## 🚀 Menjalankan secara lokal

```bash
# 1. pasang dependensi
npm install

# 2. mode pengembangan (hot reload) di http://localhost:5173
npm run dev

# 3. build produksi → hasil di folder dist/
npm run build

# 4. (opsional) pemeriksaan tipe
npm run typecheck

# 5. (opsional) zip semuanya → gamecanzi-dist.zip + gamecanzi-sumber.zip
node scripts/zip.mjs
```

## 📁 Struktur Proyek

```
src/
├── App.tsx                  # perakitan rute, favorit, riwayat, toast
├── hooks.ts                 # hash router + localStorage
├── data/games.ts            # katalog game, kategori, util pencarian
└── components/
    ├── Header.tsx           # logo, pencarian, favorit, tombol acak, auto-hide scroll
    ├── Billboard.tsx        # banner game unggulan berputar
    ├── Ticker.tsx           # marquee game terpopuler
    ├── GameCard.tsx         # kartu + grid mosaik
    ├── GameThumb.tsx        # thumbnail SVG custom tiap game
    ├── PlayerPage.tsx       # pemutar game (iframe + detail + serupa)
    ├── GridPage.tsx         # halaman kategori & favorit
    ├── BlogPage.tsx         # daftar artikel + filter kategori
    ├── ArticlePage.tsx      # pembaca artikel + game terkait
    ├── LegalPages.tsx       # Tentang, Privasi, Syarat, Disclaimer, Kontak
    └── ...                  # Footer, Ambient, Reveal, Icons
public/
├── robots.txt               # izin crawler + lokasi sitemap
└── sitemap.xml              # seluruh rute (game, artikel, halaman legal)
scripts/
└── zip.mjs                  # pembuat arsip .zip (dist + seluruh sumber)
docs/
└── DEPLOY.md                # panduan deploy + checklist SEO/AdSense
```

## 🌐 Deploy

Lihat panduan lengkap langkah demi langkah di **[docs/DEPLOY.md](docs/DEPLOY.md)** —
mencakup Netlify, Vercel, Cloudflare Pages, GitHub Pages, dan shared hosting/cPanel.

Singkatnya:

```bash
npm run build          # hasil statis ada di dist/
# lalu unggah isi folder dist/ ke hosting statis favoritmu
```

## ⚠️ Catatan

Semua game dimuat lewat iframe dari situs pengembangnya masing-masing dan merupakan
karya serta milik pengembang tersebut. Jika ada situs yang memblokir iframe, pengguna
selalu punya tombol "buka di tab baru".
