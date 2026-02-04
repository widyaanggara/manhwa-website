import { NextRequest, NextResponse } from 'next/server';
import * as cheerio from 'cheerio';
import { popularManhwaData, latestManhwaData } from '../../data/komiku-data';

const KOMIKU_BASE_URL = 'https://komiku.id';

// Helper to fetch and parse HTML
async function fetchHTML(url: string): Promise<cheerio.CheerioAPI> {
    const response = await fetch(url, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
        },
        next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch ${url}: ${response.status}`);
    }

    const html = await response.text();
    return cheerio.load(html);
}

// Helper to extract cover image from various attributes
function extractCoverUrl($img: cheerio.Cheerio<cheerio.Element>): string {
    // Komiku uses lazy loading - the real image is in data-src
    // The src attribute contains a lazy placeholder
    const dataSrc = $img.attr('data-src') || '';
    const src = $img.attr('src') || '';
    const dataLazySrc = $img.attr('data-lazy-src') || '';
    const dataOriginal = $img.attr('data-original') || '';

    // Prefer data-src as it contains the actual image for lazy-loaded images
    // Skip if it's just the lazy placeholder
    if (dataSrc && !dataSrc.includes('lazy.jpg')) {
        return dataSrc;
    }
    if (dataLazySrc && !dataLazySrc.includes('lazy.jpg')) {
        return dataLazySrc;
    }
    if (dataOriginal && !dataOriginal.includes('lazy.jpg')) {
        return dataOriginal;
    }
    // Use src only if it's not a lazy placeholder
    if (src && !src.includes('lazy.jpg')) {
        return src;
    }
    return '';
}

// Get popular manhwa list from homepage with better cover scraping
async function getPopularManhwa() {
    const $ = await fetchHTML(`${KOMIKU_BASE_URL}/`);

    const manhwaList: Array<{
        id: string;
        title: string;
        cover: string;
        url: string;
        latestChapter: string;
        type: string;
    }> = [];

    // Look for manga items in different section structures
    // Try .bge elements first (main content items)
    $('.bge').each((_, element) => {
        const $el = $(element);
        const $link = $el.find('a[href*="/manga/"]').first();
        const url = $link.attr('href') || '';

        if (!url.includes('/manga/')) return;

        const id = url.replace(/.*\/manga\//, '').replace(/\/$/, '');
        if (!id || manhwaList.some(m => m.id === id)) return;

        // Get title
        const title = $el.find('h3').text().trim() ||
            $el.find('.kan h3').text().trim() ||
            $link.attr('title') || '';

        // Get cover - try multiple selectors
        const $img = $el.find('img').first();
        let cover = extractCoverUrl($img);

        // Get chapter info
        const latestChapter = $el.find('.new, .tpe1_inf b').text().trim() || '';

        if (id && title && title.length > 1) {
            manhwaList.push({
                id,
                title: title.substring(0, 100),
                cover,
                url: url.startsWith('http') ? url : `${KOMIKU_BASE_URL}${url}`,
                latestChapter,
                type: 'Manhwa'
            });
        }
    });

    // If .bge didn't work, try other selectors
    if (manhwaList.length < 5) {
        // Try slider/featured items
        $('.slid, .sliders, .hot-list').find('a[href*="/manga/"]').each((_, element) => {
            const $el = $(element);
            const url = $el.attr('href') || '';

            if (!url.includes('/manga/')) return;

            const id = url.replace(/.*\/manga\//, '').replace(/\/$/, '');
            if (!id || manhwaList.some(m => m.id === id)) return;

            const $parent = $el.closest('.slid, .item, li');
            const title = $parent.find('h3, .title, span').first().text().trim() ||
                $el.attr('title') || '';

            const $img = $parent.find('img').first();
            const cover = extractCoverUrl($img);

            if (id && title && title.length > 1) {
                manhwaList.push({
                    id,
                    title: title.substring(0, 100),
                    cover,
                    url: url.startsWith('http') ? url : `${KOMIKU_BASE_URL}${url}`,
                    latestChapter: '',
                    type: 'Manhwa'
                });
            }
        });
    }

    // Return unique items, limited to 20, or fallback to static data
    if (manhwaList.length === 0) {
        return popularManhwaData;
    }
    return manhwaList.slice(0, 20);
}

// Get latest updated manhwa from homepage
async function getLatestManhwa() {
    const $ = await fetchHTML(`${KOMIKU_BASE_URL}/`);

    const manhwaList: Array<{
        id: string;
        title: string;
        cover: string;
        url: string;
        latestChapter: string;
        type: string;
    }> = [];

    // Get from "Baca Komik Terbaru" section or similar
    $('a[href*="/manga/"]').each((_, element) => {
        const $el = $(element);
        const url = $el.attr('href') || '';

        if (!url.includes('/manga/') || url.includes('/genre/')) return;

        const id = url.replace(/.*\/manga\//, '').replace(/\/$/, '');
        if (!id || manhwaList.some(m => m.id === id)) return;

        const title = $el.find('h3').text().trim() ||
            $el.text().trim().split('\n')[0] ||
            $el.attr('title') || '';

        const $img = $el.find('img').first();
        const cover = $img.attr('src') || $img.attr('data-src') || '';
        const latestChapter = $el.parent().find('.nw, .new, .epxs').text().trim() || '';

        if (id && title && title.length > 1) {
            manhwaList.push({
                id,
                title: title.substring(0, 100),
                cover,
                url: url.startsWith('http') ? url : `${KOMIKU_BASE_URL}${url}`,
                latestChapter,
                type: 'Manhwa'
            });
        }
    });

    // Get different items than popular by reversing and taking different slice, or fallback
    if (manhwaList.length === 0) {
        return latestManhwaData;
    }
    return manhwaList.slice(10, 30);
}

// Get manhwa detail
async function getManhwaDetail(mangaId: string) {
    const $ = await fetchHTML(`${KOMIKU_BASE_URL}/manga/${mangaId}/`);

    const title = $('h1').first().text().replace('Komik ', '').trim();
    const cover = $('.ims img').attr('src') || '';
    const description = $('#Sinopsis p').text().trim() || $('.desc').text().trim();

    // Get genres
    const genres: string[] = [];
    $('.genre a, .tpe1_inf a').each((_, el) => {
        const genre = $(el).text().trim();
        if (genre && !genre.includes('Chapter')) {
            genres.push(genre);
        }
    });

    // Get info
    const status = $('th:contains("Status")').next('td').text().trim() || 'Ongoing';
    const author = $('th:contains("Author")').next('td').text().trim() ||
        $('th:contains("Penulis")').next('td').text().trim() || 'Unknown';

    // Get chapters
    const chapters: Array<{ number: number; title: string; url: string }> = [];
    $('#Daftar_Chapter a, .eps_lst a').each((_, el) => {
        const $el = $(el);
        let chapterUrl = $el.attr('href') || '';
        const chapterTitle = $el.text().trim();

        // Make sure URL is absolute
        if (chapterUrl && !chapterUrl.startsWith('http')) {
            chapterUrl = `${KOMIKU_BASE_URL}${chapterUrl.startsWith('/') ? '' : '/'}${chapterUrl}`;
        }

        // Extract chapter number from title
        const match = chapterTitle.match(/Chapter\s*(\d+)/i);
        const chapterNumber = match ? parseInt(match[1]) : 0;

        if (chapterNumber > 0 && chapterUrl) {
            chapters.push({
                number: chapterNumber,
                title: chapterTitle,
                url: chapterUrl,
            });
        }
    });

    // Sort chapters by number (descending - newest first)
    chapters.sort((a, b) => b.number - a.number);

    return {
        id: mangaId,
        title,
        cover,
        description,
        genres,
        status,
        author,
        chapters,
    };
}

// Get chapter images
async function getChapterImages(chapterUrl: string) {
    const $ = await fetchHTML(chapterUrl);

    const images: string[] = [];

    // Try different selectors for chapter images
    $('#Baca_Komik img, .bc img, .wpm-content img').each((_, el) => {
        const src = $(el).attr('src') || $(el).attr('data-src') || '';
        if (src && !src.includes('logo') && !src.includes('banner')) {
            images.push(src);
        }
    });

    // Get navigation info
    const nextChapter = $('a:contains("Next"), a:contains("Berikutnya")').attr('href') || null;
    const prevChapter = $('a:contains("Prev"), a:contains("Sebelumnya")').attr('href') || null;
    const mangaUrl = $('a:contains("Daftar Chapter")').attr('href') || null;

    return {
        images,
        nextChapter,
        prevChapter,
        mangaUrl,
    };
}

// Search manhwa
async function searchManhwa(query: string) {
    const $ = await fetchHTML(`${KOMIKU_BASE_URL}/?s=${encodeURIComponent(query)}`);

    const results: Array<{
        id: string;
        title: string;
        cover: string;
        url: string;
        type: string;
    }> = [];

    $('.bge, .daftar .bge').each((_, element) => {
        const $el = $(element);
        const $link = $el.find('a').first();
        const url = $link.attr('href') || '';
        const id = url.replace(`${KOMIKU_BASE_URL}/manga/`, '').replace(/\/$/, '');
        const title = $el.find('h3').text().trim();
        const cover = $el.find('img').attr('src') || $el.find('img').attr('data-src') || '';
        const type = $el.find('.tip').text().trim() || 'Manga';

        if (id && title && url.includes('/manga/')) {
            results.push({ id, title, cover, url, type });
        }
    });

    return results;
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const id = searchParams.get('id');
    const query = searchParams.get('q');
    const chapterUrl = searchParams.get('chapterUrl');

    try {
        switch (action) {
            case 'popular':
                const popular = await getPopularManhwa();
                return NextResponse.json({ success: true, data: popular });

            case 'latest':
                const latest = await getLatestManhwa();
                return NextResponse.json({ success: true, data: latest });

            case 'detail':
                if (!id) {
                    return NextResponse.json({ success: false, error: 'Missing manga id' }, { status: 400 });
                }
                const detail = await getManhwaDetail(id);
                return NextResponse.json({ success: true, data: detail });

            case 'chapter':
                if (!chapterUrl) {
                    return NextResponse.json({ success: false, error: 'Missing chapter URL' }, { status: 400 });
                }
                const chapter = await getChapterImages(chapterUrl);
                return NextResponse.json({ success: true, data: chapter });

            case 'search':
                if (!query) {
                    return NextResponse.json({ success: false, error: 'Missing search query' }, { status: 400 });
                }
                const searchResults = await searchManhwa(query);
                return NextResponse.json({ success: true, data: searchResults });

            default:
                return NextResponse.json({
                    success: false,
                    error: 'Invalid action. Use: popular, latest, detail, chapter, or search'
                }, { status: 400 });
        }
    } catch (error) {
        console.error('Scraping error:', error);
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
