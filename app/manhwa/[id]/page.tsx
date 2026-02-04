'use client';

import { use, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { KomikuManhwaDetail, getManhwaDetail } from '../../lib/komiku';
import { useBookmarks } from '../../hooks/useBookmarks';
import { useReadingHistory } from '../../hooks/useReadingHistory';

interface Props {
    params: Promise<{ id: string }>;
}

export default function ManhwaDetailPage({ params }: Props) {
    const { id } = use(params);
    const [manhwa, setManhwa] = useState<KomikuManhwaDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();
    const { isRead, getLastReadChapter } = useReadingHistory();

    const bookmarked = isBookmarked(id);
    const lastRead = getLastReadChapter(id);

    useEffect(() => {
        async function loadDetail() {
            try {
                setIsLoading(true);
                setError(null);
                const detail = await getManhwaDetail(id);
                setManhwa(detail);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load manhwa');
            } finally {
                setIsLoading(false);
            }
        }

        loadDetail();
    }, [id]);

    const handleBookmarkToggle = () => {
        if (!manhwa) return;

        if (bookmarked) {
            removeBookmark(id);
        } else {
            addBookmark(id);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (error || !manhwa) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <div className="text-xl text-accent">⚠️ {error || 'Manhwa tidak ditemukan'}</div>
                <Link href="/" className="btn-primary">
                    Kembali
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            {/* Hero Banner */}
            <div className="relative h-64 sm:h-80 overflow-hidden">
                {manhwa.cover && (
                    <Image
                        src={manhwa.cover}
                        alt={manhwa.title}
                        fill
                        className="object-cover blur-sm opacity-30"
                        unoptimized
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />

                {/* Back Button */}
                <Link
                    href="/"
                    className="absolute top-4 left-4 z-10 p-2 rounded-full bg-card-bg/50 backdrop-blur-sm border border-border hover:bg-card-hover transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 010-1.06l7.5-7.5a.75.75 0 111.06 1.06L9.31 12l6.97 6.97a.75.75 0 11-1.06 1.06l-7.5-7.5z" clipRule="evenodd" />
                    </svg>
                </Link>
            </div>

            <main className="max-w-5xl mx-auto px-4 -mt-40 relative z-10">
                <div className="flex flex-col sm:flex-row gap-6">
                    {/* Cover */}
                    <div className="shrink-0 w-48 sm:w-56 mx-auto sm:mx-0">
                        <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border border-border">
                            {manhwa.cover ? (
                                <Image
                                    src={manhwa.cover}
                                    alt={manhwa.title}
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            ) : (
                                <div className="w-full h-full bg-card-bg flex items-center justify-center text-muted">
                                    No Cover
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                        <h1 className="text-2xl sm:text-3xl font-bold mb-3">{manhwa.title}</h1>

                        {/* Genres */}
                        <div className="flex flex-wrap gap-2 mb-4">
                            {manhwa.genres.map(genre => (
                                <span key={genre} className="badge badge-primary">
                                    {genre}
                                </span>
                            ))}
                        </div>

                        {/* Meta */}
                        <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                            <div>
                                <span className="text-muted">Status:</span>
                                <span className={`ml-2 ${manhwa.status === 'Completed' ? 'text-success' : 'text-primary'}`}>
                                    {manhwa.status}
                                </span>
                            </div>
                            <div>
                                <span className="text-muted">Author:</span>
                                <span className="ml-2">{manhwa.author}</span>
                            </div>
                            <div>
                                <span className="text-muted">Total Chapter:</span>
                                <span className="ml-2">{manhwa.chapters.length}</span>
                            </div>
                            {lastRead && (
                                <div>
                                    <span className="text-muted">Terakhir dibaca:</span>
                                    <span className="ml-2 text-success">Ch. {lastRead}</span>
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 mb-6">
                            {manhwa.chapters.length > 0 && (
                                <Link
                                    href={`/read?url=${encodeURIComponent(manhwa.chapters[manhwa.chapters.length - 1].url)}&manga=${id}`}
                                    className="btn-primary flex items-center gap-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                        <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                                    </svg>
                                    Mulai Baca
                                </Link>
                            )}

                            <button
                                onClick={handleBookmarkToggle}
                                className={`btn-secondary flex items-center gap-2 ${bookmarked ? 'border-accent text-accent' : ''}`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M6.32 2.577a49.255 49.255 0 0111.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 01-1.085.67L12 18.089l-7.165 3.583A.75.75 0 013.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93z" clipRule="evenodd" />
                                </svg>
                                {bookmarked ? 'Hapus Bookmark' : 'Bookmark'}
                            </button>
                        </div>

                        {/* Description */}
                        {manhwa.description && (
                            <div className="mb-6">
                                <h3 className="font-semibold mb-2">Sinopsis</h3>
                                <p className="text-muted text-sm leading-relaxed">{manhwa.description}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Chapter List */}
                <section className="mt-8 mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-1.5 h-8 bg-gradient-to-b from-primary to-secondary rounded-full" />
                        <h2 className="text-xl font-bold">Daftar Chapter</h2>
                    </div>

                    <div className="grid gap-2">
                        {manhwa.chapters.map((chapter, index) => {
                            const chapterIsRead = isRead(id, chapter.number);
                            const chapterUrl = chapter.url || '';

                            return (
                                <Link
                                    key={`${index}-${chapter.title}`}
                                    href={chapterUrl ? `/read?url=${encodeURIComponent(chapterUrl)}&manga=${id}&ch=${chapter.number}` : '#'}
                                    className={`block p-4 rounded-xl transition-all ${chapterIsRead
                                        ? 'chapter-read'
                                        : 'chapter-unread hover:bg-card-hover'
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className={chapterIsRead ? 'text-muted' : 'text-foreground'}>
                                            {chapter.title}
                                        </span>
                                        {chapterIsRead && (
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-success">
                                                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            </main>
        </div>
    );
}
