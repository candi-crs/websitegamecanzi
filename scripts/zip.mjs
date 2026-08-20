/**
 * 📦 GameCanzi — Skrip Pembuat ZIP
 * --------------------------------
 * Membuat dua arsip sekaligus di folder utama proyek:
 *
 *   1. gamecanzi-dist.zip    → isi folder dist/ (hasil build, siap diunggah
 *                               ke Netlify Drop, cPanel, atau hosting statis apa pun)
 *   2. gamecanzi-sumber.zip  → seluruh kode sumber proyek (tanpa node_modules,
 *                               dist, .git, dan file .zip lainnya)
 *
 * Cara pakai:
 *   npm run build
 *   node scripts/zip.mjs
 *
 * Tidak butuh argumen apa pun. Hasilnya langsung bisa dipakai.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSZip from "jszip";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

/* Folder & file yang TIDAK ikut di-zip */
const ABAIKAN_DIR = new Set(["node_modules", "dist", ".git", ".vscode", ".idea", ".cache", "coverage"]);
const ABAIKAN_FILE = new Set([".DS_Store", "Thumbs.db", "desktop.ini"]);
const ABAIKAN_EXT = new Set([".zip"]);

function formatUkuran(bytes) {
  if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(2).replace(".", ",") + " MB";
  return Math.max(1, Math.round(bytes / 1024)) + " KB";
}

function tambahFolder(zip, folder, dasar) {
  let jumlah = 0;
  for (const entri of fs.readdirSync(folder, { withFileTypes: true })) {
    const nama = entri.name;
    const penuh = path.join(folder, nama);
    if (entri.isDirectory()) {
      if (ABAIKAN_DIR.has(nama)) continue;
      jumlah += tambahFolder(zip, penuh, dasar);
    } else {
      if (ABAIKAN_FILE.has(nama) || ABAIKAN_EXT.has(path.extname(nama))) continue;
      const rel = path.relative(dasar, penuh).split(path.sep).join("/");
      zip.file(rel, fs.readFileSync(penuh));
      jumlah += 1;
    }
  }
  return jumlah;
}

async function buatZip(namaFile, folder) {
  if (!fs.existsSync(folder)) return { gagal: true };
  const zip = new JSZip();
  const jumlah = tambahFolder(zip, folder, folder);
  const isi = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 9 },
  });
  fs.writeFileSync(path.join(root, namaFile), isi);
  return { jumlah, ukuran: isi.length };
}

/* ---------------- jalankan ---------------- */

console.log("");
console.log("📦 GameCanzi — membuat arsip ZIP");
console.log("──────────────────────────────────────────");

const hasilDist = await buatZip("gamecanzi-dist.zip", path.join(root, "dist"));
if (hasilDist.gagal) {
  console.log("⚠️  gamecanzi-dist.zip dilewati — folder dist/ belum ada.");
  console.log("   Jalankan `npm run build` dulu, lalu ulangi skrip ini.");
} else {
  console.log(`✔ gamecanzi-dist.zip    → ${hasilDist.jumlah} file, ${formatUkuran(hasilDist.ukuran)}`);
  console.log("  (siap unggah: Netlify Drop, cPanel, GitHub Pages, dsb.)");
}

const hasilSumber = await buatZip("gamecanzi-sumber.zip", root);
console.log(`✔ gamecanzi-sumber.zip  → ${hasilSumber.jumlah} file, ${formatUkuran(hasilSumber.ukuran)}`);
console.log("  (cadangan lengkap seluruh kode proyek)");

console.log("──────────────────────────────────────────");
console.log("✅ Selesai! Kedua file .zip ada di folder utama proyek.");
console.log("");
