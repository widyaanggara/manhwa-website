'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from './components/Header';
import { useBookmarks } from './hooks/useBookmarks';
import { useReadingHistory } from './hooks/useReadingHistory';
import { getPopularManhwa, getLatestManhwa, searchManhwa, KomikuManhwa } from './lib/komiku';

// Generate fallback cover URL based on manga ID
function getFallbackCover(id: string): string {
  // Convert ID to title format for Komiku CDN URL
  const titleFormat = id
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('-');
  return `https://i0.wp.com/komiku.id/wp-content/uploads/mangacover/${titleFormat}.jpg`;
}

// Komiku ManhwaCard component (inline for now)
function KomikuCard({ manhwa }: { manhwa: KomikuManhwa }) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();
  const { getLastReadChapter } = useReadingHistory();
  const [imgError, setImgError] = useState(false);

  const bookmarked = isBookmarked(manhwa.id);
  const lastRead = getLastReadChapter(manhwa.id);

  // Use cover from API, or generate fallback
  const coverUrl = manhwa.cover || getFallbackCover(manhwa.id);

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (bookmarked) {
      removeBookmark(manhwa.id);
    } else {
      addBookmark(manhwa.id);
    }
  };

  return (
    <Link href={`/manhwa/${manhwa.id}`} className="group block">
      <div className="relative rounded-2xl overflow-hidden bg-card-bg border border-border/50 transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
        {/* Cover Image */}
        <div className="relative aspect-[3/4] overflow-hidden">
          {!imgError ? (
            <Image
              src={coverUrl}
              alt={manhwa.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              unoptimized
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-muted">
                <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

          {/* Bookmark button */}
          <button
            onClick={handleBookmarkClick}
            className="absolute top-2 right-2 p-2 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-white hover:bg-primary/80 transition-all z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={bookmarked ? "currentColor" : "none"} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
            </svg>
          </button>

          {/* Type badge */}
          <div className="absolute top-2 left-2 px-2 py-1 rounded-full bg-primary/80 backdrop-blur-sm text-white text-xs font-medium">
            {manhwa.type}
          </div>

          {/* Last read indicator */}
          {lastRead && (
            <div className="absolute bottom-2 left-2 px-2 py-1 rounded-full bg-green-500/80 backdrop-blur-sm text-white text-xs font-medium">
              Ch. {lastRead}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="font-semibold text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {manhwa.title}
          </h3>
          {manhwa.latestChapter && (
            <p className="text-xs text-muted mt-1">
              {manhwa.latestChapter}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [popularManhwa, setPopularManhwa] = useState<KomikuManhwa[]>([]);
  const [latestManhwa, setLatestManhwa] = useState<KomikuManhwa[]>([]);
  const [searchResults, setSearchResults] = useState<KomikuManhwa[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data on mount
  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        setError(null);

        const [popular, latest] = await Promise.all([
          getPopularManhwa(),
          getLatestManhwa()
        ]);

        setPopularManhwa(popular);
        setLatestManhwa(latest);
      } catch (err) {
        console.error('Failed to fetch data:', err);
        setError('Gagal memuat data dari Komiku');
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  // Handle search
  useEffect(() => {
    async function handleSearch() {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        return;
      }

      try {
        const results = await searchManhwa(searchQuery);
        setSearchResults(results);
      } catch (err) {
        console.error('Search failed:', err);
      }
    }

    const debounce = setTimeout(handleSearch, 500);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  return (
    <div className="min-h-screen relative">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      <Header onSearch={setSearchQuery} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="relative mb-12 rounded-3xl overflow-hidden">
          <div className="relative min-h-[280px] sm:min-h-[320px] flex items-center">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-600 to-secondary animate-gradient-xy" />

            {/* Overlay pattern */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px'
            }} />

            {/* Floating elements */}
            <div className="absolute top-6 right-6 w-16 h-16 border-2 border-white/30 rounded-2xl rotate-12 animate-float" />
            <div className="absolute bottom-6 right-20 w-12 h-12 border-2 border-white/20 rounded-full animate-float animation-delay-2000" />

            {/* Glowing orbs */}
            <div className="absolute top-8 right-1/4 w-24 h-24 bg-yellow-400/30 rounded-full blur-2xl animate-pulse-slow" />
            <div className="absolute bottom-8 left-1/4 w-32 h-32 bg-cyan-400/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />

            <div className="relative z-10 p-8 sm:p-10 max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4 animate-fade-in">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white/90 text-xs font-medium">Data dari Komiku.id</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white mb-4 leading-tight">
                Selamat Datang di{' '}
                <span className="relative">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400">
                    ManhwaKu
                  </span>
                </span>
              </h1>

              <p className="text-white/80 text-base sm:text-lg max-w-xl leading-relaxed">
                Baca manhwa, manga, dan manhua favoritmu dari Komiku dengan koleksi lengkap dan update terbaru.
              </p>
            </div>
          </div>
        </section>

        {/* Error State */}
        {error && (
          <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400">
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-sm underline hover:no-underline"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Search Results */}
        {searchQuery && searchResults.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-8 bg-gradient-to-b from-blue-400 to-cyan-500 rounded-full" />
              <h2 className="text-xl sm:text-2xl font-bold">
                🔍 Hasil Pencarian: &quot;{searchQuery}&quot;
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {searchResults.map((manhwa, index) => (
                <div
                  key={manhwa.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <KomikuCard manhwa={manhwa} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Main Content - Show only when not searching */}
        {!searchQuery && !isLoading && (
          <>
            {/* Manhwa Populer Section */}
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-8 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-full" />
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                  ⭐ Manhwa Populer
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {popularManhwa.map((manhwa, index) => (
                  <div
                    key={manhwa.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <KomikuCard manhwa={manhwa} />
                  </div>
                ))}
              </div>
            </section>

            {/* Update Terbaru Section */}
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-8 bg-gradient-to-b from-green-400 to-emerald-600 rounded-full" />
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                  🔥 Update Terbaru
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {latestManhwa.map((manhwa, index) => (
                  <div
                    key={manhwa.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <KomikuCard manhwa={manhwa} />
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* No Results */}
        {searchQuery && searchResults.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-card-bg to-card-hover flex items-center justify-center border border-border">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-muted">
                <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Tidak ada hasil</h3>
            <p className="text-muted max-w-md mx-auto">
              Tidak ditemukan manhwa dengan kata kunci &quot;{searchQuery}&quot;
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-4 px-5 py-2.5 bg-primary/20 text-primary rounded-xl font-medium hover:bg-primary/30 transition-colors"
            >
              Reset Pencarian
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative mt-16 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <div className="bg-card-bg/50 backdrop-blur-sm border-t border-border/50">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                    <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                </div>
                <span className="font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  ManhwaKu
                </span>
              </div>

              <p className="text-sm text-muted">
                © 2024 ManhwaKu. Data dari Komiku.id
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
