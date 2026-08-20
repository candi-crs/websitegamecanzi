import { useEffect, useRef, useState } from "react";
import { searchGames, catById, type Game } from "../data/games";
import type { Route } from "../hooks";
import GameThumb from "./GameThumb";
import { IconDice, IconHeart, IconSearch, LogoMark } from "./Icons";

export default function Header({
  route,
  favCount,
  onRandom,
}: {
  route: Route;
  favCount: number;
  onRandom: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastY = useRef(0);

  // header menghilang saat scroll ke bawah, muncul lagi saat scroll ke atas
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 10);
        if (y < 60) setHidden(false);
        else if (y > lastY.current + 8) setHidden(true);
        else if (y < lastY.current - 8) setHidden(false);
        lastY.current = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // selalu tampilkan header saat pindah halaman
  useEffect(() => {
    setHidden(false);
  }, [route]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = searchGames(q).slice(0, 6);

  const go = (g: Game) => {
    window.location.hash = `/game/${g.id}`;
    setQ("");
    setOpen(false);
    inputRef.current?.blur();
  };

  const active = (name: Route["name"]) => route.name === name;

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 transition-all duration-300 ${hidden ? "-translate-y-[110%]" : "translate-y-0"} ${
        scrolled ? "border-line bg-night/95 shadow-[0_10px_30px_rgba(3,7,15,0.5)] backdrop-blur-sm" : "border-transparent bg-night/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2.5 px-4 py-3 sm:px-6">
        {/* logo */}
        <a href="#/" className="group flex items-center gap-2.5" aria-label="GameCanzi beranda">
          <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <LogoMark size={36} />
          </span>
          <span className="font-display text-[26px] font-bold leading-none tracking-tight">
            Game<span className="text-sun">Canzi</span>
          </span>
        </a>

        {/* pencarian */}
        <div className="relative order-last w-full flex-1 sm:order-none sm:w-auto sm:max-w-xl">
          <IconSearch size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 140)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) go(results[0]);
              if (e.key === "Escape") {
                setQ("");
                inputRef.current?.blur();
              }
            }}
            placeholder="Cari game seru… (tekan /)"
            className="w-full rounded-full border-2 border-line bg-panel py-2.5 pl-11 pr-10 font-semibold text-snow placeholder:text-muted/70 transition-colors focus:border-sun focus:outline-none"
            aria-label="Cari game"
          />
          <kbd className="kbd absolute right-3.5 top-1/2 hidden -translate-y-1/2 text-muted sm:block">/</kbd>

          {open && q.trim() && (
            <div className="anim-pop absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border-2 border-line bg-panel shadow-[0_24px_60px_rgba(3,7,15,0.6)]">
              {results.length === 0 ? (
                <div className="flex items-center gap-3 px-5 py-4 text-sm text-muted">
                  <IconDice size={20} className="text-sun" />
                  Tidak ada hasil untuk “{q}”. Coba kata kunci lain — atau tekan tombol Acak!
                </div>
              ) : (
                results.map((g) => (
                  <button
                    key={g.id}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      go(g);
                    }}
                    className="flex w-full items-center gap-3.5 border-b border-line/60 px-4 py-2.5 text-left transition-colors last:border-0 hover:bg-raise"
                  >
                    <span className="h-10 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-line">
                      <GameThumb game={g} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display font-semibold">{g.title}</span>
                      <span className="block text-xs font-semibold" style={{ color: catById(g.category).color }}>
                        {catById(g.category).label}
                      </span>
                    </span>
                    <span className="text-xs font-bold text-muted">Main →</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* navigasi */}
        <nav className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <a
            href="#/"
            className={`rounded-full px-3.5 py-2 font-display text-sm font-semibold transition-colors ${
              active("home") || active("cat") ? "bg-raise text-sun" : "text-snow/80 hover:bg-panel hover:text-snow"
            }`}
          >
            Beranda
          </a>
          <a
            href="#/blog"
            className={`rounded-full px-3.5 py-2 font-display text-sm font-semibold transition-colors ${
              route.name === "blog" || route.name === "post" ? "bg-raise text-sun" : "text-snow/80 hover:bg-panel hover:text-snow"
            }`}
          >
            Blog
          </a>
          <a
            href="#/favorit"
            className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-sm font-semibold transition-colors ${
              active("favs") ? "bg-raise text-coral" : "text-snow/80 hover:bg-panel hover:text-snow"
            }`}
          >
            <IconHeart size={15} filled={favCount > 0} className={favCount > 0 ? "text-coral" : undefined} />
            Favorit
            {favCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 font-display text-[11px] font-bold text-night">
                {favCount}
              </span>
            )}
          </a>
          <button
            onClick={onRandom}
            className="dice-btn press hard-shadow ml-1 flex items-center gap-2 rounded-full bg-coral px-4 py-2 font-display text-sm font-bold text-night transition-transform hover:scale-105"
            title="Pilihkan game secara acak"
          >
            <span className="dice-ico grid">
              <IconDice size={17} />
            </span>
            <span className="hidden sm:inline">Acak</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
