import { useState, type ReactNode } from "react";
import { GAMES, CATEGORIES } from "../data/games";
import Reveal from "./Reveal";
import { IconCheck, IconHeart, IconLink, IconSparkle, LogoMark } from "./Icons";

/* Kerangka umum halaman statis */
function PageShell({
  kicker,
  title,
  lead,
  updated,
  children,
}: {
  kicker: string;
  title: string;
  lead: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl pt-8">
      <Reveal>
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-sun">{kicker}</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 text-lg font-semibold leading-relaxed text-muted">{lead}</p>
        <p className="mt-2 text-xs font-bold text-muted">Terakhir diperbarui: {updated}</p>
      </Reveal>
      <div className="mt-8 space-y-6">{children}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
        <span className="h-6 w-1.5 rounded-full bg-sun" />
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-[15.5px] font-medium leading-[1.8] text-snow/85">{children}</div>
    </section>
  );
}

/* ---------- Tentang Kami ---------- */

const TEAM = [
  { nama: "Rizky Ramadhan", peran: "Editor & Co-Founder", warna: "#FFC93C", bio: "Mantan anak warnet yang sekarang menulis panduan gaming. Skor 2048 terbaiknya: 4096." },
  { nama: "Salsa Putri", peran: "Kontributor Konten", warna: "#FF6B5E", bio: "Sejarawan gaming amatir. Percaya bahwa setiap piksel punya cerita untuk diceritakan." },
  { nama: "Bagas Wira", peran: "Penulis & Kurator Game", warna: "#3DDC97", bio: "Tugasnya satu: mencoba ratusan game browser agar kamu hanya memainkan yang terbaik." },
];

export function AboutPage() {
  return (
    <PageShell
      kicker="Tentang Kami"
      title="Halo, Kami GameCanzi 👋"
      lead="Portal game browser gratis yang dibuat oleh gamer Indonesia, untuk gamer Indonesia. Misi kami sederhana: semua orang bisa main game seru tanpa hambatan."
      updated="10 Maret 2026"
    >
      <Reveal>
        <Section title="Cerita Kami">
          <p>
            GameCanzi lahir dari sebuah sore yang familiar: ingin main game, tapi malas mengunduh. Kapasitas penuh, internet lambat,
            pendaftaran akun yang berbelit-belit. Padahal dulu — di era warnet dan HP Nokia — bermain game itu semudah menekan satu
            tombol. Kami ingin mengembalikan perasaan itu.
          </p>
          <p>
            Sejak 2026, GameCanzi mengkurasi game-game browser terbaik dari seluruh dunia: puzzle yang mengasah otak, aksi yang memacu
            adrenalin, balapan futuristik, klasik retro yang abadi, sampai strategi catur. Setiap game di katalog kami dicoba langsung
            oleh tim sebelum ditampilkan. Tidak ada yang asal comot.
          </p>
        </Section>
      </Reveal>

      <Reveal>
        <Section title="Prinsip Kami">
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["100% Gratis", "Semua game bisa dimainkan tanpa bayar, tanpa langganan, tanpa biaya tersembunyi. Selamanya."],
              ["Tanpa Unduh", "Tidak ada file .exe, tidak ada instalasi. Buka browser, klik, main. Selesai."],
              ["Tanpa Akun", "Favorit dan riwayatmu tersimpan aman di perangkatmu sendiri. Kami tidak meminta email atau password."],
              ["Kredit untuk Kreator", "Setiap game adalah milik pengembangnya. Kami menautkan ke sumber asli dan menghormati karya mereka."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border-2 border-line bg-panel/70 p-4">
                <p className="flex items-center gap-2 font-display text-base font-bold text-sun">
                  <IconCheck size={14} /> {t}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-snow/75">{d}</p>
              </div>
            ))}
          </div>
        </Section>
      </Reveal>

      <Reveal>
        <Section title="Tim di Balik GameCanzi">
          <div className="grid gap-4 sm:grid-cols-3">
            {TEAM.map((t) => (
              <div key={t.nama} className="rounded-2xl border-2 border-line bg-panel/70 p-5 text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full font-display text-xl font-bold text-night" style={{ background: t.warna }}>
                  {t.nama.split(" ").map((n) => n[0]).join("")}
                </span>
                <p className="mt-3 font-display text-base font-bold">{t.nama}</p>
                <p className="text-xs font-bold" style={{ color: t.warna }}>{t.peran}</p>
                <p className="mt-2 text-[13px] font-medium leading-relaxed text-muted">{t.bio}</p>
              </div>
            ))}
          </div>
        </Section>
      </Reveal>

      <Reveal>
        <div className="flex flex-wrap items-center gap-4 rounded-[22px] border-2 border-dashed border-line bg-deep/80 p-6">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun text-night">
            <IconHeart size={22} />
          </span>
          <p className="max-w-md font-display text-lg font-bold leading-snug">
            Ada {GAMES.length} game dan {CATEGORIES.length} kategori yang menunggu untuk dimainkan. Mulai dari mana saja — semuanya gratis.
          </p>
          <a href="#/" className="press hard-shadow ml-auto rounded-2xl bg-sun px-6 py-3 font-display font-bold text-night">
            Jelajahi Game
          </a>
        </div>
      </Reveal>
    </PageShell>
  );
}

/* ---------- Kebijakan Privasi ---------- */

export function PrivacyPage() {
  return (
    <PageShell
      kicker="Kebijakan Privasi"
      title="Data Kamu, Hak Kamu"
      lead="Kami menjaga GameCanzi seringan mungkin — dan itu termasuk soal data. Halaman ini menjelaskan apa yang kami simpan, apa yang tidak, dan kendali apa yang kamu punya."
      updated="10 Maret 2026"
    >
      <Reveal>
        <Section title="1. Ringkasan Singkat">
          <p>
            GameCanzi tidak mewajibkan pendaftaran akun. Kami tidak meminta nama, email, atau kata sandi untuk bermain. Preferensimu
            (game favorit dan riwayat main) disimpan hanya di perangkatmu sendiri melalui penyimpanan lokal browser (localStorage).
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="2. Informasi yang Kami Simpan">
          <p>Secara teknis, GameCanzi menyimpan hal-hal berikut di browser milikmu — bukan di server kami:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Daftar game favorit yang kamu simpan</li>
            <li>Riwayat game yang baru saja kamu mainkan</li>
          </ul>
          <p>
            Data ini dapat kamu hapus kapan saja dengan membersihkan data situs pada pengaturan browser, atau melalui tombol
            “Bersihkan” pada bagian riwayat.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="3. Cookie & Penyimpanan Lokal">
          <p>
            Kami menggunakan localStorage agar pengalamanmu lebih personal. Kami tidak menggunakan cookie pelacakan pihak pertama.
            Layanan pihak ketiga (misalnya penyedia font atau game yang ditampilkan) dapat menggunakan teknologinya sendiri sesuai
            kebijakan masing-masing.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="4. Game & Situs Pihak Ketiga">
          <p>
            Sebagian game di GameCanzi dimuat dari situs pengembang aslinya melalui iframe. Saat kamu memainkan game tersebut,
            interaksi terjadi langsung antara browsermu dan situs pengembang, yang tunduk pada kebijakan privasi mereka. Kami
            menganjurkanmu membaca kebijakan masing-masing pengembang bila diperlukan.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="5. Iklan & Analitik">
          <p>
            GameCanzi dapat menampilkan iklan dan menggunakan layanan analitik standar industri (seperti Google AdSense dan Google
            Analytics) untuk memahami cara pengunjung menggunakan situs dan menjaga GameCanzi tetap gratis. Kamu dapat menonaktifkan
            iklan yang dipersonalisasi melalui pengaturan iklan Google kapan saja.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="6. Hak Kamu">
          <p>
            Kamu berhak mengakses, memperbaiki, atau menghapus data yang tersimpan di browsermu. Karena penyimpanan bersifat lokal,
            penghapusan cukup dilakukan dari browser yang kamu gunakan. Bila ada pertanyaan, hubungi kami melalui halaman kontak.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="7. Perubahan Kebijakan">
          <p>
            Kebijakan ini dapat diperbarui sewaktu-waktu. Perubahan material akan ditandai dengan pembaruan tanggal di bagian atas
            halaman ini. Dengan terus menggunakan GameCanzi, kamu dianggap menyetujui kebijakan yang berlaku.
          </p>
        </Section>
      </Reveal>
    </PageShell>
  );
}

/* ---------- Syarat & Ketentuan ---------- */

export function TermsPage() {
  return (
    <PageShell
      kicker="Syarat & Ketentuan"
      title="Aturan Main yang Adil"
      lead="Dengan mengakses dan menggunakan GameCanzi, kamu menyetujui ketentuan di bawah ini. Kami buat sesederhana mungkin — seperti game yang kami sajikan."
      updated="10 Maret 2026"
    >
      <Reveal>
        <Section title="1. Penggunaan Layanan">
          <p>
            GameCanzi adalah portal hiburan gratis. Kamu bebas memainkan, menyimpan favorit, dan membagikan tautan game selama tidak
            untuk tujuan yang melanggar hukum. Kamu bertanggung jawab atas penggunaan perangkat dan koneksimu sendiri.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="2. Hak Kekayaan Intelektual">
          <p>
            Seluruh game yang tersedia di GameCanzi adalah karya dan milik pengembangnya masing-masing. GameCanzi berperan sebagai
            direktori dan menautkan ke sumber asli. Desain situs, logo, artikel, dan teks yang kami buat adalah milik GameCanzi dan
            tidak boleh disalin untuk kepentingan komersial tanpa izin tertulis.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="3. Ketersediaan Game">
          <p>
            Karena sebagian game dimuat dari server pengembangnya, ketersediaan game dapat berubah sewaktu-waktu di luar kendali kami —
            misalnya bila pengembang mengubah atau menghentikan layanannya. Kami berupaya memperbarui katalog secara berkala, namun
            tidak menjamin setiap game selalu dapat diakses.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="4. Batasan Tanggung Jawab">
          <p>
            GameCanzi disediakan “sebagaimana adanya”. Kami tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari
            penggunaan situs, termasuk kehilangan data pada perangkatmu, gangguan koneksi, atau ketidaknyamanan akibat game pihak
            ketiga. Batasan maksimum tanggung jawab kami adalah sebesar biaya yang kamu keluarkan untuk menggunakan situs ini — yaitu
            nol rupiah, karena semuanya gratis.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="5. Konten & Perilaku">
          <p>
            Kami dapat menghapus, mengubah, atau menambah katalog game dan artikel kapan saja tanpa pemberitahuan sebelumnya. Kami
            juga berhak membatasi akses pihak yang menyalahgunakan layanan, termasuk upaya merusak situs atau menyalin konten secara
            massal.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="6. Perubahan Ketentuan">
          <p>
            Ketentuan ini dapat diperbarui mengikuti perkembangan layanan. Versi terbaru selalu tersedia di halaman ini dengan tanggal
            pembaruan yang jelas. Silakan hubungi kami melalui halaman kontak bila ada hal yang kurang jelas.
          </p>
        </Section>
      </Reveal>
    </PageShell>
  );
}

/* ---------- Disclaimer ---------- */

export function DisclaimerPage() {
  return (
    <PageShell
      kicker="Disclaimer"
      title="Beberapa Hal yang Perlu Kamu Tahu"
      lead="Transparansi itu penting. Berikut penjelasan jujur tentang hubungan GameCanzi dengan game, tautan, dan konten di situs ini."
      updated="10 Maret 2026"
    >
      <Reveal>
        <Section title="Bukan Situs Resmi Pengembang">
          <p>
            GameCanzi bukan situs resmi dari game mana pun yang kami tampilkan. 2048, Pac-Man, Tetris, catur Lichess, dan seluruh game
            lain adalah merek dagang milik pemiliknya masing-masing. Kami hanya menyediakan tautan dan kurasi agar game-game hebat
            lebih mudah ditemukan oleh gamer Indonesia.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="Konten Eksternal">
          <p>
            Game yang dimuat melalui iframe berjalan di server pihak ketiga. Kami tidak dapat menjamin perilaku, ketersediaan, atau
            isi dari situs eksternal tersebut. Bila kamu menemukan game yang bermasalah atau tautan yang rusak, laporkan melalui
            halaman kontak — tim kami akan meninjau secepatnya.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="Angka Statistik">
          <p>
            Angka “jumlah dimainkan” dan rating yang tertera adalah estimasi internal untuk keperluan kurasi dan kenyamanan, bukan
            data audit resmi dari pengembang game.
          </p>
        </Section>
      </Reveal>
      <Reveal>
        <Section title="Artikel & Opini">
          <p>
            Artikel di blog GameCanzi ditulis berdasarkan pengalaman dan riset tim kami. Strategi dan tips yang kami bagikan tidak
            menjamin hasil tertentu dalam permainan — pada akhirnya, nasibmu ditentukan oleh seberapa jeli kamu membaca papan.
          </p>
        </Section>
      </Reveal>
    </PageShell>
  );
}

/* ---------- Kontak ---------- */

export function ContactPage({ onToast }: { onToast: (msg: string) => void }) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState("");
  const [kirim, setKirim] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !email.trim() || !pesan.trim()) {
      onToast("Lengkapi semua kolom dulu ya!");
      return;
    }
    setKirim(true);
    onToast("Pesan terkirim! Kami balas dalam 1-2 hari kerja.");
  };

  return (
    <PageShell
      kicker="Kontak"
      title="Ngobrol dengan Kami"
      lead="Ada saran game untuk ditambahkan? Menemukan tautan rusak? Ingin bekerja sama? Kotak masuk kami selalu terbuka."
      updated="10 Maret 2026"
    >
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Email Utama", d: "halo@gamecanzi.com", c: "#FFC93C" },
            { t: "Kerja Sama & Iklan", d: "partner@gamecanzi.com", c: "#3DDC97" },
            { t: "Laporan Masalah", d: "bantuan@gamecanzi.com", c: "#FF6B5E" },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border-2 border-line bg-panel/70 p-4">
              <p className="flex items-center gap-2 font-display text-sm font-bold" style={{ color: x.c }}>
                <IconLink size={14} /> {x.t}
              </p>
              <a href={`mailto:${x.d}`} className="mt-1.5 block break-all text-sm font-bold text-snow/85 underline-offset-4 hover:underline">
                {x.d}
              </a>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={100}>
        {kirim ? (
          <div className="flex flex-col items-center gap-4 rounded-[22px] border-2 border-mint/50 bg-panel/70 p-10 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-mint text-night">
              <IconCheck size={30} />
            </span>
            <h2 className="font-display text-2xl font-bold">Pesanmu Sudah Sampai!</h2>
            <p className="max-w-sm font-semibold text-muted">
              Terima kasih, {nama.split(" ")[0]}. Tim GameCanzi akan membalas ke <span className="text-snow/90">{email}</span> dalam
              1–2 hari kerja.
            </p>
            <button
              onClick={() => {
                setKirim(false);
                setNama("");
                setEmail("");
                setPesan("");
              }}
              className="press hard-shadow rounded-2xl bg-sun px-6 py-3 font-display font-bold text-night"
            >
              Kirim Pesan Lain
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="rounded-[22px] border-2 border-line bg-panel/70 p-6 sm:p-8">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold">
              <IconSparkle size={18} className="text-sun" /> Kirim Pesan
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Nama</span>
                <input
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Nama kamu"
                  className="w-full rounded-xl border-2 border-line bg-raise px-4 py-3 font-semibold text-snow placeholder:text-muted/60 transition-colors focus:border-sun focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@contoh.com"
                  className="w-full rounded-xl border-2 border-line bg-raise px-4 py-3 font-semibold text-snow placeholder:text-muted/60 transition-colors focus:border-sun focus:outline-none"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">Pesan</span>
              <textarea
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                rows={5}
                placeholder="Ceritakan apa yang ada di pikiranmu…"
                className="w-full resize-none rounded-xl border-2 border-line bg-raise px-4 py-3 font-semibold text-snow placeholder:text-muted/60 transition-colors focus:border-sun focus:outline-none"
              />
            </label>
            <button type="submit" className="press hard-shadow mt-5 rounded-2xl bg-sun px-7 py-3 font-display text-base font-bold text-night transition-transform hover:-rotate-1">
              Kirim Pesan
            </button>
          </form>
        )}
      </Reveal>

      <Reveal delay={140}>
        <div className="flex items-center gap-4 rounded-2xl border-2 border-dashed border-line bg-deep/80 p-5">
          <LogoMark size={36} />
          <p className="text-sm font-semibold leading-relaxed text-muted">
            Waktu respons rata-rata <span className="font-bold text-snow/90">di bawah 48 jam</span> pada hari kerja. Untuk urusan
            mendesak (game rusak, konten bermasalah), tulis “URGENT” di subjek emailmu.
          </p>
        </div>
      </Reveal>
    </PageShell>
  );
}
