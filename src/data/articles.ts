import type { GameArt } from "./games";

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "list"; items: string[] }
  | { t: "tip"; title: string; text: string };

export type ArticleCat = "Tips" | "Panduan" | "Kisah" | "Rekomendasi";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  cat: ArticleCat;
  date: string;
  readMin: number;
  author: string;
  role: string;
  tags: string[];
  relatedGames: string[];
  art: GameArt;
  body: Block[];
}

export const ARTICLE_CATS: ArticleCat[] = ["Tips", "Panduan", "Kisah", "Rekomendasi"];

export const ARTICLES: Article[] = [
  {
    slug: "strategi-2048-tembus-ubin-legendaris",
    title: "Strategi 2048: Cara Tembus Ubin Legendaris Tanpa Boncos",
    excerpt:
      "Sering gagal di angka 512? Panduan ini membedah strategi sudut, cara membaca papan, dan kesalahan klasik yang bikin papanmu macet total.",
    cat: "Tips",
    date: "12 Jan 2026",
    readMin: 7,
    author: "Rizky Ramadhan",
    role: "Editor GameCanzi",
    tags: ["2048", "puzzle", "strategi", "skor tinggi"],
    relatedGames: ["2048", "hextris", "react-tetris"],
    art: { bg: "#F59E2E", bg2: "#E8890C", ink: "#5B3A00", accent: "#FFF4E0", motif: "tiles", pattern: "grid" },
    body: [
      {
        t: "p",
        text: "Sekilas, 2048 terlihat seperti game geser-geser santai yang bisa dimainkan sambil menunggu ojek. Padahal di balik tampilannya yang polos, 2048 adalah latihan perencanaan murni: setiap geseran menggerakkan SEMUA ubin sekaligus, dan papan yang berantakan hampir selalu berujung game over. Kabar baiknya, ada pola strategi yang konsisten dipakai pemain papan atas dunia — dan semuanya bisa dipelajari dalam satu sore.",
      },
      { t: "h2", text: "Pahami Dulu Aturan Mainnya" },
      {
        t: "p",
        text: "Setiap kali kamu menggeser ke satu arah, semua ubin meluncur sejauh mungkin. Dua ubin dengan angka sama yang bertabrakan akan bergabung menjadi satu ubin dengan nilai dua kali lipat. Setelah setiap geseran yang mengubah papan, satu ubin baru bernilai 2 (kadang 4) muncul di kotak acak yang kosong. Kamu kalah saat papan penuh dan tidak ada lagi penggabungan yang mungkin. Simpel? Ya. Mudah? Sama sekali tidak.",
      },
      {
        t: "tip",
        title: "Fakta menarik",
        text: "Game ini dibuat oleh Gabriele Cirulli dalam satu akhir pekan pada Maret 2014 sebagai proyek iseng. Dalam seminggu, situsnya kebanjiran jutaan pemain dari seluruh dunia.",
      },
      { t: "h2", text: "Kunci Emas: Kunci Satu Sudut" },
      {
        t: "p",
        text: "Strategi paling ampuh untuk pemula sampai menengah adalah strategi sudut: pilih satu sudut (misalnya kiri bawah), dan pastikan ubin terbesarmu SELALU diam di sana. Susun ubin lain membentuk rantai menurun yang mengalir ke arah sudut tersebut — seperti tangga. Selama ubin terbesarmu terkunci, papanmu tidak akan pernah benar-benar kacau.",
      },
      {
        t: "list",
        items: [
          "Pilih satu sudut dan jangan pernah pindah sampai game selesai",
          "Geser maksimal ke dua arah utama (misal: bawah dan kiri), hindari arah sebaliknya",
          "Biarkan ubin baru muncul di sisi yang jauh dari sudutmu",
          "Jika ubin terbesar tergeser keluar dari sudut, kembalikan secepat mungkin — ini prioritas nomor satu",
        ],
      },
      { t: "h2", text: "Baca Papan Sebelum Menggeser" },
      {
        t: "p",
        text: "Kesalahan paling umum adalah menggeser secara refleks. Pemain bagus selalu bertanya: “Setelah geseran ini, di mana ubin 2 yang baru akan paling menyebalkan?” Kadang satu geseran ke atas memang merapikan barisan, tapi memindahkan ubin terbesarmu dari sudut. Kalau begitu, jangan lakukan — cari geseran alternatif meski terlihat kurang memuaskan. Bermain lambat di tengah permainan justru mempercepatmu mencapai 2048.",
      },
      { t: "h2", text: "Kesalahan Klasik yang Bikin Gagal" },
      {
        t: "list",
        items: [
          "Menggeser ke semua arah secara bergantian sehingga angka besar tersebar acak",
          "Terpancing menggabungkan dua ubin kecil padahal merusak rantai di sudut",
          "Panik saat papan mulai penuh, lalu menggeser tanpa rencana",
          "Menganggap remeh ubin 4 yang muncul — posisinya sering jadi biang kemacetan",
        ],
      },
      { t: "h2", text: "Latihan yang Terukur" },
      {
        t: "p",
        text: "Coba target bertahap: hari ini capai 256, besok 512, minggu depan 1024. Catat di geseran ke berapa papanmu biasanya mulai macet — di situlah kelemahanmu. Begitu kamu konsisten mencapai 1024 dengan strategi sudut, ubin 2048 tinggal masalah kesabaran. Dan setelah 2048? Papan lanjut terus — banyak pemain mengejar 4096 bahkan 8192.",
      },
      {
        t: "tip",
        title: "Langsung praktik",
        text: "Mainkan 2048 langsung di GameCanzi — skor tertinggimu otomatis tersimpan di perangkat, jadi kamu bisa memantau progres dari sesi ke sesi.",
      },
    ],
  },
  {
    slug: "sejarah-t-rex-chrome-dinosaurus-paling-terkenal",
    title: "Sejarah T-Rex Chrome: Dinosaurus Paling Terkenal di Internet",
    excerpt:
      "Setiap kali internet mati, dia muncul. Ini kisah dinosaurus piksel Google yang diam-diam dimainkan 270 juta kali per bulan.",
    cat: "Kisah",
    date: "28 Jan 2026",
    readMin: 6,
    author: "Salsa Putri",
    role: "Kontributor GameCanzi",
    tags: ["chrome dino", "google", "sejarah game", "retro"],
    relatedGames: ["t-rex-runner", "snake-classic", "pacman-canvas"],
    art: { bg: "#E8EDF2", bg2: "#D7DFE8", ink: "#535353", accent: "#535353", motif: "dino", pattern: "grid" },
    body: [
      {
        t: "p",
        text: "Tidak ada trailer, tidak ada kampanye pemasaran, bahkan tidak ada tombol “Main”. Namun dinosaurus abu-abu di halaman error Google Chrome menjadi salah satu game dengan pemain terbanyak di planet ini. Google pernah mengungkap angka resminya: T-Rex Runner dimainkan sekitar 270 juta kali setiap bulan, menghabiskan total 17 juta tahun waktu manusia. Bagaimana sebongkah piksel bisa seberhasil itu?",
      },
      { t: "h2", text: "Lahir dari Lelucon Internal" },
      {
        t: "p",
        text: "Game ini dibuat oleh Sebastien Gabriel, desainer di tim Chrome, dan rilis diam-diam pada September 2014. Ide awalnya sederhana: membuat halaman “tidak ada internet” yang tidak membosankan. Kode namanya “Project Bolan”, diambil dari Marc Bolan, vokalis T. Rex — band glam rock tahun 70-an. Maka lahirlah dino yang melompati kaktus di gurun tanpa akhir.",
      },
      {
        t: "p",
        text: "Yang menarik, game ini sengaja dirancang tanpa warna. “Dinosaurus adalah simbol ‘kembali ke zaman batu’ — saat internet belum ada,” begitu kira-kira filosofi tim Chrome. Mode malam dengan latar gelap bahkan baru ditambahkan belakangan, mengikuti siklus siang-malam sungguhan.",
      },
      { t: "h2", text: "Kenapa Game Sesederhana Ini Bisa Nagih?" },
      {
        t: "list",
        items: [
          "Zero friction: tidak ada menu, tidak ada loading — satu tekan spasi langsung main",
          "Hukuman instan: sekali menabrak, langsung ulang. Otak kita benci kekalahan yang cepat, jadi kita coba lagi… dan lagi",
          "Kecepatan progresif: makin lama makin ngebut, menciptakan rasa tegang yang konsisten naik",
          "Konteksnya sempurna: muncul tepat saat kita kesal internet mati, mengubah frustrasi jadi permainan",
        ],
      },
      { t: "h2", text: "Rekor & Budaya Sekitarnya" },
      {
        t: "p",
        text: "Komunitas speedrun punya aturan unik: karena kecepatan game terus naik tanpa batas, rekor biasanya diukur dari skor maksimal sebelum crash. Ada yang bermain dengan mata tertutup, ada yang memodifikasi game-nya agar dinonya terbang. Di sekolah-sekolah Indonesia, T-Rex adalah raja kelas komputer — dimainkan diam-diam saat guru tidak melihat.",
      },
      {
        t: "tip",
        title: "Trik skor tinggi",
        text: "Fokuskan pandangan ke depan dino, bukan ke dinonya sendiri. Dan saat kecepatan sudah gila, lebih baik lompat terlambat sedikit daripada terlalu cepat — kaktus kembar butuh timing kedua yang berbeda.",
      },
      { t: "h2", text: "Main Tanpa Menunggu Internet Mati" },
      {
        t: "p",
        text: "Kabar baiknya, kamu tidak perlu mencabut kabel Wi-Fi untuk bertemu si dino. Versi komunitas yang kami sediakan di GameCanzi bisa dimainkan kapan saja, lengkap dengan mode malam dan variasi rintangan. Cocok untuk latihan sebelum internet benar-benar ngadat di momen penting.",
      },
    ],
  },
  {
    slug: "7-game-browser-gratis-wajib-coba",
    title: "7 Game Browser Gratis yang Wajib Kamu Coba Akhir Pekan Ini",
    excerpt:
      "Tanpa unduh, tanpa akun, tanpa bayar. Dari balapan futuristik sampai catur live grandmaster — ini pilihan terbaik tim GameCanzi.",
    cat: "Rekomendasi",
    date: "9 Feb 2026",
    readMin: 8,
    author: "Bagas Wira",
    role: "Penulis GameCanzi",
    tags: ["game browser", "gratis", "rekomendasi", "akhir pekan"],
    relatedGames: ["hexgl", "2048", "pacman-canvas", "floppy-bird", "lichess-tv"],
    art: { bg: "#0B1E3A", bg2: "#081528", ink: "#050D1A", accent: "#4CC3FF", pop: "#FFC93C", motif: "speeder", pattern: "stripes" },
    body: [
      {
        t: "p",
        text: "Akhir pekan tidak selalu berarti keluar rumah. Kadang yang kamu butuhkan hanya tab browser baru dan koneksi internet. Tim GameCanzi menghabiskan seminggu penuh mencoba puluhan game browser, dan inilah tujuh yang paling layak menyita waktumu — semuanya gratis, berjalan langsung di browser, dan tidak meminta kamu membuat akun apa pun.",
      },
      { t: "h2", text: "1. HexGL — Balapan Anti-Gravitasi yang Bikin Melongo" },
      {
        t: "p",
        text: "Sulit percaya game ini berjalan di browser. HexGL adalah balapan futuristik bergaya Wipeout dengan grafis 3D penuh: lintasan melayang, boost panjang, dan efek neon yang memanjakan mata. Kontennya memang ringkas, tapi satu putaran time attack bisa menyedot satu jam tanpa terasa.",
      },
      { t: "h2", text: "2. 2048 — Raja Puzzle Angka" },
      {
        t: "p",
        text: "Sudah dibahas panjang lebar di artikel strategi kami, dan tetap wajib masuk daftar. Sempurna untuk sesi singkat: lima menit di antrean kasir pun berarti. Yang membuat 2048 abadi adalah rasanya yang “hampir bisa” — kamu selalu merasa satu keputusan lagi dari menang.",
      },
      { t: "h2", text: "3. Pac-Man — Labirin yang Tidak Pernah Tua" },
      {
        t: "p",
        text: "Hampir 50 tahun sejak rilis arcade-nya, Pac-Man masih sama menyenangkannya. Versi browser modern mempertahankan labirin klasik dengan kontrol yang jauh lebih nyaman. Ada sensasi khas saat membalik keadaan: dari diburu hantu menjadi pemburu hantu setelah menelan pil kekuatan.",
      },
      { t: "h2", text: "4. Floppy Bird — Sederhana tapi Menyiksa" },
      {
        t: "p",
        text: "Satu tombol. Satu kepakan. Jutaan rasa frustrasi. Floppy Bird adalah bukti bahwa game tidak butuh grafik mewah untuk diingat — ia butuh satu mekanik yang menusuk harga diri. Skor 15 saja layak dipamerkan di grup chat.",
      },
      { t: "h2", text: "5. Catur TV — Nonton Grandmaster Bertarung Live" },
      {
        t: "p",
        text: "Bukan untuk dimainkan, tapi untuk ditonton — dan justru itu nilainya. Kamu bisa melihat partai pemain top dunia secara real-time, lengkap dengan papan yang bisa dibolak-balik. Cara terbaik belajar catur tanpa merasa sedang belajar.",
      },
      { t: "h2", text: "6. Hextris — Tetris yang Berputar" },
      {
        t: "p",
        text: "Bayangkan Tetris, tapi papanmu heksagon yang terus berputar dan balok datang dari enam sisi. Hextris memaksa otak bekerja dengan cara baru: tidak ada “baris bawah” untuk diselamatkan, hanya keseimbangan melingkar. Level awalnya menipu — level 10 ke atas benar-benar ujian.",
      },
      { t: "h2", text: "7. Snake — Nostalgia Murni" },
      {
        t: "p",
        text: "Untuk menutup daftar, sesuatu yang tidak pernah gagal: ular klasik. Aturannya sama persis dengan yang kamu mainkan di Nokia 3310 — makan apel, tumbuh panjang, jangan gigit diri sendiri. Kadang game terbaik adalah game yang sudah kamu kenal seumur hidup.",
      },
      {
        t: "tip",
        title: "Dari tim GameCanzi",
        text: "Semua game di atas bisa dibuka langsung dari halaman utama kami. Tekan tombol Acak kalau bingung memilih — biarkan dadu yang memutuskan akhir pekanmu.",
      },
    ],
  },
  {
    slug: "teknik-dasar-pacman-bersihkan-labirin",
    title: "Teknik Dasar Pac-Man: Bersihkan Labirin Tanpa Ketangkap Hantu",
    excerpt:
      "Blinky, Pinky, Inky, dan Clyde punya kepribadian masing-masing. Kenali pola mereka dan labirin berubah dari horor jadi ladang skor.",
    cat: "Panduan",
    date: "17 Feb 2026",
    readMin: 7,
    author: "Rizky Ramadhan",
    role: "Editor GameCanzi",
    tags: ["pacman", "arcade", "pola hantu", "panduan"],
    relatedGames: ["pacman-canvas", "snake-classic", "free-invaders"],
    art: { bg: "#1B1464", bg2: "#150F50", ink: "#0B0930", accent: "#FFE600", pop: "#FF6B9E", motif: "ghost", pattern: "dots" },
    body: [
      {
        t: "p",
        text: "Pac-Man terlihat seperti game kejar-kejaran acak, padahal sebaliknya: ini game pola. Sejak 1980, para peneliti dan pemain hardcore telah membedah perilaku keempat hantu sampai ke level kode. Hasilnya? Pac-Man bisa “diselesaikan” — bahkan ada pemain yang menamatkan satu permainan sempurna tanpa kehilangan satu nyawa pun.",
      },
      { t: "h2", text: "Kenali Empat Kepribadian Hantu" },
      {
        t: "p",
        text: "Setiap hantu diprogram dengan target berbeda. Memahami ini adalah separuh dari seluruh permainan.",
      },
      {
        t: "list",
        items: [
          "Blinky (merah): pengejar murni. Selalu menargetkan posisi Pac-Man saat ini — paling agresif dan paling mudah diprediksi",
          "Pinky (merah muda): penyergap. Menargetkan 4 kotak DI DEPAN arah gerakmu, jadi jangan berlari lurus ke arahnya",
          "Inky (biru): si tidak terduga. Targetnya dihitung dari posisi Blinky dan Pac-Man sekaligus",
          "Clyde (oranye): si pemalu. Mengejar saat jauh, tapi kabur ke sudutnya saat mendekat",
        ],
      },
      {
        t: "tip",
        title: "Aturan emas",
        text: "Saat hantu menjadi biru (mode frighten), urutannya penting: makan hantu yang paling jauh lebih dulu? Salah — makan yang paling DEKAT dulu, karena semua hantu akan kembali ke pusat dan kamu punya waktu lebih untuk menjauh.",
      },
      { t: "h2", text: "Rute Efisien: Jangan Ambil Pil Acak" },
      {
        t: "p",
        text: "Pemula cenderung menyambar pil di mana pun mereka berada, menciptakan jalur bolong-bolong yang memaksa mereka melewati area berbahaya berulang kali. Pemain bagus menjalankan “rute sapu”: satu jalur memutar yang konsisten mengambil semua pil dengan gerakan minimum. Saat rutenya sudah hafal di kepala, perhatianmu bisa fokus penuh ke posisi hantu.",
      },
      { t: "h2", text: "Manajemen Pil Kekuatan" },
      {
        t: "p",
        text: "Empat pil besar di sudut labirin adalah senjatamu — tapi jangan asal telan. Simpan pil untuk dua situasi: saat hantu mengepung jalurmu, atau saat kamu ingin “membersihkan” area yang padat hantu. Di level awal, durasi frighten cukup lama untuk memakan semua hantu; di level tinggi, pil lebih berfungsi sebagai obat penenang untuk kabur.",
      },
      { t: "h2", text: "Level Naik, Otak Panas" },
      {
        t: "p",
        text: "Setelah beberapa level, durasi mode frighten memendek dan kecepatan hantu menyamai Pac-Man. Di titik ini, kemenangan bukan lagi soal pola hafalan, tapi improvisasi: membaca gerakan Clyde yang plin-plan, memanfaatkan terowongan samping (hantu melambat di sana!), dan yang terpenting — tetap tenang. Panik adalah hantu kelima yang tidak terlihat.",
      },
    ],
  },
  {
    slug: "kenapa-game-retro-tidak-pernah-mati",
    title: "Kenapa Game Retro Tidak Pernah Mati: Dari Warnet sampai Emulator",
    excerpt:
      "Grafik makin realistis, tapi jutaan orang tetap kembali ke piksel. Ini soal memori, keterbatasan yang kreatif, dan warung internet di ujung jalan.",
    cat: "Kisah",
    date: "25 Feb 2026",
    readMin: 8,
    author: "Salsa Putri",
    role: "Kontributor GameCanzi",
    tags: ["retro", "warnet", "nostalgia", "sejarah gaming"],
    relatedGames: ["snake-classic", "pacman-canvas", "free-invaders", "t-rex-runner"],
    art: { bg: "#123524", bg2: "#0D281B", ink: "#071A10", accent: "#9BF870", pop: "#FF6B5E", motif: "invader", pattern: "dots" },
    body: [
      {
        t: "p",
        text: "Tahun 2026, game bisa menampilkan pori-pori kulit dan pantulan cahaya di genangan hujan. Tapi di saat yang sama, jutaan orang membuka tab browser untuk memutar-mutar ular piksel dan menembak alien kotak-kotak. Kontradiksi? Tidak juga. Nostalgia adalah fitur, bukan bug — dan game retro punya tiga kekuatan yang tidak bisa dibeli oleh grafik miliaran poligon.",
      },
      { t: "h2", text: "Kekuatan Pertama: Memori yang Menempel" },
      {
        t: "p",
        text: "Untuk generasi yang tumbuh di era 2000-an Indonesia, Snake bukan sekadar game — ia adalah HP Nokia 3310 milik ayah, adalah antrean rental PS, adalah warnet dengan tarif tiga ribu rupiah per jam. Memainkan ulang game-game itu mengaktifkan memori yang lebih dalam dari sekadar hiburan: suara tombol keypad, bau mie instan warnet, teman sebangku yang ikut menonton layar. Game modern memberi pengalaman; game retro mengembalikan waktu.",
      },
      { t: "h2", text: "Kekuatan Kedua: Keterbatasan yang Melahirkan Kreativitas" },
      {
        t: "p",
        text: "Developer era arcade bekerja dengan memori yang lebih kecil dari satu foto selfie sekarang. Hasilnya? Setiap piksel harus berarti. Pac-Man harus bisa dibaca dari seberang ruangan arcade yang ramai. Kontrol Space Invaders harus sesederhana mungkin karena koin terus berjalan. Keterbatasan memaksa desain yang murni — dan desain yang murni ternyata tidak punya tanggal kedaluwarsa.",
      },
      {
        t: "tip",
        title: "Tahukah kamu?",
        text: "Seluruh game Space Invaders (1978) berjalan di prosesor 2 MHz dengan RAM sekitar 1 KB. Halaman web yang sedang kamu baca sekarang kemungkinan 100 kali lebih besar.",
      },
      { t: "h2", text: "Kekuatan Ketiga: Bisa Dimainkan dalam 30 Detik" },
      {
        t: "p",
        text: "Game modern meminta komitmen: unduh 80 GB, buat akun, tonton tutorial 20 menit, pahami battle pass. Game retro meminta satu hal: satu nyali untuk menekan tombol mulai. Sesi permainannya pendek, hukumannya jelas, dan “sekali lagi” terjadi secara alami. Di dunia dengan rentang perhatian yang menyusut, format arcade justru menjadi format paling modern.",
      },
      { t: "h2", text: "Warnet: Universitas Gaming Pertama Kita" },
      {
        t: "p",
        text: "Tidak adil membahas retro gaming Indonesia tanpa menyebut warnet. Di bilik-bilik sempit itulah Counter Strike, Point Blank, dan Ragnarok menjadi bahasa pergaulan. Banyak gamer profesional Indonesia hari ini memulai dari warnet yang sama — tempat waktu terasa lambat dan kuota terasa mahal. Sebagian warnet memang sudah tutup, tapi budaya “mabar” yang mereka ciptakan hidup terus sampai sekarang.",
      },
      { t: "h2", text: "Retro Hari Ini: Hidup di Browser" },
      {
        t: "p",
        text: "Bagian terbaiknya: kamu tidak butuh konsol tua atau emulator ribet. Hampir semua klasik legendaris kini hidup kembali sebagai game browser — Snake, Pac-Man, Space Invaders, sampai dinosaurus Chrome yang lahir sebagai penghormatan era piksel. Buka, main, tutup. Persis seperti memasukkan koin ke mesin arcade, tanpa koinnya.",
      },
    ],
  },
  {
    slug: "taktik-catur-dasar-untuk-pemula",
    title: "5 Taktik Catur Dasar yang Wajib Dikuasai Pemula",
    excerpt:
      "Garpu, paku, tusuk, serangan penemuan, dan skakmat satu langkah. Kuasai lima pola ini dan ratingmu akan bergerak naik.",
    cat: "Panduan",
    date: "5 Mar 2026",
    readMin: 6,
    author: "Bagas Wira",
    role: "Penulis GameCanzi",
    tags: ["catur", "taktik", "pemula", "lichess"],
    relatedGames: ["lichess-taktik", "lichess-tv"],
    art: { bg: "#5D4037", bg2: "#4E352E", ink: "#2C1E19", accent: "#FFE0B2", motif: "rook", pattern: "stripes" },
    body: [
      {
        t: "p",
        text: "Grandmaster legendaris sering ditanya: “Apa rahasia catur?” Jawaban mereka hampir selalu sama: taktik, taktik, taktik. Pemain di level pemula sampai menengah kalah bukan karena strategi besar, tapi karena melewatkan pola taktik yang muncul berulang kali. Berikut lima pola yang paling sering muncul — dan paling sering dilewatkan.",
      },
      { t: "h2", text: "1. Garpu (Fork)" },
      {
        t: "p",
        text: "Satu bidak menyerang dua target sekaligus; lawan hanya bisa menyelamatkan satu. Kuda adalah raja garpu karena gerakannya yang unik sulit diblok, tapi pion, benteng, bahkan menteri juga bisa melakukannya. Kunci menemukan garpu: cari dua bidak lawan yang berada di kotak berwarna sama untuk kuda.",
      },
      { t: "h2", text: "2. Paku (Pin)" },
      {
        t: "p",
        text: "Bidak tidak bisa bergerak karena akan mengekspos bidak yang lebih berharga di belakangnya — biasanya raja atau menteri. Paku absolut (yang melibatkan raja) membuat bidak benar-benar tidak boleh bergerak secara aturan. Setelah memaku, serang bidak yang terpaku dengan bidak tambahan; ia tidak bisa kabur.",
      },
      { t: "h2", text: "3. Tusuk (Skewer)" },
      {
        t: "p",
        text: "Kebalikan paku: bidak berharga di depan terpaksa menyingkir, dan bidak di belakangnya yang jadi korban. Tusuk adalah senjata khas benteng dan gajah di permainan akhir, saat papan mulai kosong dan garis-garis serangan terbuka lebar.",
      },
      { t: "h2", text: "4. Serangan Penemuan (Discovered Attack)" },
      {
        t: "p",
        text: "Bidak yang bergeser membuka jalan serangan bidak lain di belakangnya. Versi paling ganas adalah skak penemuan: bidak yang bergeser menyerang sambil membuka skak dari bidak lain — lawan wajib menanggapi skak, sementara bidak yang bergeser bebas memakan apa pun. Sering kali berujung materi hilang besar-besaran.",
      },
      { t: "h2", text: "5. Skakmat dalam Satu (Mate in One)" },
      {
        t: "p",
        text: "Terdengar sepele, tapi melewatkan skakmat satu langkah adalah dosa terbesar pemula — terutama saat posisi terlihat kalah. Selalu pindai papan sebelum menyerah pada posisi buruk: kadang lawan yang unggul materi justru lengah meninggalkan rajanya tanpa pelindung.",
      },
      {
        t: "tip",
        title: "Cara berlatih",
        text: "Buka halaman Taktik Catur di GameCanzi dan kerjakan 10 puzzle setiap hari. Lima belas menit sehari lebih ampuh daripada tiga jam seminggu sekali — otak belajar pola lewat pengulangan yang sering, bukan sesi maraton.",
      },
    ],
  },
  {
    slug: "cara-main-floppy-bird-skor-tinggi",
    title: "Cara Main Floppy Bird: 7 Trik Skor Tinggi yang Jarang Dibocorkan",
    excerpt:
      "Skor 5 saja sudah bikin bangga? Naikkan standarmu. Ritme, zona aman, dan trik mental untuk menaklukkan burung paling menyebalkan ini.",
    cat: "Tips",
    date: "14 Mar 2026",
    readMin: 5,
    author: "Salsa Putri",
    role: "Kontributor GameCanzi",
    tags: ["flappy bird", "skor tinggi", "tips", "kasual"],
    relatedGames: ["floppy-bird", "clumsy-bird", "t-rex-runner"],
    art: { bg: "#70C5CE", bg2: "#5FB4BE", ink: "#17323B", accent: "#FFDE59", pop: "#7BE0AD", motif: "bird", pattern: "zig" },
    body: [
      {
        t: "p",
        text: "Floppy Bird tidak punya power-up, tidak punya level rahasia, tidak punya cerita. Hanya burung, pipa, dan gravitasi. Justru karena itulah ia brutal: 100% skill, 0% alasan. Setelah ratusan kali menabrak pipa (iya, kami hitung), berikut trik yang benar-benar menaikkan skor — bukan mitos yang beredar di forum.",
      },
      { t: "h2", text: "1. Temukan Ritme, Bukan Refleks" },
      {
        t: "p",
        text: "Kesalahan terbesar pemula adalah mengetuk secara reaktif — burung turun, panik, ketuk bertubi-tubi. Pemain dengan skor dua digit ke atas mengetuk dengan ritme konstan, seperti metronom. Jarak antar pipa seragam, jadi satu ketukan per detik dengan ketinggian stabil akan membawamu lebih jauh daripada refleks sehebat apa pun.",
      },
      { t: "h2", text: "2. Mengambang di Zona Tengah" },
      {
        t: "p",
        text: "Jaga burung di sekitar sepertiga bawah layar. Terlalu tinggi berarti jarak jatuh ke pipa berikutnya terlalu jauh; terlalu rendah berarti tidak ada ruang reaksi. Zona tengah-bawah memberi waktu maksimal untuk menilai posisi celah pipa berikutnya.",
      },
      { t: "h2", text: "3. Lihat ke Depan, Jangan ke Burung" },
      {
        t: "p",
        text: "Sama seperti menyetir: tatap jalan, bukan kap mobil. Fokuskan pandangan ke pipa yang AKAN datang, bukan pipa yang sedang kamu lewati. Otakmu akan mengoreksi ketinggian secara otomatis — ini trik yang sama yang dipakai pemain T-Rex Runner dan game endless runner lainnya.",
      },
      { t: "h2", text: "4. Terima Celah Sempit, Hindari Panik Ganda" },
      {
        t: "p",
        text: "Dua pipa dengan celah yang berubah drastis adalah pembunuh nomor satu. Strategi terbaik: masuk celah sedini mungkin di sisi atas, lalu biarkan gravitasi menurunkanmu keluar. Jangan pernah mengoreksi dua kali dalam satu celah — setiap ketukan tambahan adalah peluang menabrak sudut pipa.",
      },
      { t: "h2", text: "5. Aturan 10 Detik Pertama" },
      {
        t: "p",
        text: "Sebagian besar game berakhir di lima pipa pertama, saat pemain belum “panas”. Beri dirimu ritual pembuka: tiga ketukan pelan di awal untuk mengkalibrasi rasa gravitasi hari itu. Ya, gravitasi “terasa” berbeda tergantung mood dan kecepatan jarimu — kalibrasi itu nyata.",
      },
      { t: "h2", text: "6. Suara ON" },
      {
        t: "p",
        text: "Terdengar sepele, tapi efek suara kepakan adalah metronom gratis. Pemain yang bermain dengan suara cenderung lebih konsisten ritmenya dibanding yang main hening. Pakai earphone kalau tidak mau mengganggu sebelah.",
      },
      { t: "h2", text: "7. Berhenti Saat Marah" },
      {
        t: "p",
        text: "Floppy Bird dirancang untuk membuatmu marah — dan kemarahan menurunkan presisi lebih dari faktor apa pun. Aturan dari para pemain skor 50+: dua kali mati beruntun dengan cara bodoh, istirahat dua menit. Skor tinggimu akan berterima kasih.",
      },
      {
        t: "tip",
        title: "Target realistis",
        text: "Skor 10 = sudah lebih baik dari setengah pemain. Skor 25 = layak dipamerkan. Skor 50 = kamu resmi manusia terpilih. Berapa pun skormu, tab GameCanzi selalu terbuka untuk balas dendam.",
      },
    ],
  },
];

export const getArticle = (slug: string): Article | undefined => ARTICLES.find((a) => a.slug === slug);
