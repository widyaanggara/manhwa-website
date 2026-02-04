'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import ManhwaCard from '../components/ManhwaCard';
import { manhwaList } from '../data/mock-manhwa';
import { useBookmarks } from '../hooks/useBookmarks';

export default function BookmarksPage() {
    const { bookmarks, isLoaded, clearAllBookmarks } = useBookmarks();

    const bookmarkedManhwa = useMemo(() => {
        if (!isLoaded) return [];
        return manhwaList.filter(m => bookmarks.includes(m.id));
    }, [bookmarks, isLoaded]);

    return (
        <div className="min-h-screen">
            <Header showSearch={false} />

            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-muted mb-6">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <span>/</span>
                    <span className="text-foreground">Bookmark</span>
                </nav>

                {/* Header */}
                <section className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Bookmark Saya</h1>
                        <p className="text-muted">
                            {isLoaded
                                ? `${bookmarkedManhwa.length} manhwa tersimpan`
                                : 'Memuat...'}
                        </p>
                    </div>

                    {bookmarkedManhwa.length > 0 && (
                        <button
                            onClick={() => {
                                if (confirm('Hapus semua bookmark?')) {
                                    clearAllBookmarks();
                                }
                            }}
                            className="btn-secondary text-accent border-accent hover:bg-accent/10"
                        >
                            Hapus Semua
                        </button>
                    )}
                </section>

                {/* Content */}
                {!isLoaded ? (
                    // Loading state
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="aspect-[3/4] rounded-2xl bg-card-bg animate-pulse" />
                        ))}
                    </div>
                ) : bookmarkedManhwa.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                        {bookmarkedManhwa.map((manhwa, index) => (
                            <div
                                key={manhwa.id}
                                className="animate-fade-in"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <ManhwaCard manhwa={manhwa} />
                            </div>
                        ))}
                    </div>
                ) : (
                    // Empty state
                    <div className="text-center py-16">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-card-bg flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-muted">
                                <path fillRule="evenodd" d="M6.32 2.577a49.255 49.255 0 0111.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 01-1.085.67L12 18.089l-7.165 3.583A.75.75 0 013.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Belum ada bookmark</h3>
                        <p className="text-muted mb-6 max-w-md mx-auto">
                            Kamu belum menyimpan manhwa apapun. Cari manhwa favoritmu dan klik tombol bookmark untuk menyimpannya di sini.
                        </p>
                        <Link href="/" className="btn-primary inline-flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" />
                            </svg>
                            Jelajahi Manhwa
                        </Link>
                    </div>
                )}
            </main>
        </div>
    );
}
