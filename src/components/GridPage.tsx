import { CATEGORIES, GAMES, sortByPlays, type Game, type CategoryId } from "../data/games";
import { GameGrid } from "./GameCard";
import Reveal from "./Reveal";
import { CategoryIcon, IconArrowLeft, IconHeart } from "./Icons";

export default function GridPage({
  mode,
  cat,
  favs,
  onToggleFav,
}: {
  mode: "cat" | "favs";
  cat?: string;
  favs: string[];
  onToggleFav: (g: Game) => void;
}) {
  const category = CATEGORIES.find((c) => c.id === cat);
  const games =
    mode === "favs"
      ? sortByPlays(GAMES.filter((g) => favs.includes(g.id)))
      : sortByPlays(GAMES.filter((g) => g.category === (cat as CategoryId)));

  return (
    <div className="pt-8 pb-4">
      <Reveal>
        <a href="#/" className="inline-flex items-center gap-2 font-display text-sm font-bold text-muted transition-colors hover:text-sun">
          <IconArrowLeft size={16} /> Kembali ke beranda
        </a>

        {mode === "cat" && category ? (
          <div className="mt-5 flex items-center gap-5">
            <span
              className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-night shadow-[0_5px_0_rgba(3,7,15,0.5)]"
              style={{ background: category.color }}
            >
              <CategoryIcon id={category.id} size={32} />
            </span>
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Game {category.label}</h1>
              <p className="mt-1.5 font-semibold text-muted">
                {category.desc} <span className="text-snow/70">— {games.length} game tersedia.</span>
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 flex items-center gap-5">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-coral text-night shadow-[0_5px_0_rgba(3,7,15,0.5)]">
              <IconHeart size={30} filled />
            </span>
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Favoritmu</h1>
              <p className="mt-1.5 font-semibold text-muted">
                {games.length > 0
                  ? `${games.length} game yang sudah kamu simpan. Klik hatinya untuk menghapus.`
                  : "Belum ada game yang kamu simpan di sini."}
              </p>
            </div>
          </div>
        )}
      </Reveal>

      <div className="mt-8">
        {games.length > 0 ? (
          <GameGrid games={games} favs={favs} onToggleFav={onToggleFav} />
        ) : (
          <Reveal>
            <div className="flex flex-col items-center gap-4 rounded-[26px] border-2 border-dashed border-line bg-deep/60 px-6 py-16 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-panel text-coral">
                <IconHeart size={30} />
              </span>
              <p className="max-w-sm font-display text-xl font-bold">Hati kamu masih kosong…</p>
              <p className="-mt-2 max-w-sm text-sm font-semibold text-muted">
                Jelajahi koleksinya, lalu tekan ikon hati di kartu game mana pun untuk menyimpannya di sini.
              </p>
              <a
                href="#/"
                className="press hard-shadow mt-2 rounded-2xl bg-sun px-6 py-3 font-display text-base font-bold text-night"
              >
                Cari Game Dulu
              </a>
            </div>
          </Reveal>
        )}
      </div>

      {mode === "cat" && (
        <Reveal className="mt-12">
          <h2 className="mb-4 font-display text-lg font-bold text-muted">Kategori lain</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.id !== cat).map((c) => (
              <a
                key={c.id}
                href={`#/kategori/${c.id}`}
                className="flex items-center gap-2 rounded-full border-2 border-line bg-panel px-4 py-2 font-display text-sm font-bold text-snow/85 transition-all hover:-translate-y-0.5"
                style={{ color: c.color }}
              >
                <CategoryIcon id={c.id} size={15} />
                {c.label}
              </a>
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
