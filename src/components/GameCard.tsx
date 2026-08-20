import type { Game } from "../data/games";
import { formatPlays } from "../data/games";
import GameThumb from "./GameThumb";
import Reveal from "./Reveal";
import { IconFlame, IconHeart, IconPlay, IconSparkle, IconStar, IconYandex } from "./Icons";

export function GameCard({ game, fav, onToggleFav }: { game: Game; fav: boolean; onToggleFav: (g: Game) => void }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-line bg-panel transition-all duration-300 hover:-translate-y-1.5 hover:border-sun/60 hover:shadow-[0_16px_34px_rgba(3,7,15,0.45)]">
      <a href={`#/game/${game.id}`} className="absolute inset-0 z-10" aria-label={`Mainkan ${game.title}`} />

      <div className={`relative w-full overflow-hidden ${game.wide ? "aspect-[5/2]" : "aspect-[4/3]"}`}>
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.07]">
          <GameThumb game={game} />
        </div>

        {game.hot && (
          <span className="absolute left-2.5 top-2.5 z-10 flex items-center gap-1 rounded-full bg-coral px-2.5 py-1 font-display text-[11px] font-bold text-night">
            <IconFlame size={12} /> Populer
          </span>
        )}
        {game.fresh && (
          <span className="absolute left-2.5 top-2.5 z-10 flex items-center gap-1 rounded-full bg-mint px-2.5 py-1 font-display text-[11px] font-bold text-night">
            <IconSparkle size={12} /> Baru
          </span>
        )}
        {game.source === "yandex" && (
          <span className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1 rounded-full bg-night/70 px-2.5 py-1 font-display text-[10px] font-bold text-sun backdrop-blur-sm">
            <IconYandex size={12} /> Yandex Games
          </span>
        )}

        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-night/0 opacity-0 transition-all duration-300 group-hover:bg-night/25 group-hover:opacity-100">
          <span className="hard-shadow-sm grid h-14 w-14 scale-75 place-items-center rounded-full bg-sun pl-1 text-night transition-transform duration-300 group-hover:scale-100">
            <IconPlay size={24} />
          </span>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.preventDefault();
          onToggleFav(game);
        }}
        aria-label={fav ? `Hapus ${game.title} dari favorit` : `Simpan ${game.title} ke favorit`}
        className={`absolute right-2.5 top-2.5 z-20 grid h-9 w-9 place-items-center rounded-full border-2 backdrop-blur-sm transition-all duration-200 ${
          fav
            ? "border-coral bg-coral text-night"
            : "border-snow/30 bg-night/55 text-snow opacity-70 hover:scale-110 hover:border-coral hover:text-coral group-hover:opacity-100"
        }`}
      >
        <span key={String(fav)} className={fav ? "heart-pop" : ""}>
          <IconHeart size={16} filled={fav} />
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-0.5 p-3">
        <h3 className="truncate font-display text-[15px] font-semibold leading-tight">{game.title}</h3>
        <div className="mt-auto flex items-center justify-between pt-1 text-[11.5px] font-bold text-muted">
          <span>{formatPlays(game.plays)} main</span>
          <span className="flex items-center gap-1 text-sun">
            <IconStar size={12} />
            {game.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function GameGrid({ games, favs, onToggleFav }: { games: Game[]; favs: string[]; onToggleFav: (g: Game) => void }) {
  return (
    <div
      className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
      style={{ gridAutoFlow: "dense" }}
    >
      {games.map((g, i) => (
        <Reveal key={g.id} delay={(i % 6) * 45} className={`h-full ${g.wide ? "col-span-2" : ""}`}>
          <GameCard game={g} fav={favs.includes(g.id)} onToggleFav={onToggleFav} />
        </Reveal>
      ))}
    </div>
  );
}
