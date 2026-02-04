'use client';

import { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { KomikuChapterImages, getChapterImages } from '../lib/komiku';
import { useReadingHistory } from '../hooks/useReadingHistory';

function ChapterReader() {
    const searchParams = useSearchParams();
    const chapterUrl = searchParams.get('url');
    const mangaId = searchParams.get('manga');
    const chapterNumber = searchParams.get('ch');

    const [chapterData, setChapterData] = useState<KomikuChapterImages | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showNav, setShowNav] = useState(true);

    const { markAsRead } = useReadingHistory();

    useEffect(() => {
        async function loadChapter() {
            if (!chapterUrl) {
                setError('No chapter URL provided');
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                setError(null);
                const data = await getChapterImages(chapterUrl);
                setChapterData(data);

                // Mark as read
                if (mangaId && chapterNumber) {
                    markAsRead(mangaId, parseInt(chapterNumber));
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load chapter');
            } finally {
                setIsLoading(false);
            }
        }

        loadChapter();
    }, [chapterUrl, mangaId, chapterNumber, markAsRead]);

    // Toggle nav on click
    const handleImageClick = () => {
        setShowNav(!showNav);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-muted">Memuat chapter...</p>
                </div>
            </div>
        );
    }

    if (error || !chapterData) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-black gap-4">
                <div className="text-xl text-accent">⚠️ {error || 'Chapter tidak ditemukan'}</div>
                <Link href="/" className="btn-primary">
                    Kembali ke Daftar
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black relative">
            {/* Top Navigation */}
            <div
                className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${showNav ? 'translate-y-0' : '-translate-y-full'
                    }`}
            >
                <div className="bg-background/90 backdrop-blur-sm border-b border-border">
                    <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
                        <Link
                            href={mangaId ? `/manhwa/${mangaId}` : '/'}
                            className="flex items-center gap-2 text-muted hover:text-foreground transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 010-1.06l7.5-7.5a.75.75 0 111.06 1.06L9.31 12l6.97 6.97a.75.75 0 11-1.06 1.06l-7.5-7.5z" clipRule="evenodd" />
                            </svg>
                            <span className="hidden sm:inline">Kembali</span>
                        </Link>

                        <div className="text-sm font-medium">
                            Chapter {chapterNumber || '?'}
                        </div>

                        <div className="text-sm text-muted">
                            {chapterData.images.length} halaman
                        </div>
                    </div>
                </div>
            </div>

            {/* Images */}
            <div className="max-w-4xl mx-auto" onClick={handleImageClick}>
                {chapterData.images.length > 0 ? (
                    chapterData.images.map((src, index) => (
                        <div key={index} className="relative w-full">
                            <Image
                                src={src}
                                alt={`Page ${index + 1}`}
                                width={800}
                                height={1200}
                                className="w-full h-auto"
                                unoptimized
                            />
                        </div>
                    ))
                ) : (
                    <div className="min-h-screen flex items-center justify-center text-muted">
                        Tidak ada gambar ditemukan
                    </div>
                )}
            </div>

            {/* Bottom Navigation */}
            <div
                className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ${showNav ? 'translate-y-0' : 'translate-y-full'
                    }`}
            >
                <div className="bg-background/90 backdrop-blur-sm border-t border-border">
                    <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
                        {chapterData.prevChapter ? (
                            <Link
                                href={`/read?url=${encodeURIComponent(chapterData.prevChapter)}&manga=${mangaId}&ch=${(parseInt(chapterNumber || '1') - 1)}`}
                                className="btn-secondary py-2 px-4 text-sm"
                            >
                                ← Sebelumnya
                            </Link>
                        ) : (
                            <div className="btn-secondary py-2 px-4 text-sm opacity-50 cursor-not-allowed">
                                ← Sebelumnya
                            </div>
                        )}

                        <Link
                            href={mangaId ? `/manhwa/${mangaId}` : '/'}
                            className="p-2 rounded-lg hover:bg-card-hover transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" />
                            </svg>
                        </Link>

                        {chapterData.nextChapter ? (
                            <Link
                                href={`/read?url=${encodeURIComponent(chapterData.nextChapter)}&manga=${mangaId}&ch=${(parseInt(chapterNumber || '1') + 1)}`}
                                className="btn-primary py-2 px-4 text-sm"
                            >
                                Selanjutnya →
                            </Link>
                        ) : (
                            <div className="btn-primary py-2 px-4 text-sm opacity-50 cursor-not-allowed">
                                Selanjutnya →
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Tap hint */}
            <div className="fixed bottom-20 left-1/2 -translate-x-1/2 text-muted text-xs opacity-50 pointer-events-none">
                Tap untuk {showNav ? 'sembunyikan' : 'tampilkan'} navigasi
            </div>
        </div>
    );
}

export default function ReadPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-black">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        }>
            <ChapterReader />
        </Suspense>
    );
}
