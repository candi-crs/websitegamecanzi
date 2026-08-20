import { useEffect, useState } from "react";
import { GAMES, catById, formatPlays, type Game } from "../data/games";
import GameThumb from "./GameThumb";
import { IconChevronL, IconChevronR, IconHeart, IconPlay, IconStar } from "./Icons";

const FEATURED = GAMES.filter((g) => g.featured);
const DUR = 6500;

export default function Billboard({ favs, onToggleFav }: { favs: string[]; onToggleFav: (g: Game) => void }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const g = FEATURED[idx];
  const cat = catById(g.category);
  const isFav = favs.includes(g.id);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % FEATURED.length), DUR);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      aria-label="Game unggulan"
      className="relative mt-5 h-[380px] overflow-hidden rounded-[26px] border-2 border-line sm:h-[420px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* latar seni game */}
      <div key={`art-${g.id}`} className="anim-pop absolute inset-0">
        <GameThumb game={g} className="h-full w-full" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_10%,transparent_30%,rgba(12,18,30,0.55)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,18,30,0.94)_0%,rgba(12,18,30,0.72)_38%,rgba(12,18,30,0.15)_70%,transparent_100%)]" />
      </div>

      {/* konten */}
      <div key={`c-${g.id}`} className="anim-rise relative flex h-full max-w-2xl flex-col justify-center gap-4 p-6 sm:p-10 lg:p-14">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-full px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-night"
            style={{ background: cat.color }}
          >
            {cat.label}
          </span>
          <span className="rounded-full border border-snow/25 bg-night/40 px-3 py-1 font-display text-xs font-semibold text-snow/85">
            Rilis {g.year}
          </span>
          {g.hot && (
            <span className="flex items-center gap-1.5 rounded-full bg-coral px-3 py-1 font-display text-xs font-bold text-night">
              <span className="anim-blink h-1.5 w-1.5 rounded-full bg-night" /> Lagi panas!
            </span>
          )}
        </div>

        <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight drop-shadow-[0_4px_0_rgba(3,7,15,0.45)] sm:text-6xl lg:text-7xl">
          {g.title}
        </h1>

        <p className="max-w-md text-[15px] font-semibold leading-relaxed text-snow/85">{g.desc}</p>

        <div className="mt-1 flex flex-wrap items-center gap-3">
          <a
            href={`#/game/${g.id}`}
            className="press hard-shadow group flex items-center gap-2.5 rounded-2xl bg-sun px-7 py-3.5 font-display text-lg font-bold text-night transition-transform hover:-rotate-1 hover:scale-[1.03]"
          >
            <IconPlay size={20} className="transition-transform group-hover:scale-125" />
            Main Sekarang
          </a>
          <button
            onClick={() => onToggleFav(g)}
            className={`press hard-shadow flex items-center gap-2 rounded-2xl border-2 px-5 py-3 font-display text-base font-bold transition-colors ${
              isFav ? "border-coral bg-coral/20 text-coral" : "border-snow/25 bg-night/50 text-snow hover:border-coral hover:text-coral"
            }`}
          >
            <span key={String(isFav)} className={isFav ? "heart-pop" : ""}>
              <IconHeart size={18} filled={isFav} />
            </span>
            {isFav ? "Disimpan" : "Simpan"}
          </button>
        </div>

        <div className="mt-1 flex items-center gap-5 text-sm font-bold text-snow/75">
          <span>{formatPlays(g.plays)} kali dimainkan</span>
          <span className="flex items-center gap-1 text-sun">
            <IconStar size={15} /> {g.rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* panah navigasi */}
      <div className="absolute bottom-5 right-5 flex gap-2">
        <button
          onClick={() => setIdx((i) => (i - 1 + FEATURED.length) % FEATURED.length)}
          aria-label="Game sebelumnya"
          className="press hard-shadow-sm grid h-10 w-10 place-items-center rounded-xl border-2 border-snow/25 bg-night/60 text-snow transition-colors hover:border-sun hover:text-sun"
        >
          <IconChevronL size={18} />
        </button>
        <button
          onClick={() => setIdx((i) => (i + 1) % FEATURED.length)}
          aria-label="Game berikutnya"
          className="press hard-shadow-sm grid h-10 w-10 place-items-center rounded-xl border-2 border-snow/25 bg-night/60 text-snow transition-colors hover:border-sun hover:text-sun"
        >
          <IconChevronR size={18} />
        </button>
      </div>

      {/* titik indikator */}
      <div className="absolute bottom-6 left-6 hidden items-center gap-1.5 sm:flex">
        {FEATURED.map((f, i) => (
          <button
            key={f.id}
            onClick={() => setIdx(i)}
            aria-label={`Tampilkan ${f.title}`}
            className={`h-2 rounded-full transition-all duration-300 ${i === idx ? "w-7 bg-sun" : "w-2 bg-snow/30 hover:bg-snow/60"}`}
          />
        ))}
      </div>

      {/* progres otomatis */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-night/60">
        <div key={idx} className="progress-fill h-full bg-sun" style={{ animationDuration: `${DUR}ms`, animationPlayState: paused ? "paused" : "running" }} />
      </div>
    </section>
  );
}
