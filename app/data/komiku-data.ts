// Static data from Komiku for fallback when scraping fails
// This data is periodically refreshed from komiku.id

export interface KomikuManhwaStatic {
    id: string;
    title: string;
    cover: string;
    url: string;
    latestChapter: string;
    type: string;
}

// Cover URL pattern from Komiku CDN
const getCoverUrl = (id: string) => `https://komiku.id/wp-content/uploads/mangacover/${id}.jpg`;

// Popular Manhwa from Komiku
export const popularManhwaData: KomikuManhwaStatic[] = [
    {
        id: 'solo-leveling-id',
        title: 'Solo Leveling',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2021/06/Komik-Solo-Leveling.jpg',
        url: 'https://komiku.id/manga/solo-leveling-id/',
        latestChapter: 'Chapter 180',
        type: 'Manhwa'
    },
    {
        id: 'eleceed',
        title: 'Eleceed',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2020/01/Eleceed-1.jpg',
        url: 'https://komiku.id/manga/eleceed/',
        latestChapter: 'Chapter 388',
        type: 'Manhwa'
    },
    {
        id: 'leveling-with-the-gods',
        title: 'Leveling With the Gods',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2022/09/Leveling-With-the-Gods.jpg',
        url: 'https://komiku.id/manga/leveling-with-the-gods/',
        latestChapter: 'Chapter 159',
        type: 'Manhwa'
    },
    {
        id: 'villain-to-kill',
        title: 'Villain To Kill',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2021/05/Villain-to-Kill.jpg',
        url: 'https://komiku.id/manga/villain-to-kill/',
        latestChapter: 'Chapter 221',
        type: 'Manhwa'
    },
    {
        id: 'return-of-the-apocalypse-class-death-knight',
        title: 'Return Of The Apocalypse-Class Death Knight',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/04/Return-Of-The-Apocalypse-Class-Death-Knight.jpg',
        url: 'https://komiku.id/manga/return-of-the-apocalypse-class-death-knight/',
        latestChapter: 'Chapter 56',
        type: 'Manhwa'
    },
    {
        id: 'the-regressed-mercenarys-machinations',
        title: "The Regressed Mercenary's Machinations",
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2023/10/The-Regressed-Mercenarys-Machinations.jpg',
        url: 'https://komiku.id/manga/the-regressed-mercenarys-machinations/',
        latestChapter: 'Chapter 75',
        type: 'Manhwa'
    },
    {
        id: 'the-counts-youngest-son-is-a-player',
        title: "The Count's Youngest Son Is A Player!",
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2023/05/The-Counts-Youngest-Son-Is-A-Player.jpg',
        url: 'https://komiku.id/manga/the-counts-youngest-son-is-a-player/',
        latestChapter: 'Chapter 143',
        type: 'Manhwa'
    },
    {
        id: 'genius-martial-arts-trainer',
        title: 'Genius Martial Arts Trainer',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2023/06/Genius-Martial-Arts-Trainer.jpg',
        url: 'https://komiku.id/manga/genius-martial-arts-trainer/',
        latestChapter: 'Chapter 99',
        type: 'Manhwa'
    },
    {
        id: 'the-investor-who-sees-the-future',
        title: 'The Investor Who Sees The Future',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/01/The-Investor-Who-Sees-The-Future.jpg',
        url: 'https://komiku.id/manga/the-investor-who-sees-the-future/',
        latestChapter: 'Chapter 79',
        type: 'Manhwa'
    },
    {
        id: 'myst-might-mayhem-legend-of-heavenly-chaos-demon',
        title: 'Myst, Might, Mayhem (Legend Of Heavenly Chaos Demon)',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2023/10/Myst-Might-Mayhem.jpg',
        url: 'https://komiku.id/manga/myst-might-mayhem-legend-of-heavenly-chaos-demon/',
        latestChapter: 'Chapter 104',
        type: 'Manhwa'
    }
];

// Latest Updated Manhwa from Komiku
export const latestManhwaData: KomikuManhwaStatic[] = [
    {
        id: 'infinite-mage',
        title: 'Infinite Mage',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2023/08/Infinite-Mage.jpg',
        url: 'https://komiku.id/manga/infinite-mage/',
        latestChapter: 'Chapter 100',
        type: 'Manhwa'
    },
    {
        id: 'the-sword-master-who-travels-through-time',
        title: 'The Sword Master Who Travels Through Time',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/10/The-Sword-Master-Who-Travels-Through-Time.jpg',
        url: 'https://komiku.id/manga/the-sword-master-who-travels-through-time/',
        latestChapter: 'Chapter 29',
        type: 'Manhwa'
    },
    {
        id: 'the-wandering-knights-survival-manual',
        title: "The Wandering Knight's Survival Manual",
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/10/The-Wandering-Knights-Survival-Manual.jpg',
        url: 'https://komiku.id/manga/the-wandering-knights-survival-manual/',
        latestChapter: 'Chapter 23',
        type: 'Manhwa'
    },
    {
        id: 'overlord-of-sichuan',
        title: 'Overlord Of Sichuan',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/12/Overlord-Of-Sichuan.jpg',
        url: 'https://komiku.id/manga/overlord-of-sichuan/',
        latestChapter: 'Chapter 11',
        type: 'Manhwa'
    },
    {
        id: 'supreme-academy-genius',
        title: 'Supreme Academy Genius',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/11/Supreme-Academy-Genius.jpg',
        url: 'https://komiku.id/manga/supreme-academy-genius/',
        latestChapter: 'Chapter 23',
        type: 'Manhwa'
    },
    {
        id: 'war-of-corpses',
        title: 'War of Corpses',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/10/War-of-Corpses.jpg',
        url: 'https://komiku.id/manga/war-of-corpses/',
        latestChapter: 'Chapter 31',
        type: 'Manhwa'
    },
    {
        id: 'virus-girlfriend',
        title: 'Virus Girlfriend',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2020/06/Virus-Girlfriend.jpg',
        url: 'https://komiku.id/manga/virus-girlfriend/',
        latestChapter: 'Chapter 372',
        type: 'Manhua'
    },
    {
        id: 'domestication-of-divine-beasts-at-the-beginning',
        title: 'Domestication of Divine Beasts at the Beginning',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/06/Domestication-of-Divine-Beasts-at-the-Beginning.jpg',
        url: 'https://komiku.id/manga/domestication-of-divine-beasts-at-the-beginning/',
        latestChapter: 'Chapter 56',
        type: 'Manhua'
    },
    {
        id: 'overlord-of-insects',
        title: 'Overlord of Insects',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/05/Overlord-of-Insects.jpg',
        url: 'https://komiku.id/manga/overlord-of-insects/',
        latestChapter: 'Chapter 88',
        type: 'Manhua'
    },
    {
        id: 'unfortunately-inherited-grandpa-wardrobe-and-female-ghost',
        title: 'Unfortunately Inherited Grandpa Wardrobe and Female Ghost',
        cover: 'https://i0.wp.com/komiku.id/wp-content/uploads/2024/11/Unfortunately-Inherited-Grandpa-Wardrobe-and-Female-Ghost.jpg',
        url: 'https://komiku.id/manga/unfortunately-inherited-grandpa-wardrobe-and-female-ghost/',
        latestChapter: 'Chapter 18',
        type: 'Manhwa'
    }
];
