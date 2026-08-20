import { useState } from "react";
import { ARTICLES, ARTICLE_CATS, type Article, type ArticleCat } from "../data/articles";
import type { Game } from "../data/games";
import GameThumb from "./GameThumb";
import Reveal from "./Reveal";
import { IconDice, IconPlay } from "./Icons";

const catColor: Record<ArticleCat, string> = {
  Tips: "#FFC93C",
  Panduan: "#54C6EB",
  Kisah: "#F0A8FF",
  Rekomendasi: "#3DDC97",
};

function toArt(a: Article): Game {
  return { title: a.title, art: a.art } as Game;
}

export default function BlogPage({ onRandom }: { onRandom: () => void }) {
  const [cat, setCat] = useState<ArticleCat | "semua">("semua");
  const filtered = cat === "semua" ? ARTICLES : ARTICLES.filter((a) => a.cat === cat);
  const [lead, ...rest] = filtered;

  return (
    <div className="pt-8">
      <Reveal>
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-sun">Blog GameCanzi</p>
        <h1 className="mt-2 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">
          Tips, Panduan & Kisah dari Dunia Gaming
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] font-semibold leading-relaxed text-muted">
          Fokus kami satu: gaming. Setiap artikel ditulis orisinal oleh tim GameCanzi — strategi yang benar-benar kami uji, panduan
          langkah demi langkah, dan kisah di balik game-game yang kamu mainkan. Terbit rutin setiap minggu.
        </p>
      </Reveal>

      {/* filter kategori */}
      <Reveal delay={70}>
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
          <Chip active={cat === "semua"} color="#FFC93C" label="Semua" count={ARTICLES.length} onClick={() => setCat("semua")} />
          {ARTICLE_CATS.map((c) => (
            <Chip
              key={c}
              active={cat === c}
              color={catColor[c]}
              label={c}
              count={ARTICLES.filter((a) => a.cat === c).length}
              onClick={() => setCat(cat === c ? "semua" : c)}
            />
          ))}
        </div>
      </Reveal>

      {/* artikel unggulan */}
      {lead && (
        <Reveal delay={110} className="mt-8">
          <a
            href={`#/blog/${lead.slug}`}
            className="group grid overflow-hidden rounded-[24px] border-2 border-line bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-sun/60 md:grid-cols-2"
          >
            <div className="relative h-52 overflow-hidden md:h-auto">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <GameThumb game={toArt(lead)} />
              </div>
              <span className="absolute left-4 top-4 rounded-full bg-night/70 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-sun backdrop-blur-sm">
                Sorotan Minggu Ini
              </span>
            </div>
            <div className="flex flex-col justify-center gap-3 p-6 sm:p-9">
              <div className="flex items-center gap-3 text-xs font-bold text-muted">
                <span className="rounded-full px-2.5 py-0.5 font-display text-[11px] text-night" style={{ background: catColor[lead.cat] }}>
                  {lead.cat}
                </span>
                <span>{lead.date}</span>
                <span>· {lead.readMin} mnt baca</span>
              </div>
              <h2 className="font-display text-2xl font-bold leading-snug tracking-tight transition-colors group-hover:text-sun sm:text-3xl">
                {lead.title}
              </h2>
              <p className="text-[15px] font-medium leading-relaxed text-snow/75">{lead.excerpt}</p>
              <p className="mt-1 flex items-center gap-2 text-sm font-bold text-muted">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-raise font-display text-[10px] text-sun">
                  {lead.author.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </span>
                {lead.author} · {lead.role}
              </p>
            </div>
          </a>
        </Reveal>
      )}

      {/* grid artikel */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((a, i) => (
          <Reveal key={a.slug} delay={i * 70}>
            <a
              href={`#/blog/${a.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-line bg-panel transition-all duration-300 hover:-translate-y-1.5 hover:border-sun/60"
            >
              <div className="relative h-36 overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
                  <GameThumb game={toArt(a)} />
                </div>
                <span className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 font-display text-[11px] font-bold text-night" style={{ background: catColor[a.cat] }}>
                  {a.cat}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-[11px] font-bold text-muted">{a.date} · {a.readMin} mnt baca</p>
                <h3 className="font-display text-lg font-bold leading-snug transition-colors group-hover:text-sun">{a.title}</h3>
                <p className="line-clamp-3 text-sm font-medium leading-relaxed text-snow/70">{a.excerpt}</p>
                <p className="mt-auto pt-2 text-xs font-bold text-muted">
                  Oleh <span className="text-snow/85">{a.author}</span>
                </p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {/* CTA */}
      <Reveal className="mt-14">
        <div className="flex flex-col items-start gap-5 rounded-[24px] border-2 border-dashed border-line bg-deep/80 p-7 sm:flex-row sm:items-center sm:p-9">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sun text-night">
            <IconPlay size={26} />
          </span>
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Capek baca? Waktunya praktik.</h2>
            <p className="mt-1 font-semibold text-muted">Semua game yang dibahas di artikel-artikel ini bisa langsung dimainkan — gratis.</p>
          </div>
          <div className="flex gap-2.5 sm:ml-auto">
            <a href="#/" className="press hard-shadow rounded-2xl bg-sun px-6 py-3 font-display text-base font-bold text-night transition-transform hover:-rotate-1">
              Jelajahi Game
            </a>
            <button
              onClick={onRandom}
              className="dice-btn press hard-shadow flex items-center gap-2 rounded-2xl bg-coral px-5 py-3 font-display text-base font-bold text-night"
            >
              <span className="dice-ico grid">
                <IconDice size={18} />
              </span>
              Acak
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function Chip({
  active,
  color,
  label,
  count,
  onClick,
}: {
  active: boolean;
  color: string;
  label: string;
  count: number;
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
      {label}
      <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${active ? "bg-night/20" : "bg-raise text-muted"}`}>{count}</span>
    </button>
  );
}
