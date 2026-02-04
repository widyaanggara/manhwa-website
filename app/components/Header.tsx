'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface HeaderProps {
    onSearch?: (query: string) => void;
    showSearch?: boolean;
}

export default function Header({ onSearch, showSearch = true }: HeaderProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch?.(searchQuery);
    };

    return (
        <header className={`sticky top-0 z-50 transition-all duration-500 ${scrolled
            ? 'header-scrolled py-3'
            : 'header-transparent py-4'
            }`}>
            {/* Animated background gradient */}
            <div className="absolute inset-0 overflow-hidden">
                <div className={`absolute inset-0 transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'
                    }`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-card-bg/95 via-background/95 to-card-bg/95 backdrop-blur-xl" />
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4">
                {/* Main navbar with space-between layout */}
                <div className="flex items-center justify-between gap-4">
                    {/* Left - Logo */}
                    <Link href="/" className="group flex items-center gap-3 shrink-0">
                        <div className="relative">
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent opacity-75 blur-lg group-hover:opacity-100 transition-opacity duration-500 animate-pulse-slow" />
                            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-purple-500 to-secondary flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary/30">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="w-5 h-5 text-white drop-shadow-lg"
                                >
                                    <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                                </svg>
                            </div>
                        </div>
                        <div className="hidden sm:flex flex-col">
                            <span className="text-xl font-extrabold bg-gradient-to-r from-primary via-purple-400 to-secondary bg-clip-text text-transparent">
                                ManhwaKu
                            </span>
                        </div>
                    </Link>

                    {/* Center - Search Bar */}
                    {showSearch && (
                        <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-4">
                            <div className={`relative group transition-all duration-300 ${isSearchFocused ? 'scale-[1.02]' : ''
                                }`}>
                                {/* Glow effect */}
                                <div className={`absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-0 blur-lg transition-opacity duration-300 ${isSearchFocused ? 'opacity-40' : 'group-hover:opacity-20'
                                    }`} />

                                <div className="relative flex items-center">
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => {
                                            setSearchQuery(e.target.value);
                                            onSearch?.(e.target.value);
                                        }}
                                        onFocus={() => setIsSearchFocused(true)}
                                        onBlur={() => setIsSearchFocused(false)}
                                        placeholder="Cari manhwa..."
                                        className="w-full px-5 py-2.5 pl-11 rounded-full bg-card-bg/80 backdrop-blur-sm border border-border/50 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder:text-muted/60 text-sm"
                                    />
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className={`w-4 h-4 absolute left-4 transition-colors duration-300 ${isSearchFocused ? 'text-primary' : 'text-muted'
                                            }`}
                                    >
                                        <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                        </form>
                    )}

                    {/* Right - Navigation */}
                    <nav className="flex items-center gap-1">
                        <Link
                            href="/"
                            className="nav-link group relative px-4 py-2 rounded-full text-muted hover:text-foreground transition-all flex items-center gap-2 hover:bg-card-bg/50"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 group-hover:text-primary transition-colors">
                                <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                                <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
                            </svg>
                            <span className="hidden sm:inline font-medium text-sm">Home</span>
                        </Link>

                        <Link
                            href="/bookmarks"
                            className="nav-link group relative px-4 py-2 rounded-full text-muted hover:text-foreground transition-all flex items-center gap-2 hover:bg-card-bg/50"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 group-hover:text-accent transition-colors">
                                <path fillRule="evenodd" d="M6.32 2.577a49.255 49.255 0 0111.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 01-1.085.67L12 18.089l-7.165 3.583A.75.75 0 013.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93z" clipRule="evenodd" />
                            </svg>
                            <span className="hidden sm:inline font-medium text-sm">Bookmark</span>
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}
