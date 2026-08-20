import { useEffect, useState } from "react";
import { GAMES, catById, formatPlays, sortByPlays, type Game } from "../data/games";
import GameThumb from "./GameThumb";
import Reveal from "./Reveal";
import { GameGrid } from "./GameCard";
import { IconArrowLeft, IconExternal, IconHeart, IconLink, IconSparkle, IconStar } from "./Icons";

export default function PlayerPage({
  game,
  favs,
  onToggleFav,
  onToast,
}: {
  game: Game;
  favs: string[];
  onToggleFav: (g: Game) => void;
  onToast: (msg: string) => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const cat = catById(game.category);
  const isFav = favs.includes(game.id);

  useEffect(() => setLoaded(false), [game.id]);

  const similar = sortByPlays(GAMES.filter((g) => g.category === game.category && g.id !== game.id)).slice(0, 5);
  const others = sortByPlays(GAMES.filter((g) => g.id !== game.id)).slice(0, 6);

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/game/${game.id}`;
    try {
      await navigator.clipboard.writeText(url);
      onToast("Tautan game berhasil disalin!");
    } catch {
      onToast("Gagal menyalin tautan — salin dari address bar ya.");
    }
  };

  return (
    <div className="pt-6">
      {/* bar atas pemutar */}
      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#/"
            className="press hard-shadow-sm flex items-center gap-2 rounded-xl border-2 border-line bg-panel px-4 py-2.5 font-display text-sm font-bold transition-colors hover:border-sun hover:text-sun"
          >
            <IconArrowLeft size={16} /> Semua Game
          </a>

          <div className="flex min-w-0 items-center gap-3">
            <span className="hidden h-11 w-16 shrink-0 overflow-hidden rounded-lg ring-2 ring-line sm:block">
              <GameThumb game={game} />
            </span>
            <div className="min-w-0">
              <h1 className="truncate font-display text-xl font-bold leading-tight sm:text-2xl">{game.title}</h1>
              <div className="mt-0.5 flex items-center gap-2.5 text-xs font-bold">
                <span className="rounded-full px-2 py-0.5 font-display text-[11px] text-night" style={{ background: cat.color }}>
                  {cat.label}
                </span>
                {game.source === "yandex" && (
                  <span className="hidden items-center gap-1 rounded-full border border-sun/40 bg-sun/10 px-2 py-0.5 font-display text-[11px] font-bold text-sun sm:flex">
                    via Yandex Games
                  </span>
                )}
                <span className="text-muted">{formatPlays(game.plays)} main</span>
                <span className="flex items-center gap-1 text-sun">
                  <IconStar size={12} /> {game.rating.toFixed(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => onToggleFav(game)}
              aria-label="Simpan ke favorit"
              className={`press hard-shadow-sm grid h-10 w-10 place-items-center rounded-xl border-2 transition-colors ${
                isFav ? "border-coral bg-coral text-night" : "border-line bg-panel text-snow hover:border-coral hover:text-coral"
              }`}
            >
              <span key={String(isFav)} className={isFav ? "heart-pop" : ""}>
                <IconHeart size={17} filled={isFav} />
              </span>
            </button>
            <button
              onClick={share}
              aria-label="Salin tautan game"
              className="press hard-shadow-sm grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-panel text-snow transition-colors hover:border-aqua hover:text-aqua"
            >
              <IconLink size={17} />
            </button>
            <a
              href={game.url}
              target="_blank"
              rel="noreferrer"
              aria-label="Buka game di tab baru"
              className="press hard-shadow-sm grid h-10 w-10 place-items-center rounded-xl border-2 border-line bg-panel text-snow transition-colors hover:border-mint hover:text-mint"
            >
              <IconExternal size={17} />
            </a>
          </div>
        </div>
      </Reveal>

      {/* bingkai pemutar */}
      <Reveal delay={90}>
        <div
          className="relative mt-4 w-full overflow-hidden rounded-[22px] border-2 border-line bg-[#060a12] shadow-[0_30px_80px_rgba(3,7,15,0.55)]"
          style={{ aspectRatio: "16 / 10" }}
        >
          <iframe
            key={game.id}
            src={game.url}
            title={game.title}
            className="absolute inset-0 h-full w-full"
            allow="fullscreen; autoplay; gamepad"
            onLoad={() => setLoaded(true)}
          />
          {!loaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-deep">
              <span className="anim-spin-slow h-12 w-12 rounded-full border-4 border-line border-t-sun" />
              <p className="font-display text-lg font-bold">
                Memuat <span className="text-sun">{game.title}</span>…
              </p>
              <p className="text-xs font-bold text-muted">
                {game.source === "yandex" ? "Dimuat dari server Yandex Games — biasanya cuma beberapa detik." : "Biasa cuma butuh beberapa detik."}
              </p>
            </div>
          )}
        </div>
      </Reveal>

      <p className="mt-3 text-center text-xs font-bold text-muted">
        Game tidak muncul? Beberapa situs membatasi iframe —{" "}
        <a href={game.url} target="_blank" rel="noreferrer" className="text-aqua underline decoration-2 underline-offset-2 hover:text-sun">
          buka di tab baru
        </a>
        .
      </p>

      {/* detail & serupa */}
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_330px]">
        <Reveal>
          <div>
            <h2 className="font-display text-2xl font-bold">Tentang {game.title}</h2>
            <p className="mt-3 max-w-2xl text-[15px] font-semibold leading-relaxed text-snow/80">{game.desc}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {game.tags.map((t) => (
                <span key={t} className="rounded-full border border-line bg-panel px-3 py-1 text-xs font-bold text-muted">
                  #{t}
                </span>
              ))}
            </div>

            <h3 className="mt-8 font-display text-xl font-bold">Cara Main</h3>
            <ul className="mt-3 space-y-2.5">
              {game.how.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] font-semibold text-snow/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-raise font-display text-xs font-bold text-sun">
                    {i + 1}
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <aside className="h-fit rounded-[22px] border-2 border-line bg-panel/70 p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold">
              <IconSparkle size={18} className="text-sun" /> Game Serupa
            </h3>
            <div className="mt-4 space-y-2.5">
              {similar.length === 0 && <p className="text-sm font-semibold text-muted">Belum ada yang serupa di kategori ini.</p>}
              {similar.map((g) => (
                <a
                  key={g.id}
                  href={`#/game/${g.id}`}
                  className="group flex items-center gap-3 rounded-xl border border-transparent p-2 transition-all hover:border-line hover:bg-raise"
                >
                  <span className="h-12 w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-line">
                    <GameThumb game={g} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-sm font-bold group-hover:text-sun">{g.title}</span>
                    <span className="block text-[11px] font-bold text-muted">{formatPlays(g.plays)} main</span>
                  </span>
                  <span className="font-display text-xs font-bold text-muted transition-colors group-hover:text-sun">→</span>
                </a>
              ))}
            </div>
          </aside>
        </Reveal>
      </div>

      {/* rekomendasi lain */}
      <section className="mt-14">
        <Reveal>
          <h2 className="mb-5 font-display text-2xl font-bold sm:text-3xl">Yang Lain Juga Suka</h2>
        </Reveal>
        <GameGrid games={others} favs={favs} onToggleFav={onToggleFav} />
      </section>
    </div>
  );
}
