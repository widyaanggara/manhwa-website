// Types for Komiku API responses

export interface KomikuManhwa {
    id: string;
    title: string;
    cover: string;
    url: string;
    latestChapter?: string;
    type: string;
}

export interface KomikuManhwaDetail {
    id: string;
    title: string;
    cover: string;
    description: string;
    genres: string[];
    status: string;
    author: string;
    chapters: KomikuChapter[];
}

export interface KomikuChapter {
    number: number;
    title: string;
    url: string;
}

export interface KomikuChapterImages {
    images: string[];
    nextChapter: string | null;
    prevChapter: string | null;
    mangaUrl: string | null;
}

// API Functions

export async function getPopularManhwa(): Promise<KomikuManhwa[]> {
    const response = await fetch('/api/komiku?action=popular');
    const data = await response.json();

    if (!data.success) {
        throw new Error(data.error || 'Failed to fetch popular manhwa');
    }

    return data.data;
}

export async function getLatestManhwa(): Promise<KomikuManhwa[]> {
    const response = await fetch('/api/komiku?action=latest');
    const data = await response.json();

    if (!data.success) {
        throw new Error(data.error || 'Failed to fetch latest manhwa');
    }

    return data.data;
}

export async function getManhwaDetail(id: string): Promise<KomikuManhwaDetail> {
    const response = await fetch(`/api/komiku?action=detail&id=${encodeURIComponent(id)}`);
    const data = await response.json();

    if (!data.success) {
        throw new Error(data.error || 'Failed to fetch manhwa detail');
    }

    return data.data;
}

export async function getChapterImages(chapterUrl: string): Promise<KomikuChapterImages> {
    const response = await fetch(`/api/komiku?action=chapter&chapterUrl=${encodeURIComponent(chapterUrl)}`);
    const data = await response.json();

    if (!data.success) {
        throw new Error(data.error || 'Failed to fetch chapter images');
    }

    return data.data;
}

export async function searchManhwa(query: string): Promise<KomikuManhwa[]> {
    const response = await fetch(`/api/komiku?action=search&q=${encodeURIComponent(query)}`);
    const data = await response.json();

    if (!data.success) {
        throw new Error(data.error || 'Failed to search manhwa');
    }

    return data.data;
}
