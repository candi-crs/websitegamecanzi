import { GAMES, sortByPlays, catById } from "../data/games";
import GameThumb from "./GameThumb";

export default function Ticker() {
  const items = sortByPlays(GAMES).slice(0, 10);

  return (
    <div className="ticker relative -mx-2 -rotate-[0.7deg] scale-x-[1.02] border-y-2 border-line bg-deep py-2.5">
      <div className="ticker-track">
        {[...items, ...items].map((g, i) => (
          <a
            key={`${g.id}-${i}`}
            href={`#/game/${g.id}`}
            className="group flex shrink-0 items-center gap-2.5 px-5"
            tabIndex={i >= items.length ? -1 : 0}
          >
            <span className="block h-7 w-10 overflow-hidden rounded-md ring-1 ring-line transition-transform duration-300 group-hover:scale-110">
              <GameThumb game={g} />
            </span>
            <span className="font-display text-sm font-semibold tracking-wide text-snow/85 transition-colors group-hover:text-sun">
              {g.title}
            </span>
            <span
              className="ml-3 h-1.5 w-1.5 rounded-full"
              style={{ background: catById(g.category).color }}
            />
          </a>
        ))}
      </div>
    </div>
  );
}
