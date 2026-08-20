export type CategoryId = "puzzle" | "aksi" | "balapan" | "retro" | "strategi";

export type Motif =
  | "tiles"
  | "hex"
  | "dino"
  | "ghost"
  | "maze"
  | "bird"
  | "lock"
  | "snake"
  | "speeder"
  | "rook"
  | "ship"
  | "invader"
  | "tetri";

export type PatternKind = "dots" | "grid" | "stripes" | "check" | "zig" | "cross";

export interface GameArt {
  bg: string;
  bg2: string;
  ink: string;
  accent: string;
  pop?: string;
  motif: Motif;
  pattern: PatternKind;
}

export interface Game {
  id: string;
  title: string;
  category: CategoryId;
  tags: string[];
  desc: string;
  how: string[];
  url: string;
  plays: number;
  rating: number;
  year: number;
  featured?: boolean;
  wide?: boolean;
  hot?: boolean;
  fresh?: boolean;
  art: GameArt;
}

export interface Category {
  id: CategoryId;
  label: string;
  color: string;
  desc: string;
}

export const CATEGORIES: Category[] = [
  { id: "puzzle", label: "Puzzle", color: "#FFC93C", desc: "Asah otak dengan teka-teki yang bikin nagih." },
  { id: "aksi", label: "Aksi", color: "#FF6B5E", desc: "Refleks cepat, ledakan, dan skor tinggi." },
  { id: "balapan", label: "Balapan", color: "#54C6EB", desc: "Ngebut di lintasan darat sampai luar angkasa." },
  { id: "retro", label: "Retro", color: "#3DDC97", desc: "Klasik abadi dari era arcade dan Nokia." },
  { id: "strategi", label: "Strategi", color: "#F0A8FF", desc: "Adu pikiran langkah demi langkah." },
];

export const GAMES: Game[] = [
  {
    id: "2048",
    title: "2048",
    category: "puzzle",
    tags: ["angka", "logika", "klasik", "santai", "otak"],
    desc: "Geser, tabrak, gabungkan! Ubin angka legendaris yang bikin seluruh dunia ketagihan sejak 2014. Satu papan, satu misi: mencapai ubin 2048.",
    how: ["Gunakan tombol panah atau WASD untuk menggeser", "Ubin dengan angka sama akan bergabung saat bertabrakan", "Skor tertinggimu tersimpan otomatis di perangkat"],
    url: "https://play2048.co/",
    plays: 12_400_000,
    rating: 4.8,
    year: 2014,
    featured: true,
    wide: true,
    hot: true,
    art: { bg: "#F59E2E", bg2: "#E8890C", ink: "#5B3A00", accent: "#FFF4E0", motif: "tiles", pattern: "grid" },
  },
  {
    id: "hextris",
    title: "Hextris",
    category: "puzzle",
    tags: ["heksagon", "cepat", "warna", "reaksi"],
    desc: "Tetris versi melingkar yang memutar otak. Putar heksagon, susun balok warna, dan jangan sampai menumpuk melewati garis tengah!",
    how: ["Panah kiri / kanan untuk memutar heksagon", "Susun 3 balok warna sama agar hancur", "Tempo makin cepat setiap level naik"],
    url: "https://hextris.github.io/hextris/",
    plays: 8_100_000,
    rating: 4.7,
    year: 2015,
    featured: true,
    art: { bg: "#2EC4B6", bg2: "#21A99D", ink: "#0B4F49", accent: "#FFBF47", motif: "hex", pattern: "dots" },
  },
  {
    id: "breaklock",
    title: "BreakLock",
    category: "puzzle",
    tags: ["pola", "kunci", "tebak", "android"],
    desc: "Bobol kunci pola ala layar Android! Gabungan Mastermind dan pattern lock — tebak kombinasinya dalam percobaan sesedikit mungkin.",
    how: ["Klik & seret melewati titik untuk membuat pola", "Petunjuk menunjukkan berapa titik yang benar", "Pola minimal menyentuh 4 titik"],
    url: "https://gguillemas.github.io/breaklock/",
    plays: 1_900_000,
    rating: 4.4,
    year: 2017,
    art: { bg: "#263238", bg2: "#1B252A", ink: "#546E7A", accent: "#4DD0E1", motif: "lock", pattern: "grid" },
  },
  {
    id: "react-tetris",
    title: "React Tetris",
    category: "puzzle",
    tags: ["balok", "klasik", "susun", "skor"],
    desc: "Raja puzzle sepanjang masa dengan kontrol super mulus dan animasi lembut. Susun balok, bersihkan baris, kejar skor setinggi langit.",
    how: ["Panah untuk geser & putar, bawah untuk jatuhkan", "Spasi untuk hard drop", "Bersihkan beberapa baris sekaligus untuk combo"],
    url: "https://chvin.github.io/react-tetris/",
    plays: 6_700_000,
    rating: 4.8,
    year: 2016,
    featured: true,
    art: { bg: "#35459C", bg2: "#2A3880", ink: "#1A2456", accent: "#FFD54F", pop: "#FF6B5E", motif: "tetri", pattern: "check" },
  },
  {
    id: "astray",
    title: "Astray",
    category: "puzzle",
    tags: ["labirin", "3d", "bola", "petualangan"],
    desc: "Gulingkan bola melewati labirin 3D yang dibuat acak setiap kali main. Temukan jalan keluar sebelum tersesat selamanya!",
    how: ["Panah untuk menggulingkan bola", "Labirin baru digenerate tiap permainan", "Temukan pintu keluar secepat mungkin"],
    url: "https://wwwtyro.github.io/Astray/",
    plays: 1_200_000,
    rating: 4.4,
    year: 2016,
    art: { bg: "#3A4750", bg2: "#2E3840", ink: "#1F262C", accent: "#FFD166", motif: "maze", pattern: "grid" },
  },
  {
    id: "radius-raid",
    title: "Radius Raid",
    category: "aksi",
    tags: ["pesawat", "tembak", "luar angkasa", "neon"],
    desc: "Bertahan hidup dari gelombang musuh di arena luar angkasa bergaya neon. Ledakan di mana-mana, peluru berdesingan — berapa lama kamu bertahan?",
    how: ["WASD untuk bergerak, mouse untuk membidik", "Klik atau spasi untuk menembak", "Pungut power-up untuk bertahan lebih lama"],
    url: "https://js13kgames.com/games/radius-raid/index.html",
    plays: 2_300_000,
    rating: 4.5,
    year: 2013,
    art: { bg: "#1D2B53", bg2: "#16213F", ink: "#0E1630", accent: "#FF5E5B", pop: "#FFE66D", motif: "ship", pattern: "cross" },
  },
  {
    id: "free-invaders",
    title: "Free Invaders",
    category: "aksi",
    tags: ["alien", "arcade", "klasik", "tembak"],
    desc: "Invasi alien legendaris tahun 1978, hidup kembali di browser. Lindungi bumi dengan meriam pikselmu — barisan alien makin cepat turun!",
    how: ["Panah kiri / kanan untuk bergerak", "Spasi untuk menembak", "Sembunyi di balik benteng saat terdesak"],
    url: "https://freeinvaders.org/",
    plays: 3_400_000,
    rating: 4.6,
    year: 2018,
    fresh: true,
    art: { bg: "#123524", bg2: "#0D281B", ink: "#071A10", accent: "#9BF870", pop: "#FF6B5E", motif: "invader", pattern: "dots" },
  },
  {
    id: "floppy-bird",
    title: "Floppy Bird",
    category: "aksi",
    tags: ["burung", "pipa", "sulit", "satu jari"],
    desc: "Satu ketukan, satu kepakan. Terbangkan si burung kuning melewati celah pipa yang sempit — sederhana tapi menyiksa!",
    how: ["Klik / sentuh / spasi untuk mengepak", "Jangan kena pipa atau tanah", "Skor 10 saja sudah prestasi, serius"],
    url: "https://nebez.github.io/floppybird/",
    plays: 9_800_000,
    rating: 4.3,
    year: 2014,
    featured: true,
    wide: true,
    art: { bg: "#70C5CE", bg2: "#5FB4BE", ink: "#17323B", accent: "#FFDE59", pop: "#7BE0AD", motif: "bird", pattern: "zig" },
  },
  {
    id: "clumsy-bird",
    title: "Clumsy Bird",
    category: "aksi",
    tags: ["burung", "vektor", "santai", "skor"],
    desc: "Sepupu si Floppy yang lebih kikuk, digambar ulang dengan gaya vektor yang imut. Sama nagihnya, sama menyiksanya.",
    how: ["Klik / sentuh untuk terbang", "Lewati celah pipa untuk poin", "Mode easy & hard tersedia di menu"],
    url: "https://ellisonleao.github.io/clumsy-bird/",
    plays: 2_100_000,
    rating: 4.2,
    year: 2014,
    art: { bg: "#F78FA7", bg2: "#E97A93", ink: "#7A2E44", accent: "#FFF3E2", pop: "#FFD166", motif: "bird", pattern: "dots" },
  },
  {
    id: "hexgl",
    title: "HexGL",
    category: "balapan",
    tags: ["futuristik", "3d", "webgl", "anti gravitasi"],
    desc: "Balapan anti-gravitasi futuristik dengan grafis 3D yang bikin melongo — langsung di browser, tanpa unduh apa pun.",
    how: ["Panah / WASD untuk mengemudi", "Z untuk boost, X untuk rem", "Tetap di lintasan dan kejar waktu terbaik"],
    url: "https://hexgl.bkcore.com/play/",
    plays: 1_600_000,
    rating: 4.6,
    year: 2013,
    featured: true,
    art: { bg: "#0B1E3A", bg2: "#081528", ink: "#050D1A", accent: "#4CC3FF", pop: "#FFC93C", motif: "speeder", pattern: "stripes" },
  },
  {
    id: "t-rex-runner",
    title: "T-Rex Runner",
    category: "balapan",
    tags: ["dino", "chrome", "lompat", "offline"],
    desc: "Dinosaurus Chrome legendaris yang muncul saat internet mati — kini bisa dimainkan kapan saja. Lompati kaktus, hindari burung!",
    how: ["Spasi / panah atas untuk melompat", "Panah bawah untuk menunduk", "Makin lama larinya makin ngebut"],
    url: "https://wayou.github.io/t-rex-runner/",
    plays: 15_200_000,
    rating: 4.9,
    year: 2015,
    featured: true,
    hot: true,
    art: { bg: "#E8EDF2", bg2: "#D7DFE8", ink: "#535353", accent: "#535353", motif: "dino", pattern: "grid" },
  },
  {
    id: "pacman-canvas",
    title: "Pac-Man Canvas",
    category: "retro",
    tags: ["arcade", "hantu", "labirin", "klasik"],
    desc: "Labirin gelap, empat hantu lapar, dan satu pahlawan bulat kuning. Makan semua pil, sambar pil kekuatan, lalu balik berburu hantunya!",
    how: ["Panah untuk mengarahkan Pac-Man", "Pil besar membuat hantu bisa dimakan", "Ambil buah bonus untuk skor ekstra"],
    url: "https://pacman.platzh1rsch.ch/",
    plays: 11_300_000,
    rating: 4.7,
    year: 2016,
    wide: true,
    hot: true,
    art: { bg: "#1B1464", bg2: "#150F50", ink: "#0B0930", accent: "#FFE600", pop: "#FF6B9E", motif: "ghost", pattern: "dots" },
  },
  {
    id: "snake-classic",
    title: "Snake Classic",
    category: "retro",
    tags: ["ular", "nokia", "apel", "klasik"],
    desc: "Ular klasik ala HP Nokia yang tak lekang waktu. Makan apelnya, panjangkan tubuhnya — dan jangan gigit ekor sendiri!",
    how: ["Panah / WASD untuk berbelok", "Setiap apel menambah panjang & skor", "Menabrak dinding atau badan sendiri = kalah"],
    url: "https://patorjk.com/games/snake/",
    plays: 7_500_000,
    rating: 4.5,
    year: 2015,
    art: { bg: "#2F9E44", bg2: "#268038", ink: "#0F2E16", accent: "#FFE066", pop: "#FF5E5B", motif: "snake", pattern: "check" },
  },
  {
    id: "lichess-tv",
    title: "Catur TV",
    category: "strategi",
    tags: ["catur", "live", "nonton", "grandmaster"],
    desc: "Nonton pertandingan pemain top dunia secara langsung dari Lichess. Pelajari pembukaan, jebakan, dan skakmat indah para master.",
    how: ["Partai berganti otomatis saat selesai", "Papan bisa dibalik dan dianalisis", "Klik Lichess untuk membuka partai penuh"],
    url: "https://lichess.org/tv/frame?theme=brown&bg=dark",
    plays: 4_200_000,
    rating: 4.8,
    year: 2015,
    fresh: true,
    art: { bg: "#455A64", bg2: "#37474F", ink: "#202B31", accent: "#FFCA28", motif: "rook", pattern: "check" },
  },
  {
    id: "lichess-taktik",
    title: "Taktik Catur",
    category: "strategi",
    tags: ["catur", "puzzle", "skakmat", "latih otak"],
    desc: "Asah insting taktikmu: temukan langkah terbaik di setiap posisi — garpu, paku, sampai skakmat tersembunyi. Langsung dari Lichess.",
    how: ["Klik & seret bidak untuk mencoba langkah", "Hanya satu jawaban yang benar", "Rating taktikmu naik tiap jawaban tepat"],
    url: "https://lichess.org/training/frame?theme=brown&bg=dark",
    plays: 2_800_000,
    rating: 4.7,
    year: 2016,
    art: { bg: "#5D4037", bg2: "#4E352E", ink: "#2C1E19", accent: "#FFE0B2", motif: "rook", pattern: "stripes" },
  },
];

export const getGame = (id: string): Game | undefined => GAMES.find((g) => g.id === id);

export const catById = (id: CategoryId): Category => CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const formatPlays = (n: number): string => {
  if (n >= 1_000_000) return (Math.round(n / 100_000) / 10).toFixed(1).replace(".", ",") + " jt";
  if (n >= 1_000) return Math.round(n / 1_000) + " rb";
  return String(n);
};

export const searchGames = (q: string): Game[] => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return GAMES.filter(
    (g) => g.title.toLowerCase().includes(s) || g.tags.some((t) => t.includes(s)) || catById(g.category).label.toLowerCase().includes(s),
  );
};

export const sortByPlays = (list: Game[]): Game[] => [...list].sort((a, b) => b.plays - a.plays);
