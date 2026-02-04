'use client';

import { use, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getManhwaById, getChapterByNumber } from '../../../data/mock-manhwa';
import { useReadingHistory } from '../../../hooks/useReadingHistory';

interface Props {
    params: Promise<{ id: string; chapter: string }>;
}

export default function ChapterReaderPage({ params }: Props) {
    const { id, chapter: chapterStr } = use(params);
    const chapterNumber = parseInt(chapterStr, 10);

    const manhwa = getManhwaById(id);
    const chapter = manhwa ? getChapterByNumber(id, chapterNumber) : undefined;
    const { markAsRead, isLoaded } = useReadingHistory();

    // Mark chapter as read when page loads
    useEffect(() => {
        if (isLoaded && manhwa && chapter) {
            markAsRead(manhwa.id, chapter.number);
        }
    }, [isLoaded, manhwa, chapter, markAsRead]);

    if (!manhwa || !chapter) {
        notFound();
    }

    const prevChapter = chapterNumber > 1 ? chapterNumber - 1 : null;
    const nextChapter = chapterNumber < manhwa.chapters.length ? chapterNumber + 1 : null;

    return (
        <div className="min-h-screen bg-black">
            {/* Fixed Header */}
            <header className="fixed top-0 left-0 right-0 z-50 glass">
                <div className="max-w-7xl mx-auto px-4 py-3">
                    <div className="flex items-center justify-between gap-4">
                        {/* Back Button */}
                        <Link
                            href={`/manhwa/${manhwa.id}`}
                            className="flex items-center gap-2 text-muted hover:text-foreground transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 010-1.06l7.5-7.5a.75.75 0 111.06 1.06L9.31 12l6.97 6.97a.75.75 0 11-1.06 1.06l-7.5-7.5z" clipRule="evenodd" />
                            </svg>
                            <span className="hidden sm:inline">Kembali</span>
                        </Link>

                        {/* Title */}
                        <div className="flex-1 text-center min-w-0">
                            <h1 className="font-bold text-sm sm:text-base truncate">{manhwa.title}</h1>
                            <p className="text-xs text-muted">{chapter.title}</p>
                        </div>

                        {/* Home Button */}
                        <Link
                            href="/"
                            className="text-muted hover:text-foreground transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                                <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Chapter Images */}
            <main className="pt-16 pb-20">
                <div className="max-w-4xl mx-auto">
                    {chapter.images.map((image, index) => (
                        <div key={index} className="relative w-full">
                            <Image
                                src={image}
                                alt={`${chapter.title} - Page ${index + 1}`}
                                width={800}
                                height={1200}
                                className="w-full h-auto"
                                priority={index < 3}
                            />
                        </div>
                    ))}
                </div>

                {/* Chapter End */}
                <div className="text-center py-12 px-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/20 text-success mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">{chapter.title} Selesai!</span>
                    </div>
                    <p className="text-muted mb-6">
                        {nextChapter
                            ? 'Siap untuk chapter selanjutnya?'
                            : 'Kamu sudah mencapai chapter terakhir!'}
                    </p>
                </div>
            </main>

            {/* Fixed Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 glass">
                <div className="max-w-7xl mx-auto px-4 py-3">
                    <div className="flex items-center justify-between gap-4">
                        {/* Prev Button */}
                        {prevChapter ? (
                            <Link
                                href={`/manhwa/${manhwa.id}/${prevChapter}`}
                                className="btn-secondary flex-1 flex items-center justify-center gap-2"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M7.72 12.53a.75.75 0 010-1.06l7.5-7.5a.75.75 0 111.06 1.06L9.31 12l6.97 6.97a.75.75 0 11-1.06 1.06l-7.5-7.5z" clipRule="evenodd" />
                                </svg>
                                <span>Ch. {prevChapter}</span>
                            </Link>
                        ) : (
                            <div className="flex-1" />
                        )}

                        {/* Chapter Indicator */}
                        <div className="px-4 py-2 rounded-full bg-card-bg text-sm font-medium">
                            {chapterNumber} / {manhwa.chapters.length}
                        </div>

                        {/* Next Button */}
                        {nextChapter ? (
                            <Link
                                href={`/manhwa/${manhwa.id}/${nextChapter}`}
                                className="btn-primary flex-1 flex items-center justify-center gap-2"
                            >
                                <span>Ch. {nextChapter}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 01-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 011.06-1.06l7.5 7.5z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        ) : (
                            <Link
                                href={`/manhwa/${manhwa.id}`}
                                className="btn-primary flex-1 flex items-center justify-center gap-2"
                            >
                                <span>Selesai</span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        )}
                    </div>
                </div>
            </nav>
        </div>
    );
}
