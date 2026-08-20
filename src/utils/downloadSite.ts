/* Membuat file ZIP berisi seluruh situs (hasil build) langsung dari browser,
   lalu memicu unduhan. Semua aset diambil dari origin situs yang sedang dibuka. */

const BACA_SAYA = `GAMECANZI — PAKET SITUS SIAP PAKAI
===================================

Isi file ini adalah website GameCanzi versi jadi (hasil build produksi).

CARA PASANG DI HOSTING (cPanel / Netlify / Vercel / apa pun):
1. Extract semua file ini ke folder utama situsmu (mis. public_html/).
   Pastikan index.html berada tepat di akar folder, bukan di subfolder.
2. Selesai! Tidak perlu konfigurasi tambahan apa pun —
   routing situs memakai hash (#/game/2048), jadi tidak butuh .htaccess,
   _redirects, atau SPA fallback.

CATATAN:
- Font dimuat dari Google Fonts CDN (butuh internet).
- Game dimainkan lewat iframe dari situs pengembangnya masing-masing.
- Untuk membangun ulang dari kode sumber:
      npm install
      npm run build
  (hasilnya akan muncul di folder dist/)

Dibuat dengan ♥ oleh tim GameCanzi — gamecanzi.com
`;

export async function downloadSiteZip(onProgress?: (msg: string) => void): Promise<string> {
  const JSZip = (await import("jszip")).default;
  const zip = new JSZip();
  const origin = window.location.origin;
  const base = ((import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ?? "/";

  // 1) ambil index.html asli hasil build
  onProgress?.("Mengambil index.html…");
  const htmlRes = await fetch(new URL(base + "index.html", origin).href, { cache: "no-store" });
  if (!htmlRes.ok) throw new Error("index.html tidak dapat diambil");
  const html = await htmlRes.text();
  zip.file("index.html", html);

  // 2) kumpulkan semua aset yang dirujuk HTML (CSS, JS, robots, sitemap)
  const doc = new DOMParser().parseFromString(html, "text/html");
  const hrefs = new Set<string>();
  doc.querySelectorAll("link[href], script[src]").forEach((el) => {
    const v = el.getAttribute("href") ?? el.getAttribute("src");
    if (v && !v.startsWith("data:") && !/^[a-z][a-z0-9+.-]*:/i.test(v)) hrefs.add(v);
  });
  hrefs.add(base + "robots.txt");
  hrefs.add(base + "sitemap.xml");

  let n = 0;
  for (const href of hrefs) {
    onProgress?.(`Membungkus ${href} …`);
    try {
      const res = await fetch(new URL(href, origin).href, { cache: "no-store" });
      if (!res.ok) continue;
      zip.file(href.replace(/^\/+/, ""), await res.blob());
      n += 1;
    } catch {
      /* aset tidak tersedia — lewati */
    }
  }

  // 3) sisipkan panduan singkat
  zip.file("BACA-SAYA.txt", BACA_SAYA);

  // 4) kompres & picu unduhan
  onProgress?.("Mengompres…");
  const blob = await zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: { level: 9 },
  });

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "gamecanzi-dist.zip";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 5000);

  return `${n + 2} file`;
}
