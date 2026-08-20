import { useId, useState } from "react";
import type { Game, GameArt } from "../data/games";

/* Thumbnail art digambar penuh sebagai SVG — satu arah gaya: flat, tebal, playful. */

function Pattern({ kind, id, ink }: { kind: GameArt["pattern"]; id: string; ink: string }) {
  switch (kind) {
    case "dots":
      return (
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill={ink} opacity="0.18" />
        </pattern>
      );
    case "grid":
      return (
        <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M18 0H0V18" fill="none" stroke={ink} strokeWidth="1.2" opacity="0.14" />
        </pattern>
      );
    case "stripes":
      return (
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="14" fill={ink} opacity="0.12" />
        </pattern>
      );
    case "check":
      return (
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill={ink} opacity="0.1" />
          <rect x="12" y="12" width="12" height="12" fill={ink} opacity="0.1" />
        </pattern>
      );
    case "zig":
      return (
        <pattern id={id} width="24" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 10 6 4l6 6 6-6 6 6" fill="none" stroke={ink} strokeWidth="1.6" opacity="0.14" />
        </pattern>
      );
    case "cross":
      return (
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M11 6v10M6 11h10" stroke={ink} strokeWidth="1.5" opacity="0.18" strokeLinecap="round" />
        </pattern>
      );
    default:
      return null;
  }
}

function Motif({ g }: { g: Game }) {
  const { motif, bg, bg2, ink, accent } = g.art;
  const pop = g.art.pop ?? "#F2F6FC";

  switch (motif) {
    case "tiles":
      return (
        <g>
          {[
            { x: 37, y: 17, v: "2" },
            { x: 79, y: 17, v: "4" },
            { x: 37, y: 59, v: "8" },
            { x: 79, y: 59, v: "16" },
          ].map((t, i) => (
            <g key={t.v}>
              <rect x={t.x} y={t.y} width="34" height="34" rx="6" fill={i === 3 ? accent : bg2} />
              <text
                x={t.x + 17}
                y={t.y + 24}
                textAnchor="middle"
                fontFamily="Fredoka, sans-serif"
                fontWeight="600"
                fontSize={t.v.length > 1 ? 14 : 17}
                fill={i === 3 ? ink : accent}
              >
                {t.v}
              </text>
            </g>
          ))}
        </g>
      );

    case "hex":
      return (
        <g>
          <polygon points="75,25 101,40 101,70 75,85 49,70 49,40" fill="none" stroke={accent} strokeWidth="5" strokeLinejoin="round" />
          {[0, 120, 240].map((a, i) => (
            <rect
              key={a}
              x="-11"
              y="-3.5"
              width="22"
              height="7"
              rx="3.5"
              fill={[accent, pop, ink][i]}
              opacity={i === 2 ? 0.55 : 1}
              transform={`rotate(${a} 75 55) translate(62 32.5) rotate(-30)`}
            />
          ))}
        </g>
      );

    case "dino":
      return (
        <g fill={ink}>
          <rect x="40" y="46" width="14" height="8" />
          <rect x="48" y="53" width="8" height="6" />
          <rect x="52" y="52" width="34" height="20" rx="2" />
          <rect x="78" y="38" width="10" height="16" />
          <rect x="78" y="30" width="26" height="20" rx="3" />
          <rect x="95" y="35" width="5" height="5" fill={bg} />
          <rect x="72" y="58" width="9" height="4" />
          <rect x="58" y="72" width="7" height="14" />
          <rect x="52" y="82" width="13" height="5" />
          <rect x="76" y="72" width="7" height="14" />
          <rect x="70" y="82" width="13" height="5" />
          <rect x="114" y="62" width="6" height="26" rx="2" opacity="0.55" />
          <rect x="108" y="66" width="6" height="5" rx="2" opacity="0.55" />
          <rect x="120" y="60" width="6" height="5" rx="2" opacity="0.55" />
          <rect x="28" y="90" width="94" height="3" rx="1.5" opacity="0.7" />
        </g>
      );

    case "ghost":
      return (
        <g>
          <circle cx="55" cy="55" r="22" fill={accent} />
          <polygon points="55,55 82,46 82,64" fill={bg} />
          <circle cx="61" cy="45" r="3.2" fill={ink} />
          <path d="M92 84 V62 a14 14 0 0 1 28 0 V84 l-7 -6 -7 6 -7 -6 z" fill={pop} />
          <circle cx="101" cy="62" r="2.8" fill={bg} />
          <circle cx="111" cy="62" r="2.8" fill={bg} />
          <circle cx="86" cy="34" r="3" fill={bg2} />
          <circle cx="96" cy="26" r="3" fill={bg2} />
          <circle cx="106" cy="20" r="3" fill={bg2} />
        </g>
      );

    case "maze":
      return (
        <g>
          <path d="M40 28 H110 V84 H40 V42 H96 V70 H54 V56 H80" fill="none" stroke={accent} strokeWidth="5" />
          <circle cx="40" cy="28" r="4.5" fill={ink} />
          <circle cx="80" cy="56" r="5" fill={pop} />
        </g>
      );

    case "bird":
      return (
        <g>
          <ellipse cx="28" cy="22" rx="14" ry="6" fill={bg2} opacity="0.8" />
          <ellipse cx="56" cy="12" rx="10" ry="4.5" fill={bg2} opacity="0.6" />
          <rect x="102" y="0" width="18" height="28" fill={pop} />
          <rect x="99" y="24" width="24" height="8" rx="2" fill={pop} />
          <rect x="99" y="30" width="24" height="2.5" fill={ink} opacity="0.25" />
          <rect x="102" y="66" width="18" height="44" fill={pop} />
          <rect x="99" y="60" width="24" height="8" rx="2" fill={pop} />
          <circle cx="55" cy="52" r="17" fill={accent} />
          <ellipse cx="47" cy="58" rx="8.5" ry="5.5" fill={bg2} transform="rotate(-20 47 58)" />
          <circle cx="62" cy="46" r="4.8" fill="#F7FAFD" />
          <circle cx="63.5" cy="46" r="2.3" fill={ink} />
          <polygon points="70,50 85,55.5 70,61" fill={ink} />
        </g>
      );

    case "lock":
      return (
        <g>
          {[28, 55, 82].flatMap((y) =>
            [45, 75, 105].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={ink} opacity="0.55" />),
          )}
          <polyline points="45,82 45,28 75,28 105,55" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {[
            [45, 82],
            [45, 28],
            [75, 28],
            [105, 55],
          ].map(([x, y]) => (
            <g key={`${x}${y}`}>
              <circle cx={x} cy={y} r="6.5" fill={accent} />
              <circle cx={x} cy={y} r="2.4" fill={bg} />
            </g>
          ))}
          <circle cx="105" cy="55" r="10.5" fill="none" stroke={accent} strokeWidth="2" opacity="0.5" />
        </g>
      );

    case "snake":
      return (
        <g>
          <path d="M34 84 Q34 58 58 58 H96 Q118 58 118 38" fill="none" stroke={accent} strokeWidth="13" strokeLinecap="round" />
          <circle cx="118" cy="38" r="9.5" fill={accent} />
          <circle cx="121.5" cy="35" r="2.4" fill={ink} />
          <rect x="33" y="88" width="2.6" height="7" rx="1.3" fill={pop} transform="rotate(-42 34 90)" />
          <circle cx="34" cy="32" r="8" fill={pop} />
          <circle cx="31" cy="29.5" r="2" fill={bg} opacity="0.5" />
          <path d="M35 25 q3 -7 10 -6 q-2 7 -10 6z" fill={bg2} />
        </g>
      );

    case "speeder":
      return (
        <g>
          <rect x="6" y="42" width="20" height="3.5" rx="1.75" fill={accent} opacity="0.4" />
          <rect x="12" y="54" width="16" height="3.5" rx="1.75" fill={accent} opacity="0.3" />
          <rect x="4" y="66" width="22" height="3.5" rx="1.75" fill={accent} opacity="0.4" />
          <path d="M30 64 64 46 H112 L128 58 112 70 H52 Z" fill={accent} />
          <path d="M80 50 H106 L112 58 H80 Z" fill={pop} />
          <circle cx="30" cy="64" r="4.5" fill={pop} />
          <rect x="46" y="76" width="76" height="3" rx="1.5" fill={pop} opacity="0.5" />
        </g>
      );

    case "rook":
      return (
        <g>
          <rect x="43" y="27" width="26" height="26" fill={bg2} />
          <rect x="69" y="27" width="26" height="26" fill={ink} opacity="0.3" />
          <rect x="43" y="53" width="26" height="26" fill={ink} opacity="0.3" />
          <rect x="69" y="53" width="26" height="26" fill={bg2} />
          <g fill={accent}>
            <rect x="84" y="17" width="6" height="9" rx="1" />
            <rect x="92" y="17" width="6" height="9" rx="1" />
            <rect x="100" y="17" width="6" height="9" rx="1" />
            <rect x="82.5" y="26" width="25" height="6" rx="1.5" />
            <path d="M86 32 104 32 107 64 83 64 Z" />
            <rect x="79.5" y="64" width="31" height="6" rx="2" />
            <rect x="77.5" y="71" width="35" height="6" rx="2" opacity="0.9" />
          </g>
        </g>
      );

    case "ship":
      return (
        <g>
          <circle cx="75" cy="9" r="2.2" fill={pop} />
          <circle cx="75" cy="17" r="2.2" fill={pop} />
          <path d="M75 26 91 60 75 53 59 60 Z" fill={accent} />
          <circle cx="75" cy="35" r="2.6" fill={pop} />
          <path d="M59 60 52 74 68 64 Z" fill={accent} opacity="0.85" />
          <path d="M91 60 98 74 82 64 Z" fill={accent} opacity="0.85" />
          <path d="M75 56 69 72 75 66 81 72 Z" fill={pop} />
          <circle cx="44" cy="30" r="1.6" fill={pop} opacity="0.8" />
          <circle cx="108" cy="36" r="1.6" fill={pop} opacity="0.8" />
        </g>
      );

    case "invader": {
      const rows = [
        "00100000100",
        "00010001000",
        "00111111100",
        "01101110110",
        "11111111111",
        "10111111101",
        "10100000101",
        "00011011000",
      ];
      const sx = 42;
      const sy = 22;
      return (
        <g>
          {rows.flatMap((row, ri) =>
            row
              .split("")
              .map((c, ci) =>
                c === "1" ? (
                  <rect key={`${ri}-${ci}`} x={sx + ci * 6} y={sy + ri * 6} width="5.4" height="5.4" rx="0.6" fill={accent} />
                ) : null,
              ),
          )}
          <rect x="74" y="78" width="2.4" height="7" fill={pop} />
          <rect x="70" y="88" width="10" height="7" rx="1.5" fill={pop} />
          <rect x="42" y="100" width="66" height="2.5" rx="1.25" fill={bg2} />
        </g>
      );
    }

    case "tetri":
      return (
        <g>
          <rect x="34" y="16" width="3" height="80" fill={ink} opacity="0.5" />
          <rect x="113" y="16" width="3" height="80" fill={ink} opacity="0.5" />
          <rect x="39" y="79" width="16" height="16" rx="2" fill={accent} />
          <rect x="57" y="79" width="16" height="16" rx="2" fill={pop} />
          <rect x="75" y="79" width="16" height="16" rx="2" fill={bg2} />
          <rect x="93" y="79" width="16" height="16" rx="2" fill={accent} />
          <rect x="75" y="61" width="16" height="16" rx="2" fill={pop} />
          <rect x="93" y="61" width="16" height="16" rx="2" fill={bg2} />
          <g fill="#F2F6FC">
            <rect x="57" y="24" width="15" height="15" rx="2" />
            <rect x="73" y="24" width="15" height="15" rx="2" />
            <rect x="89" y="24" width="15" height="15" rx="2" />
            <rect x="73" y="40" width="15" height="15" rx="2" />
          </g>
          <rect x="63" y="8" width="3" height="8" rx="1.5" fill={bg2} />
          <rect x="80" y="5" width="3" height="10" rx="1.5" fill={bg2} />
          <rect x="97" y="9" width="3" height="7" rx="1.5" fill={bg2} />
        </g>
      );
    default:
      return null;
  }
}

export default function GameThumb({ game, className }: { game: Game; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pid = `pat${uid}`;
  const [coverErr, setCoverErr] = useState(false);
  return (
    <svg
      viewBox="0 0 150 110"
      preserveAspectRatio="xMidYMid slice"
      className={className ?? "h-full w-full"}
      role="img"
      aria-label={`Thumbnail ${game.title}`}
    >
      <defs>
        <Pattern kind={game.art.pattern} id={pid} ink={game.art.ink} />
      </defs>
      {/* dasar: seni SVG (sekaligus cadangan bila gambar cover gagal dimuat) */}
      <rect width="150" height="110" fill={game.art.bg} />
      <rect width="150" height="110" fill={`url(#${pid})`} />
      <Motif g={game} />
      {/* cover resmi (mis. dari CDN Yandex Games) */}
      {game.coverUrl && !coverErr && (
        <image
          href={game.coverUrl}
          x="0"
          y="0"
          width="150"
          height="110"
          preserveAspectRatio="xMidYMid slice"
          onError={() => setCoverErr(true)}
        />
      )}
    </svg>
  );
}
