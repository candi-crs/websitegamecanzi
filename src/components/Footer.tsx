import { ARTICLES } from "../data/articles";
import { CATEGORIES, GAMES, formatPlays, sortByPlays } from "../data/games";
import { IconCheck, LogoMark } from "./Icons";

const TOP = sortByPlays(GAMES).slice(0, 5);
const POSTS = ARTICLES.slice(0, 4);

export default function Footer() {
  return (
    <footer className="mt-20 border-t-2 border-line bg-deep">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1.3fr_1fr]">
        <div>
          <a href="#/" className="flex items-center gap-2.5">
            <LogoMark size={32} />
            <span className="font-display text-2xl font-bold">
              Game<span className="text-sun">Canzi</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm font-semibold leading-relaxed text-muted">
            Portal game browser gratis untuk gamer Indonesia. Tanpa unduh, tanpa instal, tanpa daftar — buka, klik, dan langsung
            tenggelam dalam keseruan.
          </p>
          <ul className="mt-5 space-y-2.5">
            {["100% gratis, selamanya", "Tanpa unduh & tanpa akun", "Aman dimainkan di browser apa pun"].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-sm font-bold text-snow/85">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-mint/15 text-mint">
                  <IconCheck size={11} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-bold uppercase tracking-widest text-muted">Kategori</h4>
          <ul className="mt-4 space-y-2.5">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <a
                  href={`#/kategori/${c.id}`}
                  className="group flex items-center gap-2.5 text-sm font-bold text-snow/80 transition-colors hover:text-sun"
                >
                  <span className="h-2 w-2 rounded-full transition-transform group-hover:scale-150" style={{ background: c.color }} />
                  Game {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-bold uppercase tracking-widest text-muted">Dari Blog</h4>
          <ul className="mt-4 space-y-2.5">
            {POSTS.map((a) => (
              <li key={a.slug}>
                <a href={`#/blog/${a.slug}`} className="line-clamp-2 text-sm font-bold leading-snug text-snow/80 transition-colors hover:text-sun">
                  {a.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#/blog" className="font-display text-sm font-bold text-sun underline decoration-2 underline-offset-4 hover:text-coral">
                Lihat semua artikel →
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-bold uppercase tracking-widest text-muted">Perusahaan</h4>
          <ul className="mt-4 space-y-2.5">
            {(
              [
                ["#/tentang", "Tentang Kami"],
                ["#/kontak", "Kontak"],
                ["#/privasi", "Kebijakan Privasi"],
                ["#/syarat", "Syarat & Ketentuan"],
                ["#/disclaimer", "Disclaimer"],
              ] as const
            ).map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-sm font-bold text-snow/80 transition-colors hover:text-sun">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <h4 className="mt-6 font-display text-base font-bold uppercase tracking-widest text-muted">Terpopuler</h4>
          <ul className="mt-4 space-y-2.5">
            {TOP.map((g) => (
              <li key={g.id}>
                <a href={`#/game/${g.id}`} className="flex items-baseline justify-between gap-3 text-sm font-bold text-snow/80 transition-colors hover:text-sun">
                  <span className="truncate">{g.title}</span>
                  <span className="shrink-0 text-xs font-bold text-muted">{formatPlays(g.plays)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs font-bold text-muted sm:px-6">
          <span>© 2026 GameCanzi — dibuat dengan ♥ untuk gamer Indonesia.</span>
          <span>Semua game adalah karya & milik pengembangnya masing-masing.</span>
        </div>
      </div>
    </footer>
  );
}
