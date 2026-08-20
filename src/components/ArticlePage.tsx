import { ARTICLES, getArticle } from "../data/articles";
import { getGame, type Game } from "../data/games";
import GameThumb from "./GameThumb";
import Reveal from "./Reveal";
import { IconArrowLeft, IconChevronL, IconChevronR, IconLink, IconPlay, IconSparkle, IconStar } from "./Icons";

const catColor: Record<string, string> = {
  Tips: "#FFC93C",
  Panduan: "#54C6EB",
  Kisah: "#F0A8FF",
  Rekomendasi: "#3DDC97",
};

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

export default function ArticlePage({ slug, onToast }: { slug: string; onToast: (msg: string) => void }) {
  const article = getArticle(slug);

  if (!article) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Artikel tidak ditemukan</h1>
        <p className="max-w-sm font-semibold text-muted">Mungkin tautannya salah. Yuk balik ke daftar artikel.</p>
        <a href="#/blog" className="press hard-shadow mt-2 flex items-center gap-2 rounded-2xl bg-sun px-6 py-3 font-display font-bold text-night">
          <IconArrowLeft size={18} /> Ke Blog
        </a>
      </div>
    );
  }

  const idx = ARTICLES.findIndex((a) => a.slug === slug);
  const prev = ARTICLES[(idx - 1 + ARTICLES.length) % ARTICLES.length];
  const next = ARTICLES[(idx + 1) % ARTICLES.length];
  const games = article.relatedGames.map(getGame).filter((g): g is Game => Boolean(g));
  const art = { title: article.title, art: article.art } as Game;

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/blog/${article.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      onToast("Tautan artikel berhasil disalin!");
    } catch {
      onToast("Gagal menyalin tautan.");
    }
  };

  return (
    <div className="pt-6">
      {/* breadcrumb */}
      <Reveal>
        <nav className="flex items-center gap-2 text-sm font-bold text-muted" aria-label="Breadcrumb">
          <a href="#/" className="transition-colors hover:text-sun">Beranda</a>
          <span>/</span>
          <a href="#/blog" className="transition-colors hover:text-sun">Blog</a>
          <span>/</span>
          <span className="truncate text-snow/80">{article.title}</span>
        </nav>
      </Reveal>

      <article className="mx-auto mt-6 max-w-3xl">
        <Reveal>
          <span className="rounded-full px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-night" style={{ background: catColor[article.cat] }}>
            {article.cat}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl sm:leading-[1.05]">{article.title}</h1>
          <p className="mt-4 text-lg font-semibold leading-relaxed text-muted">{article.excerpt}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-raise font-display text-sm font-bold text-sun">
              {initials(article.author)}
            </span>
            <div>
              <p className="font-display text-sm font-bold leading-tight">{article.author}</p>
              <p className="text-xs font-bold text-muted">{article.role}</p>
            </div>
            <span className="mx-1 h-6 w-px bg-line" />
            <p className="text-sm font-bold text-muted">
              {article.date} · {article.readMin} menit baca
            </p>
            <button
              onClick={share}
              aria-label="Salin tautan artikel"
              className="press hard-shadow-sm ml-auto flex items-center gap-2 rounded-full border-2 border-line bg-panel px-4 py-2 font-display text-xs font-bold transition-colors hover:border-aqua hover:text-aqua"
            >
              <IconLink size={14} /> Salin Tautan
            </button>
          </div>
        </Reveal>

        {/* banner artikel */}
        <Reveal delay={100}>
          <div className="mt-8 h-52 overflow-hidden rounded-[22px] border-2 border-line sm:h-72">
            <GameThumb game={art} />
          </div>
        </Reveal>

        {/* isi artikel */}
        <Reveal delay={140}>
          <div className="mt-9 space-y-5">
            {article.body.map((b, i) => {
              switch (b.t) {
                case "h2":
                  return (
                    <h2 key={i} className="flex items-center gap-3 pt-7 font-display text-2xl font-bold tracking-tight sm:text-[27px]">
                      <span className="h-7 w-1.5 shrink-0 rounded-full bg-sun" />
                      {b.text}
                    </h2>
                  );
                case "h3":
                  return (
                    <h3 key={i} className="pt-4 font-display text-xl font-bold">
                      {b.text}
                    </h3>
                  );
                case "p":
                  return (
                    <p key={i} className="text-[16px] font-medium leading-[1.85] text-snow/85">
                      {b.text}
                    </p>
                  );
                case "list":
                  return (
                    <ul key={i} className="space-y-3">
                      {b.items.map((it, j) => (
                        <li key={j} className="flex items-start gap-3 text-[15.5px] font-medium leading-relaxed text-snow/85">
                          <span className="mt-2 h-2 w-2 shrink-0 rotate-45 rounded-[2px] bg-sun" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  );
                case "tip":
                  return (
                    <aside key={i} className="rounded-2xl border-2 border-line border-l-4 border-l-sun bg-panel/80 p-5">
                      <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-sun">
                        <IconSparkle size={15} /> {b.title}
                      </p>
                      <p className="mt-2 text-[15px] font-medium leading-relaxed text-snow/85">{b.text}</p>
                    </aside>
                  );
                default:
                  return null;
              }
            })}
          </div>
        </Reveal>

        {/* tag */}
        <div className="mt-8 flex flex-wrap gap-2">
          {article.tags.map((t) => (
            <span key={t} className="rounded-full border border-line bg-panel px-3 py-1 text-xs font-bold text-muted">
              #{t}
            </span>
          ))}
        </div>

        {/* internal link ke game terkait */}
        <Reveal className="mt-10">
          <div className="rounded-[22px] border-2 border-line bg-deep p-5 sm:p-6">
            <h2 className="flex items-center gap-2.5 font-display text-xl font-bold">
              <IconPlay size={18} className="text-sun" /> Mainkan Game Terkait
            </h2>
            <p className="mt-1 text-sm font-semibold text-muted">Langsung praktik — semua game di bawah ini gratis dan jalan di browser.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {games.map((g) => (
                <a
                  key={g.id}
                  href={`#/game/${g.id}`}
                  className="group overflow-hidden rounded-xl border-2 border-line bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-sun/70"
                >
                  <div className="relative h-20 overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
                      <GameThumb game={g} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                    <span className="truncate font-display text-sm font-bold">{g.title}</span>
                    <span className="flex shrink-0 items-center gap-1 font-display text-[11px] font-bold text-muted">
                      <IconStar size={11} className="text-sun" /> {g.rating.toFixed(1)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* navigasi artikel */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <a href={`#/blog/${prev.slug}`} className="group flex items-center gap-3 rounded-2xl border-2 border-line bg-panel p-4 transition-colors hover:border-sun/70">
            <IconChevronL size={18} className="shrink-0 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-sun" />
            <span className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">Artikel sebelumnya</span>
              <span className="block truncate font-display text-sm font-bold group-hover:text-sun">{prev.title}</span>
            </span>
          </a>
          <a href={`#/blog/${next.slug}`} className="group flex items-center justify-end gap-3 rounded-2xl border-2 border-line bg-panel p-4 text-right transition-colors hover:border-sun/70">
            <span className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-muted">Artikel berikutnya</span>
              <span className="block truncate font-display text-sm font-bold group-hover:text-sun">{next.title}</span>
            </span>
            <IconChevronR size={18} className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-sun" />
          </a>
        </div>
      </article>
    </div>
  );
}
