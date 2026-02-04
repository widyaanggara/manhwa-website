export interface Chapter {
  id: string;
  number: number;
  title: string;
  images: string[];
}

export interface Manhwa {
  id: string;
  title: string;
  cover: string;
  description: string;
  author: string;
  artist: string;
  status: 'Ongoing' | 'Completed';
  genres: string[];
  rating: number;
  chapters: Chapter[];
}

// Placeholder images using picsum.photos
const generateChapterImages = (manhwaId: string, chapterNum: number, count: number = 10): string[] => {
  return Array.from({ length: count }, (_, i) => 
    `https://picsum.photos/seed/${manhwaId}-ch${chapterNum}-${i}/800/1200`
  );
};

export const manhwaList: Manhwa[] = [
  {
    id: "solo-leveling",
    title: "Solo Leveling",
    cover: "https://picsum.photos/seed/solo-leveling/400/600",
    description: "Dalam dunia di mana pemburu dengan kekuatan ajaib harus melawan monster mematikan untuk melindungi umat manusia, Sung Jinwoo, seorang pemburu peringkat E yang lemah, berjuang untuk mencari nafkah. Suatu hari, setelah selamat dari dungeon yang sangat berbahaya, sebuah program misterius bernama Sistem memilihnya sebagai pemain tunggalnya.",
    author: "Chugong",
    artist: "DUBU (REDICE STUDIO)",
    status: "Completed",
    genres: ["Action", "Adventure", "Fantasy"],
    rating: 9.5,
    chapters: Array.from({ length: 20 }, (_, i) => ({
      id: `solo-leveling-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("solo-leveling", i + 1)
    }))
  },
  {
    id: "tower-of-god",
    title: "Tower of God",
    cover: "https://picsum.photos/seed/tower-of-god/400/600",
    description: "Apa yang kau inginkan? Uang dan kekayaan? Kehormatan dan kebanggaan? Otoritas dan kekuasaan? Balas dendam? Atau sesuatu yang melebihi semua itu? Apapun yang kau inginkan, ada di puncak menara.",
    author: "SIU",
    artist: "SIU",
    status: "Ongoing",
    genres: ["Action", "Adventure", "Fantasy", "Mystery"],
    rating: 9.2,
    chapters: Array.from({ length: 25 }, (_, i) => ({
      id: `tower-of-god-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("tower-of-god", i + 1)
    }))
  },
  {
    id: "the-beginning-after-the-end",
    title: "The Beginning After The End",
    cover: "https://picsum.photos/seed/tbate/400/600",
    description: "Raja Grey memiliki kekuatan, kekayaan, dan prestise yang tak tertandingi di dunia yang diatur oleh seni bela diri. Namun, kesendirian mengikat dengan kuat si raja yang diagungkan itu. Di bawah pancaran keagungan dan ketakutan, tersembunyilah cangkang pria kosong.",
    author: "TurtleMe",
    artist: "Fuyuki23",
    status: "Ongoing",
    genres: ["Action", "Adventure", "Fantasy", "Reincarnation"],
    rating: 9.4,
    chapters: Array.from({ length: 18 }, (_, i) => ({
      id: `tbate-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("tbate", i + 1)
    }))
  },
  {
    id: "omniscient-reader",
    title: "Omniscient Reader's Viewpoint",
    cover: "https://picsum.photos/seed/omniscient/400/600",
    description: "Dokja adalah satu-satunya pembaca yang menyelesaikan novel web 'Three Ways to Survive the Apocalypse'. Suatu hari, dunia novel menjadi kenyataan. Dengan pengetahuannya tentang masa depan, dia memulai perjalanannya untuk mengubah takdir.",
    author: "Sing Shong",
    artist: "Sleepy-C",
    status: "Ongoing",
    genres: ["Action", "Adventure", "Fantasy", "Psychological"],
    rating: 9.3,
    chapters: Array.from({ length: 22 }, (_, i) => ({
      id: `omniscient-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("omniscient", i + 1)
    }))
  },
  {
    id: "eleceed",
    title: "Eleceed",
    cover: "https://picsum.photos/seed/eleceed/400/600",
    description: "Jiwoo adalah seorang remaja yang memiliki kemampuan kecepatan super. Suatu hari, dia bertemu dengan kucing gemuk bernama Kayden, yang sebenarnya adalah salah satu awakener terkuat di dunia yang sedang menyembunyikan identitasnya.",
    author: "Son Jae Ho",
    artist: "ZHENA",
    status: "Ongoing",
    genres: ["Action", "Comedy", "Supernatural"],
    rating: 9.1,
    chapters: Array.from({ length: 15 }, (_, i) => ({
      id: `eleceed-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("eleceed", i + 1)
    }))
  },
  {
    id: "nano-machine",
    title: "Nano Machine",
    cover: "https://picsum.photos/seed/nano-machine/400/600",
    description: "Setelah diinjeksikan dengan nano machine oleh keturunannya dari masa depan, anak haram dari Lord Demonic Cult yang lemah, Cheon Yeo-woon, bangkit untuk menjadi penguasa terkuat dalam sejarah dunia murim.",
    author: "Guem-Gang-Bul-Gae",
    artist: "Golden-Cheese",
    status: "Ongoing",
    genres: ["Action", "Martial Arts", "Sci-Fi"],
    rating: 8.9,
    chapters: Array.from({ length: 20 }, (_, i) => ({
      id: `nano-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("nano-machine", i + 1)
    }))
  },
  {
    id: "return-of-mount-hua",
    title: "Return of the Mount Hua Sect",
    cover: "https://picsum.photos/seed/mount-hua/400/600",
    description: "Pendekar pedang terhebat dari Sekte Mount Hua. Salah satu dari 3 pendekar hebat. Pedang Plum Blossom, Chung Myung. Setelah pertarungan mematikan dengan Pemimpin Sekte Iblis, bersama dengan kematian Pemimpin Sekte Iblis, Chung Myung juga mencapai akhir hayatnya.",
    author: "Biga",
    artist: "LICO",
    status: "Ongoing",
    genres: ["Action", "Martial Arts", "Comedy", "Reincarnation"],
    rating: 9.0,
    chapters: Array.from({ length: 16 }, (_, i) => ({
      id: `mount-hua-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("mount-hua", i + 1)
    }))
  },
  {
    id: "windbreaker",
    title: "Windbreaker",
    cover: "https://picsum.photos/seed/windbreaker/400/600",
    description: "Jay adalah seorang siswa SMA yang penyendiri. Kemampuan sepedanya membuatnya masuk ke dalam kelompok balap sepeda jalanan yang disebut 'Hummingbird'. Di sana, dia mulai membuka dirinya kepada teman-teman barunya.",
    author: "Yongseok Jo",
    artist: "Yongseok Jo",
    status: "Ongoing",
    genres: ["Action", "Sports", "Slice of Life"],
    rating: 8.8,
    chapters: Array.from({ length: 14 }, (_, i) => ({
      id: `windbreaker-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("windbreaker", i + 1)
    }))
  },
  {
    id: "mercenary-enrollment",
    title: "Mercenary Enrollment",
    cover: "https://picsum.photos/seed/mercenary/400/600",
    description: "Yoo Ijin hilang dalam kecelakaan pesawat pada usia 8 tahun. 10 tahun kemudian, dia kembali ke Korea sebagai tentara bayaran terlatih. Sekarang dia harus belajar hidup normal sambil melindungi keluarga barunya.",
    author: "Rakyeon",
    artist: "YC",
    status: "Ongoing",
    genres: ["Action", "School Life", "Drama"],
    rating: 8.7,
    chapters: Array.from({ length: 17 }, (_, i) => ({
      id: `mercenary-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("mercenary", i + 1)
    }))
  },
  {
    id: "teenage-mercenary",
    title: "Teenage Mercenary",
    cover: "https://picsum.photos/seed/teenage-merc/400/600",
    description: "Ijin Yu kehilangan keluarganya dalam kecelakaan pesawat dan terdampar di negara yang dilanda perang. Setelah 10 tahun sebagai tentara bayaran, dia kembali ke Korea untuk bertemu kembali dengan kakek dan adiknya.",
    author: "Rakyeon",
    artist: "YC",
    status: "Ongoing",
    genres: ["Action", "School Life", "Drama"],
    rating: 8.6,
    chapters: Array.from({ length: 12 }, (_, i) => ({
      id: `teen-merc-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("teenage-merc", i + 1)
    }))
  },
  {
    id: "sword-sheath-child",
    title: "Sword Sheath's Child",
    cover: "https://picsum.photos/seed/sword-sheath/400/600",
    description: "Bira adalah seorang anak yang tidak bisa merasakan emosi. Dia dibesarkan sebagai senjata oleh sekte pedang terbesar. Ketika sekte itu dihancurkan, dia memulai perjalanannya untuk memahami apa artinya menjadi manusia.",
    author: "Hye Jin",
    artist: "Gyeong Tak",
    status: "Ongoing",
    genres: ["Action", "Martial Arts", "Drama"],
    rating: 8.5,
    chapters: Array.from({ length: 13 }, (_, i) => ({
      id: `sword-sheath-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("sword-sheath", i + 1)
    }))
  },
  {
    id: "doom-breaker",
    title: "Doom Breaker",
    cover: "https://picsum.photos/seed/doom-breaker/400/600",
    description: "Zephyr adalah pahlawan terakhir yang selamat dari kiamat. Ketika dia akan mati, dewi waktu memberinya kesempatan untuk kembali ke masa lalu dan mencegah kehancuran dunia.",
    author: "Blue-Deep",
    artist: "Cheong-Dam",
    status: "Ongoing",
    genres: ["Action", "Fantasy", "Time Travel"],
    rating: 8.8,
    chapters: Array.from({ length: 19 }, (_, i) => ({
      id: `doom-breaker-ch-${i + 1}`,
      number: i + 1,
      title: `Chapter ${i + 1}`,
      images: generateChapterImages("doom-breaker", i + 1)
    }))
  }
];

export function getManhwaById(id: string): Manhwa | undefined {
  return manhwaList.find(manhwa => manhwa.id === id);
}

export function getChapterByNumber(manhwaId: string, chapterNumber: number): Chapter | undefined {
  const manhwa = getManhwaById(manhwaId);
  return manhwa?.chapters.find(ch => ch.number === chapterNumber);
}

export function searchManhwa(query: string): Manhwa[] {
  const lowerQuery = query.toLowerCase();
  return manhwaList.filter(manhwa => 
    manhwa.title.toLowerCase().includes(lowerQuery) ||
    manhwa.author.toLowerCase().includes(lowerQuery) ||
    manhwa.genres.some(genre => genre.toLowerCase().includes(lowerQuery))
  );
}

export function filterByGenre(genre: string): Manhwa[] {
  return manhwaList.filter(manhwa => 
    manhwa.genres.some(g => g.toLowerCase() === genre.toLowerCase())
  );
}

export const allGenres = [...new Set(manhwaList.flatMap(m => m.genres))].sort();
