'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Manhwa } from '../data/mock-manhwa';
import { useBookmarks } from '../hooks/useBookmarks';
import { useReadingHistory } from '../hooks/useReadingHistory';

interface ManhwaCardProps {
    manhwa: Manhwa;
}

export default function ManhwaCard({ manhwa }: ManhwaCardProps) {
    const { isBookmarked } = useBookmarks();
    const { getLastReadChapter, getReadChapters } = useReadingHistory();

    const bookmarked = isBookmarked(manhwa.id);
    const lastRead = getLastReadChapter(manhwa.id);
    const readCount = getReadChapters(manhwa.id).length;
    const totalChapters = manhwa.chapters.length;
    const progress = totalChapters > 0 ? (readCount / totalChapters) * 100 : 0;

    return (
        <Link href={`/manhwa/${manhwa.id}`}>
            <div className="group relative bg-card-bg rounded-2xl overflow-hidden card-hover border border-border h-full flex flex-col">
                {/* Cover Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                        src={manhwa.cover}
                        alt={manhwa.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Bookmark Badge */}
                    {bookmarked && (
                        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-accent flex items-center justify-center animate-pulse-glow">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                                <path fillRule="evenodd" d="M6.32 2.577a49.255 49.255 0 0111.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 01-1.085.67L12 18.089l-7.165 3.583A.75.75 0 013.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93z" clipRule="evenodd" />
                            </svg>
                        </div>
                    )}

                    {/* Status Badge */}
                    <div className="absolute top-3 left-3">
                        <span className={`badge ${manhwa.status === 'Completed' ? 'badge-success' : 'badge-primary'}`}>
                            {manhwa.status}
                        </span>
                    </div>

                    {/* Progress Bar (if reading) */}
                    {readCount > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
                            <div
                                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    )}
                </div>

                {/* Content - Fixed height */}
                <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-sm sm:text-base text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                        {manhwa.title}
                    </h3>

                    {/* Genre Tags */}
                    <div className="flex flex-wrap gap-1 mt-2">
                        {manhwa.genres.slice(0, 2).map(genre => (
                            <span key={genre} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary/80">
                                {genre}
                            </span>
                        ))}
                    </div>

                    {/* Stats - Push to bottom */}
                    <div className="flex items-center justify-between mt-auto pt-3 text-sm text-muted">
                        <div className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-500">
                                <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                            </svg>
                            <span>{manhwa.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            {lastRead ? (
                                <>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-success">
                                        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-success">Ch. {lastRead}</span>
                                </>
                            ) : (
                                <>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                        <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" />
                                        <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
                                    </svg>
                                    <span>{totalChapters} Ch</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
