import { useCallback, useEffect, useRef, useState } from "react";
import { GAMES, getGame, type Game } from "./data/games";
import { useHashRoute, useLocalStorage } from "./hooks";
import Ambient from "./components/Ambient";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import GridPage from "./components/GridPage";
import PlayerPage from "./components/PlayerPage";
import BlogPage from "./components/BlogPage";
import ArticlePage from "./components/ArticlePage";
import { AboutPage, ContactPage, DisclaimerPage, PrivacyPage, TermsPage } from "./components/LegalPages";
import { IconArrowLeft, IconDice, IconHeart, IconSparkle } from "./components/Icons";

type Toast = { id: number; msg: string; kind: "fav" | "info" };

export default function App() {
  const route = useHashRoute();
  const [favs, setFavs] = useLocalStorage<string[]>("gamecanzi:favs", []);
  const [recent, setRecent] = useLocalStorage<string[]>("gamecanzi:recent", []);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  const toast = useCallback((msg: string, kind: Toast["kind"] = "info") => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, msg, kind }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  const toggleFav = useCallback(
    (g: Game) => {
      const has = favs.includes(g.id);
      setFavs(has ? favs.filter((x) => x !== g.id) : [g.id, ...favs]);
      toast(has ? `${g.title} dihapus dari favorit` : `${g.title} masuk favorit!`, "fav");
    },
    [favs, setFavs, toast],
  );

  const randomGame = useCallback(() => {
    const g = GAMES[Math.floor(Math.random() * GAMES.length)];
    window.location.hash = `/game/${g.id}`;
    toast(`Dadunya jatuh di: ${g.title}!`);
  }, [toast]);

  // catat riwayat main + gulir ke atas tiap pindah rute
  useEffect(() => {
    if (route.name === "game") {
      const g = getGame(route.slug);
      if (g) setRecent((r) => [g.id, ...r.filter((x) => x !== g.id)].slice(0, 10));
    }
    window.scrollTo({ top: 0 });
  }, [route, setRecent]);

  const game = route.name === "game" ? getGame(route.slug) : undefined;

  return (
    <div className="relative flex min-h-screen flex-col">
      <Ambient />
      <Header route={route} favCount={favs.length} onRandom={randomGame} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6">
        {route.name === "home" && (
          <HomePage
            favs={favs}
            onToggleFav={toggleFav}
            recent={recent}
            onClearRecent={() => {
              setRecent([]);
              toast("Riwayat main dibersihkan");
            }}
          />
        )}

        {route.name === "game" &&
          (game ? (
            <PlayerPage key={route.slug} game={game} favs={favs} onToggleFav={toggleFav} onToast={toast} />
          ) : (
            <div className="flex flex-col items-center gap-4 py-24 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-panel text-sun">
                <IconDice size={30} />
              </span>
              <h1 className="font-display text-3xl font-bold">Waduh, game-nya nggak ketemu!</h1>
              <p className="-mt-1 max-w-sm font-semibold text-muted">Mungkin tautannya salah ketik. Yuk balik ke beranda dan pilih game lain.</p>
              <a href="#/" className="press hard-shadow mt-2 flex items-center gap-2 rounded-2xl bg-sun px-6 py-3 font-display text-base font-bold text-night">
                <IconArrowLeft size={18} /> Ke Beranda
              </a>
            </div>
          ))}

        {route.name === "cat" && <GridPage mode="cat" cat={route.cat} favs={favs} onToggleFav={toggleFav} />}
        {route.name === "favs" && <GridPage mode="favs" favs={favs} onToggleFav={toggleFav} />}
        {route.name === "blog" && <BlogPage onRandom={randomGame} />}
        {route.name === "post" && <ArticlePage slug={route.slug} onToast={toast} />}
        {route.name === "page" &&
          (route.page === "tentang" ? (
            <AboutPage />
          ) : route.page === "privasi" ? (
            <PrivacyPage />
          ) : route.page === "syarat" ? (
            <TermsPage />
          ) : route.page === "disclaimer" ? (
            <DisclaimerPage />
          ) : (
            <ContactPage onToast={toast} />
          ))}
      </main>

      <Footer />

      {/* notifikasi kecil */}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 flex w-full max-w-md -translate-x-1/2 flex-col items-center gap-2 px-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="anim-toast flex items-center gap-2.5 rounded-full border-2 border-line bg-panel px-5 py-2.5 font-display text-sm font-bold shadow-[0_16px_44px_rgba(3,7,15,0.65)]"
            role="status"
          >
            {t.kind === "fav" ? <IconHeart size={16} filled className="text-coral" /> : <IconSparkle size={16} className="text-sun" />}
            <span className="truncate">{t.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
