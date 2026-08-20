import { useState, type ReactNode } from "react";
import { ARTICLES, type Article } from "../data/articles";
import { CATEGORIES, GAMES, catById, sortByPlays, type CategoryId, type Game } from "../data/games";
import Billboard from "./Billboard";
import Ticker from "./Ticker";
import GameThumb from "./GameThumb";
import Reveal from "./Reveal";
import { GameGrid } from "./GameCard";
import { CategoryIcon, IconClock, IconClose, IconSparkle } from "./Icons";

type Filter = CategoryId | "semua";

export default function HomePage({
  favs,
  onToggleFav,
  recent,
  onClearRecent,
}: {
  favs: string[];
  onToggleFav: (g: Game) => void;
  recent: string[];
  onClearRecent: () => void;
}) {
  const [filter, setFilter] = useState<Filter>("semua");

  const filtered = filter === "semua" ? sortByPlays(GAMES) : sortByPlays(GAMES.filter((g) => g.category === filter));
  const recentGames = recent.map((id) => GAMES.find((g) => g.id === id)).filter((g): g is Game => Boolean(g)).slice(0, 8);

  return (
    <>
      <Billboard favs={favs} onToggleFav={onToggleFav} />

      <div className="mt-7">
        <Ticker />
      </div>

      {/* baru dimainkan */}
      {recentGames.length > 0 && (
        <section className="mt-10">
          <Reveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-raise text-aqua">
                <IconClock size={19} />
              </span>
              <h2 className="font-display text-xl font-bold sm:text-2xl">Baru Dimainkan</h2>
              <button
                onClick={onClearRecent}
                className="ml-auto flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-bold text-muted transition-colors hover:border-coral hover:text-coral"
              >
                <IconClose size={12} /> Bersihkan
              </button>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="no-scrollbar -mx-1 flex gap-3.5 overflow-x-auto px-1 pb-1">
              {recentGames.map((g) => (
                <a
                  key={g.id}
                  href={`#/game/${g.id}`}
                  className="group w-44 shrink-0 overflow-hidden rounded-2xl border-2 border-line bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-aqua/70"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
                      <GameThumb game={g} />
                    </div>
                  </div>
                  <div className="truncate px-3 py-2 font-display text-sm font-semibold">{g.title}</div>
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* penjelajahan */}
      <section className="mt-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-sun">Koleksi Lengkap</p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {filter === "semua" ? "Jelajahi Semua Game" : `Game ${catById(filter).label}`}
                <span className="ml-3 align-middle font-display text-base font-bold text-muted">
                  {filtered.length} game
                </span>
              </h2>
            </div>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
            <FilterChip active={filter === "semua"} color="#FFC93C" label="Semua" count={GAMES.length} onClick={() => setFilter("semua")} />
            {CATEGORIES.map((c) => (
              <FilterChip
                key={c.id}
                active={filter === c.id}
                color={c.color}
                label={c.label}
                count={GAMES.filter((g) => g.category === c.id).length}
                icon={<CategoryIcon id={c.id} size={15} />}
                onClick={() => setFilter(filter === c.id ? "semua" : c.id)}
              />
            ))}
          </div>
        </Reveal>

        <div className="mt-6" key={filter}>
          <GameGrid games={filtered} favs={favs} onToggleFav={onToggleFav} />
        </div>
      </section>

      {/* artikel blog */}
      <section className="mt-14">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-coral">Blog GameCanzi</p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">Tips & Panduan Gaming</h2>
            </div>
            <a
              href="#/blog"
              className="press hard-shadow-sm shrink-0 rounded-full border-2 border-line bg-panel px-4 py-2 font-display text-sm font-bold transition-colors hover:border-coral hover:text-coral"
            >
              Semua Artikel →
            </a>
          </div>
        </Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {ARTICLES.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 90}>
              <ArticleCard a={a} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* strip statistik */}
      <Reveal className="mt-14">
        <div className="flex flex-wrap items-center gap-x-12 gap-y-6 rounded-[26px] border-2 border-dashed border-line bg-deep/70 px-7 py-7 sm:px-10">
          <Stat num={String(GAMES.length)} label="game siap main" color="text-sun" />
          <Stat num={String(CATEGORIES.length)} label="kategori seru" color="text-mint" />
          <Stat num="0" label="unduhan & pendaftaran" color="text-aqua" />
          <div className="ml-auto flex items-center gap-3">
            <IconSparkle size={26} className="text-sun" />
            <p className="max-w-[240px] font-display text-xl font-bold leading-snug">
              Tinggal klik, langsung main. Sesimpel itu.
            </p>
          </div>
        </div>
      </Reveal>
    </>
  );
}

function FilterChip({
  active,
  color,
  label,
  count,
  icon,
  onClick,
}: {
  active: boolean;
  color: string;
  label: string;
  count: number;
  icon?: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex shrink-0 items-center gap-2 rounded-full border-2 px-4 py-2 font-display text-sm font-bold transition-all duration-200 ${
        active ? "-translate-y-0.5 text-night" : "border-line bg-panel text-snow/85 hover:-translate-y-0.5 hover:border-snow/40"
      }`}
      style={active ? { background: color, borderColor: color } : undefined}
    >
      {icon}
      {label}
      <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${active ? "bg-night/20" : "bg-raise text-muted"}`}>{count}</span>
    </button>
  );
}

const articleColor: Record<Article["cat"], string> = {
  Tips: "#FFC93C",
  Panduan: "#54C6EB",
  Kisah: "#F0A8FF",
  Rekomendasi: "#3DDC97",
};

function ArticleCard({ a }: { a: Article }) {
  return (
    <a
      href={`#/blog/${a.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-line bg-panel transition-all duration-300 hover:-translate-y-1.5 hover:border-coral/60"
    >
      <div className="relative h-36 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
          <GameThumb game={{ title: a.title, art: a.art } as Game} />
        </div>
        <span
          className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 font-display text-[11px] font-bold text-night"
          style={{ background: articleColor[a.cat] }}
        >
          {a.cat}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-[11px] font-bold text-muted">
          {a.date} · {a.readMin} mnt baca
        </p>
        <h3 className="font-display text-lg font-bold leading-snug transition-colors group-hover:text-coral">{a.title}</h3>
        <p className="line-clamp-3 text-sm font-medium leading-relaxed text-snow/70">{a.excerpt}</p>
        <p className="mt-auto pt-2 text-xs font-bold text-muted">
          Oleh <span className="text-snow/85">{a.author}</span>
        </p>
      </div>
    </a>
  );
}

function Stat({ num, label, color }: { num: string; label: string; color: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className={`font-display text-5xl font-bold leading-none ${color}`}>{num}</span>
      <span className="max-w-[110px] text-sm font-bold leading-tight text-muted">{label}</span>
    </div>
  );
}
