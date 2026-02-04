'use client';

import Link from 'next/link';
import { Chapter } from '../data/mock-manhwa';
import { useReadingHistory } from '../hooks/useReadingHistory';

interface ChapterListProps {
    manhwaId: string;
    chapters: Chapter[];
}

export default function ChapterList({ manhwaId, chapters }: ChapterListProps) {
    const { isRead } = useReadingHistory();

    return (
        <div className="space-y-2">
            {chapters.map((chapter) => {
                const read = isRead(manhwaId, chapter.number);

                return (
                    <Link
                        key={chapter.id}
                        href={`/manhwa/${manhwaId}/${chapter.number}`}
                        className={`block p-4 rounded-xl transition-all ${read ? 'chapter-read' : 'chapter-unread'
                            }`}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {/* Chapter Number */}
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${read
                                        ? 'bg-success/20 text-success'
                                        : 'bg-primary/20 text-primary'
                                    }`}>
                                    {chapter.number}
                                </div>

                                {/* Chapter Info */}
                                <div>
                                    <h4 className={`font-medium ${read ? 'text-muted' : 'text-foreground'}`}>
                                        {chapter.title}
                                    </h4>
                                </div>
                            </div>

                            {/* Read Status */}
                            <div className="flex items-center gap-2">
                                {read ? (
                                    <span className="flex items-center gap-1 text-sm text-success">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                                        </svg>
                                        <span className="hidden sm:inline">Sudah dibaca</span>
                                    </span>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-muted">
                                        <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 01-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 011.06-1.06l7.5 7.5z" clipRule="evenodd" />
                                    </svg>
                                )}
                            </div>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}
